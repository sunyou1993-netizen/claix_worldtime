// World Clock Application - Pure Vanilla JavaScript/TypeScript

export interface City {
  id: string;
  nameKo: string;
  nameEn: string;
  timezone: string;
  flag: string;
  countryKo: string;
}

export interface CityClockData {
  city: City;
  timeString: string;
  dateString: string;
  isNight: boolean;
  utcOffset: string;
}

// 1. Static City Database
const WORLD_CITIES: City[] = [
  { id: "seoul", nameKo: "서울", nameEn: "Seoul", timezone: "Asia/Seoul", flag: "🇰🇷", countryKo: "대한민국" },
  { id: "tokyo", nameKo: "도쿄", nameEn: "Tokyo", timezone: "Asia/Tokyo", flag: "🇯🇵", countryKo: "일본" },
  { id: "newyork", nameKo: "뉴욕", nameEn: "New York", timezone: "America/New_York", flag: "🇺🇸", countryKo: "미국" },
  { id: "london", nameKo: "런던", nameEn: "London", timezone: "Europe/London", flag: "🇬🇧", countryKo: "영국" },
  { id: "paris", nameKo: "파리", nameEn: "Paris", timezone: "Europe/Paris", flag: "🇫🇷", countryKo: "프랑스" },
  { id: "sydney", nameKo: "시드니", nameEn: "Sydney", timezone: "Australia/Sydney", flag: "🇦🇺", countryKo: "호주" },
  { id: "losangeles", nameKo: "로스앤젤레스", nameEn: "Los Angeles", timezone: "America/Los_Angeles", flag: "🇺🇸", countryKo: "미국" },
  { id: "vancouver", nameKo: "밴쿠버", nameEn: "Vancouver", timezone: "America/Vancouver", flag: "🇨🇦", countryKo: "캐나다" },
  { id: "singapore", nameKo: "싱가포르", nameEn: "Singapore", timezone: "Asia/Singapore", flag: "🇸🇬", countryKo: "싱가포르" },
  { id: "bangkok", nameKo: "방콕", nameEn: "Bangkok", timezone: "Asia/Bangkok", flag: "🇹🇭", countryKo: "태국" },
  { id: "rome", nameKo: "로마", nameEn: "Rome", timezone: "Europe/Rome", flag: "🇮🇹", countryKo: "이탈리아" },
  { id: "dubai", nameKo: "두바이", nameEn: "Dubai", timezone: "Asia/Dubai", flag: "🇦🇪", countryKo: "아랍에미리트" },
  { id: "beijing", nameKo: "베이징", nameEn: "Beijing", timezone: "Asia/Shanghai", flag: "🇨🇳", countryKo: "중국" },
  { id: "hongkong", nameKo: "홍콩", nameEn: "Hong Kong", timezone: "Asia/Hong_Kong", flag: "🇭🇰", countryKo: "홍콩" },
  { id: "taipei", nameKo: "타이베이", nameEn: "Taipei", timezone: "Asia/Taipei", flag: "🇹🇼", countryKo: "대만" },
  { id: "berlin", nameKo: "베를린", nameEn: "Berlin", timezone: "Europe/Berlin", flag: "🇩🇪", countryKo: "독일" },
  { id: "madrid", nameKo: "마드리드", nameEn: "Madrid", timezone: "Europe/Madrid", flag: "🇪🇸", countryKo: "스페인" },
  { id: "cairo", nameKo: "카이로", nameEn: "Cairo", timezone: "Africa/Cairo", flag: "🇪🇬", countryKo: "이집트" },
  { id: "istanbul", nameKo: "이스탄불", nameEn: "Istanbul", timezone: "Europe/Istanbul", flag: "🇹🇷", countryKo: "터키" },
  { id: "rekyavik", nameKo: "레이캬비크", nameEn: "Reykjavik", timezone: "Atlantic/Reykjavik", flag: "🇮🇸", countryKo: "아이슬란드" },
  { id: "honolulu", nameKo: "호놀룰루", nameEn: "Honolulu", timezone: "Pacific/Honolulu", flag: "🇺🇸", countryKo: "하와이(미국)" },
  { id: "newdelhi", nameKo: "뉴델리", nameEn: "New Delhi", timezone: "Asia/Kolkata", flag: "🇮🇳", countryKo: "인도" },
  { id: "saopaulo", nameKo: "상파울루", nameEn: "Sao Paulo", timezone: "America/Sao_Paulo", flag: "🇧🇷", countryKo: "브라질" },
  { id: "hochiminh", nameKo: "호치민", nameEn: "Ho Chi Minh", timezone: "Asia/Ho_Chi_Minh", flag: "🇻🇳", countryKo: "베트남" },
  { id: "zurich", nameKo: "취리히", nameEn: "Zurich", timezone: "Europe/Zurich", flag: "🇨🇭", countryKo: "스위스" },
  { id: "toronto", nameKo: "토론토", nameEn: "Toronto", timezone: "America/Toronto", flag: "🇨🇦", countryKo: "캐나다" },
  { id: "melbourne", nameKo: "멜버른", nameEn: "Melbourne", timezone: "Australia/Melbourne", flag: "🇦🇺", countryKo: "호주" },
  { id: "auckland", nameKo: "오클랜드", nameEn: "Auckland", timezone: "Pacific/Auckland", flag: "🇳🇿", countryKo: "뉴질랜드" },
  { id: "vienna", nameKo: "빈", nameEn: "Vienna", timezone: "Europe/Vienna", flag: "🇦🇹", countryKo: "오스트리아" },
  { id: "amsterdam", nameKo: "암스테르담", nameEn: "Amsterdam", timezone: "Europe/Amsterdam", flag: "🇳🇱", countryKo: "네덜란드" },
  { id: "stockholm", nameKo: "스톡홀름", nameEn: "Stockholm", timezone: "Europe/Stockholm", flag: "🇸🇪", countryKo: "스웨덴" },
  { id: "johannesburg", nameKo: "요하네스버그", nameEn: "Johannesburg", timezone: "Africa/Johannesburg", flag: "🇿🇦", countryKo: "남아프리카공화국" },
  { id: "vladivostok", nameKo: "블라디보스토크", nameEn: "Vladivostok", timezone: "Asia/Vladivostok", flag: "🇷🇺", countryKo: "러시아" },
  { id: "chicago", nameKo: "시카고", nameEn: "Chicago", timezone: "America/Chicago", flag: "🇺🇸", countryKo: "미국" },
  { id: "mexicocity", nameKo: "멕시코시티", nameEn: "Mexico City", timezone: "America/Mexico_City", flag: "🇲🇽", countryKo: "멕시코" },
  { id: "santiago", nameKo: "산티아고", nameEn: "Santiago", timezone: "America/Santiago", flag: "🇨🇱", countryKo: "칠레" },
  { id: "buenosaires", nameKo: "부엔오스아이레스", nameEn: "Buenos Aires", timezone: "America/Argentina/Buenos_Aires", flag: "🇦🇷", countryKo: "아르헨티나" },
  { id: "macau", nameKo: "마카오", nameEn: "Macau", timezone: "Asia/Macau", flag: "🇲🇴", countryKo: "마카오" },
  { id: "ulaanbaatar", nameKo: "울란바토르", nameEn: "Ulaanbaatar", timezone: "Asia/Ulaanbaatar", flag: "🇲🇳", countryKo: "몽골" },
  { id: "manila", nameKo: "마닐라", nameEn: "Manila", timezone: "Asia/Manila", flag: "🇵🇭", countryKo: "필리핀" },
  { id: "jakarta", nameKo: "자카르타", nameEn: "Jakarta", timezone: "Asia/Jakarta", flag: "🇮🇩", countryKo: "인도네시아" },
  { id: "kualalumpur", nameKo: "쿠알라룸푸르", nameEn: "Kuala Lumpur", timezone: "Asia/Kuala_Lumpur", flag: "🇲🇾", countryKo: "말레이시아" },
  { id: "athens", nameKo: "아테네", nameEn: "Athens", timezone: "Europe/Athens", flag: "🇬🇷", countryKo: "그리스" },
  { id: "helsinki", nameKo: "헬싱키", nameEn: "Helsinki", timezone: "Europe/Helsinki", flag: "🇫🇮", countryKo: "핀란드" },
  { id: "oslo", nameKo: "오슬로", nameEn: "Oslo", timezone: "Europe/Oslo", flag: "🇳🇴", countryKo: "노르웨이" },
  { id: "copenhagen", nameKo: "코펜하겐", nameEn: "Copenhagen", timezone: "Europe/Copenhagen", flag: "🇩🇰", countryKo: "덴마크" },
  { id: "lisbon", nameKo: "리스본", nameEn: "Lisbon", timezone: "Europe/Lisbon", flag: "🇵🇹", countryKo: "포르투갈" },
  { id: "dublin", nameKo: "더블린", nameEn: "Dublin", timezone: "Europe/Dublin", flag: "🇮🇪", countryKo: "아일랜드" },
  { id: "anchorage", nameKo: "앵커리지", nameEn: "Anchorage", timezone: "America/Anchorage", flag: "🇺🇸", countryKo: "알래스카(미국)" },
];

