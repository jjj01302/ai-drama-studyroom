// 영상 목록은 이 파일 하나만 고치면 됩니다.
// 영상이 올라오면 그 편의 video 에 유튜브 주소를 넣으세요. (summary: 요약, sources: [["자료 이름","https://..."]])
var CHANNEL = "https://www.youtube.com/@WaitDoc";

var SERIES = [
  { id: "mystery", name: "웨잇닥 미스터리 기록실", desc: "버뮤다에서 외계인까지, 기록부터 확인합니다." },
  { id: "tip",     name: "우기의 제보",           desc: "우기가 물어 온 수상한 이야기의 진짜 정체." },
  { id: "fake",    name: "역사를 속인 가짜 사건",   desc: "모두가 믿었던 가짜는 어떻게 들통났을까." },
  { id: "science", name: "오늘의 과학 이야기",      desc: "궁금증 하나를 짧게 풉니다. (쇼츠)" }
];

// 같은 시리즈 안에서는 적힌 순서가 곧 1편, 2편 순서입니다. related: 이어지는 주제
var EPISODES = [
  { id: "bermuda-1", series: "mystery", title: "버뮤다 1편 「하늘」", img: "ep1.webp",
    q: "1945년 12월, 훈련을 나간 해군기 다섯 대가 돌아오지 않았습니다. 어디로 갔고, 왜 못 찾았을까요?",
    tags: "버뮤다 삼각지대 비행기 하늘 바다 실종 해군", related: ["bermuda-2", "ufo-files"], video: "", summary: "", sources: [] },
  { id: "bermuda-2", series: "mystery", title: "버뮤다 2편 「바다, 그리고 삼각형을 그린 사람」", img: "ep2.webp",
    q: "“아빠! 삼각형도 감옥 가?” 배 실종 사건의 알리바이를 최근부터 거꾸로 따라갑니다.",
    tags: "버뮤다 삼각지대 바다 배 선박 실종 나침반", related: ["titanic", "ufo-files"], video: "", summary: "", sources: [] },
  { id: "ufo-files", series: "mystery", title: "UFO 파일: 외계인은 나왔나", img: "ufo.webp",
    q: "미국이 공개한 UFO 파일, 그 안에 외계인은 있었을까요?",
    tags: "UFO 외계인 우주 하늘 NASA 비행체", related: ["roswell", "mars-broadcast"], video: "", summary: "", sources: [] },
  { id: "roswell", series: "mystery", title: "로즈웰", img: "roswell.webp",
    q: "1947년 로즈웰에 떨어진 것은 무엇이었을까요?",
    tags: "로즈웰 UFO 외계인 우주 추락", related: ["area-51", "mars-broadcast"], video: "", summary: "", sources: [] },
  { id: "area-51", series: "mystery", title: "51구역", img: "area51.webp",
    q: "사막 속 비밀 기지 51구역에서는 무슨 일이 있었을까요?",
    tags: "51구역 외계인 UFO 비행기 기지 사막", related: ["ufo-files", "mars-broadcast"], video: "", summary: "", sources: [] },
  { id: "mars-broadcast", series: "tip", title: "1938 화성인 방송 대소동", img: "mars.webp",
    q: "“라디오만 틀었는데 온 나라가 도망갔대!” 정말 그랬을까요?",
    tags: "화성 화성인 외계인 우주 라디오 방송", related: ["ufo-files", "roswell"], video: "", summary: "", sources: [] },
  { id: "titanic", series: "tip", title: "타이타닉 바꿔치기설", img: "titanic.webp",
    q: "“가라앉은 배가 타이타닉이 아니래!” 떠도는 주장을 기록과 맞춰 봅니다.",
    tags: "타이타닉 바다 배 선박 침몰", related: ["bermuda-2", "piltdown"], video: "", summary: "", sources: [] },
  { id: "piltdown", series: "fake", title: "필트다운인", img: "piltdown.webp",
    q: "학자들까지 오랫동안 속인 ‘인류의 조상’ 화석. 어떻게 속였고 어떻게 들켰을까요?",
    tags: "필트다운 화석 인류 조상 가짜 위조 과학 역사", related: ["mars-broadcast", "titanic"], video: "", summary: "", sources: [] }
];
