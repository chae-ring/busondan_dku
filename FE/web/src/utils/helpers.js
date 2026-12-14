export const API_BASE =
  import.meta.env.VITE_API_BASE || "https://api.busondan.org";

// 새벽 3시 전은 전날 운행으로 봅니다 (서버 기준과 동일)
export const getTodayLabel = () => {
  const now = new Date(Date.now() - 3 * 60 * 60 * 1000);
  return ["휴일", "월", "화", "수", "목", "금", "토"][now.getDay()];
};

// "HH:mm" -> 분. 자정 이후 운행은 하루의 끝으로 계산합니다
export const toServiceMinutes = (h, m) => (h < 3 ? h + 24 : h) * 60 + m;

export const getBusColor = (busName) => {
  switch (busName) {
    case "24":
    case "26-3":
    case "31-1":
    case "39-1":
      return "text-[#FFAA00]";
    case "720-3":
      return "text-[#42C00C]";
    case "102":
    case "1101":
    case "1101N":
    case "8100":
    case "7007-1":
    case "8100(예약)":
      return "text-[#FF2F2F]";
    case "셔틀버스":
      return "text-[#2373FF]";
    default:
      return "text-gray-800";
  }
};

export const directionMap = {
  up: {
    24: "단국대.평화의광장",
    "26-3": "단국대.치과병원",
    "31-1": "단국대.정문",
    "39-1": "단국대.치과병원",
    "720-3": "새봄초등학교",
    102: "단국대.치과병원",
    1101: "단국대.치과병원",
    "1101N": "단국대.치과병원",
    8100: "단국대.치과병원",
    "7007-1": "단국대.치과병원",
    "8100(예약)": "단국대.치과병원",
    셔틀버스: "캠퍼스 순환",
  },
  down: {
    24: "죽전역.신세계사우스시티",
    "26-3": "언동중학교",
    "31-1": "동백역3번출구",
    "39-1": "미금역.청솔마을.2001아울렛",
    "720-3": "새봄초등학교",
    102: "건대입구역1번출구",
    1101: "신분당선강남역(중)",
    "1101N": "신분당선강남역(중)",
    8100: "을지로입구역.광교",
    "8100(예약)": "을지로입구역.광교",
    "7007-1": "한국거래소",
    셔틀버스: "캠퍼스 순환",
  },
};

export const stationMap = {
  up: {
    228001028: "죽전역",
    228001737: "치과병원",
    228001979: "종합실험동",
  },
  down: {
    228001980: "평화의광장",
    228001981: "인문관",
    228001978: "정문",
  },
};
