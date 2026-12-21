import Image from 'next/image';
import { Faq } from './faq';
import { HallSlider } from './hall-slider';
import { Partners } from './partners';
import { ReservationProvider } from './reservation-context';
import { ReviewSlider } from './review-slider';
import { RsvpForm } from './rsvp-form';
import { ApplyButton, Eyebrow, Icon, JsonLd, Pill, SectionTitle, SiteFooter, SiteHeader } from './sections';
import { StickyCta } from './sticky-cta';
import { StudioSlideshow } from './studio-slideshow';
import { Ticker } from './ticker';
import {
    CONTRACT_GIFT,
    EVER_DRESS,
    FAIR_YEAR,
    faqs,
    HALL_BENEFITS,
    HALLS,
    HONEYMOON_GIFTS,
    HONEYMOON_REASONS,
    ITEM_BENEFITS,
    LG_APPLIANCE,
    PREMIUM,
    SPECIAL_LIST,
    QUALITY,
    QUALITY_QUOTE,
    RSVP_PERKS,
    STUDIO,
    SUN_HOTEL,
    TOP_BANNER,
    VISIT_GIFT,
} from '../_content';
// Static import: the URL carries a content hash, so replacing the file always shows the new image.
// The hero uses it unless a photo was uploaded from the admin (hero.image); the location
// section always shows it, since it is the venue (제주 썬호텔).
import venueImage from '@/public/assets/hero.jpg';
import { getSiteContent } from '@/lib/content';
import { DEFAULT_REGION } from '@/lib/regions';
import { fairDates, homeJsonLd, kstToday } from '@/lib/seo';
import { googleMapEmbedUrl, naverMapUrl, tickerText, type SiteContent } from '@/lib/site-content';

const pad2 = (n: number) => String(n).padStart(2, '0');

// Section heading with the thin rules above and below, e.g. "신랑, 신부님만을 위한 프로모션 혜택".
function RuledLabel({ children }: { children: React.ReactNode }) {
    return (
        <p className="m-0 inline-block border-y border-ink/70 px-5 py-2 text-[clamp(15px,2vw,21px)] font-medium break-keep text-ink">
            {children}
        </p>
    );
}

/* ---------- Hero ---------- */

function Hero({ content, year }: { content: SiteContent; year?: string }) {
    const { event, hero, seats, location } = content;
    const seatsPct = `${Math.round(((seats.total - seats.left) / seats.total) * 100)}%`;
    return (
        <section id="top" className="relative isolate overflow-hidden bg-wine text-white">
            <Image
                src={hero.image || venueImage}
                alt={hero.alt}
                fill
                preload
                sizes="100vw"
                className="-z-20 object-cover object-[50%_62%]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(24,30,23,.62)_0%,rgba(24,30,23,.38)_45%,rgba(24,30,23,.86)_100%)]"
            />
            {/* One gap between every block, so the spacing reads evenly from the pill down to the seat count. */}
            <div className="mx-auto flex min-h-[min(calc(100svh-60px),900px)] max-w-[1000px] flex-col items-center justify-center gap-[clamp(24px,3.2vw,36px)] px-5 pt-16 pb-28 text-center">
                {/* Rounded white outline; the right padding is shorter by the trailing letter spacing so the text sits centred. */}
                <p className="m-0 rounded-full border-2 border-white/90 py-2.5 pr-[calc(1.5rem-.12em)] pl-6 text-[clamp(15px,2.2vw,22px)] font-bold tracking-[.12em] break-keep text-white sm:py-3 sm:pr-[calc(2.25rem-.25em)] sm:pl-9 sm:tracking-[.25em]">
                    {event.eyebrow}
                </p>
                {/* Title and subtitle. The left padding matches each line's trailing letter spacing, so the visible text is centred. */}
                <div className="flex flex-col items-center gap-[clamp(10px,1.4vw,16px)]">
                    <p className="m-0 pl-[.25em] text-[clamp(13px,2vw,20px)] font-bold tracking-[.25em] text-champagne sm:pl-[.45em] sm:tracking-[.45em]">
                        {event.titleLine1}
                    </p>
                    <h1 className="m-0 pl-[.03em] text-[clamp(44px,8.6vw,104px)] leading-[1.15] font-black tracking-[.03em]">
                        <span className="text-champagne">{event.titleAccent}</span>
                        {event.titleRest}
                    </h1>
                    <p className="m-0 max-w-[620px] text-[clamp(15px,1.8vw,18px)] leading-[1.75] whitespace-pre-line break-keep text-white/85">
                        {event.subtitle}
                    </p>
                </div>

                <div className="flex flex-col items-center gap-3">
                    <div className="text-[clamp(22px,3.6vw,40px)] leading-[1.15] font-bold tracking-[-.01em]">
                        {year && <span className="mr-2 text-white/70">{year}.</span>}
                        {event.dateMain}
                    </div>
                    <div className="h-px w-[min(560px,82vw)] bg-white/55" />
                    <div className="text-[clamp(20px,2.9vw,32px)] font-extrabold">{location.placeName}</div>
                    {event.dateSub && <div className="text-sm text-white/80">{event.dateSub}</div>}
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                    <ApplyButton className="bg-champagne text-ink hover:bg-white hover:text-ink" />
                    <a
                        href="#benefits"
                        className="rounded-full border border-white/60 px-8 py-[17px] text-[17px] font-semibold text-white hover:bg-white/10 hover:text-white"
                    >
                        혜택 먼저 보기
                    </a>
                </div>

                <div className="flex w-[min(420px,100%)] flex-col gap-2 text-[13px] text-white/85">
                    <div className="flex justify-between">
                        <span>사전 참가신청 {seats.total}팀 한정</span>
                        <span>
                            잔여 <b className="text-champagne">{seats.left}석</b>
                        </span>
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-white/25">
                        <div className="h-full bg-champagne" style={{ width: seatsPct }} />
                    </div>
                </div>
            </div>
        </section>
    );
}

