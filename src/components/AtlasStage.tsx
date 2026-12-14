import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Eye, EyeOff, Layers } from 'lucide-react';
import {
  AnatomyStructure,
  OVERLAY_MODES,
  OverlayMode,
  PlateDefinition,
} from '../data/anatomyData';
import { FullBodyPlate } from './plates/FullBodyPlate';
import { MammaryPlate } from './plates/MammaryPlate';
import { VulvarPlate } from './plates/VulvarPlate';
import { PelvicPlate } from './plates/PelvicPlate';

interface AtlasStageProps {
  plate: PlateDefinition;
  structures: AnatomyStructure[];
  selectedStructure: AnatomyStructure;
  onSelectStructure: (id: string) => void;
  overlayMode: OverlayMode;
  cycleDay: number;
}

const toBengaliDigits = (num: number | string): string =>
  String(num).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

export const AtlasStage: React.FC<AtlasStageProps> = ({
  plate,
  structures,
  selectedStructure,
  onSelectStructure,
  overlayMode,
  cycleDay,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [surfaceOpacity, setSurfaceOpacity] = useState<number>(75);
  const [showInternalLayer, setShowInternalLayer] = useState<boolean>(true);
  const [showPins, setShowPins] = useState<boolean>(true);
  const [bodyVariant, setBodyVariant] = useState<'female' | 'male'>('female');

  const activeOverlayMeta = OVERLAY_MODES.find((m) => m.id === overlayMode) ?? OVERLAY_MODES[0];

  const internalToggleLabel =
    plate.id === 'vulvar'
      ? 'অভ্যন্তরীণ ক্লিটোরাল কমপ্লেক্স'
      : plate.id === 'mammary'
        ? 'দুগ্ধনালী ও লবিউল স্তর'
        : plate.id === 'pelvic'
          ? 'লিগামেন্ট ও সাপোর্ট স্তর'
          : 'অভ্যন্তরীণ অঙ্গতন্ত্র স্তর';

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl flex flex-col overflow-hidden">
      {/* স্টেজের উপরের টুলবার */}
      <div className="px-5 py-3.5 border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4 bg-[#FAFAF8]">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <span>{plate.viewLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{toBengaliDigits(structures.length)}টি চিহ্নিত অংশ</span>
          </div>
          <h2 className="text-lg font-semibold text-[#111827] truncate font-display">
            {plate.title}
          </h2>
        </div>

        {/* ইন্টারেক্টিভ স্টেজ কন্ট্রোল */}
        <div className="flex flex-wrap items-center gap-2.5">
          {plate.id === 'full-body' && (
            <div className="flex items-center p-0.5 bg-[#F1F1EE] rounded-lg border border-[#E5E7EB]">
              <button
                type="button"
                onClick={() => setBodyVariant('female')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  bodyVariant === 'female'
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                নারী দেহ
              </button>
              <button
                type="button"
                onClick={() => setBodyVariant('male')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  bodyVariant === 'male'
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                পুরুষ দেহ
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowInternalLayer((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showInternalLayer
                ? 'bg-[#0F766E]/10 border-[#0F766E]/30 text-[#0F766E]'
                : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{internalToggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPins((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showPins
                ? 'bg-[#111827] border-[#111827] text-white'
                : 'bg-white border-[#E5E7EB] text-[#4B5563] hover:text-[#111827]'
            }`}
          >
            {showPins ? (
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{showPins ? 'পিন চালু' : 'পিন বন্ধ'}</span>
          </button>

          <div className="flex items-center border border-[#E5E7EB] rounded-lg bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(1))))}
              disabled={zoom <= 1}
              aria-label="জুম কমান"
              className="p-1.5 text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-xs tabular-nums text-[#111827] border-x border-[#E5E7EB]">
              {toBengaliDigits(Math.round(zoom * 100))}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.8, Number((z + 0.2).toFixed(1))))}
              disabled={zoom >= 1.8}
              aria-label="জুম বাড়ান"
              className="p-1.5 text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="জুম রিসেট"
              className="p-1.5 text-[#4B5563] hover:bg-[#F3F4F6] border-l border-[#E5E7EB] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* মূল অ্যানাটমিক্যাল ক্যানভাস */}
      <div className="relative bg-[#FFFFFF] min-h-[500px] lg:min-h-[620px] flex items-center justify-center overflow-auto p-4">
        <div
          className="relative w-full transition-transform duration-200 ease-out origin-center"
          style={{
            transform: `scale(${zoom})`,
            aspectRatio:
              plate.id === 'full-body'
                ? '600 / 780'
                : plate.id === 'mammary'
                  ? '720 / 620'
                  : plate.id === 'vulvar'
                    ? '640 / 700'
                    : '720 / 640',
            maxWidth:
              plate.id === 'full-body'
                ? '490px'
                : plate.id === 'vulvar'
                  ? '560px'
                  : '680px',
          }}
        >
          {plate.id === 'full-body' && (
            <FullBodyPlate
              selectedId={selectedStructure.id}
              onSelect={onSelectStructure}
              overlayMode={overlayMode}
              surfaceOpacity={surfaceOpacity}
              showInternalLayer={showInternalLayer}
              cycleDay={cycleDay}
              bodyVariant={bodyVariant}
            />
          )}
          {plate.id === 'mammary' && (
            <MammaryPlate
              selectedId={selectedStructure.id}
              onSelect={onSelectStructure}
              overlayMode={overlayMode}
              surfaceOpacity={surfaceOpacity}
              showInternalLayer={showInternalLayer}
              cycleDay={cycleDay}
            />
          )}
          {plate.id === 'vulvar' && (
            <VulvarPlate
              selectedId={selectedStructure.id}
              onSelect={onSelectStructure}
              overlayMode={overlayMode}
              surfaceOpacity={surfaceOpacity}
              showInternalLayer={showInternalLayer}
              cycleDay={cycleDay}
            />
          )}
          {plate.id === 'pelvic' && (
            <PelvicPlate
              selectedId={selectedStructure.id}
              onSelect={onSelectStructure}
              overlayMode={overlayMode}
              surfaceOpacity={surfaceOpacity}
              showInternalLayer={showInternalLayer}
              cycleDay={cycleDay}
            />
          )}

          {/* ক্লিকযোগ্য পিন ওভারলে */}
          {showPins &&
            structures.map((item, idx) => {
              const active = item.id === selectedStructure.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectStructure(item.id)}
                  style={{
                    left: `${item.pinX}%`,
                    top: `${item.pinY}%`,
                    borderColor: active ? activeOverlayMeta.accentHex : '#FFFFFF',
                    backgroundColor: active ? activeOverlayMeta.accentHex : '#111827',
                  }}
                  title={item.name}
                  aria-label={`${item.name} নির্বাচন করুন`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-2 text-[11px] tabular-nums font-medium text-white flex items-center justify-center shadow-sm transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    active ? 'scale-125 z-20' : 'opacity-85 hover:opacity-100 hover:scale-110 z-10'
                  }`}
                >
                  {toBengaliDigits(idx + 1)}
                </button>
              );
            })}
        </div>
      </div>

      {/* নিচের টিস্যু স্বচ্ছতা স্লাইডার ও সক্রিয় ওভারলে তথ্য */}
      <div className="px-5 py-3.5 border-t border-[#E5E7EB] bg-[#FAFAF8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-[240px]">
          <label
            htmlFor="surface-opacity-slider"
            className="text-xs font-medium text-[#374151] whitespace-nowrap"
          >
            বাহ্যিক ত্বকের স্বচ্ছতা:
          </label>
          <input
            id="surface-opacity-slider"
            type="range"
            min={20}
            max={100}
            step={5}
            value={surfaceOpacity}
            onChange={(e) => setSurfaceOpacity(Number(e.target.value))}
            className="w-28 accent-[#0F766E] cursor-pointer"
          />
          <span className="text-xs tabular-nums text-[#111827] w-10 text-right">
            {toBengaliDigits(surfaceOpacity)}%
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#4B5563]">
          <span
            className="inline-block w-2.5 h-2.5 rounded-xs shrink-0"
            style={{ backgroundColor: activeOverlayMeta.accentHex }}
            aria-hidden="true"
          />
          <span className="font-medium text-[#111827]">{activeOverlayMeta.label}:</span>
          <span className="truncate">{activeOverlayMeta.shortDesc}</span>
        </div>
      </div>
    </div>
  );
};
