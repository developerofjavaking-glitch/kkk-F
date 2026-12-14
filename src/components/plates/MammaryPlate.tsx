import React from 'react';
import { OverlayMode } from '../../data/anatomyData';

interface PlateProps {
  selectedId: string;
  onSelect: (id: string) => void;
  overlayMode: OverlayMode;
  surfaceOpacity: number;
  showInternalLayer: boolean;
  cycleDay: number;
}

export const MammaryPlate: React.FC<PlateProps> = ({
  selectedId,
  onSelect,
  overlayMode,
  surfaceOpacity,
  showInternalLayer,
  cycleDay,
}) => {
  const isSelected = (id: string) => selectedId === id;
  const isLutealSwelling = cycleDay >= 19 && cycleDay <= 28;
  const swellingScale = isLutealSwelling ? 1.07 : 1;

  const accent =
    overlayMode === 'conditions'
      ? '#BE123C'
      : overlayMode === 'hormonal'
        ? '#B45309'
        : overlayMode === 'selfcare'
          ? '#1D4ED8'
          : '#0F766E';

  return (
    <svg
      viewBox="0 0 720 620"
      className="w-full h-full select-none"
      role="img"
      aria-label="স্তন, দুগ্ধগ্রন্থি, অ্যারিওলা ও নিপলের লম্বচ্ছেদ এবং বগলের লসিকা গ্রন্থির ডায়াগ্রাম"
    >
      <defs>
        <linearGradient id="mam-skin" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#F4DDD0" />
          <stop offset="100%" stopColor="#E9C3AF" />
        </linearGradient>
        <linearGradient id="mam-fat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FCD34D" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id="mam-muscle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B91C1C" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#DC2626" stopOpacity="0.62" />
        </linearGradient>
        <radialGradient id="mam-lobe-grad" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FDA4AF" />
          <stop offset="100%" stopColor="#E11D48" stopOpacity="0.85" />
        </radialGradient>
      </defs>

      <rect x="16" y="16" width="688" height="588" rx="14" fill="#FAFAF8" stroke="#E5E7EB" strokeWidth="1" />
      <text x="34" y="45" className="text-[11px] font-medium fill-[#6B7280]">
        চিত্র ২ · স্তন ও নিপলের লম্বচ্ছেদ (বাম) এবং বগলের লসিকা ও ৪ ভাগ মানচিত্র (ডান)
      </text>

      {/* ==================== বাম: স্তনের লম্বচ্ছেদ ==================== */}
      <g transform="translate(0, 10)">
        {/* ২য়–৬ষ্ঠ পাঁজর ও পেশী */}
        {[120, 185, 250, 315, 380, 445].map((ry, idx) => (
          <g key={idx}>
            {idx < 5 && (
              <rect x="64" y={ry + 18} width="32" height="44" fill="#DC2626" fillOpacity="0.32" />
            )}
            <ellipse cx="80" cy={ry} rx="18" ry="22" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <ellipse cx="80" cy={ry} rx="11" ry="14" fill="#E2E8F0" />
            <text x="34" y={ry + 4} className="text-[10px] fill-[#64748B]">
              পাঁজর {idx + 2}
            </text>
          </g>
        ))}

        {/* পেক্টোরালিস মেজর পেশী */}
        <g onClick={() => onSelect('mam-pectoralis')} className="cursor-pointer">
          <path
            d="M 110 86 L 146 92 C 156 175, 162 290, 150 475 L 106 475 Z"
            fill="url(#mam-muscle)"
            stroke={isSelected('mam-pectoralis') ? accent : '#991B1B'}
            strokeWidth={isSelected('mam-pectoralis') ? 2.6 : 1.2}
          />
          {[130, 175, 220, 265, 310, 355, 400, 440].map((my, i) => (
            <line key={i} x1="114" y1={my} x2="148" y2={my + 6} stroke="#7F1D1D" strokeWidth="0.9" opacity="0.45" />
          ))}
          <path
            d="M 149 94 C 160 185, 165 290, 154 474"
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="6"
            opacity="0.7"
          />
        </g>

        {/* চর্বি স্তর (Adipose Tissue) */}
        <g onClick={() => onSelect('mam-adipose')} className="cursor-pointer">
          <path
            d="M 154 96
               C 210 104, 305 154, 385 232
               C 418 265, 438 286, 444 302
               C 449 312, 464 316, 464 328
               C 464 340, 448 342, 442 352
               C 430 374, 405 426, 358 456
               C 305 490, 220 486, 154 472 Z"
            fill="url(#mam-fat)"
            stroke={isSelected('mam-adipose') ? accent : '#D97706'}
            strokeWidth={isSelected('mam-adipose') ? 2.6 : 1.3}
          />
          {[
            [210, 152, 22],
            [256, 178, 24],
            [304, 206, 20],
            [196, 206, 20],
            [212, 418, 26],
            [268, 434, 25],
            [322, 424, 22],
            [368, 392, 18],
          ].map(([cx, cy, r], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={r}
              fill="#FEF08A"
              fillOpacity="0.65"
              stroke="#EAB308"
              strokeWidth="0.9"
              strokeDasharray="3 2"
            />
          ))}
        </g>

        {/* ত্বকের আবরণ */}
        <path
          d="M 154 90
             C 214 98, 312 150, 392 228
             C 424 260, 444 282, 449 298
             C 454 308, 470 314, 470 328
             C 470 342, 453 346, 447 356
             C 434 380, 408 432, 360 462
             C 304 496, 218 492, 154 478"
          fill="url(#mam-skin)"
          fillOpacity={Math.min(0.65, (surfaceOpacity / 100) * 0.65)}
          stroke="#C59B86"
          strokeWidth="4"
          className="pointer-events-none"
        />

        {/* কুপার্স লিগামেন্ট */}
        <g onClick={() => onSelect('mam-coopers')} className="cursor-pointer">
          {[
            'M 158 145 Q 230 162, 294 172',
            'M 162 200 Q 255 215, 344 218',
            'M 164 268 Q 275 268, 394 252',
            'M 164 335 Q 270 345, 412 372',
            'M 162 400 Q 260 412, 364 434',
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={isSelected('mam-coopers') ? accent : '#475569'}
              strokeWidth={isSelected('mam-coopers') ? 3 : 1.7}
              strokeLinecap="round"
            />
          ))}
        </g>

        {/* স্তন লোব ও অ্যালভিওলি */}
        {showInternalLayer && (
          <g onClick={() => onSelect('mam-lobules')} className="cursor-pointer">
            {[
              { cx: 230, cy: 235, rot: -15 },
              { cx: 245, cy: 282, rot: -5 },
              { cx: 220, cy: 328, rot: 4 },
              { cx: 252, cy: 368, rot: 14 },
              { cx: 295, cy: 262, rot: -10 },
              { cx: 300, cy: 325, rot: 5 },
              { cx: 296, cy: 382, rot: 15 },
            ].map((lobe, idx) => (
              <g
                key={idx}
                transform={`translate(${lobe.cx}, ${lobe.cy}) rotate(${lobe.rot}) scale(${swellingScale})`}
              >
                <circle cx="-12" cy="-8" r="9" fill="url(#mam-lobe-grad)" stroke={isSelected('mam-lobules') ? accent : '#9F1239'} strokeWidth={isSelected('mam-lobules') ? 2 : 0.9} />
                <circle cx="0" cy="-12" r="10" fill="url(#mam-lobe-grad)" stroke={isSelected('mam-lobules') ? accent : '#9F1239'} strokeWidth={isSelected('mam-lobules') ? 2 : 0.9} />
                <circle cx="11" cy="-4" r="9" fill="url(#mam-lobe-grad)" stroke={isSelected('mam-lobules') ? accent : '#9F1239'} strokeWidth={isSelected('mam-lobules') ? 2 : 0.9} />
                <circle cx="-8" cy="7" r="9.5" fill="url(#mam-lobe-grad)" stroke={isSelected('mam-lobules') ? accent : '#9F1239'} strokeWidth={isSelected('mam-lobules') ? 2 : 0.9} />
                <circle cx="6" cy="10" r="9" fill="url(#mam-lobe-grad)" stroke={isSelected('mam-lobules') ? accent : '#9F1239'} strokeWidth={isSelected('mam-lobules') ? 2 : 0.9} />
                {isLutealSwelling && (
                  <circle cx="0" cy="0" r="19" fill="#B45309" fillOpacity="0.16" className="pointer-events-none" />
                )}
              </g>
            ))}
          </g>
        )}

        {/* দুগ্ধনালী ও অ্যাম্পুলা */}
        {showInternalLayer && (
          <g onClick={() => onSelect('mam-ducts')} className="cursor-pointer">
            {[
              'M 238 238 Q 320 265, 392 316 Q 418 324, 464 324',
              'M 255 282 Q 332 294, 398 320 Q 422 326, 465 327',
              'M 228 328 Q 324 328, 398 326 L 465 329',
              'M 260 368 Q 340 356, 398 334 Q 422 330, 464 331',
              'M 304 265 Q 354 288, 398 318',
              'M 304 382 Q 354 362, 398 336',
            ].map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke={isSelected('mam-ducts') ? accent : '#0284C7'}
                strokeWidth={isSelected('mam-ducts') ? 3.4 : 2.2}
                strokeLinecap="round"
              />
            ))}
            {[319, 325, 331, 337].map((sy, idx) => (
              <ellipse
                key={idx}
                cx="415"
                cy={sy}
                rx="9"
                ry="3"
                fill={isSelected('mam-ducts') ? accent : '#38BDF8'}
                fillOpacity="0.7"
                stroke="#0369A1"
                strokeWidth="0.9"
              />
            ))}
          </g>
        )}

        {/* নিপল, অ্যারিওলা ও মন্টিগোমারি গ্রন্থি */}
        <g onClick={() => onSelect('mam-nipple-areola')} className="cursor-pointer">
          <path
            d="M 432 282 C 443 295, 448 308, 449 328 C 448 348, 442 362, 430 374"
            fill="none"
            stroke={isSelected('mam-nipple-areola') ? accent : '#9D5C4E'}
            strokeWidth={isSelected('mam-nipple-areola') ? 5 : 4}
            strokeLinecap="round"
          />
          <path
            d="M 447 312 C 460 314, 470 318, 470 328 C 470 338, 460 342, 447 344 Z"
            fill="#B97365"
            stroke={isSelected('mam-nipple-areola') ? accent : '#7C3F33'}
            strokeWidth={isSelected('mam-nipple-areola') ? 2.4 : 1.3}
          />
          <circle cx="439" cy="296" r="2.6" fill="#9D5C4E" />
          <circle cx="442" cy="358" r="2.6" fill="#9D5C4E" />
          <text x="415" y="274" className="text-[10px] font-medium fill-[#7C3F33]">অ্যারিওলা</text>
          <text x="456" y="308" className="text-[10px] font-semibold fill-[#7C3F33]">নিপল</text>
        </g>

        {overlayMode === 'conditions' && (
          <g className="pointer-events-none">
            <circle cx="296" cy="260" r="14" fill="none" stroke="#BE123C" strokeWidth="1.8" strokeDasharray="3 2" />
            <text x="260" y="240" className="text-[10px] font-semibold fill-[#BE123C]">সিস্ট / চাকা উৎপত্তি অঞ্চল</text>
            <circle cx="415" cy="328" r="12" fill="none" stroke="#BE123C" strokeWidth="1.5" strokeDasharray="2 2" />
          </g>
        )}

        {overlayMode === 'selfcare' && (
          <g className="pointer-events-none" opacity="0.85">
            <path
              d="M 190 155 L 190 430 M 235 170 L 235 445 M 280 195 L 280 445 M 325 225 L 325 430"
              stroke="#1D4ED8"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            <text x="180" y="144" className="text-[10px] font-semibold fill-[#1D4ED8]">ওপর-নিচ আঙুল পরীক্ষা রেখা</text>
          </g>
        )}
      </g>

      {/* ==================== ডান: সম্মুখ কোয়াড্র্যান্ট ও বগলের লসিকা ==================== */}
      <g transform="translate(490, 72)">
        <rect x="0" y="0" width="194" height="465" rx="10" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1" />
        <text x="14" y="24" className="text-[11px] font-semibold fill-[#111827]">
          স্তনের ৪ ভাগ ও লসিকা পথ
        </text>
        <text x="14" y="40" className="text-[10px] fill-[#6B7280]">
          সম্মুখ দৃশ্য ও বগলের সংযোগ
        </text>

        <g transform="translate(97, 235)">
          <circle cx="0" cy="0" r="68" fill="#FDE8E1" stroke="#C59B86" strokeWidth="1.4" />
          <line x1="-68" y1="0" x2="68" y2="0" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="0" y1="-68" x2="0" y2="68" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
          <text x="-52" y="-24" className="text-[9px] font-medium fill-[#475569]">উপর-ভেতর</text>
          <text x="10" y="-24" className="text-[9px] font-bold fill-[#0F766E]">উপর-বাইরে</text>
          <text x="-52" y="34" className="text-[9px] font-medium fill-[#475569]">নিচ-ভেতর</text>
          <text x="10" y="34" className="text-[9px] font-medium fill-[#475569]">নিচ-বাইরে</text>
          <circle cx="0" cy="0" r="17" fill="#D59A89" opacity="0.82" />
          <circle cx="0" cy="0" r="6" fill="#A66556" />
        </g>

        <g onClick={() => onSelect('mam-axillary-nodes')} className="cursor-pointer">
          <path
            d="M 132 184 C 148 164, 165 138, 172 110 C 178 92, 160 84, 148 102 C 136 124, 122 150, 114 172 Z"
            fill={isSelected('mam-axillary-nodes') ? accent : '#FDA4AF'}
            fillOpacity={isSelected('mam-axillary-nodes') ? 0.42 : 0.28}
            stroke={isSelected('mam-axillary-nodes') ? accent : '#E11D48'}
            strokeWidth={isSelected('mam-axillary-nodes') ? 2.2 : 1.2}
            strokeDasharray="3 2"
          />
          <path d="M 118 205 Q 145 162, 162 118" fill="none" stroke="#059669" strokeWidth="1.8" />
          <path d="M 102 225 Q 134 180, 158 130" fill="none" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 2" />
          {[
            [154, 142],
            [162, 124],
            [150, 118],
            [165, 102],
            [144, 92],
            [126, 78],
          ].map(([nx, ny], i) => (
            <circle
              key={i}
              cx={nx}
              cy={ny}
              r="5"
              fill={isSelected('mam-axillary-nodes') ? accent : '#10B981'}
              stroke="#064E3B"
              strokeWidth="1"
            />
          ))}
          <text x="14" y="96" className="text-[10px] font-semibold fill-[#065F46]">৭৫% বগলের দিকে</text>
          <text x="14" y="110" className="text-[10px] fill-[#065F46]">লসিকা প্রবাহ</text>
        </g>

        <g opacity="0.75">
          {[198, 224, 250].map((py, idx) => (
            <circle key={idx} cx="20" cy={py} r="3.5" fill="#10B981" stroke="#064E3B" strokeWidth="0.9" />
          ))}
          <text x="12" y="348" className="text-[9px] fill-[#64748B]">২৫% বুকের মাঝের গ্রন্থি</text>
        </g>

        <g transform="translate(14, 386)" className="text-[10px] fill-[#4B5563]">
          <text x="0" y="0" className="font-semibold fill-[#111827]">মানচিত্র নির্দেশিকা</text>
          <text x="0" y="18">উপর-বাইরে: ৫০% ঘনত্ব থাকে</text>
          <text x="0" y="34">নিপল ও অ্যারিওলা কেন্দ্রস্থল</text>
          <text x="0" y="50" className="fill-[#0F766E]">সবুজ বিন্দু: বগলের লসিকা গ্রন্থি</text>
        </g>
      </g>
    </svg>
  );
};
