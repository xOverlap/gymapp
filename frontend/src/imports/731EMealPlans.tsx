import svgPaths from "./svg-fnogvf4fyy";
import imgWomanHelpingManGym4 from "figma:asset/21243e58ad1f2bc7c107b07a9329d5633cbb3f9d.png";
import imgWomanHelpingManGym1 from "figma:asset/a9f3c9e2d1c31cde093de29bff24cc5fae7a209e.png";
import imgWomanHelpingManGym2 from "figma:asset/e91261d4408da8f636846e65a14a976f819ca899.png";
import imgWomanHelpingManGym3 from "figma:asset/47149772bb1a055feb90d2adba90e6da054e6482.png";

function Group() {
  return (
    <div className="absolute h-[9px] left-[calc(50%+153px)] top-[calc(50%-0.5px)] translate-x-[-50%] translate-y-[-50%] w-[17px]">
      <div className="absolute inset-[-5.56%_-2.94%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 10">
          <g id="Group 12">
            <path d={svgPaths.p187ce280} fill="var(--fill-0, white)" id="Vector (Stroke)" />
            <path clipRule="evenodd" d={svgPaths.p1d018500} fillRule="evenodd" id="Vector (Stroke)_2" stroke="var(--stroke-0, white)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute h-[32px] left-0 overflow-clip top-0 w-[393px]">
      <div className="absolute capitalize flex flex-col font-['League_Spartan:Medium',sans-serif] font-medium h-[14px] justify-center leading-[0] left-[35px] text-[13px] text-white top-[16px] translate-y-[-50%] w-[30px]">
        <p className="leading-[normal]">16:04</p>
      </div>
      <div className="absolute h-[11px] left-[302px] top-[9px] w-[13px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 11">
          <g id="Vector">
            <path d={svgPaths.pdd38d00} fill="white" />
            <path d={svgPaths.p4dcf300} fill="white" />
            <path d={svgPaths.p12ffd800} fill="white" />
            <path d={svgPaths.p35c50d00} fill="white" />
          </g>
        </svg>
      </div>
      <div className="absolute h-[8px] left-[320px] top-[11px] w-[15px]" data-name="Vector">
        <div className="absolute inset-[-12.5%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 10">
            <path d={svgPaths.p24562668} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <Group />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute bottom-0 contents left-0 right-[0.25%] top-0">
      <div className="absolute bg-[#b3a0ff] bottom-0 left-0 right-[0.25%] top-0" />
    </div>
  );
}

