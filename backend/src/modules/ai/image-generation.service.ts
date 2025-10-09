import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import OpenAI from 'openai';

interface GeneratedImagePayload {
  data: Buffer;
  mimeType: string;
  provider: string;
  prompt: string;
}

type AssistantContentBlock = {
  type?: string;
  image_url?: { url?: string };
  base64?: string;
  image_base64?: string;
  data?: string;
  blob?: ArrayBuffer | Buffer | Uint8Array | string;
  mime_type?: string;
  mimeType?: string;
};

@Injectable()
export class ImageGenerationService {
  private readonly logger = new Logger(ImageGenerationService.name);
  private readonly client?: OpenAI;
  private readonly model: string;
  private readonly defaultAspectRatio: string;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENROUTER_API_KEY');
    this.model =
      this.configService.get<string>('OPENROUTER_IMAGE_MODEL') ??
      'google/gemini-2.5-flash-image-preview';
    this.defaultAspectRatio =
      this.configService.get<string>('OPENROUTER_IMAGE_ASPECT_RATIO') ?? '1:1';

    if (!apiKey) {
      this.logger.warn(
        'OPENROUTER_API_KEY no está configurada; la generación de imágenes permanecerá deshabilitada.',
      );
      return;
    }

    const referer = this.configService.get<string>('OPENROUTER_SITE_URL');
    const siteTitle = this.configService.get<string>('OPENROUTER_SITE_NAME');

