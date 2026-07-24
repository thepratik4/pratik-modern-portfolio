import Link from 'next/link';

/* ── Logo Component ──────────────────────────────
   Replaced SVG logo images with a text-based logo
   showing "Pratik Bagul" to personalize the brand.
   ─────────────────────────────────────────────── */
const Logo = (props: { sticky: boolean }) => {
    const { sticky } = props;
    return (
        <Link href="/" className="flex items-center gap-0.5">
            {/* Full name — shown on xsm+ screens */}
            <span className={`hidden xsm:block font-black tracking-tight text-xl transition-colors duration-300 text-white`}>
                Pratik
            </span>
            <span className={`hidden xsm:block font-black tracking-tight text-xl transition-colors duration-300 text-primary`}>
                Bagul
            </span>

            {/* Monogram — shown on small screens */}
            <span className={`block xsm:hidden font-black text-2xl transition-colors duration-300 text-white`}>
                PB
            </span>
        </Link>
    );
};

export default Logo;
