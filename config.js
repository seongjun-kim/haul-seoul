// 기록 저장소 설정. backend 가 null 이면 아무것도 보내지 않고, 나라 확인과 설문 화면도 띄우지 않는다.
// Firestore:  { type: "firestore", projectId: "...", apiKey: "..." }
// Supabase:   { type: "supabase", url: "https://xxxx.supabase.co", anonKey: "..." }
// 두 값 모두 브라우저에 공개되는 값이다. 쓰기만 허용하는 규칙은 backend/ 폴더에 있다.
window.HAUL_CONFIG = {
  // 유튜브 데이터 API 키. 이 사이트 주소와 유튜브 데이터 API 에만 쓰이도록 제한돼 있다(브라우저 키라 공개돼도 된다)
  youtubeKey: "AIzaSyBYtpst0DdHLPpHdbQAT3xzHjjNVHJr5RU",
  backend: { type: "firestore", projectId: "haul-seoul-2tqiy", apiKey: "AIzaSyDTmEuhK3JTfOvmE9ClwyGhSYEo8J7-Aqc" }
};
