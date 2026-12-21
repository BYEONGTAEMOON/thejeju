// Copy managed in code only (the admin edits lib/site-content.ts sections).
import type { SiteContent } from '@/lib/site-content';

// The thin band above the sign-up ticker at the very top of the page.
export const TOP_BANNER = '2027 JEJU PREMIUM WEDDING FAIR';

export const NAV = [
    { href: '#benefits', label: '혜택' },
    { href: '#gift', label: '사은품' },
    { href: '#dress', label: '드레스' },
    { href: '#studio', label: '스튜디오' },
    { href: '#hall', label: '웨딩홀' },
    { href: '#honeymoon', label: '허니문' },
    { href: '#location', label: '오시는 길' },
];

// "5성 호텔에서 열리는 제주 최대규모 웨딩페어": why this fair, each a plain line with a bold part.
export const QUALITY_QUOTE =
    '전문가들의 노하우로 만들어진 제주 웨딩페어\n풍부한 경험과 검증된 업체들만 엄선하여\n예비 신랑 신부님들의 한번 뿐인 결혼식을\n가장 특별한 날로 만들어 드리겠습니다.';
export const QUALITY = [
    { icon: 'shield', lead: '웨딩업체 & 혼수업체', bold: '역대 최다업체', after: '참여' },
    { icon: 'plan', lead: '각 분야별 웨딩전문가의', bold: '1:1 맞춤상담', after: '' },
    { icon: 'gift', lead: '웨딩 & 혼수 상품', bold: '사은품/프로모션 최대 혜택', after: '' },
] as const;

// Every visitor gets this. The photo is a transparent cut-out.
export const VISIT_GIFT = {
    name: '더세라 썬크림',
    value: '4만원 상당',
    image: '/assets/gifts/thesera-suncream.png',
    alt: '더세라 퍼펙트 썬스크린 튜브',
};

// "역대 최대 계약선물": cash for every contract signed at the fair.
export const CONTRACT_GIFT = {
    amount: '60만원',
    image: '/assets/gifts/contract-cash.jpg',
    alt: '부채꼴로 펼친 오만원권 지폐와 돈다발',
};

// The year shown before the fair date in the hero and the facts bar.
export const FAIR_YEAR = '2027';

// "HIGH-END 스/페/셜 특전": six special offers, each with a photo in public/assets/benefits/special-*.jpg.
const special = (en: string, title: string, desc: string, file: string, alt: string) => ({
    en,
    title,
    desc,
    image: `/assets/benefits/special-${file}.jpg`,
    alt,
});
export const PREMIUM = [
    special('WEDDING HALL', '웨딩홀 스페셜 특전', '제주지역 모든 웨딩홀 무료섭외', 'hall', '꽃장식이 늘어선 웨딩홀 버진로드'),
    special('SPECIAL STUDIO', '스튜디오 스페셜 특전', '행복한 순간을 담을 인기 스튜디오\n특전가격으로 진행', 'studio', '노을 아래 불꽃을 들고 웃는 신랑 신부'),
    special('DRESS', '드레스 스페셜 특전', '국내외 하이엔드 드레스 특별 혜택', 'dress', '레이스 오프숄더 웨딩드레스를 입은 신부'),
    special('MAKE-UP', '메이크업 스페셜 특전', '메이크업 신부님 맞춤 컨설팅', 'makeup', '분홍 장미 부케를 든 신부'),
    special('HONEYMOON', '허니문 스페셜 특전', '인기지역 단독 베네핏', 'honeymoon', '수영장이 딸린 허니문 리조트 풀빌라'),
    special('PROMOTION', '혼수 스페셜 특전', '박람회 기간중 35% 할인 프로모션', 'promotion', '자개 장식 골드 커플링'),
];
// The categories under the "스/페/셜 특전" heading.
export const SPECIAL_LIST = '웨딩홀, 스튜디오, 드레스, 메이크업, 맞춤정장, 쥬얼리, 허니문, 재무설계, 에스테틱';

