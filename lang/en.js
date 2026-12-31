// 기준 언어팩(영어). 다른 언어는 이 파일의 키와 {자리표시}를 그대로 따른다.
// 주석은 번역자를 위한 맥락이다. 값만 번역한다.
I18N.add("en", {
  // 공통
  "a.back": "Back",                                 // 접근성 라벨
  "a.settings": "Settings",
  "yes": "Yes",
  "no": "No",

  // 홈
  "home.here": "You're here · {floors} · {crowd}% busy now",   // 지금 있는 매장. {floors}는 "1F–3F" 같은 표기
  "home.scan": "Scan a product",                    // 큰 버튼. 바코드를 찍는다
  "home.search": "Brand or product name",// 검색창 안내. 영어 이름으로만 찾을 수 있다
  "home.stores": "Less busy store",                 // 버튼. 덜 붐비는 가까운 매장
  "home.stores.sub": "Nearby, with stock",
  "home.pay": "Payment",                            // 행 제목. 옆에 카드·간편결제 이름이 나온다
  "home.tax": "Tax refund",                         // 행 제목
  "home.tax.link": "Instant refund at the register",
  "tax.toast": "Instant tax refund at the register for receipts from ₩15,000 to under ₩1,000,000. Bring your passport.",
  "sv.card": "How did your shopping go?",             // 홈의 설문 진입 카드
  "sv.card.sub": "3 quick questions",

  // 스캔
  "title.scan": "Scan",
  "scan.hint": "Point your camera at the product barcode or shelf label",
  "scan.found": "Barcode found",

  // 재고 표기
  "stock.out": "Sold out",
  "stock.left": "{n} left",                         // 남은 수량 1~3개
  "stock.few": "In stock · 8 or fewer",
  "stock.many": "In stock · 9+",
  "stock.in": "In stock",
  "walk": "{min} min walk · {crowd}% busy",         // 다른 매장까지 걸어서 걸리는 시간과 붐빔
  "walk.only": "{min} min walk",
  "busy": "{crowd}% busy",
  "here": "You're here",

  // 상품
  "shades.here": "Shades in this store",            // 쿠션 파운데이션의 호수(색상)별 재고
  "shade.out": "{shade} sold out here",
  "shade.ok": "{shade} on the shelf",
  "shade.at": "{shade} at {store}",                 // 다른 매장에 그 호수가 있음
  "find.title": "Find it in this store",
  "find.none": "Not sold at this store",
  "kr.title": "Korean formula",                     // 한국 판매용 처방이라 해외판과 성분이 다를 수 있음
  "flag.fragrance": "Contains fragrance",
  "flag.fragrance.no": "Fragrance-free",
  "flag.alcohol": "Contains alcohol",
  "flag.alcohol.no": "Alcohol-free",
  "flag.oil": "Contains essential oils",
  "flag.oil.no": "No essential oils",
  "flag.vegan": "Vegan",
  "flag.allskin": "All skin types",
  "rating": "{n} reviews in Korea",                 // "4.8 / 5 · 41,675 reviews in Korea" 의 뒷부분
  "inci": "Ingredients (INCI)",
  "inci.more": "and {n} more",                      // 성분 목록 끝. 성분명 자체는 영어 국제 표기 그대로 둔다
  "cta.online": "Buy online",                       // 올리브영 글로벌몰로 이동
  "cta.staff": "Show to staff",                     // 직원에게 보여 줄 한국어 화면을 연다

  // 상품 구성 안내 (상자 겉면이 한국어라 관광객이 구성을 오해하는 부분)
  "ptype.gift": "Gift set",
  "ptype.refill": "Refill set",
  "pn.toner": "The box contains a 200ml toner and a 20ml drop serum.",
  "pn.sun": "This box already contains two 50ml tubes and a 30ml tone-up sun serum. You don't need to pick up a second box.", // 1+1이라 두 개를 집어야 한다고 오해하는 것을 막는다
  "pn.serum": "The box contains a 50ml serum and a 50ml refill.",
  "pn.cushion": "Comes with a refill and a highlighter.",
  "pn.biodance": "The box contains 8 sheets. Choose one of 5 types.",
  "pn.mediheal": "The box contains 11 sheets. Choose from 7 types.",
  "kr.sun": "UV filters: Uvinul A Plus, Uvinul T 150, Tinosorb M, Iscotrizinol. These filters are not approved for sunscreens sold in the US.", // 필터 이름은 그대로 둔다

  // 진열 구역
  "cat.skincare": "Skincare",
  "cat.suncare": "Sun care",
  "cat.serum": "Serums",
  "cat.makeup": "Makeup",
  "cat.mask": "Sheet masks",
  "cat.lip": "Lip",

  // 직원에게 보여 주기 (큰 글씨는 한국어로 나오고, 아래에 그 뜻을 손님 언어로 적는다)
  "title.staff": "Show this to staff",
  "staff.means": "The Korean text asks staff to:",
  "staff.ask.shade": "check stock of shade {shade}, including the stockroom",
  "staff.ask.promo": "confirm that the {promo} offer applies",
  "staff.ask.general": "answer a question about this product",
  "staff.ask.stock": "check stock of this product",
  "staff.ask.near": "point you to a nearby store that sells it",

  // 매장 목록
  "title.stores": "Nearby stores",

  // 설정
  "title.set": "Settings",
  "set.lang": "Language",
  "set.cur": "Currency",
  "set.country": "Visiting from",                   // 어느 나라에서 왔는지
  "set.feedback": "Tell us how your shopping went", // 설문 열기
  "set.about": "HAUL / SEOUL is an independent guide, not an official Olive Young service. Stock, shelf locations and crowd levels are sample data.",
  "set.privacy": "Visits and answers are counted anonymously. No account, no cookies.",

  // 첫 방문: 나라 확인
  "cty.title": "Where are you visiting from?",
  "cty.go": "Continue",
  "cty.skip": "Skip",
  "cty.other": "Other",                             // 나라 목록의 '기타'

  // 구매 후 설문
  "sv.title": "How did your shopping go?",
  "sv.bought": "Did you buy anything today?",
  "sv.helped": "Did this app help?",
  "sv.h.lot": "A lot",
  "sv.h.little": "A little",
  "sv.h.no": "Not really",
  "sv.what": "What helped?",                        // 아래 다섯 항목 중 여러 개 선택
  "sv.w.promo": "Understanding sales and 1+1 sets",
  "sv.w.find": "Finding a product in the store",
  "sv.w.stock": "Seeing stock at nearby stores",
  "sv.w.staff": "Showing my question to staff",
  "sv.w.info": "Ingredients and product details",
  "sv.comment": "Anything to fix? (optional)",
  "sv.send": "Send",
  "sv.thanks": "Thank you. Your answer was sent.",
  "sv.fail": "Couldn't send. Please try again.",

  // 스캔 · 등록되지 않은 상품 · 올리브영 링크 · 픽업과 배송
  "scan.blocked": "Allow camera access in your browser, or type the barcode number.",
  "scan.off": "Camera is off",
  "scan.look": "Looking it up…",
  "scan.slow": "Not scanning? Type the number under the barcode.",
  "scan.allow": "Turn on camera",
  "scan.type": "Barcode number",
  "code.none": "We don't have details for this product yet",
  "code.open": "Basic details from an open product database. Price and stock aren't shown for this product.",
  "code.search": "Search on Olive Young",
  "code.again": "Scan again",
  "code.barcode": "Barcode {code}",
  "prod.page": "Reviews and details on Olive Young",
  "tr.title": "Translate the page in your browser",
  "tr.s1": "Tap the page menu button next to the address bar.",
  "tr.s2": "Tap Translate.",
  "tr.c1": "Tap your language in the notice at the top.",
  "tr.c2": "No notice? Open the menu and tap Translate.",
  "tr.other": "Open your browser menu, then tap Translate.",
  "tr.go": "Open Olive Young",
  "ord.card": "Not on the shelf?",
  "ord.card.sub": "Pick it up at another store or get it delivered today",
  "ord.title": "How would you like to get it?",
  "ord.pickup": "Store pickup",
  "ord.delivery": "Deliver to my hotel",
  "ord.place": "Hotel name or address",
  "ord.name": "Name on your passport",
  "ord.go": "Get my code",
  "ord.done.pickup": "Pick up at {store}",
  "ord.done.delivery": "Delivery today · {place}",
  "ord.how.pickup": "Show this code and your passport at the register. You pay when you pick it up.",
  "ord.how.delivery": "Show this code at the register in this store and pay there. It will be delivered to where you're staying today.",
  "ord.mine": "Your code {code}",
  "ord.cancel": "Cancel this request",
  "done": "Done",
  "picks.card": "Products from YouTube videos",
  "title.picks": "Video picks",
  "picks.paste": "Paste a YouTube link",
  "picks.h.creators": "Creator picks",
  "picks.h.mine": "Your videos",
  "picks.count": "Products: {n}",
  "picks.bad": "That YouTube link didn't open. Check the link and try again.",
  "picks.none": "No products found in this video yet. Search and add the ones you saw.",
  "clip.watch": "Watch on YouTube",
  "clip.saveall": "Save all",
  "title.list": "My list",
  "list.open": "My list · {n}",
  "list.empty": "Save products from a video and see where to get each one.",
  "list.add": "Save to my list",
  "list.remove": "Remove from my list",
  "list.saved": "Saved to my list",
  "pn.pad": "The box contains 70 pads and 10 extra pads.",
  // 상품 이름·용량·매장 이름. 브랜드와 상품의 고유 이름(Dokdo, DIVE-IN 등)은 포장에 적힌 대로 둔다
  "p.A000001005354.brand": "Round Lab",
  "p.A000001005354.name": "1025 Dokdo Toner",
  "p.A000001005206.brand": "Round Lab",
  "p.A000001005206.name": "Birch Juice Moisturizing Sunscreen SPF50+",
  "p.A000000258291.brand": "Torriden",
  "p.A000000258291.name": "DIVE-IN Low Molecular Hyaluronic Acid Serum",
  "p.A000001004193.brand": "CLIO",
  "p.A000001004193.name": "Kill Cover Founwear Cushion 21C",
  "p.A000001005254.brand": "Biodance",
  "p.A000001005254.name": "Real Deep Mask 7+1 Set",
  "p.A000001005256.brand": "rom&nd",
  "p.A000001005256.name": "The Juicy Lasting Tint",
  "p.A000000223414.brand": "Mediheal",
  "p.A000000223414.name": "Essential Mask 10+1 Set",
  "p.A000000177758.brand": "numbuzin",
  "p.A000000177758.name": "No.1 Centella Re-Leaf Green Toner Pad",
  "size.masks": "{n} sheets",
  "size.pads": "{n} pads + {m}",
  "s.mdt": "Myeongdong Town",
  "s.mdc": "Central Myeongdong Town",
  "s.mds": "Myeongdong Station",
  "s.hdt": "Hongdae Town"
});
