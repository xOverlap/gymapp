import svgPaths from "./svg-ooiepeid4b";

function Arrows() {
  return (
    <div className="[grid-area:1_/_1] h-[11.314px] ml-[378px] mt-[9px] relative w-[38.627px]" data-name="Arrows">
      <div className="absolute inset-[-8.84%_-2.59%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41 14">
          <g id="Arrows">
            <path d={svgPaths.pe68f400} id="Previous" stroke="var(--stroke-0, #333333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p29e60600} id="Next" stroke="var(--stroke-0, #333333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function MonthSelector() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Month Selector">
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center ml-[83px] mt-[14.5px] not-italic relative text-[#333333] text-[24px] text-center text-nowrap translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">October 2020</p>
      </div>
      <Arrows />
    </div>
  );
}

function Weekdays() {
  return (
    <div className="[grid-area:1_/_1] font-['Inter:Medium',sans-serif] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 not-italic place-items-start relative text-[#333333] text-[24px] text-center text-nowrap" data-name="Weekdays">
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[18.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">Mo</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[84.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">Tu</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[150.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">We</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[217.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">Th</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[277px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">Fr</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[336px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">Sa</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[398px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">Su</p>
      </div>
    </div>
  );
}

function Week() {
  return (
    <div className="[grid-area:1_/_1] font-['Inter:Medium',sans-serif] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[211px] mt-[61px] not-italic place-items-start relative text-[#666666] text-[24px] text-center text-nowrap" data-name="Week / 01">
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[6px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">1</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[66.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">2</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[125px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">3</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[187px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">4</p>
      </div>
    </div>
  );
}

function Week1() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[11px] mt-[108px] place-items-start relative" data-name="Week / 02">
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] ml-[7.5px] mt-[28.5px] not-italic relative text-[#666666] text-[24px] text-center text-nowrap translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">5</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] ml-[73px] mt-[28.5px] not-italic relative text-[#666666] text-[24px] text-center text-nowrap translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">6</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] ml-[139px] mt-[28.5px] not-italic relative text-[#666666] text-[24px] text-center text-nowrap translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">7</p>
      </div>
      <div className="[grid-area:1_/_1] ml-[178px] mt-0 relative size-[56px]" data-name="Current Day">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 56">
          <circle cx="28" cy="28" fill="var(--fill-0, #FB3F4A)" id="Current Day" r="28" />
        </svg>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] ml-[206px] mt-[28.5px] not-italic relative text-[24px] text-center text-nowrap text-white translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">8</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] ml-[266px] mt-[28.5px] not-italic relative text-[#666666] text-[24px] text-center text-nowrap translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">9</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] ml-[325.5px] mt-[28.5px] not-italic relative text-[#666666] text-[24px] text-center text-nowrap translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">10</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] ml-[387.5px] mt-[28.5px] not-italic relative text-[#666666] text-[24px] text-center text-nowrap translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] whitespace-pre">11</p>
      </div>
    </div>
  );
}

function Week2() {
  return (
    <div className="[grid-area:1_/_1] font-['Inter:Medium',sans-serif] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[5px] mt-[183px] not-italic place-items-start relative text-[#666666] text-[24px] text-center text-nowrap" data-name="Week / 03">
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[13.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">12</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[79.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">13</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[145px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">14</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[212.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">15</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[272.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">16</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[331px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">17</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[393.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">18</p>
      </div>
    </div>
  );
}

function Week3() {
  return (
    <div className="[grid-area:1_/_1] font-['Inter:Medium',sans-serif] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[5px] mt-[244px] not-italic place-items-start relative text-[#666666] text-[24px] text-center text-nowrap" data-name="Week / 04">
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[13.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">19</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[79.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">20</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[145.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">21</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[212px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">22</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[272.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">23</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[331.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">24</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[393px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">25</p>
      </div>
    </div>
  );
}

function Week4() {
  return (
    <div className="[grid-area:1_/_1] font-['Inter:Medium',sans-serif] font-medium grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[3px] mt-[305px] not-italic place-items-start relative text-[#666666] text-[24px] text-center text-nowrap" data-name="Week / 05">
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[15px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">26</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[81.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">27</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[147px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">28</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[214px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">29</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[274.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">30</p>
      </div>
      <div className="[grid-area:1_/_1] flex flex-col justify-center ml-[335.5px] mt-[14.5px] relative translate-x-[-50%] translate-y-[-50%]">
        <p className="leading-[normal] text-nowrap whitespace-pre">31</p>
      </div>
    </div>
  );
}

function WeekdaysWeeks() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Weekdays & Weeks">
      <Weekdays />
      <Week />
      <Week1 />
      <Week2 />
      <Week3 />
      <Week4 />
    </div>
  );
}

function Event() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[8px] items-start leading-[0] not-italic overflow-clip relative shrink-0 text-nowrap w-full" data-name="Event">
      <div className="flex flex-col justify-center relative shrink-0 text-[#666666] text-[16px]">
        <p className="leading-[normal] text-nowrap whitespace-pre">8 AM</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#333333] text-[24px]">
        <p className="leading-[normal] text-nowrap whitespace-pre">Breakfast</p>
      </div>
    </div>
  );
}

function Event1() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[8px] items-start leading-[0] not-italic overflow-clip relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-col justify-center relative shrink-0 text-[#666666] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">10 AM</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#333333] text-[24px] w-[416.627px]">
        <p className="leading-[normal]">Travel to venue</p>
      </div>
    </div>
  );
}

function Event2() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[8px] items-start leading-[0] not-italic overflow-clip relative shrink-0 w-full" data-name="Event">
      <div className="flex flex-col justify-center relative shrink-0 text-[#666666] text-[16px] text-nowrap">
        <p className="leading-[normal] whitespace-pre">10:30 AM</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#333333] text-[24px] w-[416.627px]">
        <p className="leading-[normal]">Ceremony</p>
      </div>
    </div>
  );
}

function CalendarEvents() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center overflow-clip relative shrink-0" data-name="Calendar + Events">
      <WeekdaysWeeks />
      <div className="h-0 relative shrink-0 w-[416.627px]" data-name="Divider">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 417 1">
            <line id="Divider" stroke="var(--stroke-0, #F7F7F7)" strokeLinecap="round" strokeLinejoin="bevel" x1="0.5" x2="416.127" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Event />
      <Event1 />
      <Event2 />
    </div>
  );
}

export default function CalendarExpandedLight() {
  return (
    <div className="bg-white relative rounded-[12px] size-full" data-name="Calendar Expanded (Light)">
      <div aria-hidden="true" className="absolute border border-[#ebebeb] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_4px_32px_0px_rgba(170,170,170,0.03)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[56px] items-start p-[72px] relative size-full">
          <MonthSelector />
          <CalendarEvents />
        </div>
      </div>
    </div>
  );
}