// "제주 에버웨딩 PREMIUM DRESS": the partner dress shop, its fair benefits and photos in
// public/assets/dress/ever-*.jpg.
const dress = (n: number, alt: string) => ({ image: `/assets/dress/ever-${n}.jpg`, alt });
export const EVER_DRESS = {
    intro: [
        '서울 청담동 로즈로사 제주점',
        '다양한 수입 브랜드 멀티샵',
        '500여벌의 다양한 드레스 보유샵',
        '1:1 맞춤 스타일링, 전문 웨딩플래너 디렉팅',
    ],
    // Each benefit: a plain first line, then the bold offer (and an optional plain note after it).
    benefits: [
        { lead: '실내 스튜디오', offer: '무료 대관', note: '(가봉스냅)' },
        { lead: '선착순 웨딩드레스', offer: '무료 업그레이드' },
        { lead: '촬영전 메이크업', offer: '1회 무료 시연권' },
        { lead: '실내 촬영시', offer: '프리미엄 드레스 업그레이드' },
    ],
    // The two photos beside the shop details.
    feature: [
        dress(1, '꽃 비즈 장식 롱슬리브 볼가운 웨딩드레스'),
        dress(2, '오프숄더 새틴 볼가운 웨딩드레스'),
    ],
    // Three dresses in a row, then three more at the end of the section.
    line: [
        dress(3, '벨벳 리본 벨트를 두른 비즈 장식 웨딩드레스'),
        dress(4, '플라워 레이스 숏슬리브 웨딩드레스'),
        dress(5, '긴 베일과 시스루 롱슬리브 웨딩드레스'),
    ],
    gallery: [
        dress(6, '플라워 퍼프 슬리브 웨딩드레스'),
        dress(7, '꽃잎 장식 볼가운 웨딩드레스'),
        dress(8, '긴 장갑과 베일을 매치한 튜브톱 웨딩드레스'),
    ],
};

export const PREMIUM_LIST = '드레스 · 스튜디오 · 메이크업 · 웨딩홀 · 허니문 · 예물 · 예복 · 한복 · 에스테틱';

// "제주 웨딩홀 특별기획"
// "웨딩 스튜디오 SPECIAL STUDIO": the three studio benefits and the photos in public/assets/studio/.
export const STUDIO = {
    // Each benefit: the bold offer, then the plain rest.
    benefits: [
        { bold: '20R 액자', rest: '서비스' },
        { bold: '포토테이블용', rest: '사진인화 서비스' },
        { bold: '웨딩포스터', rest: '제작서비스' },
    ],
    photos: [
        { image: '/assets/studio/studio-1.jpg', alt: '수트 차림 신랑 옆에서 손으로 입을 가리고 웃는 신부' },
        { image: '/assets/studio/studio-2.jpg', alt: '꽃장식 사이에 나란히 선 신랑 신부 스튜디오 촬영' },
        { image: '/assets/studio/studio-3.jpg', alt: '벚꽃길에서 손잡고 걷는 신랑 신부' },
        { image: '/assets/studio/studio-4.jpg', alt: '베일 아래에서 마주 보는 신랑 신부' },
        { image: '/assets/studio/studio-5.jpg', alt: '숲 앞 잔디밭에 앉은 신랑 신부' },
        { image: '/assets/studio/studio-6.jpg', alt: '들꽃 핀 언덕을 뛰어가는 신랑 신부' },
        { image: '/assets/studio/studio-7.jpg', alt: '부케를 들고 신랑에게 기댄 신부' },
    ],
};

// "5성 호텔 제주 썬호텔웨딩": the partner hotel's fair-only promotion, above the hall section.
export const SUN_HOTEL = {
    brand: 'JEJU SUN HOTEL & CASINO',
    promotion: '썸머시즌 & 주중 웨딩 스페셜 프로모션',
    // [label, value, highlight the value]
    details: [
        ['프로모션 대상', '7, 8월 / 주중 결혼식 & 피로연', false],
        ['웨딩 스페셜 혜택', '식대 최대 할인', true],
    ] as [string, string, boolean][],
    image: '/assets/halls/sun-hotel-wedding.jpg',
    alt: '꽃장식이 늘어선 제주 썬호텔 웨딩홀 버진로드',
};

