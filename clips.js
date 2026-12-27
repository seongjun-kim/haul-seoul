// 영상 속 추천템.
// 제목·채널은 유튜브가 공개하는 값(oEmbed), 상품과 시간 표시(t, 초)는 각 영상의 설명란에 적힌 것만 넣었다(2026-12-27 열람).
// 설명란에 없는 상품은 넣지 않는다. 영상은 이 사이트에 담지 않고 유튜브로 연결만 한다.
window.OY_CLIPS = [
  { id: "K9C7gN3L3yg", lang: "en", title: "🤔what are Koreans ACTUALLY buying & repurchasing at OliveYoung?! #1 of each category! 🔥", ch: "EuniUnni",
    items: [{ pid: "A000001005206" }, { pid: "A000001005354" }, { pid: "A000001005254" }] },
  { id: "UzVE99iFPDs", lang: "ja", title: "【韓国ベストコスメ2026】韓国人がいちばん買った14個と、本当にリピートされた名品", ch: "ソウル美容らぼ",
    items: [{ pid: "A000001005206" }, { pid: "A000001005256" }, { pid: "A000000258291" }, { pid: "A000001005254", t: 1453 }] },
  { id: "gF94CTH2Zyc", lang: "zh-Hant", title: "2025 韓國OliveYoung必買清單❕｜爆買30樣使用心得🛍️｜人氣面膜&棉片推薦、韓系彩妝清單｜YJ", ch: "Yajan",
    items: [{ pid: "A000000223414", t: 47 }, { pid: "A000000258291", t: 563 }, { pid: "A000001005206", t: 672 }, { pid: "A000001005256", t: 1366 }] }
];
// 손님이 넣은 영상의 제목·설명에서 상품을 찾는 낱말. 브랜드와 상품을 함께 적은 줄만 맞는 것으로 본다.
window.OY_KW = [
  ["A000001005354", /(round ?lab|라운드랩|ラウンドラボ).{0,40}(dokdo|독도|獨島|独島|独岛|ドクト).{0,30}(toner|토너|トナー|化妝水|化妆水)/i],
  ["A000001005206", /(round ?lab|라운드랩|ラウンドラボ).{0,40}(birch|자작나무|白樺|白桦).{0,40}(sun|선크림|선 크림|日焼け|防曬|防晒)/i],
  ["A000000258291", /(torriden|토리든|トリデン).{0,40}(dive.?in|다이브인|ダイブイン|玻尿酸).{0,40}(serum|세럼|セラム|精華|精华)(?!.{0,6}(mask|噴霧|喷雾))/i],
  ["A000001004193", /(clio|클리오|クリオ).{0,40}(kill ?cover|킬 ?커버|キルカバー).{0,40}(cushion|쿠션|クッション|氣墊|气垫)/i],
  ["A000001005254", /(biodance|바이오던스|バイオダンス).{0,40}(deep ?mask|딥 ?마스크|ディープ ?マスク)/i],
  ["A000001005256", /(rom&nd|romand|롬앤|ロムアンド).{0,40}(juicy lasting|쥬시 ?래스팅|ジューシーラスティング|果汁唇釉)/i],
  ["A000000223414", /(mediheal|메디힐|メディヒール).{0,40}(essential mask|에센셜 ?마스크|エッセンシャルマスク|精華面膜|精华面膜)/i],
  ["A000000177758", /(numbuzin|넘버즈인|ナンバーズイン).{0,40}(no\.? ?1|1번|1番|1號|1号).{0,40}(pad|패드|パッド|棉片)/i]
];

// 나라별 유튜브 검색 조건: [나라, 언어, 검색어]. .github/scripts/collect-feeds.mjs 가 8시간마다 이 조건으로 찾아 feeds/<나라>.json 을 새로 쓴다.
// 목록에 없는 나라는 화면 언어가 같은 첫 줄을 쓴다(영어는 US, 스페인어는 ES 순).
window.OY_FEEDS = [
  ["JP", "ja", "オリーブヤング 購入品"], ["CN", "zh-Hans", "韩国 Olive Young 必买"], ["TW", "zh-Hant", "Olive Young 必買"], ["HK", "zh-Hant", "Olive Young 必買"],
  ["US", "en", "Olive Young haul"], ["TH", "th", "Olive Young เกาหลี"], ["VN", "vi", "mua sắm Olive Young Hàn Quốc"], ["PH", "en", "Olive Young haul"],
  ["ID", "id", "belanja skincare di Olive Young Korea"], ["MY", "ms", "beli skincare di Olive Young Korea"], ["SG", "en", "Olive Young haul"], ["RU", "ru", "корейская косметика Olive Young"],
  ["MN", "mn", "Солонгос гоо сайхан Olive Young"], ["AU", "en", "Olive Young haul"], ["CA", "en", "Olive Young haul"], ["GB", "en", "Olive Young haul"],
  ["IN", "en", "Olive Young haul"], ["DE", "de", "koreanische Kosmetik Olive Young"], ["FR", "fr", "cosmétiques coréens Olive Young"], ["IT", "it", "cosmetici coreani Olive Young"],
  ["ES", "es", "compras en Olive Young Corea"], ["MX", "es", "compras en Olive Young Corea"], ["BR", "pt", "compras na Olive Young Coreia"], ["SA", "ar", "مشترياتي من كوريا Olive Young"],
  ["AE", "ar", "مشترياتي من كوريا Olive Young"], ["KR", "ko", "올리브영 추천템"]
];