const DEFAULT_CITY_IDS = ["seoul", "newyork", "london", "tokyo", "paris", "sydney"];

// 2. Application Core State Variables
let activeCities: City[] = [];
let cityNotes: Record<string, string> = {};
let selectedCity: City | null = null;
let isFrameMode = true;

// 3. UI Element References
const toggleFrameBtn = document.getElementById("toggle_frame_btn") as HTMLButtonElement | null;
const phoneMockup = document.getElementById("phone_mockup") as HTMLDivElement | null;
const resetBtn = document.getElementById("reset_btn") as HTMLButtonElement | null;
const closeBtn = document.getElementById("close_btn") as HTMLButtonElement | null;
const searchForm = document.getElementById("search_form") as HTMLFormElement | null;
const searchInput = document.getElementById("search_input") as HTMLInputElement | null;
const suggestionsDropdown = document.getElementById("suggestions_dropdown") as HTMLDivElement | null;
const suggestionsBackdrop = document.getElementById("suggestions_backdrop") as HTMLDivElement | null;
const suggestionsList = document.getElementById("suggestions_list") as HTMLDivElement | null;
const clockGrid = document.getElementById("clock_grid") as HTMLDivElement | null;

// Modal elements
const modalBackdrop = document.getElementById("modal_backdrop") as HTMLDivElement | null;
const detailModal = document.getElementById("detail_modal") as HTMLDivElement | null;
const modalCloseHandle = document.getElementById("modal_close_handle") as HTMLDivElement | null;
const modalCloseBtn = document.getElementById("modal_close_btn") as HTMLButtonElement | null;
const modalFlag = document.getElementById("modal_flag") as HTMLSpanElement | null;
const modalCountryEn = document.getElementById("modal_country_en") as HTMLDivElement | null;
const modalTitle = document.getElementById("modal_title") as HTMLHeadingElement | null;
const modalDate = document.getElementById("modal_date") as HTMLSpanElement | null;
const modalUtcOffset = document.getElementById("modal_utc_offset") as HTMLSpanElement | null;
const modalTime = document.getElementById("modal_time") as HTMLHeadingElement | null;
const modalStatusBadge = document.getElementById("modal_status_badge") as HTMLSpanElement | null;
const modalTimelineBar = document.getElementById("modal_timeline_bar") as HTMLDivElement | null;
const modalMeetingBadge = document.getElementById("modal_meeting_badge") as HTMLDivElement | null;
const modalMeetingDesc = document.getElementById("modal_meeting_desc") as HTMLParagraphElement | null;
const modalTimeDiffBadge = document.getElementById("modal_time_diff_badge") as HTMLSpanElement | null;
const modalSeoulTime = document.getElementById("modal_seoul_time") as HTMLSpanElement | null;
const modalTargetLabel = document.getElementById("modal_target_label") as HTMLSpanElement | null;
const modalTargetTime = document.getElementById("modal_target_time") as HTMLSpanElement | null;
const modalNotepad = document.getElementById("modal_notepad") as HTMLTextAreaElement | null;
const modalNotepadSaveBtn = document.getElementById("modal_notepad_save_btn") as HTMLButtonElement | null;

