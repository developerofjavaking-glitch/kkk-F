import React from 'react';
import { OverlayMode } from '../../data/anatomyData';

interface PlateProps {
  selectedId: string;
  onSelect: (id: string) => void;
  overlayMode: OverlayMode;
  surfaceOpacity: number;
  showInternalLayer: boolean;
  cycleDay: number;
  bodyVariant?: 'female' | 'male';
}

export const FullBodyPlate: React.FC<PlateProps> = ({
  selectedId,
  onSelect,
  overlayMode,
  surfaceOpacity,
  showInternalLayer,
  bodyVariant = 'female',
}) => {
  const isSelected = (id: string) => selectedId === id;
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
      viewBox="0 0 600 780"
      className="w-full h-full select-none"
      role="img"
      aria-label="নারীর পূর্ণাঙ্গ মানবদেহ ও অঙ্গতন্ত্রের অ্যানাটমি ডায়াগ্রাম"
    >
      <defs>
        <linearGradient id="fb-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3DCD0" />
          <stop offset="50%" stopColor="#ECCBB9" />
          <stop offset="100%" stopColor="#E4BCA7" />
        </linearGradient>
        <radialGradient id="fb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <pattern id="fb-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#E5E7EB" strokeWidth="0.6" />
        </pattern>
      </defs>

      {/* ক্লিনিক্যাল গ্রিড ব্যাকগ্রাউন্ড */}
      <rect x="0" y="0" width="600" height="780" fill="url(#fb-grid)" opacity="0.55" />

      {/* দেহের মধ্যরেখা ও অ্যানাটমিক্যাল প্লেন */}
      <line x1="300" y1="24" x2="300" y2="756" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="70" y1="230" x2="530" y2="230" stroke="#E2E8F0" strokeWidth="0.8" strokeDasharray="2 4" />
      <line x1="70" y1="430" x2="530" y2="430" stroke="#E2E8F0" strokeWidth="0.8" strokeDasharray="2 4" />

      <text x="20" y="28" className="text-[11px] font-medium fill-[#6B7280]">
        চিত্র ১ · পূর্ণাঙ্গ নারীদেহ (বাহ্যিক ও অভ্যন্তরীণ স্তর)
      </text>

      {/* পূর্ণাঙ্গ মানবদেহ সিলুয়েট */}
      <g
        onClick={() => onSelect('fb-integumentary')}
        className="cursor-pointer transition-opacity duration-200"
        style={{ opacity: Math.max(0.28, surfaceOpacity / 100) }}
      >
        {bodyVariant === 'female' ? (
          <path
            d="M 300 42
               C 324 42, 336 62, 335 84
               C 334 104, 322 117, 316 123
               L 317 142
               C 340 148, 376 160, 392 178
               C 406 194, 418 242, 428 292
               C 437 336, 449 382, 456 410
               C 461 428, 454 446, 443 446
               C 434 446, 429 432, 426 412
               C 418 372, 405 324, 394 282
               C 388 258, 381 232, 374 214
               C 374 236, 373 268, 367 298
               C 360 328, 349 348, 349 368
               C 349 390, 372 420, 377 458
               C 382 496, 374 544, 363 598
               C 354 642, 347 694, 343 726
               C 341 742, 334 750, 323 750
               C 314 750, 312 738, 314 720
               C 317 678, 318 624, 317 578
               C 315 538, 307 492, 300 482
               C 293 492, 285 538, 283 578
               C 282 624, 283 678, 286 720
               C 288 738, 286 750, 277 750
               C 266 750, 259 742, 257 726
               C 253 694, 246 642, 237 598
               C 226 544, 218 496, 223 458
               C 228 420, 251 390, 251 368
               C 251 348, 240 328, 233 298
               C 227 268, 226 236, 226 214
               C 219 232, 212 258, 206 282
               C 195 324, 182 372, 174 412
               C 171 432, 166 446, 157 446
               C 146 446, 139 428, 144 410
               C 151 382, 163 336, 172 292
               C 182 242, 194 194, 208 178
               C 224 160, 260 148, 283 142
               L 284 123
               C 278 117, 266 104, 265 84
               C 264 62, 276 42, 300 42 Z"
            fill="url(#fb-skin)"
            stroke={isSelected('fb-integumentary') ? accent : '#B9927E'}
            strokeWidth={isSelected('fb-integumentary') ? 2.4 : 1.3}
          />
        ) : (
          <path
            d="M 300 40
               C 326 40, 338 61, 337 84
               C 336 105, 324 118, 319 124
               L 321 142
               C 350 148, 392 160, 408 180
               C 422 198, 430 248, 439 298
               C 447 342, 456 384, 462 412
               C 466 430, 459 448, 448 448
               C 438 448, 434 434, 430 412
               C 422 370, 410 322, 398 280
               C 392 256, 386 232, 381 214
               C 380 242, 376 280, 369 316
               C 362 346, 358 370, 360 398
               C 363 426, 370 456, 370 492
               C 370 532, 363 576, 356 618
               C 350 656, 346 696, 343 728
               C 341 744, 333 752, 322 752
               C 313 752, 311 738, 313 720
               C 316 676, 317 624, 315 578
               C 313 538, 307 492, 300 482
               C 293 492, 287 538, 285 578
               C 283 624, 284 676, 287 720
               C 289 738, 287 752, 278 752
               C 267 752, 259 744, 257 728
               C 254 696, 250 656, 244 618
               C 237 576, 230 532, 230 492
               C 230 456, 237 426, 240 398
               C 242 370, 238 346, 231 316
               C 224 280, 220 242, 219 214
               C 214 232, 208 256, 202 280
               C 190 322, 178 370, 170 412
               C 166 434, 162 448, 152 448
               C 141 448, 134 430, 138 412
               C 144 384, 153 342, 161 298
               C 170 248, 178 198, 192 180
               C 208 160, 250 148, 279 142
               L 281 124
               C 276 118, 264 105, 263 84
               C 262 61, 274 40, 300 40 Z"
            fill="url(#fb-skin)"
            stroke={isSelected('fb-integumentary') ? accent : '#B9927E'}
            strokeWidth={isSelected('fb-integumentary') ? 2.4 : 1.3}
          />
        )}

        {/* দেহের বাহ্যিক অ্যানাটমিক্যাল ল্যান্ডমার্ক: কলারবোন, নাভি, স্তন ও নিপল, ভালভা অঞ্চল */}
        <path d="M 244 166 Q 272 174 294 170 M 356 166 Q 328 174 306 170" fill="none" stroke="#C59B86" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="300" cy="368" r="2.8" fill="#B5846D" />

        {bodyVariant === 'female' ? (
          <g>
            {/* স্তন, অ্যারিওলা ও নিপল (দুই পাশে স্পষ্ট ক্লিনিক্যাল গঠন) */}
            <g onClick={(e) => { e.stopPropagation(); onSelect('fb-mammary-region'); }} className="cursor-pointer">
              <path d="M 242 220 C 231 248, 243 272, 268 273 C 287 274, 295 256, 291 234" fill="#E9BEA8" fillOpacity="0.45" stroke="#AE7D67" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M 358 220 C 369 248, 357 272, 332 273 C 313 274, 305 256, 309 234" fill="#E9BEA8" fillOpacity="0.45" stroke="#AE7D67" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="266" cy="252" r="8.5" fill="#CF8D7B" opacity="0.78" />
              <circle cx="266" cy="252" r="2.8" fill="#9E5B4C" />
              <circle cx="334" cy="252" r="8.5" fill="#CF8D7B" opacity="0.78" />
              <circle cx="334" cy="252" r="2.8" fill="#9E5B4C" />
            </g>

            {/* মনস পিউবিস ও বহিঃযৌনাঙ্গ ল্যান্ডমার্ক */}
            <g onClick={(e) => { e.stopPropagation(); onSelect('fb-pelvic-region'); }} className="cursor-pointer">
              <path d="M 272 424 Q 300 442 328 424" fill="none" stroke="#B07F6A" strokeWidth="1.3" />
              <path d="M 294 446 Q 300 474 306 446" fill="#D59A89" fillOpacity="0.45" stroke="#A66D5D" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="300" y1="448" x2="300" y2="472" stroke="#8C5245" strokeWidth="1.3" strokeLinecap="round" />
            </g>
          </g>
        ) : (
          <g>
            <path d="M 238 242 Q 268 250 294 240 M 362 242 Q 332 250 306 240" fill="none" stroke="#BA8D78" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="262" cy="238" r="4" fill="#C98F7E" opacity="0.6" />
            <circle cx="338" cy="238" r="4" fill="#C98F7E" opacity="0.6" />
          </g>
        )}
      </g>

      {/* অভ্যন্তরীণ অঙ্গতন্ত্র স্তর */}
      {showInternalLayer && (
        <g className="transition-opacity duration-300">
          {/* পাঁজর ও পেলভিক হাড়ের রেফারেন্স */}
          <g stroke="#94A3B8" strokeWidth="1.1" fill="none" opacity="0.45">
            <rect x="296" y="170" width="8" height="92" rx="4" fill="#E2E8F0" />
            {[186, 202, 218, 234, 250, 266].map((y, idx) => (
              <path
                key={idx}
                d={`M 296 ${y} C 266 ${y - 4}, ${242 - idx * 2} ${y + 8}, ${246 - idx * 2} ${y + 18} M 304 ${y} C 334 ${y - 4}, ${358 + idx * 2} ${y + 8}, ${354 + idx * 2} ${y + 18}`}
              />
            ))}
            <path d="M 244 398 C 234 424, 250 462, 286 468 L 314 468 C 350 462, 366 424, 356 398 C 340 416, 322 418, 300 418 C 278 418, 260 416, 244 398 Z" fill="#E2E8F0" fillOpacity="0.35" />
          </g>

          {/* ১. হাইপোথ্যালামাস-পিটুইটারি */}
          <g onClick={() => onSelect('fb-neuroendocrine')} className="cursor-pointer">
            <ellipse
              cx="300"
              cy="68"
              rx="22"
              ry="16"
              fill={isSelected('fb-neuroendocrine') ? accent : '#0F766E'}
              fillOpacity={isSelected('fb-neuroendocrine') ? 0.35 : 0.18}
              stroke={isSelected('fb-neuroendocrine') ? accent : '#0F766E'}
              strokeWidth={isSelected('fb-neuroendocrine') ? 2.2 : 1.2}
            />
            <circle cx="300" cy="74" r="4.5" fill="#BE123C" />
            <line x1="300" y1="79" x2="300" y2="132" stroke="#0F766E" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
          </g>

          {/* ২. থাইরয়েড */}
          <g onClick={() => onSelect('fb-thyroid')} className="cursor-pointer">
            <path
              d="M 288 134 C 283 130, 280 144, 289 148 C 294 150, 297 144, 300 144 C 303 144, 306 150, 311 148 C 320 144, 317 130, 312 134 C 308 138, 303 139, 300 139 C 297 139, 292 138, 288 134 Z"
              fill={isSelected('fb-thyroid') ? accent : '#D97706'}
              fillOpacity={isSelected('fb-thyroid') ? 0.8 : 0.55}
              stroke={isSelected('fb-thyroid') ? '#111827' : '#92400E'}
              strokeWidth="1.2"
            />
          </g>

          {/* ৩. হৃৎপিণ্ড ও ফুসফুস */}
          <g onClick={() => onSelect('fb-thoracic')} className="cursor-pointer">
            <path
              d="M 292 182 C 266 184, 248 214, 248 258 C 248 272, 266 276, 288 266 Z"
              fill="#93C5FD"
              fillOpacity={isSelected('fb-thoracic') ? 0.5 : 0.28}
              stroke={isSelected('fb-thoracic') ? accent : '#3B82F6'}
              strokeWidth={isSelected('fb-thoracic') ? 2 : 1.1}
            />
            <path
              d="M 308 182 C 334 184, 352 214, 352 258 C 352 272, 334 276, 312 266 Z"
              fill="#93C5FD"
              fillOpacity={isSelected('fb-thoracic') ? 0.5 : 0.28}
              stroke={isSelected('fb-thoracic') ? accent : '#3B82F6'}
              strokeWidth={isSelected('fb-thoracic') ? 2 : 1.1}
            />
            <path
              d="M 300 212 C 312 204, 326 218, 318 236 C 312 248, 302 254, 294 248 C 284 240, 286 216, 300 212 Z"
              fill="#E11D48"
              fillOpacity={isSelected('fb-thoracic') ? 0.78 : 0.55}
              stroke="#9F1239"
              strokeWidth="1.2"
            />
          </g>

          {/* ৪. স্তন গ্রন্থি ও বগলের লসিকা */}
          <g onClick={() => onSelect('fb-mammary-region')} className="cursor-pointer">
            <circle
              cx="336"
              cy="244"
              r="24"
              fill={isSelected('fb-mammary-region') ? accent : '#FB7185'}
              fillOpacity={isSelected('fb-mammary-region') ? 0.35 : 0.22}
              stroke={isSelected('fb-mammary-region') ? accent : '#E11D48'}
              strokeWidth={isSelected('fb-mammary-region') ? 2.2 : 1.2}
              strokeDasharray="3 2"
            />
            <circle
              cx="264"
              cy="244"
              r="24"
              fill={isSelected('fb-mammary-region') ? accent : '#FB7185'}
              fillOpacity={isSelected('fb-mammary-region') ? 0.35 : 0.22}
              stroke={isSelected('fb-mammary-region') ? accent : '#E11D48'}
              strokeWidth={isSelected('fb-mammary-region') ? 2.2 : 1.2}
              strokeDasharray="3 2"
            />
            <g fill="#059669" opacity="0.85">
              <circle cx="366" cy="206" r="3.2" />
              <circle cx="373" cy="196" r="2.8" />
              <circle cx="360" cy="216" r="2.6" />
              <line x1="346" y1="226" x2="371" y2="198" stroke="#059669" strokeWidth="1" strokeDasharray="2 2" />
            </g>
          </g>

          {/* ৫. যকৃত ও অন্ত্র */}
          <g onClick={() => onSelect('fb-abdominal')} className="cursor-pointer">
            <path
              d="M 254 288 C 276 280, 306 286, 314 298 C 296 314, 270 322, 254 316 Z"
              fill="#B45309"
              fillOpacity={isSelected('fb-abdominal') ? 0.65 : 0.38}
              stroke={isSelected('fb-abdominal') ? accent : '#92400E'}
              strokeWidth={isSelected('fb-abdominal') ? 2 : 1}
            />
            <rect
              x="262"
              y="322"
              width="76"
              height="62"
              rx="18"
              fill="#FDBA74"
              fillOpacity={isSelected('fb-abdominal') ? 0.55 : 0.3}
              stroke={isSelected('fb-abdominal') ? accent : '#C2410C'}
              strokeWidth={isSelected('fb-abdominal') ? 2 : 1.1}
            />
          </g>

          {/* ৬. কিডনি ও মূত্রনালী */}
          <g onClick={() => onSelect('fb-renal')} className="cursor-pointer">
            <ellipse
              cx="266"
              cy="332"
              rx="10"
              ry="16"
              fill="#7C2D12"
              fillOpacity={isSelected('fb-renal') ? 0.8 : 0.45}
              stroke={isSelected('fb-renal') ? accent : '#7C2D12'}
              strokeWidth="1.4"
            />
            <ellipse
              cx="334"
              cy="332"
              rx="10"
              ry="16"
              fill="#7C2D12"
              fillOpacity={isSelected('fb-renal') ? 0.8 : 0.45}
              stroke={isSelected('fb-renal') ? accent : '#7C2D12'}
              strokeWidth="1.4"
            />
            <path d="M 272 346 Q 282 390 292 426 M 328 346 Q 318 390 308 426" fill="none" stroke="#D97706" strokeWidth="1.2" opacity="0.7" />
          </g>

          {/* ৭. জরায়ু, ডিম্বাশয় ও পেলভিক অঞ্চল */}
          <g onClick={() => onSelect('fb-pelvic-region')} className="cursor-pointer">
            {bodyVariant === 'female' ? (
              <g>
                <path
                  d="M 284 416 C 284 402, 316 402, 316 416 C 316 428, 306 444, 300 448 C 294 444, 284 428, 284 416 Z"
                  fill={isSelected('fb-pelvic-region') ? accent : '#BE123C'}
                  fillOpacity={isSelected('fb-pelvic-region') ? 0.72 : 0.52}
                  stroke="#881337"
                  strokeWidth="1.4"
                />
                <path d="M 285 412 Q 266 406 262 418 M 315 412 Q 334 406 338 418" fill="none" stroke="#BE123C" strokeWidth="1.6" />
                <ellipse cx="262" cy="424" rx="6" ry="4" fill="#F59E0B" opacity="0.85" />
                <ellipse cx="338" cy="424" rx="6" ry="4" fill="#F59E0B" opacity="0.85" />
              </g>
            ) : (
              <ellipse
                cx="300"
                cy="428"
                rx="18"
                ry="14"
                fill={isSelected('fb-pelvic-region') ? accent : '#0F766E'}
                fillOpacity="0.45"
                stroke="#0F766E"
                strokeWidth="1.5"
              />
            )}
          </g>
        </g>
      )}

      {/* ত্বক নির্বাচিত হলে ডার্মাটোম রেখা */}
      {isSelected('fb-integumentary') && (
        <g stroke={accent} strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55">
          <line x1="230" y1="210" x2="370" y2="210" />
          <line x1="235" y1="285" x2="365" y2="285" />
          <line x1="242" y1="360" x2="358" y2="360" />
          <line x1="226" y1="440" x2="374" y2="440" />
        </g>
      )}

      {/* বাংলা সংক্ষিপ্ত নির্দেশক লেবেল (স্তন, নিপল, ভালভা অঞ্চল) */}
      <g className="pointer-events-none text-[10px] fill-[#374151]">
        <line x1="342" y1="252" x2="432" y2="236" stroke="#9CA3AF" strokeWidth="0.9" />
        <text x="436" y="239" className="font-medium">স্তন ও নিপল</text>
        <line x1="312" y1="456" x2="424" y2="464" stroke="#9CA3AF" strokeWidth="0.9" />
        <text x="428" y="467" className="font-medium">যোনি ও পেলভিক অঞ্চল</text>
      </g>

      {/* নির্বাচিত স্থানের হাইলাইট */}
      {(() => {
        const coords: Record<string, [number, number]> = {
          'fb-neuroendocrine': [300, 68],
          'fb-thyroid': [300, 141],
          'fb-thoracic': [278, 224],
          'fb-mammary-region': [336, 244],
          'fb-abdominal': [292, 336],
          'fb-renal': [334, 332],
          'fb-pelvic-region': [300, 428],
          'fb-integumentary': [236, 515],
        };
        const pos = coords[selectedId];
        if (!pos) return null;
        return <circle cx={pos[0]} cy={pos[1]} r="38" fill="url(#fb-glow)" className="pointer-events-none" />;
      })()}
    </svg>
  );
};
