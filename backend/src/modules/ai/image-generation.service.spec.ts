import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import OpenAI from 'openai';
import { ImageGenerationService } from './image-generation.service';

jest.mock('axios');

const mockCreate = jest.fn();
jest.mock('openai', () => {
  return {
    __esModule: true,
    default: jest.fn().mockImplementation(() => ({
      chat: {
        completions: {
          create: mockCreate,
        },
      },
    })),
  };
});

const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('ImageGenerationService', () => {
const config = {
  get: jest.fn((key: string) => {
    switch (key) {
      case 'OPENROUTER_API_KEY':
        return 'test-key';
      case 'OPENROUTER_IMAGE_MODEL':
        return 'google/gemini-2.5-flash-image-preview';
      case 'OPENROUTER_IMAGE_ASPECT_RATIO':
        return '3:4';
      default:
        return undefined;
    }
  }),
} as unknown as ConfigService;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('descarga la imagen cuando el modelo devuelve una URL', async () => {
    const arrayBuffer = new Uint8Array([1, 2, 3]).buffer;
    mockCreate.mockResolvedValue({
      choices: [
        {
          message: {
            content: [
              {
                type: 'image_url',
                image_url: { url: 'https://cdn.test/image.png' },
              },
            ],
          },
        },
      ],
    });
    mockedAxios.get.mockResolvedValue({
      data: arrayBuffer,
      headers: { 'content-type': 'image/png' },
    } as any);

    const service = new ImageGenerationService(config);
    const result = await service.generate('render test');

    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(mockCreate.mock.calls[0][0]).toMatchObject({
      extra_body: {
        modalities: ['image', 'text'],
        image_config: { aspect_ratio: '3:4' },
      },
    });
    expect(mockedAxios.get).toHaveBeenCalledWith(
      'https://cdn.test/image.png',
      expect.objectContaining({ responseType: 'arraybuffer' }),
    );
    expect(result).toEqual({
      data: Buffer.from(arrayBuffer),
      mimeType: 'image/png',
      provider: 'google/gemini-2.5-flash-image-preview',
      prompt: 'render test',
    });
  });

  it('decodifica data URLs embebidas sin usar descargas remotas', async () => {
    const base64 = Buffer.from('data-url').toString('base64');
    mockCreate.mockResolvedValue({
      choices: [
        {
          message: {
            images: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:image/webp;base64,${base64}`,
                },
              },
            ],
          },
        },
      ],
    });

    const service = new ImageGenerationService(config);
    const result = await service.generate('data url prompt');

    expect(mockedAxios.get).not.toHaveBeenCalled();
    expect(result).toEqual({
      data: Buffer.from(base64, 'base64'),
      mimeType: 'image/webp',
      provider: 'google/gemini-2.5-flash-image-preview',
      prompt: 'data url prompt',
    });
  });

  it('convierte blobs/base64 cuando no hay URL disponible', async () => {
    const base64 = Buffer.from('inline-data').toString('base64');
    mockCreate.mockResolvedValue({
      choices: [
        {
          message: {
            content: [
              {
                type: 'image_base64',
                base64: `data:image/jpeg;base64,${base64}`,
                mime_type: 'image/jpeg',
              },
            ],
          },
        },
      ],
    });

    const service = new ImageGenerationService(config);
    const result = await service.generate('inline prompt');

    expect(mockCreate).toHaveBeenCalledTimes(1);
    expect(mockedAxios.get).not.toHaveBeenCalled();
    expect(result).toEqual({
      data: Buffer.from(base64, 'base64'),
      mimeType: 'image/jpeg',
      provider: 'google/gemini-2.5-flash-image-preview',
      prompt: 'inline prompt',
    });
  });
});


