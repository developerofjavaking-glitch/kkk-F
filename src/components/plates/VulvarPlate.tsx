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

export const VulvarPlate: React.FC<PlateProps> = ({
  selectedId,
  onSelect,
  overlayMode,
  surfaceOpacity,
  showInternalLayer,
  cycleDay,
}) => {
  const isSelected = (id: string) => selectedId === id;
  const isOvulatory = cycleDay >= 12 && cycleDay <= 15;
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
      viewBox="0 0 640 700"
      className="w-full h-full select-none"
      role="img"
      aria-label="নারীর বহিঃযৌনাঙ্গ (ভালভা), ভগাঙ্কুর, মূত্রনালী ও যোনিদ্বারের ক্লিনিক্যাল ডায়াগ্রাম"
    >
      <defs>
        <linearGradient id="vul-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4DDD1" />
          <stop offset="100%" stopColor="#E6C2AF" />
        </linearGradient>
        <linearGradient id="vul-majora" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E7BFA9" />
          <stop offset="50%" stopColor="#ECCBBE" />
          <stop offset="100%" stopColor="#E4BCA7" />
        </linearGradient>
        <linearGradient id="vul-minora" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E29596" />
          <stop offset="100%" stopColor="#C97378" />
        </linearGradient>
        <linearGradient id="vul-vestibule" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5BFC1" />
          <stop offset="100%" stopColor="#E89FA3" />
        </linearGradient>
        <linearGradient id="vul-erectile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#9333EA" stopOpacity="0.52" />
        </linearGradient>
      </defs>

      <rect x="16" y="16" width="608" height="668" rx="14" fill="#FAFAF8" stroke="#E5E7EB" strokeWidth="1" />
      <text x="34" y="44" className="text-[11px] font-medium fill-[#6B7280]">
        চিত্র ৩ · বহিঃযৌনাঙ্গ (ভালভা) · {showInternalLayer ? 'ভেতরের ৯–১১ সেমি ক্লিটোরাল কমপ্লেক্সসহ' : 'বাহ্যিক গঠন'}
      </text>

      <line x1="320" y1="62" x2="320" y2="664" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

      <path
        d="M 105 90 C 120 260, 128 450, 118 650 L 522 650 C 512 450, 520 260, 535 90 Z"
        fill="url(#vul-skin)"
        opacity={Math.max(0.3, surfaceOpacity / 100)}
      />
      <path d="M 122 140 C 148 275, 165 445, 152 630" fill="none" stroke="#C59B86" strokeWidth="1.5" opacity="0.6" />
      <path d="M 518 140 C 492 275, 475 445, 488 630" fill="none" stroke="#C59B86" strokeWidth="1.5" opacity="0.6" />

      {/* ১. মনস পিউবিস */}
      <g onClick={() => onSelect('vul-mons')} className="cursor-pointer">
        <path
          d="M 185 88 C 235 66, 405 66, 455 88 C 468 122, 438 158, 386 164 C 344 168, 296 168, 254 164 C 202 158, 172 122, 185 88 Z"
          fill="#ECC9B7"
          stroke={isSelected('vul-mons') ? accent : '#B9927E'}
          strokeWidth={isSelected('vul-mons') ? 2.6 : 1.2}
        />
        {[
          [265, 102], [292, 95], [320, 92], [348, 95], [375, 102],
          [245, 122], [280, 118], [320, 116], [360, 118], [395, 122],
          [270, 138], [305, 136], [335, 136], [370, 138],
        ].map(([fx, fy], idx) => (
          <circle key={idx} cx={fx} cy={fy} r="1.4" fill="#9A725E" opacity="0.55" />
        ))}
      </g>

      {/* ২. লেবিয়া মেজোরা */}
      <g onClick={() => onSelect('vul-labia-majora')} className="cursor-pointer">
        <path
          d="M 320 144
             C 242 154, 182 224, 176 340
             C 170 448, 206 534, 276 558
             C 295 564, 308 564, 320 560
             C 272 522, 242 442, 246 344
             C 250 248, 272 184, 320 162 Z"
          fill="url(#vul-majora)"
          stroke={isSelected('vul-labia-majora') ? accent : '#B08570'}
          strokeWidth={isSelected('vul-labia-majora') ? 2.6 : 1.4}
        />
        <path
          d="M 320 144
             C 398 154, 458 224, 464 340
             C 470 448, 434 534, 364 558
             C 345 564, 332 564, 320 560
             C 368 522, 398 442, 394 344
             C 390 248, 368 184, 320 162 Z"
          fill="url(#vul-majora)"
          stroke={isSelected('vul-labia-majora') ? accent : '#B08570'}
          strokeWidth={isSelected('vul-labia-majora') ? 2.6 : 1.4}
        />
      </g>

      {/* ভেস্টিবিউল */}
      <path
        d="M 320 184
           C 278 214, 258 292, 260 374
           C 262 456, 286 516, 320 534
           C 354 516, 378 456, 380 374
           C 382 292, 362 214, 320 184 Z"
        fill="url(#vul-vestibule)"
      />

      {/* ৩. লেবিয়া মাইনোরা */}
      <g onClick={() => onSelect('vul-labia-minora')} className="cursor-pointer">
        <path
          d="M 320 166
             C 286 184, 246 250, 238 338
             C 232 420, 256 498, 316 534
             L 320 526
             C 282 486, 264 416, 268 340
             C 272 264, 290 212, 320 194 Z"
          fill="url(#vul-minora)"
          stroke={isSelected('vul-labia-minora') ? accent : '#9F4A52'}
          strokeWidth={isSelected('vul-labia-minora') ? 2.6 : 1.3}
        />
        <path
          d="M 320 166
             C 354 184, 394 250, 402 338
             C 408 420, 384 498, 324 534
             L 320 526
             C 358 486, 376 416, 372 340
             C 368 264, 350 212, 320 194 Z"
          fill="url(#vul-minora)"
          stroke={isSelected('vul-labia-minora') ? accent : '#9F4A52'}
          strokeWidth={isSelected('vul-labia-minora') ? 2.6 : 1.3}
        />
      </g>

      {/* ৪. ক্লিটোরাল হুড */}
      <g onClick={() => onSelect('vul-prepuce')} className="cursor-pointer">
        <path
          d="M 294 198 C 304 166, 336 166, 346 198 C 340 206, 330 202, 320 202 C 310 202, 300 206, 294 198 Z"
          fill="#D98386"
          stroke={isSelected('vul-prepuce') ? accent : '#88343C'}
          strokeWidth={isSelected('vul-prepuce') ? 2.6 : 1.4}
        />
      </g>

      {/* ৫. অভ্যন্তরীণ ক্লিটোরাল কমপ্লেক্স (দেহ, ক্রুরা ও ভেস্টিবুলার বাল্ব) */}
      {showInternalLayer && (
        <g onClick={() => onSelect('vul-clitoral-complex')} className="cursor-pointer">
          <line x1="320" y1="140" x2="320" y2="188" stroke="#6D28D9" strokeWidth="2.4" strokeDasharray="3 2" />
          <path
            d="M 311 174 C 311 160, 329 160, 329 174 L 328 214 L 312 214 Z"
            fill="url(#vul-erectile)"
            stroke={isSelected('vul-clitoral-complex') ? accent : '#5B21B6'}
            strokeWidth={isSelected('vul-clitoral-complex') ? 2.4 : 1.4}
          />
          <path
            d="M 314 190 C 272 204, 224 274, 206 376 C 202 394, 218 398, 226 380 C 244 294, 282 232, 316 210 Z"
            fill="url(#vul-erectile)"
            stroke={isSelected('vul-clitoral-complex') ? accent : '#5B21B6'}
            strokeWidth={isSelected('vul-clitoral-complex') ? 2.4 : 1.3}
          />
          <path
            d="M 326 190 C 368 204, 416 274, 434 376 C 438 394, 422 398, 414 380 C 396 294, 358 232, 324 210 Z"
            fill="url(#vul-erectile)"
            stroke={isSelected('vul-clitoral-complex') ? accent : '#5B21B6'}
            strokeWidth={isSelected('vul-clitoral-complex') ? 2.4 : 1.3}
          />
          <path
            d="M 312 230 C 282 246, 260 318, 264 416 C 266 452, 286 462, 294 438 C 298 378, 296 284, 316 244 Z"
            fill="#8B5CF6"
            fillOpacity="0.48"
            stroke={isSelected('vul-clitoral-complex') ? accent : '#5B21B6'}
            strokeWidth={isSelected('vul-clitoral-complex') ? 2.2 : 1.2}
          />
          <path
            d="M 328 230 C 358 246, 380 318, 376 416 C 374 452, 354 462, 346 438 C 342 378, 344 284, 324 244 Z"
            fill="#8B5CF6"
            fillOpacity="0.48"
            stroke={isSelected('vul-clitoral-complex') ? accent : '#5B21B6'}
            strokeWidth={isSelected('vul-clitoral-complex') ? 2.2 : 1.2}
          />
        </g>
      )}

      {/* ৬. গ্ল্যান্স ক্লিটোরিস (ভগাঙ্কুর) */}
      <g onClick={() => onSelect('vul-clitoral-complex')} className="cursor-pointer">
        <ellipse
          cx="320"
          cy="214"
          rx="11"
          ry="13"
          fill="#C25964"
          stroke={isSelected('vul-clitoral-complex') ? accent : '#7F1D1D'}
          strokeWidth={isSelected('vul-clitoral-complex') ? 2.6 : 1.4}
        />
        <path d="M 312 225 Q 320 232 320 242 M 328 225 Q 320 232 320 242" fill="none" stroke="#A6525B" strokeWidth="1.1" />
      </g>

      {/* ৭. মূত্রনালীর মুখ ও স্কিনি'স গ্রন্থি */}
      <g onClick={() => onSelect('vul-urethra-skene')} className="cursor-pointer">
        <ellipse
          cx="320"
          cy="308"
          rx="13"
          ry="10"
          fill="#B94B57"
          stroke={isSelected('vul-urethra-skene') ? accent : '#7F1D1D'}
          strokeWidth={isSelected('vul-urethra-skene') ? 2.6 : 1.2}
        />
        <ellipse cx="320" cy="308" rx="4.5" ry="5.5" fill="#4C1D24" />
        <circle cx="305" cy="314" r="2.6" fill="#0F766E" />
        <circle cx="335" cy="314" r="2.6" fill="#0F766E" />
      </g>

      {/* ৮. যোনিদ্বার ও সতীচ্ছদ রিম */}
      <g onClick={() => onSelect('vul-introitus')} className="cursor-pointer">
        <ellipse
          cx="320"
          cy="416"
          rx="36"
          ry="58"
          fill="#D27A82"
          stroke={isSelected('vul-introitus') ? accent : '#88343C'}
          strokeWidth={isSelected('vul-introitus') ? 2.8 : 1.5}
        />
        <ellipse cx="320" cy="416" rx="22" ry="44" fill="#6E2630" />
        <path
          d="M 294 388 C 296 404, 294 426, 298 446 C 306 462, 334 462, 342 446 C 346 426, 344 404, 346 388"
          fill="none"
          stroke="#F5BFC1"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.7"
        />
        {isOvulatory && (
          <ellipse cx="320" cy="422" rx="14" ry="20" fill="#E0F2FE" fillOpacity="0.35" className="pointer-events-none" />
        )}
      </g>

      {/* ৯. বার্থোলিন গ্রন্থি (৪ ও ৮টা) */}
      <g onClick={() => onSelect('vul-bartholin')} className="cursor-pointer">
        <circle
          cx="256"
          cy="474"
          r="10"
          fill={isSelected('vul-bartholin') ? accent : '#D97706'}
          fillOpacity="0.75"
          stroke="#78350F"
          strokeWidth={isSelected('vul-bartholin') ? 2.4 : 1.2}
        />
        <path d="M 264 468 Q 282 454, 296 444" fill="none" stroke="#B45309" strokeWidth="1.6" strokeDasharray="3 2" />
        <circle
          cx="384"
          cy="474"
          r="10"
          fill={isSelected('vul-bartholin') ? accent : '#D97706'}
          fillOpacity="0.75"
          stroke="#78350F"
          strokeWidth={isSelected('vul-bartholin') ? 2.4 : 1.2}
        />
        <path d="M 376 468 Q 358 454, 344 444" fill="none" stroke="#B45309" strokeWidth="1.6" strokeDasharray="3 2" />
      </g>

      {/* ১০. ফোরশেট, পেরিনিয়াল বডি ও পায়ুপথ */}
      <g onClick={() => onSelect('vul-perineum')} className="cursor-pointer">
        <path
          d="M 288 518 Q 320 536 352 518"
          fill="none"
          stroke={isSelected('vul-perineum') ? accent : '#9F4A52'}
          strokeWidth={isSelected('vul-perineum') ? 3.2 : 2.2}
          strokeLinecap="round"
        />
        <rect
          x="294"
          y="536"
          width="52"
          height="54"
          rx="14"
          fill="#DFB19E"
          fillOpacity="0.65"
          stroke={isSelected('vul-perineum') ? accent : '#B08570'}
          strokeWidth={isSelected('vul-perineum') ? 2.4 : 1.1}
          strokeDasharray="3 2"
        />
        <ellipse cx="320" cy="618" rx="16" ry="12" fill="#B58272" stroke="#8C5E50" strokeWidth="1.1" />
        <ellipse cx="320" cy="618" rx="6" ry="4" fill="#6E463B" />
      </g>

      {overlayMode === 'conditions' && (
        <g className="pointer-events-none">
          <circle cx="384" cy="474" r="17" fill="none" stroke="#BE123C" strokeWidth="1.8" strokeDasharray="3 2" />
          <text x="406" y="478" className="text-[10px] font-semibold fill-[#BE123C]">৪টা বার্থোলিন সিস্ট স্থান</text>
          <path d="M 286 520 Q 320 540 354 520" fill="none" stroke="#BE123C" strokeWidth="2.5" />
          <text x="360" y="528" className="text-[10px] font-semibold fill-[#BE123C]">৬টা ফাটল অঞ্চল</text>
        </g>
      )}

      {overlayMode === 'selfcare' && (
        <g className="pointer-events-none">
          <line x1="560" y1="220" x2="560" y2="590" stroke="#1D4ED8" strokeWidth="2" />
          <polygon points="555,585 565,585 560,596" fill="#1D4ED8" />
          <text
            x="575"
            y="430"
            transform="rotate(-90 575 430)"
            className="text-[10px] font-semibold fill-[#1D4ED8]"
          >
            পরিচ্ছন্নতার দিক (সামনে → পেছনে)
          </text>
        </g>
      )}
    </svg>
  );
};