// Key facts card overlapping the bottom of the hero.
function FactsBar({ content, year }: { content: SiteContent; year?: string }) {
    const { event, location } = content;
    const facts = [
        { label: 'DATE', value: event.dateMain, sub: year ? `${year}년 ${event.dateSub}`.trim() : event.dateSub },
        { label: 'PLACE', value: location.placeName, sub: location.address1 },
        { label: 'ENTRY', value: '참가비 무료', sub: '무료 참가신청 후 방문' },
        { label: 'GIFT', value: '방문 사은품 100%', sub: `${VISIT_GIFT.name} (${VISIT_GIFT.value})` },
    ];
    return (
        <div className="relative z-10 mx-auto -mt-14 max-w-[1100px] px-5">
            <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line shadow-[0_24px_50px_-28px_rgba(44,53,42,.5)] md:grid-cols-4">
                {facts.map((f) => (
                    <div key={f.label} className="flex flex-col gap-1 bg-paper px-4 py-5 sm:px-6">
                        <dt className="text-xs font-bold tracking-[.2em] text-primary-dark">{f.label}</dt>
                        <dd className="m-0 text-[clamp(14px,1.8vw,18px)] font-bold break-keep">{f.value}</dd>
                        {f.sub && <dd className="m-0 text-[13px] break-keep text-muted">{f.sub}</dd>}
                    </div>
                ))}
            </dl>
        </div>
    );
}

/* ---------- 5성 호텔에서 열리는 제주 최대규모 웨딩페어 ---------- */