// Toast elements
const toastReset = document.getElementById("toast_reset") as HTMLDivElement | null;
const toastExit = document.getElementById("toast_exit") as HTMLDivElement | null;

// 4. Initialize States from LocalStorage
function initApp() {
  // Load Clocks
  const savedClocks = localStorage.getItem("world_time_active_cities");
  if (savedClocks) {
    try {
      activeCities = JSON.parse(savedClocks);
    } catch (e) {
      activeCities = WORLD_CITIES.filter(c => DEFAULT_CITY_IDS.includes(c.id));
    }
  } else {
    activeCities = WORLD_CITIES.filter(c => DEFAULT_CITY_IDS.includes(c.id));
  }

  // Load Notes
  const savedNotes = localStorage.getItem("world_time_city_notes");
  if (savedNotes) {
    try {
      cityNotes = JSON.parse(savedNotes);
    } catch (e) {
      cityNotes = {};
    }
  }

  // Render & Attach Initial Tick
  renderGrid();
  updateClocks();
  setInterval(updateClocks, 1000);

  // Setup Event Listeners
  setupEventListeners();
}

// 5. Time Formatting Helper Functions
function getRawUtcOffset(timezone: string, baseTime: Date): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      timeZoneName: "longOffset",
    });
    const parts = formatter.formatToParts(baseTime);
    const offsetPart = parts.find(p => p.type === "timeZoneName");
    if (offsetPart) {
      const val = offsetPart.value; // e.g. "GMT+09:00"
      if (val === "GMT") return "UTC+0";
      let offset = val.replace("GMT", "UTC");
      offset = offset.replace(":00", "");
      offset = offset.replace(/([+-])0/, "$1");
      return offset;
    }
  } catch (e) {
    // Fallback
  }
  return "UTC+0";
}

