// 기록 저장소 설정. backend 가 null 이면 아무것도 보내지 않고, 나라 확인과 설문 화면도 띄우지 않는다.
// Firestore:  { type: "firestore", projectId: "..." }   키 없이 쓰기만 한다(읽기는 규칙으로 막혀 있다)
// Supabase:   { type: "supabase", url: "https://xxxx.supabase.co", anonKey: "..." }
// 이 파일과 저장소에는 키를 두지 않는다. 유튜브 키는 수집 작업의 환경 변수(YOUTUBE_KEY)로만 넣는다.
window.HAUL_CONFIG = {
  backend: { type: "firestore", projectId: "haul-seoul-2tqiy" }
};
