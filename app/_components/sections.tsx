// Building blocks shared by the landing page and the 404 page.
import Link from 'next/link';
import { NAV, TOP_BANNER } from '../_content';

// Schema.org data for search engines; `<` is escaped so content can't close the tag.
export function JsonLd({ data }: { data: object }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replace(/</g, '\\u003c'),
            }}
        />
    );
}

// Sticky top bar. On phones the section links scroll sideways on a second row
// so the bar stays two rows tall instead of wrapping into three.
export function SiteHeader({ brand }: { brand: string }) {
    return (
        <header className="sticky top-0 z-20 border-b border-line bg-cream/90 backdrop-blur-[10px]">
            <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 sm:px-6">
                <Link
                    href="/#top"
                    className="order-1 flex items-baseline gap-2.5 text-ink hover:text-ink"
                >
                    <span className="text-[19px] font-extrabold tracking-[-.02em] sm:text-[21px]">
                        <span className="text-primary">
                            {brand.slice(0, 2)}
                        </span>
                        {brand.slice(2)}
                    </span>
                </Link>
                <nav
                    aria-label="페이지 내 이동"
                    className="order-3 flex w-full gap-[22px] overflow-x-auto text-sm whitespace-nowrap [scrollbar-width:none] md:order-2 md:w-auto"
                >
                    {NAV.map((n) => (
                        <Link
                            key={n.href}
                            href={`/${n.href}`}
                            className="py-1 text-body hover:text-primary-dark"
                        >
                            {n.label}
                        </Link>
                    ))}
                </nav>
                <Link
                    href="/#rsvp"
                    className="order-2 rounded-full bg-primary px-[18px] py-2.5 text-sm font-bold text-white hover:bg-primary-dark hover:text-white md:order-3"
                >
                    무료 참가신청
                </Link>
            </div>
        </header>
    );
}

// Small label above a section title. `as="h2"` when it is the section's only heading.
export function Eyebrow({
    children,
    className = 'text-gold',
    as: Tag = 'div',
}: {
    children: React.ReactNode;
    className?: string;
    as?: 'div' | 'h2';
}) {
    return (
        <Tag
            className={`m-0 text-[13px] font-medium tracking-[.3em] ${className}`}
        >
            {children}
        </Tag>
    );
}

export function SectionTitle({
    children,
    className = '',
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <h2
            className={`m-0 text-[clamp(30px,4.4vw,52px)] leading-[1.22] font-extrabold tracking-[-.02em] break-keep ${className}`}
        >
            {children}
        </h2>
    );
}

// Rounded label under a section title, e.g. "프리미엄 퀄리티 사은품을 계약과 한번에!"
export function Pill({
    children,
    className = 'bg-primary text-white',
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <p
            className={`m-0 inline-block rounded-full px-6 py-3 text-[clamp(15px,1.8vw,19px)] font-bold break-keep ${className}`}
        >
            {children}
        </p>
    );
}

// The "박람회 무료 참가신청" button every section ends with.
export function ApplyButton({
    className = 'bg-primary text-white hover:bg-primary-dark',
    children = '박람회 무료 참가신청',
}: {
    className?: string;
    children?: React.ReactNode;
}) {
    return (
        <a
            href="#rsvp"
            className={`inline-flex min-w-[260px] items-center justify-center rounded-full px-10 py-[18px] text-[17px] font-bold shadow-[0_14px_30px_-14px_rgba(44,53,42,.6)] hover:text-white sm:text-lg ${className}`}
        >
            {children}
        </a>
    );
}

/* ---------- Line icons (24px grid, stroke = currentColor) ---------- */