function getCityClockData(city: City, baseTime: Date): CityClockData {
  try {
    const formatterTime = new Intl.DateTimeFormat("en-US", {
      timeZone: city.timezone,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const formatterDate = new Intl.DateTimeFormat("ko-KR", {
      timeZone: city.timezone,
      month: "long",
      day: "numeric",
      weekday: "short",
    });

    const timeString = formatterTime.format(baseTime);
    const dateString = formatterDate.format(baseTime);

    const parts = formatterTime.formatToParts(baseTime);
    const hourVal = parseInt(parts.find(p => p.type === "hour")?.value || "12", 10);
    
    const isNight = hourVal >= 18 || hourVal < 6;
    const utcOffset = getRawUtcOffset(city.timezone, baseTime);

    return {
      city,
      timeString,
      dateString,
      isNight,
      utcOffset
    };
  } catch (err) {
    return {
      city,
      timeString: "00:00:00",
      dateString: "1월 1일 (월)",
      isNight: false,
      utcOffset: "UTC+0"
    };
  }
}

function getMeetingStatus(timeString: string) {
  const hour = parseInt(timeString.split(":")[0], 10);
  if (hour >= 9 && hour < 18) {
    return {
      label: "연락 가능 (Working Hours)",
      colorClass: "text-emerald-700 bg-emerald-50 border-emerald-200",
      desc: "업무 및 보이스톡 하기에 가장 알맞은 시간대입니다!"
    };
  } else if (hour >= 18 && hour < 22) {
    return {
      label: "늦은 저녁 (After Hours)",
      colorClass: "text-amber-700 bg-amber-50 border-amber-200",
      desc: "이미 업무 시간은 끝났으나 개인 연락은 대안이 가능합니다."
    };
  } else if (hour >= 22 || hour < 6) {
    return {
      label: "잠자는 시간 (Sleep / Night)",
      colorClass: "text-rose-700 bg-rose-50 border-rose-200",
      desc: "상대방이 수면 중일 확률이 매우 높은 야간 시간입니다. 긴급 상황이 아니면 메신저 조정을 추천드려요."
    };
  } else {
    return {
      label: "이른 아침 (Early Morning)",
      colorClass: "text-sky-700 bg-sky-50 border-sky-200",
      desc: "하루를 시작하는 조기 시간대입니다."
    };
  }
}

// 6. Rendering Actions
function renderGrid() {
  if (!clockGrid) return;
  
  clockGrid.innerHTML = "";
  const baseTime = new Date();

  // Loop of active clocks
  activeCities.forEach((city) => {
    const data = getCityClockData(city, baseTime);
    const card = document.createElement("div");
    card.className = `relative cursor-pointer rounded-[28px] p-6 border border-blue-50/80 bg-white text-[#1F2E45] shadow-[0_4px_24px_rgba(0,108,255,0.03)] transition-all duration-300 flex flex-col justify-between h-full min-h-0 overflow-hidden select-none transform hover:-translate-y-1 hover:scale-101 active:scale-99`;
    card.setAttribute("data-city-id", city.id);

    // Card Content with proper tags, font sizes (Double font sizes)
    card.innerHTML = `
      <!-- Top-left Status Indicator -->
      <div class="flex items-center justify-between w-full flex-none mb-1">
        <div class="text-[22px] font-bold px-4 py-1.5 rounded-full flex items-center gap-2 border select-none ${
          data.isNight
            ? "bg-indigo-50/80 text-indigo-600 border-indigo-100/50"
            : "bg-amber-50/80 text-amber-700 border-amber-100/50"
        }">
          ${data.isNight 
            ? `<svg class="w-7 h-7 fill-indigo-400 stroke-none" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg><span>밤</span>`
            : `<svg class="w-7 h-7 text-amber-500 fill-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg><span>낮</span>`
          }
        </div>
      </div>

      <!-- Flag and City (Double sized) -->
      <div class="flex-1 flex flex-col justify-start mt-2 relative z-10 select-none">
        <div class="flex items-center gap-3 mb-2">
          <h3 class="text-[39px] md:text-[42px] font-black tracking-tight leading-none text-[#1F2E45] flex items-center gap-3">
            <span class="text-[44px] leading-none filter drop-shadow-xs select-none">${city.flag}</span>
            <span>${city.nameKo}</span>
          </h3>
        </div>
        
        <!-- Live Clock -->
        <div class="time-string text-[68px] md:text-[74px] font-semibold font-mono tracking-tight leading-none my-2 transition-all text-[#157FC1]">
          ${data.timeString}
        </div>
      </div>

      <!-- Date and timezone offsets -->
      <div class="flex flex-col gap-1 pt-2 flex-none text-[20px] relative z-10">
        <span class="font-semibold date-string text-slate-500">
          ${data.dateString}
        </span>
        <span class="font-bold tracking-wider text-slate-400">
          ${data.utcOffset}
        </span>
      </div>

      <!-- Delete Button (Top-Right of card, visible cleanly) -->
      <button
        class="delete-btn absolute top-4 right-4 p-2 rounded-full transition duration-150 z-20 pointer-events-auto cursor-pointer bg-slate-100/40 hover:bg-slate-200/65 text-slate-300 hover:text-slate-500"
        title="도시 제거"
        data-city-id="${city.id}"
      >
        <svg class="w-7 h-7 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;

    // Click handler for card details (excluding deletion click)
    card.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.closest(".delete-btn")) return;
      openDetailModal(city);
    });

    // Delete event listener
    const delBtn = card.querySelector(".delete-btn");
    delBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      removeCity(city.id);
    });

    clockGrid.appendChild(card);
  });

  // Render dashed placeholders for remaining vacant slots (up to 6)
  const vacantSlots = Math.max(0, 6 - activeCities.length);
  for (let i = 0; i < vacantSlots; i++) {
    const slot = document.createElement("div");
    slot.className = "border border-dashed border-slate-300/80 rounded-[28px] p-5 flex flex-col items-center justify-center text-center h-full min-h-0 cursor-pointer hover:border-[#006CFF] hover:bg-white/40 transition duration-200 select-none";
    slot.innerHTML = `
      <div class="p-3 bg-white text-slate-400 hover:text-[#006CFF] rounded-full shadow-xs transition duration-200 mb-2">
        <svg class="w-8 h-8 font-bold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      </div>
      <span class="text-[20px] text-slate-400 font-bold">도시 추가</span>
    `;
    slot.addEventListener("click", () => {
      if (searchInput) {
        searchInput.focus();
        showSuggestions();
      }
    });
    clockGrid.appendChild(slot);
  }
}