// "결혼준비 꿀팁! 웨딩홀 할인 받는 법": the three hall benefits, each a plain line then a bold line.
export const HALL_BENEFITS = [
    { lead: '웨딩홀 대관료', bold: '최대할인' },
    { lead: '식대할인 및', bold: '최다 서비스' },
    { lead: '웨딩홀별', bold: '특별한 프로모션' },
];

// Partner halls with their photo in public/assets/halls/center/ (replace a file to change the photo).
const hall = (name: string, file: string) => ({ name, image: `/assets/halls/center/${file}.jpg` });

export const HALLS = [
    hall('썬호텔', 'sun-hotel'),
    hall('퍼시픽호텔 제주', 'pacific'),
    hall('컴퍼트리호텔', 'camphor-tree'),
    hall('제주호텔난타', 'nanta'),
    hall('제주 오리엔탈호텔', 'oriental-hotel'),
    hall('제주 아스타호텔', 'asta-hotel'),
    hall('제주 아라캐슬', 'ara-castle'),
    hall('제주 소노벨', 'sonobell'),
    hall('제주 라마다프라자호텔', 'ramada-plaza'),
    hall('아젠토피오레 컨벤션', 'argento-fiore'),
    hall('메종글래드 호텔', 'maison-glad'),
    hall('다인오세아노 호텔', 'dine-oceano'),
    hall('노팅힐 웨딩컨벤션', 'notting-hill'),
];

// "허니문 얼리버드 특가 프로모션": why book the honeymoon here.
export const HONEYMOON_REASONS = [
    {
        icon: 'globe',
        title: '현지에서 직접 운영하는',
        accent: '여행사',
        desc: '거품 없는 여행경비는 당연하고,\n당신의 제일 안전한 보호자의 역할.',
    },
    {
        icon: 'bag',
        title: '제주에서 직접 운영하는',
        accent: '여행사',
        desc: '자본금이 튼튼한 회사에서\n허니문을 한 번에 준비 및 케어 가능',
    },
    {
        icon: 'shield',
        title: '여행 보험금 가입',
        accent: '여행사',
        desc: '여행자 보험 가입으로\n마음 편안하고 안전한 여행!',
    },
    {
        icon: 'plan',
        title: '예산 플랜 맞춤',
        accent: '여행사',
        desc: '무조건 해야 하는 패키지보다\n숙소 및 액티비티 상품 등을 원하는 대로',
    },
] as const;

// Given to every couple who books their honeymoon at the fair.
export const HONEYMOON_GIFTS = [
    { icon: 'luggage', title: '캐리어 증정', desc: '캐리어 26인치 / 기내용 증정' },
    { icon: 'plug', title: '멀티 어댑터 증정', desc: '해외 전용 멀티 어댑터 증정' },
    { icon: 'pouch', title: '여행용 파우치', desc: '여행용 파우치 6종 증정' },
    { icon: 'coffee', title: '스타벅스 상품권', desc: '기프트카드 20,000원 (인증샷 전달 시)' },
] as const;

// "푸~짐한 혼수혜택": one card per partner, photos in public/assets/items/{file}-main.jpg and
// {file}-1..3.jpg. Benefits mark their bold part with **…**. `tone` picks the colour in landing.tsx.
type ItemPhoto = { alt: string; caption?: string };
const item = (
    title: string,
    tag: string,
    tone: 'jewelry' | 'suit' | 'hanbok' | 'aesthetic' | 'nail' | 'scalp',
    file: string,
    mainAlt: string,
    thumbs: [ItemPhoto, ItemPhoto, ItemPhoto],
    benefits: string[],
    note?: { title: string; body: string },
) => ({
    title,
    tag,
    tone,
    benefits,
    note,
    main: { image: `/assets/items/${file}-main.jpg`, alt: mainAlt },
    thumbs: thumbs.map((t, i) => ({ ...t, image: `/assets/items/${file}-${i + 1}.jpg` })),
});