const ICON_PATHS = {
    gift: (
        <>
            <rect x="3" y="8" width="18" height="4" rx="1" />
            <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8M12 8v13" />
            <path d="M12 8S10.5 3.5 8 4.2 7 8 12 8Zm0 0s1.5-4.5 4-3.8S17 8 12 8Z" />
        </>
    ),
    globe: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
        </>
    ),
    bag: (
        <>
            <path d="M5 8h14l-1 13H6L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2M9.5 15.5l5-3M12 12.5l1.5 4" />
        </>
    ),
    shield: (
        <>
            <path d="M12 3 4.5 6v6c0 4.4 3.2 7.8 7.5 9 4.3-1.2 7.5-4.6 7.5-9V6L12 3Z" />
            <path d="m8.8 12 2.2 2.2 4.4-4.4" />
        </>
    ),
    plan: (
        <>
            <rect x="4" y="4" width="16" height="17" rx="2" />
            <path d="M8 2.5v3M16 2.5v3M4 9h16M8 13h3M8 17h6" />
        </>
    ),
    luggage: (
        <>
            <rect x="6" y="7" width="12" height="13" rx="2" />
            <path d="M9.5 7V4h5v3M10 11v5M14 11v5M9 20v1.5M15 20v1.5" />
        </>
    ),
    plug: (
        <>
            <rect x="5" y="8" width="14" height="11" rx="2" />
            <path d="M9 8V4M15 8V4M10 13.5h4" />
        </>
    ),
    pouch: (
        <>
            <path d="M4 9h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z" />
            <path d="M4 9l2-5h12l2 5M10 13h4" />
        </>
    ),
    coffee: (
        <>
            <path d="M6 8h12l-1.3 12.2a1 1 0 0 1-1 .8H8.3a1 1 0 0 1-1-.8L6 8Z" />
            <path d="M5 8V6h14v2M8 3h8M9.5 13.5h5" />
        </>
    ),
    dress: (
        <>
            <path d="M9 3v4l-1 4 4 1 4-1-1-4V3" />
            <path d="m8 11-4 10h16l-4-10" />
        </>
    ),
    hall: (
        <>
            <path d="M4 21V10a8 8 0 0 1 16 0v11" />
            <path d="M8 21v-8a4 4 0 0 1 8 0v8M2.5 21h19" />
        </>
    ),
    flower: (
        <>
            <circle cx="12" cy="12" r="2.5" />
            <path d="M12 9.5C9.5 6 10 3 12 3s2.5 3 0 6.5ZM12 14.5c2.5 3.5 2 6.5 0 6.5s-2.5-3 0-6.5ZM9.5 12C6 14.5 3 14 3 12s3-2.5 6.5 0ZM14.5 12c3.5-2.5 6.5-2 6.5 0s-3 2.5-6.5 0Z" />
        </>
    ),
    clock: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
        </>
    ),
    pin: (
        <>
            <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
            <circle cx="12" cy="9.5" r="2.5" />
        </>
    ),
    phone: (
        <path d="M5 4h3.5l1.5 4.5-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
    ),
    check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
} satisfies Record<string, React.ReactNode>;

export type IconName = keyof typeof ICON_PATHS;

export function Icon({
    name,
    className = 'size-6',
}: {
    name: IconName;
    className?: string;
}) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            {ICON_PATHS[name]}
        </svg>
    );
}

// What the footer repeats from the admin-edited content.
export type FooterInfo = { date: string; place: string; address: string; phone: string };

const FOOTER_CARD = 'flex flex-col gap-4 rounded-[24px] rounded-tl-none border border-white/15 bg-white/[.04] p-6 sm:p-7';
const FOOTER_LABEL = 'text-[11px] font-bold tracking-[.3em] text-champagne';
const FOOTER_LINK = 'text-white/80 hover:text-white';