// 7. Tick Update Function (Performant timer updates text without complete redraw)
function updateClocks() {
  const baseTime = new Date();
  
  // 1. Update grid cards
  activeCities.forEach((city) => {
    const card = document.querySelector(`[data-city-id="${city.id}"]`);
    if (card) {
      const data = getCityClockData(city, baseTime);
      const timeStrEl = card.querySelector(".time-string");
      const dateStrEl = card.querySelector(".date-string");
      
      if (timeStrEl) timeStrEl.textContent = data.timeString;
      if (dateStrEl) dateStrEl.textContent = data.dateString;
    }
  });

  // 2. Update detail modal (if active & matches selected)
  if (selectedCity) {
    const data = getCityClockData(selectedCity, baseTime);
    if (modalTime) modalTime.textContent = data.timeString;
    if (modalDate) modalDate.textContent = data.dateString;
    if (modalSeoulTime) modalSeoulTime.textContent = getCityClockData(WORLD_CITIES[0], baseTime).timeString;
    if (modalTargetTime) modalTargetTime.textContent = data.timeString;
  }
}

// 8. Autocomplete Suggestions Engine
function showSuggestions() {
  if (!suggestionsDropdown || !suggestionsBackdrop || !searchInput) return;

  const query = searchInput.value.trim().toLowerCase();
  if (query === "") {
    hideSuggestions();
    return;
  }

  // Filter recommendations matching names/countries and exclude selected ones
  const filtered = WORLD_CITIES.filter((city) => {
    const koMatch = city.nameKo.toLowerCase().includes(query);
    const enMatch = city.nameEn.toLowerCase().includes(query);
    const countryMatch = city.countryKo.toLowerCase().includes(query);
    return koMatch || enMatch || countryMatch;
  }).filter((city) => !activeCities.some(active => active.id === city.id))
    .slice(0, 5); // Max 5 suggestions

  if (filtered.length === 0) {
    hideSuggestions();
    return;
  }

  if (suggestionsList) {
    suggestionsList.innerHTML = "";
    filtered.forEach((city) => {
      const li = document.createElement("li");
      li.className = "w-full";
      li.innerHTML = `
        <button
          type="button"
          class="w-full text-left px-3.5 py-2 hover:bg-blue-50/50 flex items-center justify-between transition-colors duration-150 cursor-pointer"
        >
          <div class="flex items-center gap-2.5">
            <span class="text-lg leading-none">${city.flag}</span>
            <div>
              <div class="text-xs font-bold text-slate-800 leading-none">${city.flag} ${city.nameKo}</div>
              <div class="text-[10px] text-slate-400 font-semibold mt-1">${city.nameEn} · ${city.countryKo}</div>
            </div>
          </div>
          <div class="text-[10px] text-[#006CFF] bg-[#006CFF]/5 px-2 py-0.5 rounded-lg font-bold flex items-center gap-0.5">
            추가 <svg class="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </div>
        </button>
      `;

      // Attach click to suggestions list item to add city
      li.querySelector("button")?.addEventListener("click", () => {
        addCity(city);
        hideSuggestions();
      });

      suggestionsList.appendChild(li);
    });
  }

  suggestionsDropdown.classList.remove("hidden");
  suggestionsBackdrop.classList.remove("hidden");
}