export const ITEM_BENEFITS = [
    item(
        '예물',
        '예물',
        'jewelry',
        'jewelry',
        '자개 장식 골드 커플링',
        [{ alt: '투톤 골드 커플링' }, { alt: '반지를 손에 끼워 보는 모습' }, { alt: '블랙 라인 실버 커플링' }],
        ['최대 **35%할인**', '**14K 가드링** 증정', '**고급원목함** 증정', '웨딩촬영용 **티아라, 부케** 대여', '**평생무상** A/S', '**양가 혼주세트** 증정'],
    ),
    item(
        '예복',
        '예복',
        'suit',
        'suit',
        '마네킹에 입힌 네이비 쓰리피스 예복',
        [{ alt: '예복 치수를 재는 모습' }, { alt: '턱시도를 입은 신랑과 들러리들' }, { alt: '옷걸이에 걸린 맞춤 수트' }],
        [
            '상담만 받아도 **고급 넥타이 증정**',
            '혼주(가족) 예복 **최대할인**',
            '촬영복 **무료대여** (커플수트, 컨셉의상 등)',
            '**고급 수제화** 증정',
            '체형 변화시 **A/S 평생 무상**',
        ],
    ),
    item(
        '한복',
        '한복',
        'hanbok',
        'hanbok',
        '흰 한복을 입고 나란히 선 신랑 신부',
        [{ alt: '분홍 한복을 입은 신부' }, { alt: '하늘색 한복을 입은 신랑' }, { alt: '짙은 저고리 한복을 입은 신부' }],
        ['커플한복 맞춤시 50만원 상당 촬영용 **한복 무료 서비스**', '신부 맞춤시 신랑 **본식용 한복 무료**', '신랑 · 신부 · 혼주 한복대여시 **특별할인혜택**'],
    ),
    item(
        '예물',
        '예물',
        'jewelry',
        'jewelry-b',
        '다이아몬드 귀걸이와 목걸이, 커플링',
        [{ alt: '투톤 커플링' }, { alt: '겹쳐 놓은 커플링' }, { alt: '실버 커플링' }],
        [
            '기본 **10%** + 행사할인 **10%**',
            '**다이아 목걸이 & 다이아 귀걸이** 세트 증정',
            '커플링 합성 다이아몬드 **무료세팅**',
            '**인그레이빙** 서비스 무료 제공',
            '**고급 원목함** 증정',
        ],
    ),
    item(
        '에스테틱',
        '에스테틱',
        'aesthetic',
        'aesthetic',
        '꽃 자수 드레스를 입은 신부',
        [{ alt: '에스테틱 매장 입구' }, { alt: '관리용 앰플 세트' }, { alt: '에스테틱 관리실 베드' }],
        ['신부케어 **최대 30%할인**', '양가 혼주 **케어 1회 증정**', '**3인 동시 관리 가능**'],
    ),
    item(
        '네일',
        '왁싱&네일',
        'nail',
        'nail',
        '리본 파츠를 올린 웨딩 네일',
        [{ alt: '큐빅을 올린 롱 네일' }, { alt: '큐빅 장식 페디큐어' }, { alt: '목덜미 왁싱 관리' }],
        [
            '본식 네일 **10%할인**',
            '스냅 + 본식네일 / 본식네일 + 페디 **20%할인**',
            '스냅 + 본식네일 + 페디 **30%할인**',
            '**모든 왁싱 10%할인**',
            '**혼주 네일 10%할인**',
        ],
    ),
    item(
        '두피시술',
        '두피시술',
        'scalp',
        'scalp',
        '두피시술 전후 남성 헤어라인 비교',
        [
            { alt: '남자 삭발 디자인 시술 전후', caption: '남자 삭발 디자인' },
            { alt: '남자 삭발 디자인 헤어라인', caption: '남자 삭발 디자인' },
            { alt: '여자 정수리 밀도 보강 시술', caption: '여자 정수리 밀도 보강' },
        ],
        ['전 시술 **20%할인**', '당일 계약시 **10% 추가할인**'],
        {
            title: 'SMP(두피문신)란?',
            body: '모근과 모근 사이에 실제 모근과 유사한 크기의 아주 미세한 ‘점’을 찍어내어 모발이 풍성하게 보이게끔, 더불어 두피가 햇빛이나 강한 조명 아래에 있어도 비치지 않게끔 도와주는 탈모커버 방법입니다.',
        },
    ),
];