    this.client = new OpenAI({
      apiKey,
      baseURL: 'https://openrouter.ai/api/v1',
      defaultHeaders: {
        ...(referer ? { 'HTTP-Referer': referer } : {}),
        ...(siteTitle ? { 'X-Title': siteTitle } : {}),
      },
    });
  }

  async generate(prompt?: string): Promise<GeneratedImagePayload | null> {
    if (!this.client || !prompt?.trim()) {
      return null;
    }

    const attempt = async () => {
      try {
        if (!this.client) {
          return null;
        }
        const completion =
          (await this.client.chat.completions.create({
            model: this.model,
            messages: [
              {
                role: 'user',
                content: [
                  {
                    type: 'text',
                    text: prompt,
                  },
                ],
              },
            ],
            stream: false,
            extra_body: {
              modalities: ['image', 'text'],
              image_config: {
                aspect_ratio: this.defaultAspectRatio,
              },
            },
          } as OpenAI.Chat.Completions.ChatCompletionCreateParams)) as OpenAI.Chat.Completions.ChatCompletion;

        const message: any = completion.choices?.[0]?.message;
        if (!message) {
          this.logger.warn(
            'La respuesta de OpenRouter no contenía un mensaje de asistente.',
          );
          return null;
        }

        const blocks = this.collectBlocks(message);

        if (!blocks.length && typeof message.content === 'string') {
          const { payload, mimeTypeFromDataUrl } = this.normalizeBase64Payload(
            message.content,
          );
          if (payload) {
            return {
              data: Buffer.from(payload, 'base64'),
              mimeType: mimeTypeFromDataUrl ?? 'image/png',
              provider: this.model,
              prompt,
            };
          }
        }

        const remotePayload = await this.findRemoteImagePayload(blocks, prompt);
        if (remotePayload) {
          return remotePayload;
        }

        const inlinePayload = this.findInlineImagePayload(blocks, prompt);
        if (inlinePayload) {
          return inlinePayload;
        }

        this.logger.warn(
          'El modelo no devolvió una representación de imagen reconocible.',
        );
        return null;
      } catch (error) {
        this.logger.warn(
          `Fallo al generar imagen con OpenRouter: ${
            error instanceof Error ? error.message : 'desconocido'
          }`,
        );
        return null;
      }
    };

    const first = await attempt();
    if (first) return first;
    const second = await attempt();
    return second;
  }

  private collectBlocks(message: any): AssistantContentBlock[] {
    const images = Array.isArray(message?.images)
      ? (message.images as AssistantContentBlock[])
      : [];
    const content = Array.isArray(message?.content)
      ? (message.content as AssistantContentBlock[])
      : [];
    return [...images, ...content];
  }

  private async buildRemotePayload(
    url: string,
    prompt: string,
  ): Promise<GeneratedImagePayload | null> {
    try {
      const response = await axios.get<ArrayBuffer>(url, {
        responseType: 'arraybuffer',
      });
      const mimeType = this.extractMimeFromHeaders(response.headers);
      return {
        data: Buffer.from(response.data),
        mimeType,
        provider: this.model,
        prompt,
      };
    } catch (error) {
      this.logger.warn(
        `No se pudo descargar la imagen generada: ${
          error instanceof Error ? error.message : 'desconocido'
        }`,
      );
      return null;
    }
  }

  private async findRemoteImagePayload(
    content: AssistantContentBlock[],
    prompt: string,
  ): Promise<GeneratedImagePayload | null> {
    if (!Array.isArray(content)) {
      return null;
    }

    const block = content.find(
      (entry) => entry?.type === 'image_url' && entry?.image_url?.url,
    );

    if (!block?.image_url?.url) {
      return null;
    }

    const url = block.image_url.url;

    if (url.startsWith('data:')) {
      const { payload, mimeTypeFromDataUrl } =
        this.normalizeBase64Payload(url);
      if (!payload) {
        return null;
      }
      return {
        data: Buffer.from(payload, 'base64'),
        mimeType: mimeTypeFromDataUrl ?? 'image/png',
        provider: this.model,
        prompt,
      };
    }

    return this.buildRemotePayload(url, prompt);
  }

  private findInlineImagePayload(
    content: AssistantContentBlock[],
    prompt: string,
  ): GeneratedImagePayload | null {
    if (!Array.isArray(content)) {
      return null;
    }

    for (const entry of content) {
      if (!entry || typeof entry !== 'object') {
        continue;
      }

      const base64String =
        this.extractString(entry.base64) ??
        this.extractString(entry.image_base64) ??
        this.extractString(entry.data);

      const mimeHint = entry.mime_type ?? entry.mimeType;

      if (base64String) {
        const { payload, mimeTypeFromDataUrl } =
          this.normalizeBase64Payload(base64String);
        return {
          data: Buffer.from(payload, 'base64'),
          mimeType: mimeHint ?? mimeTypeFromDataUrl ?? 'image/png',
          provider: this.model,
          prompt,
        };
      }

      const blobBuffer = this.normalizeToBuffer(entry.blob);
      if (blobBuffer) {
        return {
          data: blobBuffer,
          mimeType: mimeHint ?? 'image/png',
          provider: this.model,
          prompt,
        };
      }
    }

    return null;
  }

  private extractString(value?: unknown) {
    return typeof value === 'string' && value.length > 0 ? value : undefined;
  }

  private normalizeBase64Payload(raw: string) {
    const dataUrlMatch = raw.match(/^data:(.+);base64,(.+)$/);
    if (dataUrlMatch) {
      return {
        mimeTypeFromDataUrl: dataUrlMatch[1],
        payload: dataUrlMatch[2],
      };
    }
    return {
      mimeTypeFromDataUrl: undefined,
      payload: raw,
    };
  }

  private normalizeToBuffer(value?: unknown): Buffer | null {
    if (!value) {
      return null;
    }

    if (Buffer.isBuffer(value)) {
      return value;
    }

    if (value instanceof ArrayBuffer) {
      return Buffer.from(value);
    }

    if (ArrayBuffer.isView(value)) {
      return Buffer.from(value.buffer);
    }

    if (typeof value === 'string') {
      const { payload } = this.normalizeBase64Payload(value);
      return Buffer.from(payload, 'base64');
    }

    return null;
  }

  private extractMimeFromHeaders(headers: Record<string, any>) {
    const headerName = Object.keys(headers).find(
      (key) => key.toLowerCase() === 'content-type',
    );
    return (headerName ? headers[headerName] : undefined) ?? 'image/png';
  }
}