function Stars() {
  return (
    <div className="absolute inset-[27.12%_35.79%_25.42%_57.11%]" data-name="Stars">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Stars">
          <path d={svgPaths.p27e08374} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function HomeSwitch() {
  return (
    <div className="absolute inset-[27.12%_82.23%_27.12%_11.42%]" data-name="Home Switch">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 27">
        <g id="Home Switch">
          <path d={svgPaths.pfe75580} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ResourcesSwitch() {
  return (
    <div className="absolute inset-[25.42%_59.39%_25.42%_34.26%]" data-name="Resources Switch">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 29">
        <g id="Resources Switch">
          <g id="Vector">
            <path d={svgPaths.p2076df00} fill="white" />
            <path d={svgPaths.p318a6100} fill="white" />
            <path d={svgPaths.p18f02400} fill="white" />
            <path d={svgPaths.p3a72ae00} fill="var(--fill-0, #B3A0FF)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function SupportHelpSwitch() {
  return (
    <div className="absolute inset-[23.73%_11.17%_23.73%_80.71%]" data-name="Support & Help Switch">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 31">
        <g id="Support & Help Switch">
          <g id="Vector">
            <path d={svgPaths.pfde2b00} fill="var(--fill-0, white)" />
            <path d={svgPaths.pafefd00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p363407c0} fill="var(--fill-0, white)" />
            <path d={svgPaths.p298e1580} fill="var(--fill-0, white)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function NavigationBar() {
  return (
    <div className="absolute bottom-0 h-[59px] left-0 w-[394px]" data-name="Navigation Bar">
      <HomeSwitch />
      <ResourcesSwitch />
      <SupportHelpSwitch />
      <div className="absolute bottom-[100.85%] left-0 right-[0.25%] top-[-0.85%]">
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 393 1">
            <path d="M0 0.5H393" id="Line 3" stroke="var(--stroke-0, #7C57FF)" />
          </svg>
        </div>
      </div>
      <Group1 />
      <Stars />
    </div>
  );
}

function Arrow() {
  return (
    <div className="absolute h-[11px] left-[35px] top-[69px] w-[6px]" data-name="Arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 11">
        <g id="Arrow">
          <path d={svgPaths.p170f4d00} fill="var(--fill-0, #E2F163)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Calories() {
  return (
    <div className="absolute h-[9px] left-[163px] top-[628px] w-[7px]" data-name="Calories">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 9">
        <g id="Calories">
          <g id="Vector">
            <path d={svgPaths.p33689a00} fill="var(--fill-0, #232323)" />
            <path d={svgPaths.p39bb5900} fill="var(--fill-0, #232323)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Calories1() {
  return (
    <div className="absolute h-[9px] left-[163px] top-[256px] w-[7px]" data-name="Calories">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 9">
        <g id="Calories">
          <g id="Vector">
            <path d={svgPaths.p33689a00} fill="var(--fill-0, #232323)" />
            <path d={svgPaths.p39bb5900} fill="var(--fill-0, #232323)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Calories2() {
  return (
    <div className="absolute h-[9px] left-[163px] top-[387px] w-[7px]" data-name="Calories">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 9">
        <g id="Calories">
          <g id="Vector">
            <path d={svgPaths.p33689a00} fill="var(--fill-0, #232323)" />
            <path d={svgPaths.p39bb5900} fill="var(--fill-0, #232323)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Time() {
  return (
    <div className="absolute left-[85px] size-[9px] top-[628px]" data-name="Time">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Time">
          <path d={svgPaths.p30e26100} fill="var(--fill-0, #232323)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Calories3() {
  return (
    <div className="absolute h-[9px] left-[163px] top-[504px] w-[7px]" data-name="Calories">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 9">
        <g id="Calories">
          <g id="Vector">
            <path d={svgPaths.p33689a00} fill="var(--fill-0, #232323)" />
            <path d={svgPaths.p39bb5900} fill="var(--fill-0, #232323)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Time1() {
  return (
    <div className="absolute left-[85px] size-[9px] top-[256px]" data-name="Time">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Time">
          <path d={svgPaths.p30e26100} fill="var(--fill-0, #232323)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Time2() {
  return (
    <div className="absolute left-[85px] size-[9px] top-[387px]" data-name="Time">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Time">
          <path d={svgPaths.p30e26100} fill="var(--fill-0, #232323)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Time3() {
  return (
    <div className="absolute left-[85px] size-[9px] top-[504px]" data-name="Time">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
        <g id="Time">
          <path d={svgPaths.p30e26100} fill="var(--fill-0, #232323)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Filter() {
  return (
    <div className="absolute bg-[#e2f163] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center left-1/2 pb-[6px] pt-[8px] px-[12px] rounded-[38px] top-[705px] translate-x-[-50%] w-[157px]" data-name="Filter">
      <div className="flex flex-col font-['League_Spartan:Medium',sans-serif] font-medium h-[17px] justify-center leading-[0] relative shrink-0 text-[#232323] text-[17px] text-center tracking-[-0.085px] w-[94px]">
        <p className="leading-[20px]">See Recipe</p>
      </div>
    </div>
  );
}

function CheckPoint() {
  return (
    <div className="absolute left-[35px] size-[20px] top-[230px]" data-name="Check Point">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Check Point">
          <circle cx="10" cy="10" id="Ellipse 18" r="9.5" stroke="var(--stroke-0, #896CFE)" />
          <circle cx="10" cy="10" id="Ellipse 19" r="5.5" stroke="var(--stroke-0, #896CFE)" />
        </g>
      </svg>
    </div>
  );
}

function CheckPoint1() {
  return (
    <div className="absolute left-[35px] size-[20px] top-[354px]" data-name="Check Point">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Check Point">
          <circle cx="10" cy="10" id="Ellipse 18" r="9.5" stroke="var(--stroke-0, #896CFE)" />
          <circle cx="10" cy="10" id="Ellipse 19" r="5.5" stroke="var(--stroke-0, #896CFE)" />
        </g>
      </svg>
    </div>
  );
}

function CheckPoint2() {
  return (
    <div className="absolute left-[35px] size-[20px] top-[478px]" data-name="Check Point">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Check Point">
          <circle cx="10" cy="10" id="Ellipse 18" r="9.5" stroke="var(--stroke-0, #896CFE)" />
          <circle cx="10" cy="10" fill="var(--fill-0, #E2F163)" id="Ellipse 19" r="5.5" stroke="var(--stroke-0, #896CFE)" />
        </g>
      </svg>
    </div>
  );
}

function CheckPoint3() {
  return (
    <div className="absolute left-[35px] size-[20px] top-[602px]" data-name="Check Point">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Check Point">
          <circle cx="10" cy="10" id="Ellipse 18" r="9.5" stroke="var(--stroke-0, #896CFE)" />
          <circle cx="10" cy="10" id="Ellipse 19" r="5.5" stroke="var(--stroke-0, #896CFE)" />
        </g>
      </svg>
    </div>
  );
}

function BotStarFavorites() {
  return (
    <div className="absolute h-[16px] left-[336px] top-[562px] w-[15px]" data-name="bot-star-favorites">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="bot-star-favorites">
          <path d={svgPaths.p21ec4380} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BotStarFavorites1() {
  return (
    <div className="absolute h-[16px] left-[336px] top-[440px] w-[15px]" data-name="bot-star-favorites">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="bot-star-favorites">
          <path d={svgPaths.p21ec4380} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BotStarFavorites2() {
  return (
    <div className="absolute h-[16px] left-[336px] top-[315px] w-[15px]" data-name="bot-star-favorites">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="bot-star-favorites">
          <path d={svgPaths.p21ec4380} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BotStarFavorites3() {
  return (
    <div className="absolute h-[16px] left-[336px] top-[191px] w-[15px]" data-name="bot-star-favorites">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16">
        <g id="bot-star-favorites">
          <path d={svgPaths.p21ec4380} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Seach() {
  return (
    <div className="absolute h-[18.136px] left-[269px] top-[66px] w-[19px]" data-name="Seach">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g id="Seach">
          <path d={svgPaths.p27fc4f80} fill="var(--fill-0, #896CFE)" id="Vector" />
          <ellipse cx="8" cy="7.55682" fill="var(--fill-0, #212020)" id="Ellipse 47" rx="6" ry="5.54167" />
        </g>
      </svg>
    </div>
  );
}

function User() {
  return (
    <div className="absolute h-[18px] left-[343px] top-[66px] w-[14.488px]" data-name="User">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 18">
        <g id="User">
          <g id="Vector">
            <path d={svgPaths.p1dc00d80} fill="var(--fill-0, #896CFE)" />
            <path d={svgPaths.pc7a2300} fill="var(--fill-0, #896CFE)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Notifications() {
  return (
    <div className="absolute h-[18px] left-[309px] top-[66px] w-[13.909px]" data-name="Notifications">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 18">
        <g id="Notifications">
          <g id="Vector">
            <path d={svgPaths.pe583bf0} fill="var(--fill-0, #896CFE)" />
            <path d={svgPaths.p7875480} fill="var(--fill-0, #896CFE)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function Component731EMealPlans() {
  return (
    <div className="bg-[#212020] relative rounded-[20px] size-full" data-name="7.3.1 - E - Meal Plans">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Frame />
        <NavigationBar />
        <Arrow />
        <div className="absolute capitalize flex flex-col font-['Poppins:Bold',sans-serif] justify-center leading-[0] left-[54px] not-italic text-[#896cfe] text-[20px] text-nowrap top-[76px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">Meal plans</p>
        </div>
        <div className="absolute bg-white h-[110px] left-[65px] rounded-[20px] top-[185px] w-[293px]" />
        <div className="absolute bg-white h-[110px] left-[65px] rounded-[20px] top-[309px] w-[293px]" />
        <div className="absolute bg-white h-[110px] left-[65px] rounded-[20px] top-[433px] w-[293px]" />
        <div className="absolute bg-white h-[110px] left-[65px] rounded-[20px] top-[557px] w-[293px]" />
        <div className="absolute capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[85px] not-italic text-[#212020] text-[18px] top-[230px] translate-y-[-50%] w-[136px]">
          <p className="leading-[18px]">Delights with Greek yogurt</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[85px] not-italic text-[#212020] text-[18px] top-[355px] translate-y-[-50%] w-[132px]">
          <p className="leading-[18px]">Spinach and tomato omelette</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[85px] not-italic text-[#212020] text-[18px] top-[602px] translate-y-[-50%] w-[136px]">
          <p className="leading-[18px]">Protein shake with fruits</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[85px] not-italic text-[#212020] text-[18px] top-[478px] translate-y-[-50%] w-[136px]">
          <p className="leading-[18px]">Avocado and egg toast</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[99px] text-[#212020] text-[12px] text-nowrap top-[261.5px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">6 Minutes</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[99px] text-[#212020] text-[12px] text-nowrap top-[633.5px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">9 Minutes</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[99px] text-[#212020] text-[12px] text-nowrap top-[392.5px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">10 Minutes</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[99px] text-[#212020] text-[12px] text-nowrap top-[509.5px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">15 Minutes</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[173px] text-[#212020] text-[12px] text-nowrap top-[633.95px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">180 Cal</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[173px] text-[#212020] text-[12px] text-nowrap top-[261.95px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">200 Cal</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[173px] text-[#212020] text-[12px] text-nowrap top-[392.95px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">220 Cal</p>
        </div>
        <div className="absolute capitalize flex flex-col font-['League_Spartan:Light',sans-serif] font-light justify-center leading-[0] left-[173px] text-[#212020] text-[12px] text-nowrap top-[509.95px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">150 Cal</p>
        </div>
        <Calories />
        <Calories1 />
        <Calories2 />
        <Time />
        <Calories3 />
        <Time1 />
        <div className="absolute h-[110px] left-[224px] rounded-[20px] top-[557px] w-[134px]" data-name="woman-helping-man-gym 4">
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
            <img alt="" className="absolute h-[113.64%] left-[-8.82%] max-w-none top-[-4.55%] w-[126.69%]" src={imgWomanHelpingManGym4} />
          </div>
        </div>
        <Time2 />
        <Time3 />
        <div className="absolute h-[110px] left-[224px] rounded-[20px] top-[185px] w-[134px]" data-name="woman-helping-man-gym 1">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgWomanHelpingManGym1} />
        </div>
        <div className="absolute h-[110px] left-[224px] rounded-[20px] top-[309px] w-[134px]" data-name="woman-helping-man-gym 2">
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
            <img alt="" className="absolute h-[137.61%] left-[-22.09%] max-w-none top-[-15.46%] w-[153.41%]" src={imgWomanHelpingManGym2} />
          </div>
        </div>
        <div className="absolute h-[110px] left-[224px] rounded-[20px] top-[433px] w-[134px]" data-name="woman-helping-man-gym 3">
          <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
            <img alt="" className="absolute h-[146.45%] left-[-31.08%] max-w-none top-[-29.18%] w-[163.27%]" src={imgWomanHelpingManGym3} />
          </div>
        </div>
        <div className="absolute capitalize flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] left-[34px] not-italic text-[#e2f163] text-[20px] text-nowrap top-[118px] translate-y-[-50%]">
          <p className="leading-[normal] whitespace-pre">Breakfast plan for you</p>
        </div>
        <p className="absolute font-['League_Spartan:Light',sans-serif] font-light inset-[15.61%_9.16%_80.87%_8.91%] leading-[14px] text-[14px] text-white">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</p>
        <Filter />
        <CheckPoint />
        <CheckPoint1 />
        <CheckPoint2 />
        <CheckPoint3 />
        <BotStarFavorites />
        <BotStarFavorites1 />
        <BotStarFavorites2 />
        <BotStarFavorites3 />
        <Seach />
        <User />
        <Notifications />
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}