function QualitySection() {
    return (
        <section id="about" className="bg-[linear-gradient(180deg,#faf7ef_0%,#eeebdd_100%)]">
            <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-12 px-6 py-24">
                <div className="flex flex-col items-center gap-5 text-center">
                    <RuledLabel>
                        이유있는 선택! <b className="font-extrabold">제주 1등 웨딩페어</b>
                    </RuledLabel>
                    <h2 className="m-0 text-[clamp(34px,5.4vw,64px)] leading-[1.2] font-black tracking-[-.02em] break-keep">
                        5성 호텔에서 열리는
                        <br />
                        제주 <span className="text-primary-dark">최대규모</span> 웨딩페어
                    </h2>
                </div>

                {/* The venue photo beside the promise and the three reasons. */}
                <div className="grid w-full items-stretch gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] rounded-tl-none bg-parchment shadow-[0_30px_60px_-34px_rgba(44,53,42,.55)] lg:aspect-auto lg:min-h-[460px]">
                        <Image
                            src={venueImage}
                            alt="제주웨딩박람회가 열리는 5성 호텔, 제주 썬호텔 외관"
                            fill
                            sizes="(max-width: 1024px) 100vw, 460px"
                            className="object-cover object-[50%_58%]"
                        />
                    </div>
                    <div className="flex flex-col justify-center gap-8">
                        <blockquote className="relative m-0 px-8 text-center text-[clamp(15px,1.8vw,18px)] leading-[1.9] font-medium whitespace-pre-line break-keep text-body lg:text-left">
                            <span aria-hidden="true" className="absolute -top-3 left-0 font-serif text-[64px] leading-none text-primary">
                                “
                            </span>
                            {QUALITY_QUOTE}
                            <span aria-hidden="true" className="absolute right-0 -bottom-9 font-serif text-[64px] leading-none text-primary">
                                ”
                            </span>
                        </blockquote>
                        <ol className="m-0 flex list-none flex-col gap-3 p-0">
                            {QUALITY.map((q, i) => (
                                <li
                                    key={q.bold}
                                    className="flex items-center gap-4 rounded-2xl bg-paper py-4 pr-5 pl-4 shadow-[0_20px_40px_-30px_rgba(44,53,42,.5)] sm:gap-5 sm:py-5"
                                >
                                    <span className="flex size-12 flex-none items-center justify-center rounded-full bg-petal text-primary-dark sm:size-14">
                                        <Icon name={q.icon} className="size-6 sm:size-7" />
                                    </span>
                                    <p className="m-0 flex flex-col text-[15px] leading-snug break-keep text-body sm:text-[17px]">
                                        <span className="text-[11px] font-bold tracking-[.3em] text-primary">POINT {pad2(i + 1)}</span>
                                        <span className="mt-1">
                                            {q.lead}{' '}
                                            <b className="text-[1.08em] font-black text-primary-dark">{q.bold}</b>
                                            {q.after && ` ${q.after}`}
                                        </span>
                                    </p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
                <ApplyButton>무료초대권 신청하기 +</ApplyButton>
            </div>
        </section>
    );
}

/* ---------- 사은품: 방문 선물 + 역대 최대 계약선물 ---------- */

function GiftSection() {
    return (
        <section id="gift">
            <div className="bg-cream">
                <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-6 px-6 py-24 text-center">
                    <p className="m-0 text-[clamp(17px,2.2vw,24px)] font-semibold text-body">
                        예비신랑신부의 방문 사은품 증정 혜택
                    </p>
                    <h2 className="m-0 text-[clamp(40px,7vw,84px)] leading-[1.16] font-black tracking-[-.03em] break-keep">
                        박람회 <span className="text-primary">방문</span>만 해도
                        <br />
                        선물 <span className="text-primary">100%</span> 증정
                    </h2>
                    <Pill>제주웨딩박람회 방문 이벤트 기획 선물 증정</Pill>
                    <div className="mt-4 flex items-center gap-5 rounded-[32px] border border-line bg-paper py-6 pr-8 pl-6 text-left shadow-[0_20px_40px_-30px_rgba(44,53,42,.5)] sm:gap-9 sm:py-8 sm:pr-14 sm:pl-8">
                        {/* Transparent cut-out of the product on a petal disc. */}
                        <span className="relative size-[clamp(120px,24vw,200px)] flex-none rounded-full bg-petal">
                            <Image
                                src={VISIT_GIFT.image}
                                alt={VISIT_GIFT.alt}
                                fill
                                sizes="200px"
                                className="object-contain p-3 drop-shadow-[0_10px_14px_rgba(44,53,42,.2)]"
                            />
                        </span>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-bold tracking-[.3em] text-gold sm:text-sm">VISIT GIFT</span>
                            <span className="text-[clamp(26px,4vw,38px)] font-black">{VISIT_GIFT.name}</span>
                            <span className="text-[15px] text-body sm:text-[17px]">({VISIT_GIFT.value})</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative isolate overflow-hidden bg-wine text-white">
                <div
                    aria-hidden="true"
                    className="absolute top-[-200px] left-1/2 -z-10 size-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,247,239,.12)_0%,rgba(44,53,42,0)_70%)]"
                />
                <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-10 px-6 py-24 text-center">
                    <div className="flex flex-col items-center gap-3">
                        <p className="m-0 text-[clamp(16px,2.2vw,24px)] font-medium break-keep text-white/85">
                            오직 <b className="font-extrabold text-white">스타일링페어</b>에서만 만나볼 수 있는
                        </p>
                        <h2 className="m-0 flex flex-col items-center leading-[1.1] tracking-[-.02em]">
                            <span className="border-b-[3px] border-champagne/80 pb-2 text-[clamp(56px,10vw,120px)] font-black text-champagne">
                                역대 최대
                            </span>
                            <span className="mt-3 text-[clamp(44px,7.6vw,92px)] font-light">계약선물!</span>
                        </h2>
                    </div>

                    <figure className="m-0 flex w-full max-w-[760px] flex-col gap-6 rounded-[28px] rounded-tl-none bg-paper p-3 pb-8 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] sm:p-5 sm:pb-10">
                        <div className="relative aspect-[991/547] overflow-hidden rounded-[18px] rounded-tl-none bg-[#ebeef5]">
                            <Image
                                src={CONTRACT_GIFT.image}
                                alt={CONTRACT_GIFT.alt}
                                fill
                                sizes="(max-width: 800px) 92vw, 720px"
                                className="object-cover"
                            />
                            <span className="absolute top-3 left-3 rounded-full bg-wine px-3.5 py-1.5 text-[11px] font-bold tracking-[.2em] text-champagne sm:top-5 sm:left-5 sm:text-[13px]">
                                CONTRACT GIFT
                            </span>
                        </div>
                        <figcaption className="flex flex-col items-center gap-2 px-2">
                            <span className="text-[clamp(16px,2.4vw,24px)] font-bold text-primary-dark">*100% 계약 선물 지급*</span>
                            <span className="text-[clamp(22px,3.8vw,40px)] leading-[1.25] font-black tracking-[-.02em] break-keep">
                                계약 건당 당일 현금{' '}
                                <span className="text-primary-dark">최대 {CONTRACT_GIFT.amount}</span> 지급
                            </span>
                        </figcaption>
                    </figure>

                    <ApplyButton className="bg-champagne text-ink hover:bg-white hover:text-ink">무료초대권 신청하기 +</ApplyButton>
                </div>
            </div>
        </section>
    );
}

/* ---------- HIGH-END 스/페/셜 특전 ---------- */

function PremiumSection() {
    return (
        <section id="benefits" className="relative isolate overflow-hidden bg-sand">
            <div
                aria-hidden="true"
                className="absolute top-[-180px] left-1/2 -z-10 size-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(94,114,90,.16)_0%,rgba(94,114,90,0)_70%)]"
            />
            <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-12 px-6 py-24 text-center">
                <div className="flex flex-col items-center gap-4">
                    <RuledLabel>
                        <b className="font-extrabold text-wine">하이앤드 브랜드</b> 가장 특별한 혜택
                    </RuledLabel>
                    <h2 className="m-0 flex flex-col items-center gap-1">
                        <span className="pl-[.12em] font-serif text-[clamp(52px,9.6vw,116px)] leading-none font-medium tracking-[.12em] text-wine">
                            HIGH-END
                        </span>
                        <span className="pl-[.06em] text-[clamp(40px,6.4vw,76px)] leading-[1.1] font-black tracking-[.06em] text-primary-dark">
                            스/페/셜 특전
                        </span>
                    </h2>
                    <p className="m-0 text-[clamp(14px,1.8vw,18px)] font-semibold break-keep text-body">
                        {'[\u00a0'}
                        {SPECIAL_LIST}
                        {'\u00a0]'}
                    </p>
                </div>
                <ol className="m-0 grid w-full list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
                    {PREMIUM.map((b, i) => (
                        <li key={b.en} className="flex flex-col overflow-hidden rounded-[28px] rounded-tl-none bg-paper">
                            <div className="relative aspect-[4/3] bg-parchment">
                                <Image
                                    src={b.image}
                                    alt={b.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="relative flex flex-1 flex-col items-center px-5 pt-6 pb-8">
                                {/* Big faint number behind the heading, as in the poster. */}
                                <span
                                    aria-hidden="true"
                                    className="absolute top-4 left-5 text-[clamp(60px,6.4vw,80px)] leading-none font-extralight tracking-[-.04em] text-ink/[.09]"
                                >
                                    {pad2(i + 1)}
                                </span>
                                <span className="relative text-[13px] font-bold tracking-[.18em] text-primary-dark">*{b.en}</span>
                                <h3 className="relative m-0 mt-1 text-[clamp(22px,2.2vw,26px)] font-black break-keep text-ink">
                                    {b.title}
                                </h3>
                                <span aria-hidden="true" className="my-3 h-4 w-px bg-ink/35" />
                                <p className="m-0 text-[15px] leading-[1.6] whitespace-pre-line break-keep text-body">{b.desc}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <ApplyButton />
            </div>
        </section>
    );
}

/* ---------- 제주 에버웨딩 PREMIUM DRESS ---------- */

// A dress photo that fills its box; the box sets the size and shape.
function DressPhoto({ photo, sizes, className = '' }: { photo: { image: string; alt: string }; sizes: string; className?: string }) {
    return (
        <div className={`relative overflow-hidden bg-parchment ${className}`}>
            <Image src={photo.image} alt={photo.alt} fill sizes={sizes} className="object-cover object-top" />
        </div>
    );
}

// Space between neighbouring dress photos, used by every photo grid in the section.
const PHOTO_GAP = 'gap-2 sm:gap-4';

function EverDress() {
    const [first, second] = EVER_DRESS.feature;
    return (
        <div className="bg-[linear-gradient(180deg,#f5f2e8_0%,#faf7ef_40%,#ece8da_100%)]">
            <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-16 px-6 py-24">
                <div className="flex flex-col items-center gap-5 text-center">
                    <RuledLabel>
                        제주에서 느끼는 <b className="font-extrabold">청담의 프리미엄 드레스</b>
                    </RuledLabel>
                    <h2 className="m-0 flex flex-col items-center gap-2">
                        <span className="text-[clamp(36px,5.6vw,64px)] leading-none font-medium tracking-[-.02em] text-wine">
                            제주 에버웨딩
                        </span>
                        <span className="bg-[linear-gradient(180deg,#6a8165_0%,#2c352a_100%)] bg-clip-text text-[clamp(52px,9vw,112px)] leading-[.95] font-black tracking-[-.02em] text-transparent">
                            PREMIUM
                            <br />
                            DRESS
                        </span>
                    </h2>
                </div>

                {/* Shop details beside two photos, with the three-photo row under them.
                    Every photo is the same gap (PHOTO_GAP) from its neighbours. On phones: details, then the two photos side by side. */}
                <div className={`flex w-full flex-col ${PHOTO_GAP}`}>
                    <div className={`grid w-full grid-cols-2 ${PHOTO_GAP}`}>
                        <div className="col-span-2 mb-4 flex flex-col gap-4 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:mb-6 lg:self-end lg:pl-6">
                            <div className="relative">
                                <span className="font-serif text-[clamp(36px,4.6vw,56px)] leading-none font-medium tracking-[.02em] text-wine">
                                    EVER WEDDING
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="absolute top-[58%] left-[22%] -rotate-3 font-script text-[clamp(34px,4.4vw,54px)] leading-none whitespace-nowrap text-gold/80"
                                >
                                    Premium Wedding
                                </span>
                            </div>
                            <ul className="m-0 mt-6 flex list-none flex-col gap-1.5 p-0 text-[clamp(15px,1.6vw,17px)] leading-[1.6] break-keep text-body">
                                {EVER_DRESS.intro.map((line) => (
                                    <li key={line}>{line}</li>
                                ))}
                            </ul>
                        </div>
                        <DressPhoto
                            photo={first}
                            sizes="(max-width: 1024px) 50vw, 520px"
                            className="aspect-[3/4] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-[640px]"
                        />
                        <DressPhoto
                            photo={second}
                            sizes="(max-width: 1024px) 50vw, 520px"
                            className="aspect-[3/4] lg:col-start-2 lg:row-start-2 lg:aspect-[4/5]"
                        />
                    </div>

                    <ul className={`m-0 grid w-full list-none grid-cols-3 p-0 ${PHOTO_GAP}`}>
                        {EVER_DRESS.line.map((d) => (
                            <li key={d.image}>
                                <DressPhoto photo={d} sizes="(max-width: 1100px) 33vw, 350px" className="aspect-[4/5]" />
                            </li>
                        ))}
                    </ul>
                </div>

                {/* 박람회 혜택 01–04 */}
                <ol className="m-0 grid w-full max-w-[920px] list-none gap-4 p-0 sm:grid-cols-2 sm:gap-6">
                    {EVER_DRESS.benefits.map((b, i) => (
                        <li key={b.offer} className="overflow-hidden rounded-xl bg-paper text-center shadow-[0_18px_40px_-28px_rgba(44,53,42,.55)]">
                            <div className="flex flex-col items-center bg-gold py-2.5 text-white">
                                <span className="text-[11px] font-medium tracking-[.18em] text-white/85">SPECIAL BENEFIT</span>
                                <span className="text-[17px] font-bold">박람회 혜택 {pad2(i + 1)}</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 px-4 pt-4 pb-7">
                                <span className="text-[10px] tracking-[.12em] text-gold/70">STYLING WEDDING FAIR X EVER WEDDING</span>
                                <span className="mt-3 text-[clamp(20px,2.4vw,26px)] break-keep text-ink">{b.lead}</span>
                                <span className="text-[clamp(20px,2.4vw,26px)] font-black break-keep text-ink">
                                    {b.offer}
                                    {b.note && <span className="font-normal"> {b.note}</span>}
                                </span>
                            </div>
                        </li>
                    ))}
                </ol>

                {/* Closing gallery, on the same gap as the photos above. */}
                <ul className={`m-0 grid w-full list-none grid-cols-3 p-0 ${PHOTO_GAP}`}>
                    {EVER_DRESS.gallery.map((d) => (
                        <li key={d.image}>
                            <DressPhoto photo={d} sizes="(max-width: 1100px) 33vw, 350px" className="aspect-[3/5]" />
                        </li>
                    ))}
                </ul>

                <ApplyButton className="bg-gold text-white hover:bg-wine">무료초대권 신청하기 +</ApplyButton>
            </div>
        </div>
    );
}

/* ---------- 드레스: 제주 에버웨딩 ---------- */

function DressSection() {
    return (
        <section id="dress">
            <EverDress />
        </section>
    );
}

/* ---------- 웨딩 스튜디오 SPECIAL STUDIO ---------- */

function StudioSection() {
    return (
        <section id="studio" className="relative isolate overflow-hidden bg-wine text-white">
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(250,247,239,.1)_0%,rgba(44,53,42,0)_70%)]"
            />
            {/* Phones: heading, photos, then benefits. Large screens: photos on the left. */}
            <div className="mx-auto grid max-w-[1100px] items-center gap-12 px-6 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-16 lg:gap-y-10">
                <div className="flex flex-col items-center gap-5 text-center lg:col-start-2 lg:row-start-1 lg:items-start lg:self-end lg:text-left">
                    <p className="m-0 inline-block border-y border-white/50 px-5 py-2 text-[clamp(15px,2vw,21px)] font-medium break-keep text-white/90">
                        특별한 순간을 <b className="font-extrabold text-white">담아드려요</b>
                    </p>
                    <h2 className="m-0 flex flex-col items-center gap-2 lg:items-start">
                        <span className="text-[clamp(32px,4.4vw,52px)] leading-none font-medium tracking-[-.02em] text-white">
                            웨딩 스튜디오
                        </span>
                        <span className="font-serif text-[clamp(36px,5vw,62px)] leading-none font-semibold tracking-[.02em] text-champagne">
                            SPECIAL STUDIO
                        </span>
                    </h2>
                </div>

                <div className="mx-auto w-full max-w-[480px] lg:col-start-1 lg:row-span-2 lg:row-start-1">
                    <StudioSlideshow photos={STUDIO.photos} />
                </div>

                <div className="flex flex-col items-center gap-8 lg:col-start-2 lg:row-start-2 lg:items-start lg:self-start">
                    {/* Three small tickets, notched on both sides like the fitting ticket above. */}
                    <ol className="m-0 grid w-full list-none gap-3 p-0 sm:grid-cols-3 lg:grid-cols-1">
                        {STUDIO.benefits.map((b, i) => (
                            <li
                                key={b.bold}
                                className="relative flex items-center gap-5 overflow-hidden rounded-2xl bg-paper px-7 py-5 text-ink sm:flex-col sm:gap-2 sm:text-center lg:flex-row lg:gap-6 lg:text-left"
                            >
                                <span aria-hidden="true" className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-wine" />
                                <span aria-hidden="true" className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-wine" />
                                <span className="flex-none text-[12px] font-bold tracking-[.2em] text-primary-dark">
                                    BENEFIT {pad2(i + 1)}
                                </span>
                                <span className="text-[clamp(17px,1.8vw,20px)] leading-snug break-keep">
                                    <b className="font-black text-primary-dark">{b.bold}</b> {b.rest}
                                </span>
                            </li>
                        ))}
                    </ol>
                    <ApplyButton className="bg-champagne text-ink hover:bg-white hover:text-ink">무료초대권 신청하기 +</ApplyButton>
                </div>
            </div>
        </section>
    );
}

/* ---------- 5성 호텔 제주 썬호텔웨딩 ---------- */

function SunHotelSection() {
    return (
        <section id="sun-hotel" className="relative isolate overflow-hidden bg-sand">
            <div
                aria-hidden="true"
                className="absolute top-[-200px] left-1/2 -z-10 size-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(94,114,90,.14)_0%,rgba(94,114,90,0)_70%)]"
            />
            {/* Phones: heading, photo, then the promotion. Large screens: text on the left, photo on the right. */}
            <div className="mx-auto grid max-w-[1100px] items-center gap-10 px-6 py-24 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-8">
                <div className="flex flex-col items-center gap-4 text-center lg:col-start-1 lg:row-start-1 lg:items-start lg:self-end lg:text-left">
                    <span className="text-[12px] font-semibold tracking-[.32em] text-gold">{SUN_HOTEL.brand}</span>
                    <h2 className="m-0 flex flex-col items-center gap-1 lg:items-start">
                        <span className="flex items-center gap-3 text-[clamp(26px,3.4vw,38px)] font-extrabold text-primary-dark">
                            <span aria-label="5성" className="text-[.6em] tracking-[.12em] text-primary">
                                ★★★★★
                            </span>
                            5성 호텔
                        </span>
                        <span className="text-[clamp(40px,5.6vw,64px)] leading-[1.12] font-black tracking-[-.02em] break-keep text-ink">
                            제주 썬호텔웨딩
                        </span>
                    </h2>
                    <p className="m-0 text-[clamp(16px,1.9vw,19px)] leading-[1.7] break-keep text-body">
                        “ 오직 박람회 현장에서만 받을 수 있는 <b className="text-ink">특별한 웨딩홀 혜택</b> ”
                    </p>
                </div>

                <div className="relative aspect-[902/555] w-full overflow-hidden rounded-[28px] rounded-tl-none bg-parchment shadow-[0_30px_60px_-34px_rgba(44,53,42,.55)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:h-full lg:min-h-[420px] lg:self-stretch">
                    <Image src={SUN_HOTEL.image} alt={SUN_HOTEL.alt} fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
                </div>

                <div className="flex flex-col items-center gap-7 lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start">
                    <div className="w-full rounded-[28px] rounded-tl-none bg-wine px-6 py-7 text-white sm:px-8">
                        <h3 className="m-0 text-center text-[clamp(18px,2.1vw,22px)] font-extrabold break-keep text-champagne lg:text-left">
                            {SUN_HOTEL.promotion}
                        </h3>
                        <dl className="m-0 mt-4 flex flex-col gap-2.5 border-t border-white/20 pt-4 text-[15px] sm:text-[16px]">
                            {SUN_HOTEL.details.map(([label, value, strong]) => (
                                <div key={label} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                    <dt className="flex items-center gap-2 font-bold">
                                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-champagne" />
                                        {label}
                                    </dt>
                                    <dd className={`m-0 break-keep ${strong ? 'font-extrabold text-champagne' : 'text-white/85'}`}>{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <ApplyButton>무료초대권 신청하기 +</ApplyButton>
                </div>
            </div>
        </section>
    );
}

/* ---------- 웨딩홀 할인 받는 법 (제주 웨딩홀 특별기획) ---------- */

const HALL_ICONS = ['hall', 'flower', 'gift'] as const;

function HallSection() {
    return (
        <section id="hall" className="relative isolate overflow-hidden bg-wine text-white">
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(250,247,239,.12)_0%,rgba(44,53,42,0)_70%)]"
            />
            <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-7 px-6 py-24 text-center">
                <p className="m-0 font-serif text-[clamp(20px,2.6vw,28px)] italic text-white/85">결혼준비 꿀팁!</p>
                <h2 className="m-0 text-[clamp(42px,6.6vw,80px)] leading-[1.14] font-black tracking-[-.02em]">
                    웨딩홀 <span className="text-champagne">할인</span> 받는 법
                </h2>
                <p className="m-0 max-w-[600px] text-[16px] leading-[1.8] break-keep text-white/80">
                    최고의 웨딩홀 전문가가 원하시는 웨딩홀을
                    <br />
                    비교 견적 및 무료섭외와 최고의 혜택을 드립니다.
                </p>
                <p className="m-0 font-script text-[clamp(40px,6vw,64px)] leading-none text-champagne">Jeju Wedding Hall center</p>

                <ul className="m-0 mt-2 grid w-full list-none gap-3 p-0 sm:grid-cols-3 sm:gap-4">
                    {HALL_BENEFITS.map((b, i) => (
                        <li key={b.bold} className="rounded-3xl bg-primary-dark p-1.5">
                            {/* Phones: icon beside the text in a short row. Larger screens: stacked and centred. */}
                            <div className="flex h-full items-center gap-4 rounded-[20px] border-2 border-white/35 px-5 py-4 text-left sm:flex-col sm:gap-3 sm:py-8 sm:text-center">
                                <Icon name={HALL_ICONS[i]} className="size-9 flex-none sm:size-11" />
                                <div className="flex flex-col gap-1 sm:items-center sm:gap-3">
                                    <span className="text-[11px] font-bold tracking-[.3em] text-champagne sm:text-xs">
                                        BENEFIT {pad2(i + 1)}
                                    </span>
                                    <span className="flex flex-wrap gap-x-1.5 text-[16px] leading-snug break-keep sm:flex-col sm:text-[17px]">
                                        {b.lead}
                                        <b className="font-black sm:text-[clamp(20px,2.2vw,24px)]">{b.bold}</b>
                                    </span>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="mt-8 flex w-full flex-col gap-5">
                    <h3 className="m-0 text-[clamp(22px,2.6vw,28px)] font-extrabold">
                        제주 전역 <span className="text-champagne">제휴 웨딩홀</span>
                    </h3>
                    <div className="text-left text-ink">
                        <HallSlider halls={HALLS} />
                    </div>
                </div>
                <div className="mt-6">
                    <ApplyButton className="bg-champagne text-ink hover:bg-white hover:text-ink">무료초대권 신청하기 +</ApplyButton>
                </div>
            </div>
        </section>
    );
}

/* ---------- 허니문 얼리버드 ---------- */

function HoneymoonSection({ partners }: { partners: SiteContent['partners'] }) {
    return (
        <section id="honeymoon" className="bg-[#fffefa]">
            <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-12 px-6 py-24">
                <div className="flex flex-col items-center gap-5 text-center">
                    <Eyebrow className="text-mauve">HONEYMOON EARLY BIRD</Eyebrow>
                    <h2 className="m-0 text-[clamp(38px,5.8vw,68px)] leading-[1.18] font-black tracking-[-.02em]">
                        허니문 얼리버드
                        <br />
                        <span className="text-mauve">특가 프로모션</span>
                    </h2>
                    <div className="relative mt-3 rounded-full bg-mauve px-7 py-3.5 text-[clamp(16px,2vw,20px)] font-bold break-keep text-white">
                        왜 박람회 허니문 프로모션은 다를까요?
                        <span aria-hidden="true" className="absolute -bottom-2 left-1/2 size-5 -translate-x-1/2 rotate-45 bg-mauve" />
                    </div>
                    <p className="m-0 mt-2 max-w-[640px] text-[16px] leading-[1.8] break-keep text-body">
                        발리, 유럽, 몰디브, 하와이, 푸켓, 코사무이, 칸쿤, 괌, 모리셔스 등
                        <br className="hidden sm:inline" /> 인기 지역 총출동 · 커플 최대 할인 + 서비스 보장제 안심여행 보장
                    </p>
                </div>

                <ul className="m-0 grid w-full list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
                    {HONEYMOON_REASONS.map((r) => (
                        <li
                            key={r.title}
                            className="flex flex-col items-center gap-4 rounded-2xl border border-mauve/40 bg-paper px-5 py-8 text-center"
                        >
                            <Icon name={r.icon} className="size-12 text-ink" />
                            <h3 className="m-0 text-[20px] leading-[1.4] font-extrabold break-keep">
                                {r.title}
                                <br />
                                <span className="text-mauve">{r.accent}</span>
                            </h3>
                            <hr className="m-0 w-full border-0 border-t border-line" />
                            <p className="m-0 text-sm leading-[1.75] whitespace-pre-line break-keep text-body">{r.desc}</p>
                        </li>
                    ))}
                </ul>

                {partners.some((c) => c.items.length) && (
                    <div className="flex w-full flex-col gap-8">
                        <h3 className="m-0 text-center text-[clamp(22px,2.6vw,28px)] font-extrabold">
                            지역별 <span className="text-mauve">허니문 리조트</span>
                        </h3>
                        <Partners categories={partners} />
                    </div>
                )}

                <div className="w-full rounded-[28px] border-[6px] border-mauve bg-paper px-5 py-10 text-center sm:px-8">
                    <p className="m-0 text-[17px] font-semibold text-body">제주웨딩박람회</p>
                    <h3 className="m-0 mt-1 text-[clamp(26px,3.2vw,34px)] font-black">
                        <span className="text-mauve">계약고객</span> 전원증정
                    </h3>
                    <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-x-4 gap-y-7 p-0 md:grid-cols-4">
                        {HONEYMOON_GIFTS.map((g) => (
                            <li key={g.title} className="flex flex-col items-center gap-2">
                                <span className="flex size-20 items-center justify-center rounded-2xl bg-petal text-mauve">
                                    <Icon name={g.icon} className="size-10" />
                                </span>
                                <b className="text-[16px]">{g.title}</b>
                                <span className="text-xs leading-[1.5] break-keep text-muted">{g.desc}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <ApplyButton className="bg-mauve text-white hover:bg-wine" />
            </div>
        </section>
    );
}

/* ---------- 푸~짐한 혼수혜택: 예물 · 예복 · 한복 · 에스테틱 · 네일 · 두피 + LG 웨딩가전 ---------- */

// Full class names so Tailwind keeps them.
const TONES = {
    jewelry: { bg: 'bg-jewelry', text: 'text-jewelry' },
    suit: { bg: 'bg-suit', text: 'text-suit' },
    hanbok: { bg: 'bg-hanbok', text: 'text-hanbok' },
    aesthetic: { bg: 'bg-aesthetic', text: 'text-aesthetic' },
    nail: { bg: 'bg-nail', text: 'text-nail' },
    scalp: { bg: 'bg-scalp', text: 'text-scalp' },
};

// "최대 **35%할인**" → 최대 <b>35%할인</b>
function Rich({ text }: { text: string }) {
    return (
        <>
            {text.split('**').map((part, i) =>
                i % 2 ? (
                    <b key={i} className="font-extrabold text-ink">
                        {part}
                    </b>
                ) : (
                    part
                ),
            )}
        </>
    );
}

function ItemCard({ item }: { item: (typeof ITEM_BENEFITS)[number] }) {
    const tone = TONES[item.tone];
    return (
        <article className="flex flex-col gap-4 rounded-[28px] rounded-tl-none bg-paper p-4 shadow-[0_20px_40px_-30px_rgba(44,53,42,.5)] sm:gap-5 sm:p-6">
            <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 sm:gap-6">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl rounded-tl-none bg-parchment">
                    <Image src={item.main.image} alt={item.main.alt} fill sizes="(max-width: 1024px) 40vw, 210px" className="object-cover" />
                </div>
                <div className="flex flex-col gap-2.5 py-1 sm:gap-3">
                    <h3 className={`m-0 text-[clamp(28px,3.4vw,40px)] leading-none font-black ${tone.text}`}>{item.title}</h3>
                    <span className={`self-start rounded-full px-3 py-1 text-[11px] font-bold break-keep text-white sm:text-[12px] ${tone.bg}`}>
                        STYLING 웨딩군단 / {item.tag}
                    </span>
                    <span className="mt-1 text-[12px] font-extrabold tracking-[.2em] text-ink sm:text-[13px]">SPECIAL BENEFIT</span>
                    <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[13px] leading-[1.5] break-keep text-body sm:text-[15px]">
                        {item.benefits.map((b) => (
                            <li key={b} className="flex gap-1.5">
                                <span aria-hidden="true" className={tone.text}>
                                    –
                                </span>
                                <span>
                                    <Rich text={b} />
                                </span>
                            </li>
                        ))}
                    </ul>
                    {item.note && (
                        <p className="m-0 mt-1 text-[12px] leading-[1.6] break-keep text-muted">
                            <b className="text-body">{item.note.title}</b> {item.note.body}
                        </p>
                    )}
                </div>
            </div>
            <ul className="m-0 grid list-none grid-cols-3 gap-2 p-0 sm:gap-3">
                {item.thumbs.map((t) => (
                    <li key={t.image} className="flex flex-col gap-1.5">
                        <div className={`relative overflow-hidden rounded-xl bg-parchment ${t.caption ? 'aspect-[322/192]' : 'aspect-[322/250]'}`}>
                            <Image src={t.image} alt={t.alt} fill sizes="(max-width: 1024px) 30vw, 160px" className="object-cover" />
                        </div>
                        {t.caption && <span className="text-center text-[11px] break-keep text-muted sm:text-[12px]">{t.caption}</span>}
                    </li>
                ))}
            </ul>
        </article>
    );
}

// LG 웨딩가전 박람회: the shop's header and lineup, two benefits, then the gifts by spend.
function ApplianceCard() {
    const lg = LG_APPLIANCE;
    return (
        <article className="flex w-full flex-col gap-8 overflow-hidden rounded-[28px] rounded-tl-none bg-paper p-5 shadow-[0_20px_40px_-30px_rgba(44,53,42,.5)] sm:p-8">
            <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
                    <span className="text-[15px] font-bold text-primary-dark">{lg.lead}</span>
                    <span className="text-[clamp(16px,1.9vw,20px)] text-body">{lg.shop}</span>
                    <h3 className="m-0 text-[clamp(30px,4vw,46px)] leading-[1.15] font-black break-keep">
                        LG 웨딩가전 <span className="text-primary-dark">박람회</span>
                    </h3>
                    <span className="mt-1 self-center rounded-full bg-appliance px-3 py-1 text-[12px] font-bold text-white md:self-start">
                        STYLING 웨딩군단 / 가전
                    </span>
                </div>
                <div className="relative aspect-[708/344] w-full">
                    <Image src={lg.main.image} alt={lg.main.alt} fill sizes="(max-width: 768px) 100vw, 560px" className="object-contain" />
                </div>
            </div>

            <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
                {lg.benefits.map((b, i) => (
                    <li key={b.title} className="flex flex-col items-center gap-2 rounded-2xl border border-line px-5 pt-6 pb-4 text-center">
                        <span className="text-[12px] font-bold tracking-[.25em] text-primary-dark">혜택 {pad2(i + 1)}</span>
                        <span className="rounded-full bg-appliance px-4 py-1 text-[15px] font-bold text-white">{b.title}</span>
                        <p className="m-0 mt-2 text-[16px] break-keep text-body">
                            {b.lead} <b className="text-[1.15em] font-black text-primary-dark">{b.strong}</b>
                        </p>
                        <div className="relative mt-2 aspect-[948/300] w-full">
                            <Image src={b.image} alt={b.alt} fill sizes="(max-width: 768px) 90vw, 480px" className="object-contain" />
                        </div>
                    </li>
                ))}
            </ol>

            <div className="flex flex-col items-center gap-4">
                <div className="flex flex-col items-center gap-2 text-center">
                    <span className="text-[12px] font-bold tracking-[.25em] text-primary-dark">혜택 03</span>
                    <span className="rounded-full bg-appliance px-4 py-1 text-[15px] font-bold text-white">금액대별 사은품 증정</span>
                </div>
                <div className="grid w-full gap-3 md:grid-cols-3">
                    {lg.tiers.map((t) => (
                        <section key={t.amount} className="overflow-hidden rounded-2xl border border-line">
                            <h4 className="m-0 flex items-center justify-between gap-2 bg-sand px-4 py-3 text-[17px] font-extrabold">
                                {t.amount} 사은품
                                <span className="rounded-full bg-paper px-2.5 py-0.5 text-[12px] font-bold text-primary-dark">{t.pick}</span>
                            </h4>
                            <ul className="m-0 flex list-none flex-col divide-y divide-line p-0 px-4 text-[13px] leading-[1.5] break-keep">
                                {t.gifts.map(([brand, name]) => (
                                    <li key={brand + name} className="flex gap-2 py-2">
                                        <b className="flex-none text-primary-dark">{brand}</b>
                                        <span className="text-body">{name}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
                <ul className="m-0 flex list-none flex-col gap-0.5 p-0 text-center text-[12px] break-keep text-muted">
                    {lg.notes.map((n) => (
                        <li key={n}>※ {n}</li>
                    ))}
                </ul>
            </div>
        </article>
    );
}

function CategorySection() {
    return (
        <section id="items" className="bg-sand">
            <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-12 px-6 py-24">
                <div className="flex flex-col items-center gap-3 text-center">
                    <p className="m-0 text-[clamp(16px,2vw,22px)] font-medium text-body">
                        혜택은 <b className="text-primary-dark">UP!</b> 가격은 <b className="text-primary-dark">DOWN!</b>
                    </p>
                    <h2 className="relative m-0 text-[clamp(40px,6.4vw,76px)] leading-[1.1] font-black tracking-[-.02em]">
                        푸~짐한 <span className="text-primary-dark">혼수혜택</span>
                    </h2>
                    <span aria-hidden="true" className="-mt-2 -rotate-3 font-script text-[clamp(30px,4vw,48px)] leading-none text-gold/80">
                        Styling wedding
                    </span>
                </div>
                <div className="grid w-full gap-5 lg:grid-cols-2">
                    {ITEM_BENEFITS.map((c) => (
                        <ItemCard key={c.main.image} item={c} />
                    ))}
                </div>
                <ApplianceCard />
                <ApplyButton>무료초대권 신청하기 +</ApplyButton>
            </div>
        </section>
    );
}

/* ---------- Page ---------- */

// The whole site: one landing page for 제주웨딩박람회 at "/".
export async function Landing() {
    const region = DEFAULT_REGION;
    const [content, today] = await Promise.all([getSiteContent(region), kstToday()]);
    const { event, reviews, seats, location, form, ticker, partners } = content;
    // The date text carries no year; the fair is billed as 2027 (see TOP_BANNER).
    const year = fairDates(event.dateMain, today) ? FAIR_YEAR : undefined;
    const phoneDigits = location.phone.replace(/\D/g, '');

    return (
        <ReservationProvider>
            <div className="min-h-screen bg-cream">
                {/* Keyboard and screen-reader users can jump past the ticker and header. */}
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
                >
                    본문 바로가기
                </a>
                <p className="m-0 flex h-8 items-center justify-center bg-wine pl-[.3em] text-[11px] font-bold tracking-[.3em] whitespace-nowrap text-champagne sm:text-[12px]">
                    {TOP_BANNER}
                </p>
                {ticker.enabled && <Ticker items={ticker.entries.map(tickerText)} />}

                <SiteHeader brand={event.brand} />

                <JsonLd data={homeJsonLd(content, today)} />

                <main id="main">
                    <Hero content={content} year={year} />
                    <FactsBar content={content} year={year} />
                    <QualitySection />
                    <GiftSection />
                    <PremiumSection />
                    <DressSection />
                    <StudioSection />
                    <SunHotelSection />
                    <HallSection />
                    <HoneymoonSection partners={partners} />
                    <CategorySection />

                    {/* RSVP */}
                    <section id="rsvp" className="bg-[linear-gradient(160deg,#eeebdd_0%,#e3dfcd_100%)]">
                        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-14 px-6 py-24">
                            <div className="flex flex-col gap-5 text-petal-ink">
                                <div className="font-script text-[52px] leading-none text-primary-dark">Save the Date</div>
                                <h2 className="m-0 text-[clamp(34px,4.4vw,52px)] leading-[1.25] font-black tracking-[-.02em]">
                                    박람회 무료 참가신청
                                </h2>
                                <p className="m-0 max-w-[420px] text-[16px] leading-[1.75] break-keep text-petal-body">
                                    <b className="text-petal-ink">
                                        {event.dateMain} · {location.placeName}
                                    </b>
                                    <br />
                                    참가신청을 남겨 주시면 담당자가 방문 일정을 확인하고 원하시는 분야의 상담을 준비해 드립니다.
                                </p>
                                <ul className="m-0 mt-1 flex list-none flex-col gap-3 p-0 text-[16px] font-medium">
                                    {RSVP_PERKS.map((item) => (
                                        <li key={item} className="flex gap-2.5 break-keep">
                                            <Icon name="check" className="mt-0.5 size-5 flex-none text-primary-dark" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-2 flex max-w-[420px] flex-col gap-2 text-[13px]">
                                    <div className="flex justify-between">
                                        <span>사전 참가신청 {seats.total}팀 한정</span>
                                        <span>
                                            잔여 <b className="text-primary-dark">{seats.left}석</b>
                                        </span>
                                    </div>
                                    <div className="h-1 overflow-hidden rounded-full bg-white/70">
                                        <div
                                            className="h-full bg-primary"
                                            style={{ width: `${Math.round(((seats.total - seats.left) / seats.total) * 100)}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="rounded-3xl bg-paper p-[clamp(24px,4vw,40px)] shadow-[0_30px_60px_-30px_rgba(44,53,42,.45)]">
                                <RsvpForm region={region} weddingMonths={form.weddingMonths} visitDays={form.visitDays} />
                            </div>
                        </div>
                    </section>

                    {/* Reviews: only once real ones are added from the admin. */}
                    {reviews.length > 0 && (
                        <section id="reviews" className="bg-cream">
                            <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-24">
                                <div className="flex flex-col items-center gap-3.5 text-center">
                                    <Eyebrow>REVIEWS</Eyebrow>
                                    <SectionTitle>예비부부 방문 후기</SectionTitle>
                                </div>
                                <ReviewSlider reviews={reviews} />
                            </div>
                        </section>
                    )}

                    {/* FAQ */}
                    <section id="faq" className="mx-auto max-w-[900px] px-6 py-24">
                        <div className="mb-10 flex flex-col items-center gap-3.5 text-center">
                            <Eyebrow>FAQ</Eyebrow>
                            <SectionTitle>제주웨딩박람회 자주 묻는 질문</SectionTitle>
                        </div>
                        <Faq items={faqs(content)} />
                    </section>

                    {/* Location */}
                    <section id="location" className="bg-paper">
                        <div className="mx-auto flex max-w-[1100px] flex-col gap-10 px-6 py-24">
                            <div className="flex flex-col items-center gap-4 text-center">
                                <p className="m-0 text-[13px] font-bold tracking-[.45em] text-body sm:text-sm">
                                    오로지 좋은 기억만 남을 수 있도록.
                                </p>
                                <SectionTitle>
                                    <span className="text-primary-dark">제주웨딩박람회</span>
                                    <br />
                                    찾아오시는 길
                                </SectionTitle>
                            </div>
                            <div className="flex flex-col items-center gap-3 text-center">
                                <div className="flex w-full max-w-[760px] items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-[clamp(15px,2vw,20px)] font-bold break-keep text-white">
                                    <Icon name="pin" className="size-6 flex-none" />
                                    <span>
                                        {location.address1}{' '}
                                        {location.address2 && <span className="text-champagne">{location.address2}</span>}
                                    </span>
                                </div>
                                {location.phone && (
                                    <a href={`tel:${phoneDigits}`} className="flex items-center gap-2 text-xl font-bold text-ink hover:text-primary-dark">
                                        <Icon name="phone" className="size-5" />
                                        {location.phone}
                                    </a>
                                )}
                                {location.hours && (
                                    <p className="m-0 text-[15px] text-body">
                                        <b>운영시간</b> · {location.hours}
                                    </p>
                                )}
                                {location.addressNote && <p className="m-0 text-sm text-muted">{location.addressNote}</p>}
                                {location.notice && <p className="m-0 text-sm text-rose">{location.notice}</p>}
                            </div>
                            <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                                <div className="relative min-h-[340px] overflow-hidden rounded-3xl bg-parchment">
                                    <Image
                                        src={venueImage}
                                        alt="제주웨딩박람회 장소, 제주 썬호텔 외관"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 420px"
                                        className="object-cover object-[50%_60%]"
                                    />
                                </div>
                                <div className="min-h-[420px] overflow-hidden rounded-3xl bg-parchment">
                                    <iframe
                                        title="제주웨딩박람회 위치 지도"
                                        src={googleMapEmbedUrl(location.mapQuery)}
                                        loading="lazy"
                                        className="block size-full min-h-[420px] border-0"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-wrap justify-center gap-2.5">
                                <a
                                    href={naverMapUrl(location)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-taupe bg-paper px-6 py-3 text-sm font-semibold text-ink"
                                >
                                    네이버 지도
                                </a>
                                {location.tmapUrl && (
                                    <a
                                        href={location.tmapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-full border border-taupe bg-paper px-6 py-3 text-sm font-semibold text-ink"
                                    >
                                        TMAP
                                    </a>
                                )}
                                <a
                                    href="#rsvp"
                                    className="rounded-full bg-primary-dark px-6 py-3 text-sm font-semibold text-white hover:bg-wine hover:text-white"
                                >
                                    무료 참가신청
                                </a>
                            </div>
                        </div>
                    </section>
                </main>

                <SiteFooter
                    info={{
                        date: year ? `${year}. ${event.dateMain}` : event.dateMain,
                        place: location.placeName,
                        address: [location.address1, location.address2].filter(Boolean).join(' '),
                        phone: location.phone,
                    }}
                />

                <StickyCta seatsLeft={seats.left} />
            </div>
        </ReservationProvider>
    );
}
