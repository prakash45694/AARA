export default function KineticMarquee() {
  const items = [
    'AARA CLOTHINGS',
    'MEN’S LUXURY T-SHIRTS ONLY',
    '300 GSM HEAVYWEIGHT INTERLOCK',
    'DOUBLE-MERCERIZED SUPIMA COTTON',
    'YOUR STYLE. YOUR IDENTITY.',
    'MADURAI FLAGSHIP ATELIER',
  ];

  return (
    <div className="bg-gradient-to-r from-cognac via-[#8B4D2B] to-cognac py-3.5 overflow-hidden border-y border-champagne/30">
      <div className="animate-marquee flex items-center gap-10">
        {[...items, ...items, ...items].map((text, idx) => (
          <span
            key={idx}
            className="flex items-center gap-10 text-xs uppercase tracking-[0.26em] font-semibold text-alabaster whitespace-nowrap"
          >
            <span>{text}</span>
            <span className="text-champagne">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