function hideSuggestions() {
  if (suggestionsDropdown) suggestionsDropdown.classList.add("hidden");
  if (suggestionsBackdrop) suggestionsBackdrop.classList.add("hidden");
}

// 9. Core Actions
function addCity(city: City) {
  if (activeCities.some(c => c.id === city.id)) return;

  if (activeCities.length >= 6) {
    // Replace 6th element
    activeCities[5] = city;
  } else {
    activeCities.push(city);
  }

  localStorage.setItem("world_time_active_cities", JSON.stringify(activeCities));
  if (searchInput) searchInput.value = "";
  renderGrid();
  updateClocks();
}

function removeCity(cityId: string) {
  activeCities = activeCities.filter(c => c.id !== cityId);
  localStorage.setItem("world_time_active_cities", JSON.stringify(activeCities));
  renderGrid();
}

function resetToDefault() {
  activeCities = WORLD_CITIES.filter(c => DEFAULT_CITY_IDS.includes(c.id));
  localStorage.setItem("world_time_active_cities", JSON.stringify(activeCities));
  renderGrid();
  updateClocks();
  showToast(toastReset);
}

function showToast(toastEl: HTMLDivElement | null) {
  if (!toastEl) return;
  
  toastEl.classList.remove("hidden");
  setTimeout(() => {
    toastEl.classList.remove("opacity-0", "translate-y-10");
    toastEl.classList.add("opacity-100", "translate-y-0");
  }, 10);

  // Auto vanish after 2.5 seconds
  setTimeout(() => {
    toastEl.classList.remove("opacity-100", "translate-y-0");
    toastEl.classList.add("opacity-0", "translate-y-10");
    setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 300);
  }, 2500);
}

