// 상품·매장 데이터.
// 실제 값: 상품명·용량·가격·할인율·구성·옵션·전성분·평점·리뷰 수·썸네일 (oliveyoung.co.kr 온라인몰, 2026-12-26 열람. 매장 가격은 다를 수 있다)
// 문구(구성 안내·구역 이름)는 lang/*.js 언어팩의 키로 둔다.
// 견본 값: 매장별 재고·진열 위치·붐빔·바코드. 실제 상자의 바코드를 알게 되면 상품의 codes 배열에 더한다.
// 넘버즈인 패드의 바코드만 실제 값이다(상자에 인쇄된 번호. 유튜브 영상 Tc02j-MdnTM 의 스캔 장면에서 읽음, 2026-12-27).
// q: 올리브영 글로벌몰 검색어.
window.OY_DATA = {
  stores: [
    { id: "mdt", name: "Myeongdong Town", nameKo: "명동 타운", floors: 3, walkMin: 0, crowd: 88 },
    { id: "mdc", name: "Central Myeongdong Town", nameKo: "센트럴 명동 타운", floors: 3, walkMin: 4, crowd: 61 },
    { id: "mds", name: "Myeongdong Station", nameKo: "명동역점", floors: 1, walkMin: 6, crowd: 45 },
    { id: "hdt", name: "Hongdae Town", nameKo: "홍대 타운", floors: 2, walkMin: 38, crowd: 72 }
  ],
  products: [
    {
      id: "A000001005354", barcode: "8809640735417", q: "Round Lab 1025 Dokdo Toner", img: "assets/products/roundlab-dokdo-toner.png",
      brand: "Round Lab", name: "1025 Dokdo Toner", nameKo: "1025 독도 토너 500ml 어워즈 한정기획",
      size: "500ml + 200ml", price: 28900, listPrice: 45000, sale: 36,
      promo: { type: "gift", note: "pn.toner" },
      krOnly: false,
      flags: { fragrance: false, alcohol: false, essentialOil: false, vegan: false },
      skin: ["all"], rating: 4.8, reviewCount: 41675,
      inci: "Water, Butylene Glycol, Glycerin, Pentylene Glycol, Propanediol, Chondrus Crispus Extract, Saccharum Officinarum (Sugarcane) Extract, Sea Water, 1,2-Hexanediol, Protease, Betaine, Panthenol, Ethylhexylglycerin, Allantoin, Xanthan Gum, Disodium EDTA",
      stock: { mdt: 12, mdc: 6, mds: 0, hdt: 20 },
      zone: { mdt: ["1F", "skincare", "A-3"], mdc: ["1F", "skincare", ""], hdt: ["1F", "skincare", "B-1"] }
    },
    {
      id: "A000001005206", barcode: "8809530071236", q: "Round Lab Birch Juice Moisturizing Sunscreen", img: "assets/products/roundlab-birch-sunscreen.png",
      brand: "Round Lab", name: "Birch Juice Moisturizing Sunscreen SPF50+", nameKo: "자작나무 수분 선크림 50ml 1+1 어워즈 한정기획",
      size: "50ml × 2 + 30ml", price: 24300, listPrice: 25000, sale: 2,
      promo: { type: "1+1", note: "pn.sun" },
      krOnly: true,
      krOnlyNote: "kr.sun",
      flags: { fragrance: false, alcohol: false, essentialOil: true, vegan: false },
      skin: ["all"], rating: 4.8, reviewCount: 37074,
      inci: "Water, Dibutyl Adipate, Propanediol, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Polymethylsilsesquioxane, Ethylhexyl Triazone, Niacinamide, Methylene Bis-Benzotriazolyl Tetramethylbutylphenol, Coco-Caprylate/Caprate, Caprylyl Methicone, Diethylhexyl Butamido Triazone, Glycerin, 1,2-Hexanediol, Butylene Glycol, Betula Platyphylla Japonica Juice, Sodium Hyaluronate, Hyaluronic Acid, Glyceryl Glucoside, Dipotassium Glycyrrhizate, Allantoin, Portulaca Oleracea Extract, Artemisia Annua Extract, Pinus Sylvestris Leaf Oil, Anthemis Nobilis Flower Oil", inciMore: 15,
      stock: { mdt: 3, mdc: 15, mds: 9, hdt: 11 },
      zone: { mdt: ["2F", "suncare", "S-2"], mdc: ["1F", "suncare", ""], mds: ["1F", "suncare", ""], hdt: ["1F", "suncare", "S-1"] }
    },
    {
      id: "A000000258291", barcode: "8809598450011", q: "Torriden DIVE-IN Serum", img: "assets/products/torriden-divein-serum.jpg",
      brand: "Torriden", name: "DIVE-IN Low Molecular Hyaluronic Acid Serum", nameKo: "다이브인 저분자 히알루론산 세럼 50ml 리필 기획",
      size: "50ml × 2", price: 27000, listPrice: 36000, sale: 25,
      promo: { type: "refill", note: "pn.serum" },
      krOnly: false,
      flags: { fragrance: false, alcohol: false, essentialOil: false, vegan: false },
      skin: ["all"], rating: 4.8, reviewCount: 14393,
      inci: "Water, Butylene Glycol, Glycerin, Dipropylene Glycol, 1,2-Hexanediol, Panthenol, Sodium Hyaluronate Crosspolymer, Hydrolyzed Hyaluronic Acid, Sodium Hyaluronate, Sodium Acetylated Hyaluronate, Hydrolyzed Sodium Hyaluronate, Allantoin, Ectoin, Glycyrrhiza Glabra (Licorice) Root Extract, 2,3-Butanediol, Trehalose, Betaine, Propanediol, Portulaca Oleracea Extract, Hamamelis Virginiana (Witch Hazel) Leaf Extract, Madecassoside, Madecassic Acid, Ceramide NP, Beta-Glucan", inciMore: 12,
      stock: { mdt: 0, mdc: 2, mds: 14, hdt: 8 },
      zone: { mdt: ["1F", "serum", "E-3"], mdc: ["1F", "serum", "E-1"], mds: ["1F", "serum", ""], hdt: ["1F", "serum", "E-2"] }
    },
    {
      id: "A000001004193", barcode: "8809576261202", q: "CLIO Kill Cover Founwear Cushion", img: "assets/products/clio-killcover-cushion.jpg",
      brand: "CLIO", name: "Kill Cover Founwear Cushion 21C", nameKo: "킬 커버 파운웨어 쿠션 란제리 21C",
      size: "15g × 2", price: 27000, listPrice: 36000, sale: 25,
      promo: { type: "gift", note: "pn.cushion" },
      krOnly: false,
      flags: { fragrance: true, alcohol: false, essentialOil: false, vegan: false },
      skin: ["all"], rating: 4.8, reviewCount: 6049,
      inci: "Water, Titanium Dioxide (CI 77891), Dimethicone, Trimethylsiloxysilicate, Isododecane, Butylene Glycol, Cetyl Ethylhexanoate, Lauryl PEG-10 Tris(Trimethylsiloxy)silylethyl Dimethicone, Dicaprylyl Carbonate, Niacinamide, 1,2-Hexanediol, PEG-10 Dimethicone, Centella Asiatica Leaf Extract, Synthetic Fluorphlogopite, Magnesium Sulfate, Stearic Acid, Alumina, Adenosine, Tocopherol, Fragrance, Mica, Iron Oxides", inciMore: 14,
      stock: { mdt: 7, mdc: 0, mds: 4, hdt: 2 },
      zone: { mdt: ["1F", "makeup", "M-4"], mds: ["1F", "makeup", ""], hdt: ["2F", "makeup", "M-1"] },
      shades: ["17C", "19C", "19N", "21C", "21N", "23N"],
      shadeNames: { "17C": "Fair", "19C": "Light", "19N": "Porcelain", "21C": "Lingerie", "21N": "Linen", "23N": "Ginger" },
      shadeStock: { mdt: { "17C": 3, "19C": 9, "19N": 9, "21C": 0, "21N": 5, "23N": 2 }, mdc: { "21C": 0 }, mds: { "21C": 6 }, hdt: { "21C": 2 } }
    },
    {
      id: "A000001005254", barcode: "8809937360018", q: "Biodance Real Deep Mask", img: "assets/products/biodance-deep-mask.jpg",
      brand: "Biodance", name: "Real Deep Mask 7+1 Set", nameKo: "리얼 딥 마스크 7+1매 기획",
      size: "8 sheets", sizeT: ["size.masks", { n: 8 }], price: 29900, listPrice: 35000, sale: 15,
      promo: { type: "7+1", note: "pn.biodance" },
      krOnly: false, flags: { fragrance: false, alcohol: false, essentialOil: false, vegan: false }, skin: ["all"],
      stock: { mdt: 14, mdc: 9, mds: 6, hdt: 10 },
      zone: { mdt: ["1F", "mask", "K-2"], mdc: ["2F", "mask", ""], mds: ["1F", "mask", ""], hdt: ["1F", "mask", "K-1"] }
    },
    {
      id: "A000001005256", barcode: "8809625240011", q: "rom&nd Juicy Lasting Tint", img: "assets/products/romand-juicy-tint.jpg",
      brand: "rom&nd", name: "The Juicy Lasting Tint", nameKo: "더 쥬시 래스팅 틴트",
      size: "3.5g", price: 9900, listPrice: 13000, sale: 24,
      promo: null,
      krOnly: false, flags: { fragrance: true, alcohol: false, essentialOil: false, vegan: false }, skin: ["all"],
      stock: { mdt: 9, mdc: 12, mds: 5, hdt: 15 },
      zone: { mdt: ["1F", "lip", "L-1"], mdc: ["1F", "lip", ""], mds: ["1F", "lip", ""], hdt: ["1F", "lip", "L-2"] }
    },
    {
      id: "A000000223414", barcode: "8809615059012", q: "Mediheal Essential Mask", img: "assets/products/mediheal-essential-mask.jpg",
      brand: "Mediheal", name: "Essential Mask 10+1 Set", nameKo: "에센셜 마스크팩 10+1매",
      size: "11 sheets", sizeT: ["size.masks", { n: 11 }], price: 10000, listPrice: 20000, sale: 50,
      promo: { type: "10+1", note: "pn.mediheal" },
      krOnly: false, flags: { fragrance: false, alcohol: false, essentialOil: false, vegan: false }, skin: ["all"],
      stock: { mdt: 20, mdc: 18, mds: 11, hdt: 16 },
      zone: { mdt: ["1F", "mask", "K-1"], mdc: ["2F", "mask", ""], mds: ["1F", "mask", ""], hdt: ["1F", "mask", "K-1"] }
    },
    {
      id: "A000000177758", barcode: "8809652581514", q: "numbuzin No.1 Centella Re-Leaf Green Toner Pad", img: "assets/products/numbuzin-no1-pad.jpg",
      brand: "numbuzin", name: "No.1 Centella Re-Leaf Green Toner Pad", nameKo: "1번 시카 갈아만든 초록패드 70매 기획 (+10매)",
      size: "70 pads + 10", sizeT: ["size.pads", { n: 70, m: 10 }], price: 18900, listPrice: 26000, sale: 27,
      promo: { type: "gift", note: "pn.pad" },
      krOnly: false,
      flags: { fragrance: false, alcohol: false, essentialOil: true, vegan: false },
      skin: [], rating: 4.8, reviewCount: 31505,
      inci: "Water, 1,2-Hexanediol, Butylene Glycol, Glycerin, Dipropylene Glycol, Propanediol, Glycyrrhiza Glabra (Licorice) Root Extract, Ethylhexylglycerin, Carbomer, Hydroxyethylcellulose, Houttuynia Cordata Extract, Centella Asiatica Extract, Polyglyceryl-10 Laurate, Polyglyceryl-10 Myristate, Arginine, Allantoin, Disodium EDTA, Polygonum Multiflorum Extract, Ricinus Communis (Castor) Seed Oil, Betaine, Hyacinthus Orientalis (Hyacinth) Extract, Panthenol, Nymphaea Alba Flower Extract, Citrus Paradisi (Grapefruit) Peel Oil, Pelargonium Graveolens Flower Oil, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Rosmarinus Officinalis (Rosemary) Leaf Oil",
      stock: { mdt: 6, mdc: 10, mds: 0, hdt: 12 },
      zone: { mdt: ["1F", "skincare", "A-5"], mdc: ["1F", "skincare", ""], hdt: ["1F", "skincare", "B-2"] }
    }
  ],
  // 결제 수단 이름은 번역하지 않는다
  links: {
    payment: "Visa · Mastercard · UnionPay · Alipay+ · WeChat Pay",
    global: "https://global.oliveyoung.com/"
  }
};