// "LG 웨딩가전 박람회" (LG전자 베스트샵 일도점), photos in public/assets/items/lg-*.jpg.
export const LG_APPLIANCE = {
    lead: '신랑신부를 위한',
    shop: 'LG전자 베스트샵 일도점',
    main: { image: '/assets/items/lg-main.jpg', alt: '핑크 무대 위의 LG 냉장고, 세탁건조기, 청소기 등 웨딩가전' },
    benefits: [
        {
            title: '웨딩고객 특별할인',
            lead: '웨딩고객 제품구매시',
            strong: '신혼 부부 특별할인 혜택',
            image: '/assets/items/lg-b1.jpg',
            alt: '신랑 신부 일러스트와 쇼핑백 속 LG 가전',
        },
        {
            title: '다품목 동시 구매시 혜택',
            lead: '다품목 동시 구매시',
            strong: '최대 400만원 캐시백 증정',
            image: '/assets/items/lg-b2.jpg',
            alt: 'LG 가전 라인업과 금화, 선물 상자',
        },
    ],
    // 혜택 03 금액대별 사은품: pick one per tier.
    tiers: [
        {
            amount: '600만원대',
            pick: '7종 中 택1',
            gifts: [
                ['실리트', '프리모 실리썸 양수 냄비 2종세트'],
                ['WOLL', '다이아몬드쿡 냄비 4종 세트'],
                ['콕스타', '아델라 인덕션 통주물 프라이팬 4종세트'],
                ['에머', 'IH 우드 세라믹 프라이팬 3종 세트'],
                ['ELLE', '엘르 코니W 티타늄 코팅칼 5종 세트'],
                ['보랄', '스마트 센서 휴지통 30L'],
                ['멤버십 포인트', '5만 P'],
            ],
        },
        {
            amount: '1200만원대',
            pick: '5종 中 택1',
            gifts: [
                ['에머', 'IH 우드 세라믹 냄비 4종 세트'],
                ['스칸디', 'IH 우드 무쇠팬 5종 세트'],
                ['무안도자기 골드샤인', '국내생산 백유 홈세트 22P 세트'],
                ['코렐', '세카 데일리 에어프라이어 33L'],
                ['멤버십 포인트', '10만 P'],
            ],
        },
        {
            amount: '1500만원대',
            pick: '5종 中 택1',
            gifts: [
                ['WMF', '사피르 냄비+프라이팬 5종 세트'],
                ['Hamptons', '햄튼 올뉴 소노 인덕션 냄비 5종 세트'],
                ['쌤소나이트', '로베즈 20인치 기내용 캐리어 (블랙, 와인 중 택1)'],
                ['기펠', 'NEW 와이드 무연 그릴'],
                ['멤버십 포인트', '15만 P'],
            ],
        },
    ] as { amount: string; pick: string; gifts: [string, string][] }[],
    notes: [
        '금액대 사은품 대신 멤버십 포인트 선택 시 사은품은 수령불가하며 기존 금액 대 멤버십 포인트와는 중복적용 가능합니다.',
        '사은품 행사는 당사 사정에 의해 조기종료 또는 변경될 수 있습니다.',
        '자세한 사항은 매장에 문의하세요.',
    ],
};

