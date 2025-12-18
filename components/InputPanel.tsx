
import React, { useState, useEffect, useRef } from 'react';
import type { ReferenceImage, VideoConfig } from '../types';
import { VIDEO_STYLES, VIDEO_FORMATS, DIALOGUE_LANGUAGES, VOICE_TONES, AI_MODELS } from '../constants'; 
import SparklesIcon from './icons/SparklesIcon';
import LightBulbIcon from './icons/LightBulbIcon';
import type { TranslationKeys, Language } from '../translations';
import PlusIcon from './icons/PlusIcon';
import TrashIcon from './icons/TrashIcon';
import CubeIcon from './icons/CubeIcon';
import UserIcon from './icons/UserIcon';

interface InputPanelProps {
  referenceImages: ReferenceImage[];
  setReferenceImages: React.Dispatch<React.SetStateAction<ReferenceImage[]>>;
  storyIdea: string;
  setStoryIdea: React.Dispatch<React.SetStateAction<string>>;
  generatedScript: string;
  videoConfig: VideoConfig;
  setVideoConfig: React.Dispatch<React.SetStateAction<VideoConfig>>;
  onPrimaryAction: () => void;
  isLoading: boolean;
  onGenerateStoryIdea: () => void;
  isIdeaLoading: boolean;
  t: TranslationKeys;
  language: Language;
}