// 10. Drawer Modal Manipulation
function openDetailModal(city: City) {
  selectedCity = city;
  const baseTime = new Date();
  const data = getCityClockData(city, baseTime);

  // 1. Title details
  if (modalFlag) modalFlag.textContent = "";
  if (modalCountryEn) modalCountryEn.textContent = `${city.nameEn} · ${city.countryKo}`;
  if (modalTitle) modalTitle.textContent = `${city.flag} ${city.nameKo}`;

  // 2. Formatting details & timeline
  if (modalDate) modalDate.textContent = data.dateString;
  if (modalUtcOffset) modalUtcOffset.textContent = data.utcOffset;
  if (modalTime) modalTime.textContent = data.timeString;

  // Render dark/light visual panel matching state
  const modalTimeCard = document.getElementById("modal_time_card");
  if (modalTimeCard) {
    if (data.isNight) {
      modalTimeCard.className = "p-6 md:p-8 rounded-[28px] mb-6 bg-white border border-blue-50/80 shadow-[0_4px_24px_rgba(0,108,255,0.03)] flex flex-col gap-6 relative text-slate-800";
      if (modalStatusBadge) {
        modalStatusBadge.innerHTML = `<svg class="w-7 h-7 fill-indigo-400 stroke-none" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg><span>밤</span>`;
        modalStatusBadge.className = "text-[22px] font-bold px-4 py-1.5 rounded-full flex items-center gap-2 border select-none bg-indigo-50/80 text-indigo-600 border-indigo-100/50";
      }
      if (modalTimelineBar) {
        modalTimelineBar.className = "h-full rounded-full bg-indigo-400 transition-all duration-1000";
        modalTimelineBar.style.width = "35%";
      }
    } else {
      modalTimeCard.className = "p-6 md:p-8 rounded-[28px] mb-6 bg-white border border-blue-50/80 shadow-[0_4px_24px_rgba(0,108,255,0.03)] flex flex-col gap-6 relative text-slate-800";
      if (modalStatusBadge) {
        modalStatusBadge.innerHTML = `<svg class="w-7 h-7 text-amber-500 fill-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg><span>낮</span>`;
        modalStatusBadge.className = "text-[22px] font-bold px-4 py-1.5 rounded-full flex items-center gap-2 border select-none bg-amber-50/80 text-amber-700 border-amber-100/50";
      }
      if (modalTimelineBar) {
        modalTimelineBar.className = "h-full rounded-full bg-amber-400 transition-all duration-1000";
        modalTimelineBar.style.width = "80%";
      }
    }
  }

  // 3. Business suitability planner
  const meeting = getMeetingStatus(data.timeString);
  if (modalMeetingBadge) {
    modalMeetingBadge.className = `px-4 py-2.5 border rounded-xl text-[22px] font-bold text-center ${meeting.colorClass}`;
    modalMeetingBadge.textContent = meeting.label;
  }
  if (modalMeetingDesc) {
    modalMeetingDesc.textContent = meeting.desc;
  }

  // 4. Comparison calculations
  const seoulClock = getCityClockData(WORLD_CITIES[0], baseTime);
  const seoulHour = parseInt(seoulClock.timeString.split(":")[0], 10);
  const targetHour = parseInt(data.timeString.split(":")[0], 10);
  const diffHours = targetHour - seoulHour;
  
  if (modalTimeDiffBadge) {
    if (diffHours === 0) {
      modalTimeDiffBadge.textContent = "시차 없음";
    } else {
      modalTimeDiffBadge.textContent = `${diffHours > 0 ? "한국보다 +" : "한국보다 "}${diffHours}시간`;
    }
  }
  if (modalSeoulTime) modalSeoulTime.textContent = seoulClock.timeString;
  if (modalTargetLabel) modalTargetLabel.textContent = `${city.flag} ${city.nameKo}`;
  if (modalTargetTime) modalTargetTime.textContent = data.timeString;

  // 5. Notepad initialization from state matching notes
  if (modalNotepad) {
    modalNotepad.value = cityNotes[city.id] || "";
  }

  // Display sliding animations
  if (modalBackdrop) {
    modalBackdrop.classList.remove("hidden");
    setTimeout(() => {
      modalBackdrop.classList.remove("opacity-0");
      modalBackdrop.classList.add("opacity-100");
    }, 10);
  }
  if (detailModal) {
    detailModal.classList.remove("hidden");
    setTimeout(() => {
      detailModal.classList.remove("translate-y-full");
      detailModal.classList.add("translate-y-0");
    }, 10);
  }
}

