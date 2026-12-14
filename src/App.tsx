import { useMemo, useState } from 'react';
import {
  ANATOMY_STRUCTURES,
  OverlayMode,
  PLATES,
  PlateId,
} from './data/anatomyData';
import { AtlasStage } from './components/AtlasStage';
import { ConceptDeck } from './components/ConceptDeck';
import { PreventiveGuideSection } from './components/PreventiveGuideSection';
import { StudyQuizModal } from './components/StudyQuizModal';

export default function App() {
  const [activePlateId, setActivePlateId] = useState<PlateId>('full-body');
  const [selectedStructureId, setSelectedStructureId] = useState<string>('fb-mammary-region');
  const [overlayMode, setOverlayMode] = useState<OverlayMode>('physiology');
  const [cycleDay, setCycleDay] = useState<number>(14);
  const [quizOpen, setQuizOpen] = useState<boolean>(false);

  const activePlate = useMemo(
    () => PLATES.find((p) => p.id === activePlateId) ?? PLATES[0],
    [activePlateId],
  );

  const plateStructures = useMemo(
    () => ANATOMY_STRUCTURES.filter((s) => s.plateId === activePlateId),
    [activePlateId],
  );

  const selectedStructure = useMemo(
    () =>
      plateStructures.find((s) => s.id === selectedStructureId) ??
      plateStructures[0],
    [plateStructures, selectedStructureId],
  );

  const handleSelectPlate = (plateId: PlateId, targetOverlay?: OverlayMode) => {
    const plate = PLATES.find((p) => p.id === plateId);
    setActivePlateId(plateId);
    if (plate) {
      setSelectedStructureId(plate.defaultStructureId);
    }
    if (targetOverlay) {
      setOverlayMode(targetOverlay);
    }
  };

  const scrollToWorkspace = () => {
    const el = document.getElementById('atlas-workspace');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F6F6F3] text-[#111827] flex flex-col">
      {/* ৩-জোন টপ নেভিগেশন বার */}
      <header className="sticky top-0 z-30 bg-[#F6F6F3]/95 backdrop-blur-xs border-b border-[#E5E7EB]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-8">
          {/* জোন ১: ব্র্যান্ড নাম */}
          <a
            href="#atlas-workspace"
            onClick={(e) => {
              e.preventDefault();
              handleSelectPlate('full-body');
              scrollToWorkspace();
            }}
            className="text-xl font-semibold tracking-tight text-[#111827] font-display whitespace-nowrap shrink-0"
          >
            অ্যানাটমিকা
          </a>

          {/* জোন ২: ৫টি প্রধান নেভিগেশন লিংক */}
          <nav
            aria-label="প্রধান শারীরবৃত্তীয় প্লেট"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4B5563]"
          >
            <a
              href="#atlas-workspace"
              onClick={(e) => {
                e.preventDefault();
                handleSelectPlate('full-body');
                scrollToWorkspace();
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 ${
                activePlateId === 'full-body' ? 'text-[#0F766E] underline underline-offset-4' : ''
              }`}
            >
              পূর্ণাঙ্গ দেহ
            </a>
            <a
              href="#atlas-workspace"
              onClick={(e) => {
                e.preventDefault();
                handleSelectPlate('mammary');
                scrollToWorkspace();
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 ${
                activePlateId === 'mammary' ? 'text-[#0F766E] underline underline-offset-4' : ''
              }`}
            >
              স্তন ও নিপল
            </a>
            <a
              href="#atlas-workspace"
              onClick={(e) => {
                e.preventDefault();
                handleSelectPlate('vulvar');
                scrollToWorkspace();
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 ${
                activePlateId === 'vulvar' ? 'text-[#0F766E] underline underline-offset-4' : ''
              }`}
            >
              যোনি ও ভগাঙ্কুর
            </a>
            <a
              href="#atlas-workspace"
              onClick={(e) => {
                e.preventDefault();
                handleSelectPlate('pelvic');
                scrollToWorkspace();
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 ${
                activePlateId === 'pelvic' ? 'text-[#0F766E] underline underline-offset-4' : ''
              }`}
            >
              জরায়ু ও ডিম্বাশয়
            </a>
            <a
              href="#self-check-guide"
              className="hover:text-[#111827] transition-colors whitespace-nowrap shrink-0"
            >
              আত্ম-পরীক্ষা নির্দেশিকা
            </a>
          </nav>

          {/* জোন ৩: ১টি প্রধান অ্যাকশন বাটন */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setQuizOpen(true)}
              className="px-4 py-2 text-xs font-medium text-white bg-[#111827] rounded-lg hover:bg-[#1F2937] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              জ্ঞান যাচাই কুইজ
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-10">
        {/* সম্পাদকীয় ভূমিকা ও প্লেট নির্বাচন বার */}
        <section className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] mb-2">
              <span>শিক্ষামূলক ক্লিনিক্যাল মানচিত্র</span>
              <span aria-hidden="true">·</span>
              <span>বহু-স্তরীয় শারীরবৃত্তীয় ডায়াগ্রাম</span>
              <span aria-hidden="true">·</span>
              <span>ইন্টারেক্টিভ স্বাস্থ্য ওভারলে</span>
            </div>
            <h1
              className="text-3xl sm:text-4xl font-semibold text-[#111827] font-display tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              নারীর পূর্ণাঙ্গ দেহ, স্তন, নিপল ও প্রজনন অঙ্গের শারীরবৃত্ত
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#4B5563] leading-relaxed">
              নারীদেহের পূর্ণাঙ্গ অঙ্গতন্ত্র, স্তন ও নিপলের লম্বচ্ছেদ, বহিঃযৌনাঙ্গ (ভালভা ও ভগাঙ্কুর) এবং জরায়ু-ডিম্বাশয়ের গঠন ও স্বাস্থ্য তথ্য ইন্টারেক্টিভভাবে জানুন।
            </p>
          </div>

          <div
            id="atlas-workspace"
            role="tablist"
            aria-label="ডায়াগ্রাম প্লেট নির্বাচন করুন"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EAEAE5] rounded-xl border border-[#E5E7EB] shrink-0"
          >
            {PLATES.map((plate) => {
              const active = plate.id === activePlateId;
              return (
                <button
                  key={plate.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectPlate(plate.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#111827] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {plate.shortTitle}
                </button>
              );
            })}
          </div>
        </section>

        {/* দুই-অংশের ইন্টারেক্টিভ স্টেজ ও কনসেপ্ট ডেক */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 xl:col-span-8">
            <AtlasStage
              plate={activePlate}
              structures={plateStructures}
              selectedStructure={selectedStructure}
              onSelectStructure={setSelectedStructureId}
              overlayMode={overlayMode}
              cycleDay={cycleDay}
            />
          </div>

          <div className="lg:col-span-5 xl:col-span-4">
            <ConceptDeck
              structures={plateStructures}
              selectedStructure={selectedStructure}
              onSelectStructure={setSelectedStructureId}
              overlayMode={overlayMode}
              onChangeOverlay={setOverlayMode}
              cycleDay={cycleDay}
              onChangeCycleDay={setCycleDay}
            />
          </div>
        </div>

        {/* আত্ম-পরীক্ষা ও স্ক্রিনিং নির্দেশিকা */}
        <PreventiveGuideSection
          onFocusPlate={(plateId, overlay) => {
            handleSelectPlate(plateId, overlay);
            scrollToWorkspace();
          }}
        />
      </main>

      {/* ফুটার */}
      <footer className="border-t border-[#E5E7EB] bg-[#FAFAF8] mt-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
          <span>
            অ্যানাটমিকা · শিক্ষামূলক মানবদেহ ও স্বাস্থ্য সচেতনতা মাধ্যম
          </span>
          <span>
            সতর্কীকরণ: এটি কেবল শিক্ষামূলক তথ্যের জন্য। যেকোনো শারীরিক উপসর্গ বা রোগ নির্ণয়ের জন্য অনুমোদিত চিকিৎসকের পরামর্শ নিন।
          </span>
        </div>
      </footer>

      <StudyQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onJumpToPlate={(plateId) => {
          handleSelectPlate(plateId);
          scrollToWorkspace();
        }}
      />
    </div>
  );
}
