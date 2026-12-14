import React from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  HeartPulse,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  AnatomyStructure,
  getCycleStateForDay,
  OVERLAY_MODES,
  OverlayMode,
} from '../data/anatomyData';

interface ConceptDeckProps {
  structures: AnatomyStructure[];
  selectedStructure: AnatomyStructure;
  onSelectStructure: (id: string) => void;
  overlayMode: OverlayMode;
  onChangeOverlay: (mode: OverlayMode) => void;
  cycleDay: number;
  onChangeCycleDay: (day: number) => void;
}

const toBengaliDigits = (num: number | string): string =>
  String(num).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const ConceptDeck: React.FC<ConceptDeckProps> = ({
  structures,
  selectedStructure,
  onSelectStructure,
  overlayMode,
  onChangeOverlay,
  cycleDay,
  onChangeCycleDay,
}) => {
  const activeOverlay = selectedStructure.overlays[overlayMode];
  const cycleState = getCycleStateForDay(cycleDay);

  const renderAlertTag = () => {
    if (!activeOverlay.alertLabel) return null;
    if (activeOverlay.alertLevel === 'screening') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C]">
          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{activeOverlay.alertLabel}</span>
        </span>
      );
    }
    if (activeOverlay.alertLevel === 'info') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
          <Activity className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{activeOverlay.alertLabel}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{activeOverlay.alertLabel}</span>
      </span>
    );
  };

  const getOverlayIcon = (id: OverlayMode) => {
    switch (id) {
      case 'physiology':
        return <HeartPulse className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'hormonal':
        return <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'conditions':
        return <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'selfcare':
        return <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* ১. ইন্টারেক্টিভ স্বাস্থ্য তথ্য ওভারলে বাছাই */}
      <section className="bg-white border border-[#E5E7EB] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#111827]">
            ইন্টারেক্টিভ স্বাস্থ্য ওভারলে
          </h3>
          <span className="text-xs text-[#6B7280]">বিষয় নির্বাচন করুন</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {OVERLAY_MODES.map((mode) => {
            const active = mode.id === overlayMode;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onChangeOverlay(mode.id)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111827] border-[#111827] text-white'
                    : 'bg-[#FAFAF8] border-[#E5E7EB] text-[#374151] hover:border-[#9CA3AF] hover:text-[#111827]'
                }`}
              >
                {getOverlayIcon(mode.id)}
                <span className="truncate">{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* ২৮ দিনের মাসিক চক্র ও হরমোন সিমুলেটর */}
        {overlayMode === 'hormonal' && (
          <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="cycle-day-slider"
                className="text-xs font-semibold text-[#111827]"
              >
                ২৮ দিনের মাসিক চক্র: দিন{' '}
                <span className="tabular-nums text-[#B45309]">{toBengaliDigits(cycleDay)}</span>
              </label>
              <span className="text-xs font-medium text-[#B45309]">
                {cycleState.phaseName}
              </span>
            </div>

            <input
              id="cycle-day-slider"
              type="range"
              min={1}
              max={28}
              step={1}
              value={cycleDay}
              onChange={(e) => onChangeCycleDay(Number(e.target.value))}
              className="w-full accent-[#B45309] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] tabular-nums text-[#6B7280] mt-1 mb-3">
              <span>দিন ১ (মাসিক)</span>
              <span>দিন ১৪ (ডিম্বস্ফোটন)</span>
              <span>দিন ২৮ (লুটিয়াল)</span>
            </div>

            <div className="space-y-2 mb-3">
              <div>
                <div className="flex justify-between text-[11px] text-[#4B5563] mb-0.5">
                  <span>ইস্ট্রোজেন (E2)</span>
                  <span className="tabular-nums">{toBengaliDigits(cycleState.estrogenLevel)}% মাত্রা</span>
                </div>
                <div className="h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0F766E] transition-all duration-150"
                    style={{ width: `${cycleState.estrogenLevel}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[11px] text-[#4B5563] mb-0.5">
                  <span>প্রোজেস্টেরন (P4)</span>
                  <span className="tabular-nums">{toBengaliDigits(cycleState.progesteroneLevel)}% মাত্রা</span>
                </div>
                <div className="h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#B45309] transition-all duration-150"
                    style={{ width: `${cycleState.progesteroneLevel}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="text-xs text-[#374151] space-y-1.5 bg-[#FAFAF8] p-3 rounded-xl border border-[#E5E7EB]">
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">জরায়ু স্তর:</span>
                <span className="tabular-nums font-medium text-[#111827]">
                  {cycleState.endometrialMm}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">স্তনের অবস্থা:</span>
                <span className="text-right font-medium text-[#111827]">
                  {cycleState.mammaryState}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">জরায়ুমুখ শ্লেষ্মা:</span>
                <span className="text-right font-medium text-[#111827]">
                  {cycleState.cervicalMucus}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ২. নির্বাচিত অঙ্গের বিস্তারিত তথ্য */}
      <section className="bg-white border border-[#E5E7EB] rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] mb-1">
          <span>{selectedStructure.category}</span>
          {renderAlertTag()}
        </div>

        <h3 className="text-xl font-semibold text-[#111827] font-display leading-snug">
          {selectedStructure.name}
        </h3>
        <p className="text-xs text-[#6B7280] mb-4">
          {selectedStructure.latinName}
        </p>

        <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#E5E7EB] mb-4">
          {selectedStructure.metrics.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <div className="text-[11px] text-[#6B7280] truncate">{metric.label}</div>
              <div className="text-xs tabular-nums font-medium text-[#111827] mt-0.5 truncate">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#374151] leading-relaxed mb-4">
          {selectedStructure.description}
        </p>

        <div className="bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl p-4 mb-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111827] mb-1">
            <Info className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
            <span>{activeOverlay.headline}</span>
          </div>
          <p className="text-xs text-[#4B5563] leading-relaxed mb-2.5">
            {activeOverlay.summary}
          </p>
          <ul className="space-y-1.5">
            {activeOverlay.clinicalNotes.map((note, idx) => (
              <li key={idx} className="text-xs text-[#374151] leading-relaxed flex gap-2">
                <span className="text-[#9CA3AF] select-none" aria-hidden="true">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-1.5 text-xs text-[#4B5563]">
          <div>
            <span className="font-medium text-[#111827]">রক্ত সরবরাহ: </span>
            <span>{selectedStructure.vascularSupply}</span>
          </div>
          <div>
            <span className="font-medium text-[#111827]">স্নায়ু সংযোগ: </span>
            <span>{selectedStructure.innervation}</span>
          </div>
        </div>
      </section>

      {/* ৩. বর্তমান প্লেটের অঙ্গ তালিকা */}
      <section className="bg-white border border-[#E5E7EB] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#111827]">
            প্লেটের অঙ্গ তালিকা
          </h3>
          <span className="text-xs tabular-nums text-[#6B7280]">
            {toBengaliDigits(structures.length)}টি অংশ
          </span>
        </div>
        <div className="divide-y divide-[#F3F4F6]">
          {structures.map((item, idx) => {
            const active = item.id === selectedStructure.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectStructure(item.id)}
                className={`w-full py-2.5 px-2.5 flex items-center justify-between gap-3 text-left rounded-lg transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F766E]/8 text-[#0F766E]'
                    : 'text-[#374151] hover:bg-[#FAFAF8] hover:text-[#111827]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] tabular-nums flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-[#0F766E] text-white'
                        : 'bg-[#F3F4F6] text-[#4B5563]'
                    }`}
                  >
                    {toBengaliDigits(idx + 1)}
                  </span>
                  <span className="text-xs font-medium truncate">{item.name}</span>
                </div>
                <span className="text-[11px] text-[#6B7280] shrink-0">
                  {item.category.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
