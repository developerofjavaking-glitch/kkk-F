import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OverlayMode, PlateId } from '../data/anatomyData';
import { SCREENING_BENCHMARKS, SELF_CHECK_STEPS } from '../data/quizAndGuides';

interface PreventiveGuideSectionProps {
  onFocusPlate: (plateId: PlateId, overlay: OverlayMode) => void;
}

export const PreventiveGuideSection: React.FC<PreventiveGuideSectionProps> = ({
  onFocusPlate,
}) => {
  return (
    <section id="self-check-guide" className="mt-16 pt-12 border-t border-[#E5E7EB]">
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium text-[#0F766E] mb-2">
          প্রতিরোধমূলক স্বাস্থ্য শিক্ষা
        </p>
        <h2
          className="text-2xl sm:text-3xl font-semibold text-[#111827] font-display mb-3"
          style={{ textWrap: 'balance' }}
        >
          আত্ম-সচেতনতা পরীক্ষা ও নিয়মিত মেডিকেল স্ক্রিনিং সময়সূচি
        </h2>
        <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
          নিজের দেহের স্বাভাবিক গঠন জানা থাকলে যেকোনো অস্বাভাবিক পরিবর্তন শুরুতেই বোঝা যায়। সরাসরি ডায়াগ্রামে দেখতে যেকোনো কার্ডে ক্লিক করুন।
        </p>
      </div>

      {/* ৪ ধাপের আত্ম-পরীক্ষা গ্রিড */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {SELF_CHECK_STEPS.map((step) => (
          <div
            key={step.stepNumber}
            className="bg-white border border-[#E5E7EB] rounded-2xl p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs tabular-nums text-[#0F766E] font-medium">
                  ধাপ {step.stepNumber}
                </span>
                <button
                  type="button"
                  onClick={() => onFocusPlate(step.plateId, 'selfcare')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#111827] hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>ডায়াগ্রাম দেখুন</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <h3 className="text-lg font-semibold text-[#111827] font-display mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[#374151] leading-relaxed mb-4">
                {step.technique}
              </p>
            </div>

            <div className="pt-4 border-t border-[#F3F4F6] space-y-2 text-xs">
              <div>
                <span className="font-semibold text-[#0F766E]">স্বাভাবিক অবস্থা: </span>
                <span className="text-[#4B5563]">{step.whatIsNormal}</span>
              </div>
              <div>
                <span className="font-semibold text-[#BE123C]">কখন ডাক্তার দেখাবেন: </span>
                <span className="text-[#4B5563]">{step.whenToEvaluate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* স্ক্রিনিং সময়সূচি টেবিল */}
      <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E7EB] bg-[#FAFAF8] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-[#111827] font-display">
              নিয়মিত স্বাস্থ্য স্ক্রিনিং নির্দেশিকা
            </h3>
            <p className="text-xs text-[#6B7280]">
              সাধারণ শিক্ষামূলক নির্দেশিকা; ব্যক্তিগত স্বাস্থ্য ও পারিবারিক ইতিহাস অনুযায়ী চিকিৎসকের পরামর্শ নিন।
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-xs font-medium text-[#6B7280] bg-[#FAFAF8]">
                <th className="py-3 px-6">অঙ্গ অঞ্চল</th>
                <th className="py-3 px-6">পরীক্ষার নাম</th>
                <th className="py-3 px-6">সময়কাল</th>
                <th className="py-3 px-6">বয়স ও গুরুত্বপূর্ণ তথ্য</th>
                <th className="py-3 px-6 text-right">ডায়াগ্রাম</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-sm">
              {SCREENING_BENCHMARKS.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAFAF8]/60 transition-colors">
                  <td className="py-4 px-6 font-medium text-[#111827] align-top">
                    {row.region}
                  </td>
                  <td className="py-4 px-6 text-[#374151] align-top">
                    {row.examOrTest}
                  </td>
                  <td className="py-4 px-6 tabular-nums text-xs text-[#0F766E] font-medium align-top whitespace-nowrap">
                    {row.cadence}
                  </td>
                  <td className="py-4 px-6 text-xs text-[#4B5563] align-top max-w-md">
                    <div className="font-medium text-[#111827] mb-1">
                      {row.recommendedWindow}
                    </div>
                    <ul className="space-y-1">
                      {row.keyObservations.map((obs, i) => (
                        <li key={i}>• {obs}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-4 px-6 text-right align-top">
                    <button
                      type="button"
                      onClick={() => onFocusPlate(row.plateId, 'conditions')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#111827] bg-[#FAFAF8] border border-[#E5E7EB] rounded-lg hover:border-[#0F766E] hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>দেখুন</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