// Brand on top, then the fair, quick links and contact as cards, then the company details.
// Without `info` (the 404 page) the fair card and phone number are left out.
export function SiteFooter({ info }: { info?: FooterInfo }) {
    const phoneDigits = info?.phone.replace(/\D/g, '');
    const links = [...NAV, { href: '#faq', label: '자주 묻는 질문' }];
    return (
        <footer className="relative isolate overflow-hidden bg-wine text-[14px] leading-[1.7] text-white/70">
            <div
                aria-hidden="true"
                className="absolute top-[-300px] left-1/2 -z-10 size-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,247,239,.09)_0%,rgba(44,53,42,0)_70%)]"
            />
            <div className="mx-auto flex max-w-[1100px] flex-col gap-12 px-6 pt-20 pb-[120px]">
                <div className="flex flex-col items-center gap-4 text-center">
                    <p className="m-0 border-y border-white/30 py-1.5 pr-5 pl-[calc(1.25rem+.3em)] text-[11px] font-bold tracking-[.3em] text-champagne">
                        {TOP_BANNER}
                    </p>
                    <Link href="/#top" className="mt-2 text-[clamp(30px,4vw,42px)] leading-none font-black tracking-[-.02em] text-white hover:text-white">
                        <span className="text-champagne">제주</span>웨딩박람회
                    </Link>
                    <span aria-hidden="true" className="mt-1 -rotate-3 font-script text-[clamp(26px,3vw,34px)] leading-none text-champagne/80">
                        Jeju Styling Wedding Fair
                    </span>
                    <p className="m-0 max-w-[460px] break-keep text-white/70">
                        5성 호텔에서 열리는 제주 최대규모 웨딩페어.
                        <br />
                        스드메부터 웨딩홀 · 허니문 · 혼수까지 한자리에서 비교하세요.
                    </p>
                </div>

                <div className={`grid gap-4 ${info ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                    {info && (
                        <section className={FOOTER_CARD}>
                            <h2 className={`m-0 ${FOOTER_LABEL}`}>FAIR INFO</h2>
                            <dl className="m-0 flex flex-col gap-2.5">
                                {[
                                    ['일시', info.date],
                                    ['장소', info.place],
                                    ['주소', info.address],
                                ]
                                    .filter(([, v]) => v)
                                    .map(([k, v]) => (
                                        <div key={k} className="flex gap-3">
                                            <dt className="w-8 flex-none font-bold text-white">{k}</dt>
                                            <dd className="m-0 break-keep">{v}</dd>
                                        </div>
                                    ))}
                            </dl>
                        </section>
                    )}

                    <nav aria-label="제주웨딩박람회 바로가기" className={FOOTER_CARD}>
                        <h2 className={`m-0 ${FOOTER_LABEL}`}>QUICK MENU</h2>
                        <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-1.5 p-0">
                            {links.map((n) => (
                                <li key={n.href}>
                                    <Link href={`/${n.href}`} className={FOOTER_LINK}>
                                        {n.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <section className={FOOTER_CARD}>
                        <h2 className={`m-0 ${FOOTER_LABEL}`}>CONTACT</h2>
                        {info?.phone && (
                            <a href={`tel:${phoneDigits}`} className="text-[clamp(24px,2.6vw,30px)] leading-none font-black tracking-[-.01em] text-white hover:text-champagne">
                                {info.phone}
                            </a>
                        )}
                        <p className="m-0 break-keep">참가 신청과 업체 상담 문의는 전화 또는 무료 참가신청으로 남겨 주세요.</p>
                        <Link
                            href="/#rsvp"
                            className="mt-auto self-start rounded-full bg-champagne px-6 py-3 text-sm font-bold text-ink hover:bg-white hover:text-ink"
                        >
                            무료 참가신청 +
                        </Link>
                    </section>
                </div>

                <div className="flex flex-col items-center gap-3 border-t border-white/15 pt-8 text-center text-[12px] leading-[1.8] text-white/55 md:flex-row md:items-end md:justify-between md:text-left">
                    <p className="m-0 break-keep">
                        더캐럿 · 대표자 김미경 · 사업자등록번호 262-21-00477
                        <br />
                        주소 제주특별자치도 제주시 노연로 128
                    </p>
                    <p className="m-0">
                        © 2026 제주웨딩박람회. All rights reserved.
                        <br className="md:hidden" />
                        <span className="hidden md:inline"> · </span>designed by dfill
                    </p>
                </div>
            </div>
        </footer>
    );
}
