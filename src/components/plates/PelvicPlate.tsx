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

export const PelvicPlate: React.FC<PlateProps> = ({
  selectedId,
  onSelect,
  overlayMode,
  surfaceOpacity,
  showInternalLayer,
  cycleDay,
}) => {
  const isSelected = (id: string) => selectedId === id;

  const endoThickness =
    cycleDay <= 5
      ? 3
      : cycleDay <= 14
        ? 3 + ((cycleDay - 5) / 9) * 8
        : 11 - ((cycleDay - 14) / 14) * 1.5;

  const isMenstrual = cycleDay <= 5;
  const isOvulatory = cycleDay >= 13 && cycleDay <= 15;
  const isLuteal = cycleDay >= 16;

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
      viewBox="0 0 720 640"
      className="w-full h-full select-none"
      role="img"
      aria-label="জরায়ু, ডিম্বাশয়, সার্ভিক্স, যোনিপথ ও পেলভিক ফ্লোরের অভ্যন্তরীণ প্রস্থচ্ছেদ"
    >
      <defs>
        <linearGradient id="pel-myo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D66874" />
          <stop offset="100%" stopColor="#B84B59" />
        </linearGradient>
        <linearGradient id="pel-endo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isMenstrual ? '#991B1B' : '#BE123C'} />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
        <linearGradient id="pel-vagina" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DF838D" />
          <stop offset="100%" stopColor="#C46470" />
        </linearGradient>
      </defs>

      <rect x="16" y="16" width="688" height="608" rx="14" fill="#FAFAF8" stroke="#E5E7EB" strokeWidth="1" />
      <text x="34" y="44" className="text-[11px] font-medium fill-[#6B7280]">
        চিত্র ৪ · অভ্যন্তরীণ জরায়ু ও ডিম্বাশয় (মাঝে) এবং পেলভিক ফ্লোর ও মূত্রথলির অবস্থান (বাম)
      </text>

      {/* ব্রড লিগামেন্ট সাপোর্ট */}
      {showInternalLayer && (
        <g opacity={Math.max(0.25, surfaceOpacity / 100)} className="pointer-events-none">
          <path
            d="M 180 218 C 225 190, 290 210, 320 245 L 320 420 L 210 420 C 188 350, 175 270, 180 218 Z"
            fill="#FDE8E8"
            fillOpacity="0.45"
            stroke="#E5B8BE"
            strokeWidth="1"
          />
          <path
            d="M 540 218 C 495 190, 430 210, 400 245 L 400 420 L 510 420 C 532 350, 545 270, 540 218 Z"
            fill="#FDE8E8"
            fillOpacity="0.45"
            stroke="#E5B8BE"
            strokeWidth="1"
          />
        </g>
      )}

      {/* ১. ডিম্বনালী ও ফিম্ব্রি */}
      <g onClick={() => onSelect('pel-fallopian')} className="cursor-pointer">
        <path
          d="M 310 185 C 265 170, 200 156, 152 190 C 132 204, 124 232, 134 252"
          fill="none"
          stroke={isSelected('pel-fallopian') ? accent : '#CC6B77'}
          strokeWidth={isSelected('pel-fallopian') ? 22 : 18}
          strokeLinecap="round"
        />
        <path
          d="M 310 185 C 265 170, 200 156, 152 190 C 132 204, 124 232, 134 252"
          fill="none"
          stroke="#F8CFD4"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 134 248 L 118 265 M 134 248 L 128 272 M 134 248 L 142 272 M 134 248 L 152 262"
          stroke={isSelected('pel-fallopian') ? accent : '#BE123C'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        <path
          d="M 410 185 C 455 170, 520 156, 568 190 C 588 204, 596 232, 586 252"
          fill="none"
          stroke={isSelected('pel-fallopian') ? accent : '#CC6B77'}
          strokeWidth={isSelected('pel-fallopian') ? 22 : 18}
          strokeLinecap="round"
        />
        <path
          d="M 410 185 C 455 170, 520 156, 568 190 C 588 204, 596 232, 586 252"
          fill="none"
          stroke="#F8CFD4"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 586 248 L 602 265 M 586 248 L 592 272 M 586 248 L 578 272 M 586 248 L 568 262"
          stroke={isSelected('pel-fallopian') ? accent : '#BE123C'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* ২. ডিম্বাশয় (চক্র-ভিত্তিক পরিবর্তনশীল ফলিকল) */}
      <g onClick={() => onSelect('pel-ovaries')} className="cursor-pointer">
        <line x1="305" y1="210" x2="218" y2="262" stroke="#E5B8BE" strokeWidth="5" strokeLinecap="round" />
        <line x1="415" y1="210" x2="502" y2="262" stroke="#E5B8BE" strokeWidth="5" strokeLinecap="round" />

        <ellipse
          cx="184"
          cy="270"
          rx="42"
          ry="26"
          fill="#FDE68A"
          stroke={isSelected('pel-ovaries') ? accent : '#D97706'}
          strokeWidth={isSelected('pel-ovaries') ? 2.8 : 1.5}
        />
        <circle cx="168" cy="264" r="5" fill="#F59E0B" opacity="0.6" />
        <circle cx="188" cy="276" r="7" fill="#F59E0B" opacity="0.6" />
        <circle cx="204" cy="262" r="4" fill="#F59E0B" opacity="0.6" />

        <ellipse
          cx="536"
          cy="270"
          rx="44"
          ry="27"
          fill="#FDE68A"
          stroke={isSelected('pel-ovaries') ? accent : '#D97706'}
          strokeWidth={isSelected('pel-ovaries') ? 2.8 : 1.5}
        />
        <circle cx="514" cy="266" r="4.5" fill="#F59E0B" opacity="0.65" />
        <circle cx="556" cy="278" r="5" fill="#F59E0B" opacity="0.65" />
        {!isLuteal ? (
          <circle
            cx="536"
            cy="266"
            r={isOvulatory ? 14 : Math.max(6, (cycleDay / 14) * 13)}
            fill={isOvulatory ? '#38BDF8' : '#7DD3FC'}
            stroke="#0284C7"
            strokeWidth="1.6"
          />
        ) : (
          <path
            d="M 526 258 C 534 252, 548 256, 548 268 C 548 278, 536 282, 526 276 C 520 270, 520 262, 526 258 Z"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="1.6"
          />
        )}
        <text x="490" y="314" className="text-[10px] font-medium fill-[#92400E]">
          {isLuteal ? 'কর্পাস লুটিয়াম' : isOvulatory ? 'পরিণত ডিম্বস্ফোটন' : 'বর্ধনশীল ফলিকল'}
        </text>
      </g>

      {/* ৩. জরায়ু (মায়োমেট্রিয়াম) */}
      <g onClick={() => onSelect('pel-uterus')} className="cursor-pointer">
        <path
          d="M 304 176
             C 326 144, 394 144, 416 176
             C 430 198, 416 266, 394 316
             C 386 334, 384 352, 384 378
             L 336 378
             C 336 352, 334 334, 326 316
             C 304 266, 290 198, 304 176 Z"
          fill="url(#pel-myo)"
          stroke={isSelected('pel-uterus') ? accent : '#881337'}
          strokeWidth={isSelected('pel-uterus') ? 3 : 1.6}
        />
      </g>

      {/* ৪. এন্ডোমেট্রিয়াম (দিন অনুযায়ী পুরুত্ব) */}
      <g onClick={() => onSelect('pel-endometrium')} className="cursor-pointer">
        <path
          d={`M ${360 - 28 - endoThickness * 0.8} 198
              Q 360 ${186 - endoThickness * 0.4}, ${360 + 28 + endoThickness * 0.8} 198
              C ${360 + 22 + endoThickness * 0.6} 240, ${360 + 8 + endoThickness * 0.3} 288, 365 322
              L 355 322
              C ${360 - 8 - endoThickness * 0.3} 288, ${360 - 22 - endoThickness * 0.6} 240, ${360 - 28 - endoThickness * 0.8} 198 Z`}
          fill="url(#pel-endo)"
          stroke={isSelected('pel-endometrium') ? accent : '#FFE4E6'}
          strokeWidth={isSelected('pel-endometrium') ? 2.5 : 1.2}
        />
        <path
          d="M 340 206 Q 360 202 380 206 C 374 238, 365 280, 362 322 L 358 322 C 355 280, 346 238, 340 206 Z"
          fill={isMenstrual ? '#7F1D1D' : '#4C0519'}
          opacity="0.72"
        />
      </g>

      {/* ৫. সার্ভিক্স (জরায়ুমুখ) */}
      <g onClick={() => onSelect('pel-cervix')} className="cursor-pointer">
        <path
          d="M 336 322 L 384 322 L 386 382 C 386 394, 372 400, 360 400 C 348 400, 334 394, 334 382 Z"
          fill="#C86371"
          stroke={isSelected('pel-cervix') ? accent : '#881337'}
          strokeWidth={isSelected('pel-cervix') ? 2.8 : 1.5}
        />
        <path
          d="M 357 322 L 356 398 L 364 398 L 363 322 Z"
          fill={isOvulatory ? '#BAE6FD' : '#6E2630'}
        />
        <circle cx="360" cy="397" r="4" fill="#FDE047" stroke="#854D0E" strokeWidth="1" />
      </g>

      {/* ৬. যোনিপথ ও রুগি ভাঁজ */}
      <g onClick={() => onSelect('pel-vaginal-canal')} className="cursor-pointer">
        <path
          d="M 326 368
             C 316 376, 316 408, 322 440
             L 322 572
             L 398 572
             L 398 440
             C 404 408, 404 376, 394 368
             L 386 368
             L 386 396
             C 374 404, 346 404, 334 396
             L 334 368 Z"
          fill="url(#pel-vagina)"
          stroke={isSelected('pel-vaginal-canal') ? accent : '#881337'}
          strokeWidth={isSelected('pel-vaginal-canal') ? 2.8 : 1.5}
        />
        <rect x="336" y="402" width="48" height="170" fill="#8C313F" opacity="0.65" />
        {[420, 442, 464, 486, 508, 530, 552].map((ry, i) => (
          <path
            key={i}
            d={`M 336 ${ry} Q 360 ${ry + 7} 384 ${ry}`}
            fill="none"
            stroke="#F4B2B8"
            strokeWidth="2.2"
            opacity="0.7"
          />
        ))}
      </g>

      {/* ৭. বাম ইনসেট: পেলভিক ফ্লোর ও মূত্রথলি */}
      <g transform="translate(34, 340)" onClick={() => onSelect('pel-bladder-floor')} className="cursor-pointer">
        <rect
          x="0"
          y="0"
          width="210"
          height="245"
          rx="10"
          fill="#FFFFFF"
          stroke={isSelected('pel-bladder-floor') ? accent : '#E5E7EB'}
          strokeWidth={isSelected('pel-bladder-floor') ? 2.4 : 1}
        />
        <text x="14" y="24" className="text-[11px] font-semibold fill-[#111827]">
          পেলভিক ফ্লোর ও মূত্রথলি
        </text>
        <text x="14" y="39" className="text-[10px] fill-[#6B7280]">
          সামনে মূত্রথলি, নিচে পেশী দোলনা
        </text>

        <ellipse cx="44" cy="148" rx="10" ry="18" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.2" />
        <text x="20" y="182" className="text-[9px] fill-[#64748B]">পিউবিস</text>

        <path
          d="M 56 105 C 70 84, 118 86, 114 128 C 110 152, 66 154, 56 128 Z"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="1.4"
        />
        <path d="M 78 148 L 66 190" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
        <text x="68" y="122" className="text-[9px] font-medium fill-[#92400E]">মূত্রথলি</text>

        <path
          d="M 106 72 C 122 60, 148 70, 142 92 C 138 112, 128 134, 122 146 L 104 192"
          fill="none"
          stroke="#BE123C"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.7"
        />

        <path
          d="M 164 78 C 174 116, 174 156, 158 194"
          fill="none"
          stroke="#A16207"
          strokeWidth="14"
          strokeLinecap="round"
          opacity="0.45"
        />

        <path
          d="M 46 168 Q 112 214 182 174"
          fill="none"
          stroke={isSelected('pel-bladder-floor') ? accent : '#0F766E'}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <text x="48" y="226" className="text-[10px] font-semibold fill-[#0F766E]">
          লিভেটর অ্যানাই পেশী দোলনা
        </text>
      </g>

      {overlayMode === 'conditions' && (
        <g className="pointer-events-none">
          <circle cx="360" cy="397" r="14" fill="none" stroke="#BE123C" strokeWidth="1.8" strokeDasharray="3 2" />
          <text x="404" y="401" className="text-[10px] font-semibold fill-[#BE123C]">প্যাপ / HPV পরীক্ষার স্থান</text>
          <circle cx="242" cy="172" r="12" fill="none" stroke="#BE123C" strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="150" y="148" className="text-[10px] font-semibold fill-[#BE123C]">এক্টোপিক ঝুঁকি স্থান</text>
        </g>
      )}
    </svg>
  );
};