// Listed next to the reservation form.
export const RSVP_PERKS = [
    `방문만 해도 ${VISIT_GIFT.name} 100% 증정`,
    `계약 건당 당일 현금 최대 ${CONTRACT_GIFT.amount} 계약선물`,
    '웨딩홀 · 허니문 · 혼수까지 1:1 비교 상담',
];

// FAQ on the page and in the FAQPage markup. The first answer follows the admin-edited date and venue.
export function faqs({ event, location }: SiteContent) {
    return [
        {
            q: '제주웨딩박람회는 언제, 어디서 열리나요?',
            a: `이번 제주웨딩박람회는 ${event.dateMain} ${location.placeName}에서 열립니다${location.address1 ? ` (${location.address1})` : ''}. 페이지 아래 '오시는 길'에서 지도와 문의 전화를 확인하실 수 있습니다.`,
        },
        {
            q: '참가비가 있나요?',
            a: '제주웨딩박람회는 무료로 참가하실 수 있습니다. 미리 무료 참가신청을 해 두시면 담당자가 방문 일정을 확인해 드리고, 원하시는 분야의 상담을 준비해 둡니다.',
        },
        {
            q: '방문만 해도 사은품을 받을 수 있나요?',
            a: `네. 박람회에 방문하신 예비신랑신부님께 ${VISIT_GIFT.name}(${VISIT_GIFT.value})을 100% 증정합니다. 현장에서 계약하시면 계약 건당 당일 현금 최대 ${CONTRACT_GIFT.amount}의 계약선물을 100% 지급해 드립니다.`,
        },
        {
            q: '어떤 업체를 만나볼 수 있나요?',
            a: `${PREMIUM_LIST}과 가전까지 결혼 준비에 필요한 분야의 업체가 한자리에 참여합니다.`,
        },
        {
            q: '제주 웨딩홀도 비교 상담받을 수 있나요?',
            a: '제주 전역의 제휴 웨딩홀을 한자리에서 비교 상담받으실 수 있습니다. 웨딩홀 대관료 최대할인, 식대할인과 최다 서비스, 웨딩홀별 특별한 프로모션 등 박람회 한정 혜택도 함께 안내해 드립니다.',
        },
        {
            q: '결혼 날짜를 아직 정하지 못했는데 방문해도 되나요?',
            a: '물론입니다. 2027~2028년 결혼을 준비하시는 예비부부라면 날짜가 정해지지 않았어도 괜찮습니다. 예산과 원하시는 분위기를 말씀해 주시면 웨딩홀 일정부터 스드메, 허니문까지 순서대로 안내해 드립니다.',
        },
        {
            q: '꼭 계약해야 하나요?',
            a: '꼭 계약하실 필요는 없습니다. 충분히 상담받고 여러 업체의 조건을 비교해 보세요. 한 번뿐인 결혼 준비인 만큼 꼼꼼히 확인하고 결정하시는 것이 좋습니다.',
        },
    ];
}

// Consent notices shown under the reservation form checkboxes.
export type ConsentNotice = { label: string; value: string }[];

export const PRIVACY_NOTICE: ConsentNotice = [
    { label: '수집 항목', value: '이름, 휴대폰 번호, 결혼 예정 시기, 방문 희망일' },
    { label: '이용 목적', value: '제주웨딩박람회 참가신청 접수, 방문 일정 확인 및 상담 안내 연락' },
    { label: '보유 기간', value: '박람회 종료 후 1년까지 보관 후 파기 (삭제를 요청하시면 즉시 파기)' },
    { label: '동의 거부', value: '동의를 거부할 수 있으며, 거부 시 참가신청이 제한됩니다.' },
];

export const MARKETING_NOTICE: ConsentNotice = [
    { label: '수집 항목', value: '이름, 휴대폰 번호' },
    { label: '이용 목적', value: '웨딩 이벤트 혜택 및 박람회 일정 안내 (문자, 전화)' },
    { label: '보유 기간', value: '동의를 철회할 때까지' },
    { label: '동의 거부', value: '동의하지 않아도 참가신청은 가능합니다.' },
];