function closeDetailModal() {
  if (modalBackdrop) {
    modalBackdrop.classList.remove("opacity-100");
    modalBackdrop.classList.add("opacity-0");
    setTimeout(() => {
      modalBackdrop.classList.add("hidden");
    }, 300);
  }
  if (detailModal) {
    detailModal.classList.remove("translate-y-0");
    detailModal.classList.add("translate-y-full");
    setTimeout(() => {
      detailModal.classList.add("hidden");
    }, 300);
  }
  selectedCity = null;
}

function saveNote() {
  if (!selectedCity) return;
  const val = modalNotepad ? modalNotepad.value : "";
  cityNotes[selectedCity.id] = val;
  localStorage.setItem("world_time_city_notes", JSON.stringify(cityNotes));
}

// 11. Event Registration Flow
function setupEventListeners() {
  // Mockup resolution framework toggles
  if (toggleFrameBtn) {
    toggleFrameBtn.addEventListener("click", () => {
      isFrameMode = !isFrameMode;
      if (isFrameMode) {
        phoneMockup?.classList.add("h-screen", "w-full", "md:w-auto", "md:aspect-[9/16]", "max-h-screen", "max-w-full", "rounded-none", "shadow-none", "border-none");
        phoneMockup?.classList.remove("w-full", "h-screen");
        toggleFrameBtn.textContent = "전체 화면으로 보기";
      } else {
        phoneMockup?.classList.remove("md:w-auto", "md:aspect-[9/16]", "rounded-none", "shadow-none", "border-none");
        phoneMockup?.classList.add("w-full", "h-screen");
        toggleFrameBtn.textContent = "키오스크 프레임 씌우기";
      }
    });
  }

  // Clean Resets
  if (resetBtn) {
    resetBtn.addEventListener("click", resetToDefault);
  }

  // Toasts
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      showToast(toastExit);
    });
  }

  // Form search engines
  if (searchInput) {
    searchInput.addEventListener("input", showSuggestions);
    searchInput.addEventListener("focus", showSuggestions);
  }

  if (suggestionsBackdrop) {
    suggestionsBackdrop.addEventListener("click", hideSuggestions);
  }

  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!searchInput) return;
      const query = searchInput.value.trim().toLowerCase();
      if (query === "") return;

      const matchedCity = WORLD_CITIES.find(city => 
        city.nameKo.toLowerCase() === query || 
        city.nameEn.toLowerCase() === query
      ) || WORLD_CITIES.find(city => 
        city.nameKo.toLowerCase().includes(query) || 
        city.nameEn.toLowerCase().includes(query)
      );

      if (matchedCity) {
        addCity(matchedCity);
        hideSuggestions();
      }
    });
  }

  // Modal Closures
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeDetailModal);
  if (modalCloseHandle) modalCloseHandle.addEventListener("click", closeDetailModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeDetailModal);

  // Autosave notes on key input inside textbox
  if (modalNotepad) {
    modalNotepad.addEventListener("input", saveNote);
  }

  // Explicit confirmation notes save button
  if (modalNotepadSaveBtn) {
    modalNotepadSaveBtn.addEventListener("click", () => {
      saveNote();
      closeDetailModal();
    });
  }
}

// 12. Load Trigger
document.addEventListener("DOMContentLoaded", initApp);
// Also self trigger as a module fallback in Vite
if (document.readyState === "complete" || document.readyState === "interactive") {
  initApp();
}