const InputPanel: React.FC<InputPanelProps> = ({
  referenceImages,
  setReferenceImages,
  storyIdea,
  setStoryIdea,
  generatedScript,
  videoConfig,
  setVideoConfig,
  onPrimaryAction,
  isLoading,
  onGenerateStoryIdea,
  isIdeaLoading,
  t,
  language,
}) => {
  const [secondsDisplay, setSecondsDisplay] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeUploadType, setActiveUploadType] = useState<'product' | 'character'>('product');
  
  const sceneDuration = 8; 

  useEffect(() => {
    if (videoConfig.duration > 0) {
      setSecondsDisplay(videoConfig.duration.toString());
    } else {
      setSecondsDisplay('');
    }
  }, [videoConfig.duration]);


  const handleConfigChange = <K extends keyof VideoConfig>(key: K, value: VideoConfig[K]) => {
    setVideoConfig((prev) => ({ ...prev, [key]: value }));
  };
  
  const handleDurationInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSecondsDisplay(value);

    const seconds = parseInt(value, 10);
    if (!isNaN(seconds) && seconds > 0) {
      const actualSeconds = Math.max(sceneDuration, seconds);
      handleConfigChange('duration', actualSeconds);
    } else {
      handleConfigChange('duration', 0); 
    }
  };

  const handleAddImageClick = (type: 'product' | 'character') => {
    setActiveUploadType(type);
    fileInputRef.current?.click();
  };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImage: ReferenceImage = {
          id: crypto.randomUUID(),
          name: file.name.split('.').slice(0, -1).join('.') || t.newReferenceImageName,
          imageUrl: reader.result as string,
          type: activeUploadType, 
        };
        setReferenceImages(prev => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    }
    if (event.target) {
        event.target.value = '';
    }
  };

  const handleRemoveReferenceImage = (id: string) => {
    setReferenceImages(prev => prev.filter(img => img.id !== id));
  };
  
  const handleImageNameChange = (id: string, newName: string) => {
    setReferenceImages(prev => prev.map(img => img.id === id ? { ...img, name: newName } : img));
  };
  
  const numberOfScenes = videoConfig.duration > 0 ? Math.ceil(videoConfig.duration / sceneDuration) : 0;
  const displayMinutes = Math.floor(videoConfig.duration / 60);
  const displaySeconds = videoConfig.duration % 60;

  const canGenerateScript = !isLoading && !isIdeaLoading && storyIdea.trim() && videoConfig.duration > 0;
  const canGenerateStoryboard = canGenerateScript && generatedScript.trim() !== '';
  
  const isGeneratingScript = isLoading && !generatedScript;
  const isGeneratingStoryboard = isLoading && !!generatedScript;

  const renderImageGrid = (type: 'product' | 'character', label: string, icon: React.ReactNode, addButtonText: string, accentColor: string) => {
    const images = referenceImages.filter(img => img.type === type);
    
    return (
        <div className={`p-4 rounded-lg border border-gray-700 bg-[#18181B] ${type === 'product' ? 'border-l-4 border-l-purple-500' : 'border-l-4 border-l-[#5BEAFF]'}`}>
             <div className="flex items-center gap-x-2 mb-3">
                 {icon}
                 <h4 className="font-semibold text-gray-200 text-sm">{label}</h4>
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {images.map((image) => (
                    <div key={image.id} className="group relative space-y-1">
                        <div className="relative aspect-[9/16] w-full bg-gray-900/50 border border-gray-700 rounded-md flex items-center justify-center overflow-hidden">
                            <img src={image.imageUrl} alt={image.name} className="w-full h-full object-cover" />
                            <button
                                onClick={() => handleRemoveReferenceImage(image.id)}
                                className="absolute top-1 right-1 p-1 bg-black/60 text-white/80 rounded-full opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all"
                                title={t.removeReferenceImageButton}
                            >
                                <TrashIcon className="w-3 h-3" />
                            </button>
                        </div>
                        <input 
                            type="text"
                            value={image.name}
                            onChange={(e) => handleImageNameChange(image.id, e.target.value)}
                            className="w-full bg-gray-800/50 text-gray-400 p-1 rounded-md border border-gray-700 focus:ring-1 focus:border-transparent transition text-[10px]"
                        />
                    </div>
                ))}
                <button
                    onClick={() => handleAddImageClick(type)}
                    className={`flex flex-col items-center justify-center gap-y-2 border-2 border-dashed border-gray-700 rounded-md hover:border-gray-500 transition-colors aspect-[9/16] ${type === 'product' ? 'hover:border-purple-500/50 text-purple-400' : 'hover:border-cyan-400/50 text-cyan-400'}`}
                >
                    <PlusIcon className="w-6 h-6" />
                    <span className="text-[10px] font-medium text-center px-1">{addButtonText}</span>
                </button>
             </div>
        </div>
    );
  };


  return (
    <div className="p-6 bg-[#1E1E22] rounded-lg shadow-lg space-y-8">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      
      {/* Image Upload Section */}
      <div className="space-y-4">
        <label className="block text-lg font-semibold text-gray-200">
            {t.referenceLocationsLabel}
        </label>
        
        {renderImageGrid(
            'product', 
            t.productAssetsLabel, 
            <CubeIcon className="w-5 h-5 text-purple-400" />, 
            t.addProductButton,
            'purple'
        )}

        {renderImageGrid(
            'character', 
            t.modelAssetsLabel, 
            <UserIcon className="w-5 h-5 text-[#5BEAFF]" />, 
            t.addModelButton,
            'cyan'
        )}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-200 mb-4">{t.videoSettingsLabel}</h3>
        <div className="grid grid-cols-1 gap-4">
          
          {/* Model Selection Row */}
          <div>
            <label htmlFor="ai-model" className="block text-sm font-medium text-gray-400 mb-2">{t.aiModelLabel}</label>
            <select
              id="ai-model"
              className="w-full bg-[#0D0D0F] text-cyan-400 p-3 rounded-md border border-cyan-900 focus:ring-2 focus:ring-[#5BEAFF] focus:border-[#5BEAFF] transition font-semibold"
              value={videoConfig.model}
              onChange={(e) => handleConfigChange('model', e.target.value)}
            >
              {AI_MODELS.map(model => <option key={model.key} value={model.key}>{model.label}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="style" className="block text-sm font-medium text-gray-400 mb-2">{t.styleLabel}</label>
            <select
              id="style"
              className="w-full bg-[#0D0D0F] text-gray-300 p-3 rounded-md border border-gray-700 focus:ring-2 focus:ring-[#5BEAFF] focus:border-[#5BEAFF] transition"
              value={videoConfig.style}
              onChange={(e) => handleConfigChange('style', e.target.value)}
            >
              {VIDEO_STYLES.map(style => <option key={style.key} value={style.en}>{style[language]}</option>)}
            </select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
                <label htmlFor="duration" className="block text-sm font-medium text-gray-400 mb-2">{t.durationLabel}</label>
                <input
                id="duration"
                type="number"
                min="8"
                step="1"
                className="w-full bg-[#0D0D0F] text-gray-300 p-3 rounded-md border border-gray-700 focus:ring-2 focus:ring-[#5BEAFF] focus:border-[#5BEAFF] transition"
                value={secondsDisplay}
                onChange={handleDurationInputChange}
                placeholder={t.durationPlaceholder}
                />
                {videoConfig.duration > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                    {t.durationFeedback(numberOfScenes, displayMinutes, displaySeconds)}
                </p>
                )}
            </div>
            <div>
                <label htmlFor="dialogueLanguage" className="block text-sm font-medium text-gray-400 mb-2">{t.dialogueLanguageLabel}</label>
                <select
                id="dialogueLanguage"
                className="w-full bg-[#0D0D0F] text-gray-300 p-3 rounded-md border border-gray-700 focus:ring-2 focus:ring-[#5BEAFF] focus:border-[#5BEAFF] transition"
                value={videoConfig.dialogueLanguage}
                onChange={(e) => handleConfigChange('dialogueLanguage', e.target.value)}
                >
                {DIALOGUE_LANGUAGES.map(lang => <option key={lang.key} value={lang.key}>{lang.label}</option>)}
                </select>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
              <div>
                    <label htmlFor="format" className="block text-sm font-medium text-gray-400 mb-2">{t.videoFormatLabel}</label>
                    <select
                    id="format"
                    className="w-full bg-[#0D0D0F] text-gray-300 p-3 rounded-md border border-gray-700 focus:ring-2 focus:ring-[#5BEAFF] focus:border-[#5BEAFF] transition"
                    value={videoConfig.format}
                    onChange={(e) => handleConfigChange('format', e.target.value as VideoConfig['format'])}
                    >
                    {VIDEO_FORMATS.map(format => <option key={format.key} value={format.key}>{format[language]}</option>)}
                    </select>
              </div>
              <div>
                    <label htmlFor="voiceTone" className="block text-sm font-medium text-gray-400 mb-2">{t.voiceToneLabel}</label>
                    <select
                    id="voiceTone"
                    className="w-full bg-[#0D0D0F] text-gray-300 p-3 rounded-md border border-gray-700 focus:ring-2 focus:ring-[#5BEAFF] focus:border-[#5BEAFF] transition"
                    value={videoConfig.voiceTone}
                    onChange={(e) => handleConfigChange('voiceTone', e.target.value)}
                    >
                    {VOICE_TONES.map(tone => <option key={tone.key} value={tone.en}>{tone[language]}</option>)}
                    </select>
              </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="storyIdea" className="block text-lg font-semibold text-gray-200">
            {t.storyIdeaLabel}
          </label>
           <button
            onClick={onGenerateStoryIdea}
            disabled={isLoading || isIdeaLoading}
            className="flex items-center gap-x-1.5 text-sm font-semibold text-[#5BEAFF] hover:text-cyan-200 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
          >
            <LightBulbIcon className="w-4 h-4" />
            {isIdeaLoading ? t.suggestingIdeaButton : t.suggestIdeaButton}
          </button>
        </div>
        <textarea
          id="storyIdea"
          rows={4}
          className="w-full bg-[#0D0D0F] text-gray-300 p-3 rounded-md border border-gray-700 focus:ring-2 focus:ring-[#5BEAFF] focus:border-[#5BEAFF] transition"
          placeholder={t.storyIdeaPlaceholder}
          value={storyIdea}
          onChange={(e) => setStoryIdea(e.target.value)}
        />
      </div>

      {generatedScript && (
         <div>
          <label htmlFor="generatedScript" className="block text-lg font-semibold text-gray-200 mb-2">
            {t.generatedScriptLabel}
          </label>
          <textarea
            id="generatedScript"
            rows={10}
            readOnly
            className="w-full bg-[#0D0D0F]/50 text-gray-400 p-3 rounded-md border border-gray-700 cursor-default font-mono text-sm"
            value={generatedScript}
          />
        </div>
      )}

      <button
        onClick={onPrimaryAction}
        disabled={isLoading || (generatedScript ? !canGenerateStoryboard : !canGenerateScript)}
        className="w-full flex items-center justify-center gap-x-2 bg-[#5BEAFF] text-[#0D0D0F] font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105"
      >
        <SparklesIcon className="w-6 h-6" />
        {
          isGeneratingScript ? t.generatingScriptButton : 
          isGeneratingStoryboard ? t.generatingStoryboardButton :
          generatedScript ? t.generateStoryboardButton : 
          t.generateScriptButton
        }
      </button>
    </div>
  );
};

export default InputPanel;
