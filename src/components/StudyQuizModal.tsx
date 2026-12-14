import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizAndGuides';
import { PlateId } from '../data/anatomyData';

interface StudyQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToPlate: (plateId: PlateId) => void;
}

const toBengaliDigits = (num: number | string): string =>
  String(num).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const StudyQuizModal: React.FC<StudyQuizModalProps> = ({
  isOpen,
  onClose,
  onJumpToPlate,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  if (!isOpen) return null;

  const question = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === question.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
    >
      <div className="bg-white border border-[#E5E7EB] rounded-2xl w-full max-w-xl overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between bg-[#FAFAF8]">
          <div>
            <h2
              id="quiz-modal-title"
              className="text-lg font-semibold text-[#111827] font-display"
            >
              শারীরবৃত্ত ও স্বাস্থ্য জ্ঞান যাচাই
            </h2>
            <p className="text-xs text-[#6B7280] tabular-nums">
              {completed
                ? `সম্পন্ন · ${toBengaliDigits(score)}/${toBengaliDigits(QUIZ_QUESTIONS.length)}টি সঠিক`
                : `প্রশ্ন ${toBengaliDigits(currentIndex + 1)} / ${toBengaliDigits(QUIZ_QUESTIONS.length)}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="কুইজ বন্ধ করুন"
            className="p-2 text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {completed ? (
            <div className="text-center py-4">
              <div className="text-3xl font-display font-semibold text-[#111827] mb-2 tabular-nums">
                {toBengaliDigits(score)} / {toBengaliDigits(QUIZ_QUESTIONS.length)}
              </div>
              <p className="text-sm text-[#4B5563] max-w-md mx-auto mb-6 leading-relaxed">
                {score === QUIZ_QUESTIONS.length
                  ? 'চমৎকার! আপনি স্তন, বহিঃযৌনাঙ্গ এবং অভ্যন্তরীণ প্রজনন অঙ্গের সব প্রশ্নের সঠিক উত্তর দিয়েছেন।'
                  : 'ভুল উত্তর হওয়া অংশগুলো ডায়াগ্রামে গিয়ে আবার দেখে নিলে আপনার ধারণা আরও স্পষ্ট হবে।'}
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#111827] text-white rounded-lg hover:bg-[#1F2937] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>আবার শুরু করুন</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium border border-[#E5E7EB] text-[#374151] rounded-lg hover:bg-[#FAFAF8] transition-colors cursor-pointer"
                >
                  মানচিত্রে ফিরুন
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-base font-medium text-[#111827] leading-relaxed mb-5">
                {question.prompt}
              </p>

              <div className="space-y-2.5 mb-5">
                {question.options.map((option, idx) => {
                  const chosen = selectedOption === idx;
                  const right = idx === question.correctIndex;
                  let style =
                    'bg-[#FAFAF8] border-[#E5E7EB] text-[#111827] hover:border-[#9CA3AF]';
                  if (hasAnswered) {
                    if (right) {
                      style = 'bg-[#0F766E]/10 border-[#0F766E] text-[#0F766E]';
                    } else if (chosen && !right) {
                      style = 'bg-[#BE123C]/10 border-[#BE123C] text-[#BE123C]';
                    } else {
                      style = 'bg-[#FAFAF8] border-[#E5E7EB] text-[#6B7280] opacity-70';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full px-4 py-3 rounded-xl border text-left text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span>{option}</span>
                      {hasAnswered && right && (
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                      )}
                      {hasAnswered && chosen && !right && (
                        <XCircle className="w-4 h-4 shrink-0 text-[#BE123C]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="p-4 rounded-xl bg-[#FAFAF8] border border-[#E5E7EB] mb-5">
                  <div
                    className={`text-xs font-semibold mb-1 ${
                      isCorrect ? 'text-[#0F766E]' : 'text-[#BE123C]'
                    }`}
                  >
                    {isCorrect ? 'সঠিক উত্তর' : 'সঠিক ব্যাখ্যা'}
                  </div>
                  <p className="text-xs text-[#374151] leading-relaxed mb-2">
                    {question.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToPlate(question.plateId);
                      onClose();
                    }}
                    className="text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
                  >
                    ডায়াগ্রামে এই অংশটি দেখুন →
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs tabular-nums text-[#6B7280]">
                  স্কোর: {toBengaliDigits(score)}/{toBengaliDigits(currentIndex + (hasAnswered ? 1 : 0))}
                </span>
                <button
                  type="button"
                  disabled={!hasAnswered}
                  onClick={handleNext}
                  className="px-4 py-2 text-xs font-medium bg-[#111827] text-white rounded-lg hover:bg-[#1F2937] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {currentIndex + 1 < QUIZ_QUESTIONS.length ? 'পরবর্তী প্রশ্ন' : 'ফলাফল দেখুন'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
