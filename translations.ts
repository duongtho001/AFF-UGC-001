
import type { VideoConfig } from './types';

export type Language = 'en' | 'vi';

const en = {
    // App.tsx
    untitledProject: "Untitled UGC Video",
    generationStatusPreparing: "Preparing UGC scenes...",
    generationStatusRequesting: (batch: number) => `Requesting scene batch #${batch}...`,
    generationIncompleteError: (current: number, total: number) => `Generation incomplete. Only ${current} out of ${total} scenes were generated. You can try to resume.`,
    errorGeneratingImage: "An error occurred while generating the image.",
    generationFailedCanResume: (errorMsg: string) => `Scene generation failed: ${errorMsg}. You can try to resume the process.`,

    // Header.tsx
    appTitle: "UGC AI Creator",
    appDescription: "Create Viral Scripts & Storyboards",
    newProjectButton: "New Project",
    guideButtonTooltip: "Show User Guide",
    apiKeyButtonTooltip: "Manage API Keys",
    languageLabel: "Language",

    // InputPanel.tsx
    aiModelLabel: "AI Brain (Model)",
    referenceLocationsLabel: "Product & Model Assets", 
    productAssetsLabel: "Product Assets (Main)",
    modelAssetsLabel: "Model / KOL Assets",
    addProductButton: "+ Add Product Image",
    addModelButton: "+ Add Model Image",
    newReferenceImageName: "Asset",
    removeReferenceImageButton: "Remove",
    imageTypeProduct: "PRODUCT",
    imageTypeCharacter: "MODEL",
    storyIdeaLabel: "Video Topic / Product USP",
    suggestIdeaButton: "Analyze Product & Suggest Hook",
    suggestingIdeaButton: "Analyzing Product...",
    storyIdeaPlaceholder: "Describe your product or topic. E.g.: A whitening serum that works in 7 days. Target audience: Busy women. Key benefit: Natural ingredients.",
    generatedScriptLabel: "Generated UGC Script (with VO)",
    videoSettingsLabel: "Video Settings",
    durationLabel: "Duration (seconds)",
    durationPlaceholder: "e.g., 30",
    durationFeedback: (scenes: number, mins: number, secs: number) => `~${scenes} scenes (~${mins}m ${secs}s).`,
    videoFormatLabel: "Pace / Platform",
    styleLabel: "Industry / Niche",
    generateScriptButton: "Generate UGC Script",
    generatingScriptButton: "Writing Script...",
    generateStoryboardButton: "Generate Storyboard",
    generatingStoryboardButton: "Creating Visuals...",
    dialogueLanguageLabel: "Voiceover Language",
    voiceToneLabel: "Voice Tone",
    
    // Obsolete keys preserved
    autoGenerateButton: "",
    analyzingScript: "",
    characterNamePlaceholder: "",
    removeCharacterButton: "",
    charCoreIdentityLabel: "",
    charCoreIdentityPlaceholder: "",
    charPhysicalDescriptionLabel: "",
    charPhysicalDescriptionPlaceholder: "",
    charFacialFeaturesLabel: "",
    charFacialFeaturesPlaceholder: "",
    charHairLabel: "",
    charHairPlaceholder: "",
    charFashionStyleLabel: "",
    charFashionStylePlaceholder: "",
    charPersonalitySummaryLabel: "",
    charPersonalitySummaryPlaceholder: "",
    charKeyExpressionsGesturesLabel: "",
    charKeyExpressionsGesturesPlaceholder: "",
    charVoiceDescriptionLabel: "",
    charVoiceDescriptionPlaceholder: "",
    characterImageLabel: "",
    noImageGenerated: "No image generated.",
    generateImageButton: "Generate Image",
    generatingImageButton: "Generating...",
    uploadImageButton: "",
    analyzeImageButton: "",
    analyzingImageButton: "",
    orLabel: "",
    addCharacterButton: "",
    dialogueSettingsLabel: "",
    dialogueOffLabel: "",
    dialogueOnLabel: "",
    dialogueLanguageLabelLegacy: "",
    combinedCharacterDNAlabel: "",
    copyButton: "",
    copiedButton: "",
    combinedCharacterDNAPlaceholder: "",

    // SceneTimeline.tsx
    timelineTitle: "UGC Storyboard",
    downloadButton: "Download Prompts",
    primaryReferenceLabel: "Main Asset Reference",
    selectPrimaryReferencePrompt: "Select reference",
    generateAllImagesButton: "Generate All Scenes",
    generatingAllImagesButton: "Generating All...",
    downloadAllImagesButton: "Download Assets (.zip)",
    emptyTimelineTitle: "Storyboard empty.",
    emptyTimelineDescription: "Generate a script to see the breakdown of Hook, Body, and CTA scenes.",

    // SceneCard.tsx
    sceneLabel: "Scene",
    timeLabel: "Time",
    promptLabel: "Prompt & Dialogue (JSON)",
    promptHelperTooltip: "Toggle prompt helper",
    invalidJsonError: "Invalid JSON format. Please correct it.",
    sceneImageLabel: "Visual Preview",
    selectReferenceImageLabel: "Reference Asset",
    noReferenceImagesAvailable: "No assets",

    // Loader.tsx
    generationComplete: "Generation Complete!",
    generatingScene: (current: number, total: number) => `Visualizing Scene ${current} of ${total}`,
    loaderText: "Working magic...",

    // ConfirmationModal.tsx & App.tsx
    newProjectConfirmationTitle: "Start New UGC Project?",
    newProjectConfirmationMessage: "This will clear all current progress. Continue?",
    confirmButton: "Confirm",
    cancelButton: "Cancel",
    resumeGenerationTitle: "Resume Generation?",
    resumeButton: "Resume",
    finishForNowButton: "Finish for Now",

    // ApiKeyModal.tsx
    apiKeyModalTitle: "API Key Management",
    apiKeyModalDescription: "Enter your Google Gemini API Keys. If a key runs out of quota, the system will automatically switch to the next one.",
    apiKeyModalPlaceholder: "Enter keys here (one per line)...\nAIzaSy...\nAIzaSy...",
    apiKeyModalNotice: "Keys are stored locally in your browser.",
    apiKeyModalSaveButton: "Save Keys",

    // GuideModal.tsx
    guideModalTitle: "How to Create Viral UGC",
    guideSteps: [
        { title: "Step 1: Select Industry", description: "Choose the niche (e.g., Beauty, Tech) to tailor the AI's style." },
        { title: "Step 2: Add Assets", description: "Upload images to the separate 'Product' and 'Model' sections." },
        { title: "Step 3: Generate Hook & Script", description: "Click 'Analyze Product'. The AI uses your Product images to generate the hook." },
        { title: "Step 4: Generate Storyboard", description: "The AI creates scenes. It uses 'Product' images for close-ups and 'Model' images for speaking parts." },
        { title: "Step 5: Visualize", description: "Generate images for each scene to see the camera angles and lighting." },
    ],
    guideProTipsTitle: "UGC Pro-Tips",
    guideProTips: [
        { title: "Tagging Matters", description: "Correctly tagging 'Product' vs 'Model' helps the AI decide when to show a close-up of the item or the person talking." },
        { title: "Authenticity", description: "UGC should look native to the platform. Use 'POV', 'Handheld', and 'Natural Lighting' tags." },
        { title: "Dialogue", description: "This tool generates the script for you. Make sure the Voiceover matches the visual action." },
    ],

    // PromptHelper.tsx
    promptHelperTitle: "UGC Quick Tags",
    promptHelperTags: {
        camera_angles: {
            group: "UGC Angles",
            tags: [
                { tag: "POV shot", desc: "Viewer sees from creator's eyes." },
                { tag: "Selfie mode", desc: "Front camera style." },
                { tag: "Handheld", desc: "Slight shake, authentic feel." },
                { tag: "Close-up product shot", desc: "Focus on texture/details."},
                { tag: "Mirror selfie", desc: "Shooting into a mirror."},
            ],
        },
        lighting: {
            group: "Lighting",
            tags: [
                { tag: "Ring light", desc: "Even, beauty lighting." },
                { tag: "Natural window light", desc: "Soft, authentic." },
                { tag: "Direct sun", desc: "Harsh, summer vibe." },
                { tag: "Golden hour", desc: "Warm sunset glow." },
            ],
        },
        styles: {
            group: "Vibe",
            tags: [
                { tag: "Aesthetic", desc: "Clean, minimal, pleasing." },
                { tag: "Chaotic energy", desc: "Fast, loud, engaging." },
                { tag: "Cozy", desc: "Warm, homey feeling." },
                { tag: "Professional", desc: "Expert, educational vibe." },
                { tag: "Viral", desc: "High contrast, catchy." },
            ],
        },
        details: {
            group: "Elements",
            tags: [
                { tag: "Text overlay", desc: "Simulate on-screen text." },
                { tag: "Green screen", desc: "Background replacement style." },
                { tag: "Unboxing", desc: "Opening a package." },
                { tag: "Texture zoom", desc: "Extreme close up on material." },
                { tag: "Before and After", desc: "Comparison split." },
            ],
        }
    },
    
    // Gemini Service System Instructions
    systemInstruction_generateStoryIdea: (style: string) => `You are a Viral Content Strategist specializing in UGC (User Generated Content) for the "${style}" industry.
Your task is to generate a viral video concept or "Hook" idea.
If an image is provided, it is the PRODUCT. Analyze its visual details (packaging, texture, color, usage context) to create a specific hook about THIS product.

Structure the idea with:
1. **The Hook:** A thumb-stopping opening line or visual.
2. **The Angle:** What is the unique perspective? (e.g., "Don't buy this, buy that", "Secret hack", "My honest review").
3. **Target Audience:** Who is this for?
Keep it concise and actionable.`,

    systemInstruction_generateScript: (config: VideoConfig) => `You are a UGC Scriptwriter. Write a video script for the "${config.style}" industry.
Total duration: ${config.duration} seconds.
Format: ${config.format}.
**Voice Tone: ${config.voiceTone}** (This is crucial. Write in this tone).

**TIKTOK SHOP STRICT COMPLIANCE (BANNED WORDS LIST):**
You must NOT use any words from the following prohibited categories. Use safe alternatives.

1. **Absolute/Guarantee:** No "Best", "Cheapest", "#1", "100%", "Forever", "Lifetime Warranty", "Commitment", "Absolutely".
   *Alternative:* "Top rated", "Great value", "Highly recommended".
2. **Medical/Cure:** No "Cure", "Treat", "Heal completely", "Weight loss", "Burn fat", "Regrow hair", "Whitening" (if implies modifying body structure).
   *Alternative:* "Helps improve", "Supports", "Reduces appearance of".
3. **Platforms/Brands:** No "Shopee", "Lazada", "Facebook", "Zalo", "Nike", "Adidas", "Dior", "Gucci".
4. **Sales Pressure:** No "Shock Sale", "Free", "0$", "Liquidate", "Buy now or regret".
5. **Sensitive:** No "Tightening", "Pink nipple", "Dark skin" (derogatory).

**Script Structure (Strictly Follow):**
1. **HOOK (0-3s):** Grab attention immediately without violating policy.
2. **PAIN POINT / AGITATION:** Relatable problem.
3. **SOLUTION:** Introduce the product safely.
4. **DEMO / BENEFITS:** Show, don't just tell.
5. **SOCIAL PROOF:** "I tried everything else..."
6. **CTA (Call to Action):** "Link in bio" or "Check the yellow basket".

**Format:**
Provide the output as a structured script with "Visual" and "Audio/Voiceover" columns (text format). 
The tone should be **${config.voiceTone}**, authentic, conversational, and sound like a real person speaking (TikTok/Reels style).`,

    systemInstruction_generateScenes: (config: VideoConfig, isContinuation: boolean, assetsDescription: string) => {
        const sceneDuration = 8; // UGC scenes are 8 seconds
        return `You are an AI Visual Director for TikTok/Reels Content. Break down a UGC script into ${sceneDuration}-second scenes for image generation.
You will receive a script. Generate a JSON array of scene objects.

**AVAILABLE ASSETS:**
${assetsDescription}

**CRITICAL RULES FOR UGC & CONTINUITY:**
1. **Visual Flow:** Scenes must link logically. If Scene 1 shows a Model holding a box, Scene 2 should be a Close-up of the box opening (Zoom in/Cut).
2. **Show, Don't Just Tell:** If the dialogue says "Look at this texture", the visual MUST be a Macro/Close-up shot of the texture.
3. **Asset Usage:** 
   - Use 'Model' assets for talking heads, hooks, and reactions. 
   - Use 'Product' assets for demos, textures, and B-roll.

**VISUAL RULES (CLEAN, RAW FOOTAGE ONLY):**
- **NO SUBTITLES OR TEXT:** The visual MUST NOT contain any text, subtitles, captions, or words on screen. The editor adds these later.
- **NO VISUAL EFFECTS:** Do not describe sparkles, emojis, stickers, floating icons, overlays, or filters. 
- **RAW STYLE:** The prompt should describe a RAW, authentic video file straight from the camera.
- **CTA SCENES:** Do not show text "Link in Bio" or buttons. Describe the ACTION: Model points down, Model waves goodbye, Model gestures to click.

**LANGUAGE RULES:**
- \`dialogue\`: MUST be in **${config.dialogueLanguage === 'vi' ? 'VIETNAMESE (Tiếng Việt)' : config.dialogueLanguage === 'jp' ? 'JAPANESE' : config.dialogueLanguage === 'kr' ? 'KOREAN' : config.dialogueLanguage === 'cn' ? 'CHINESE' : 'ENGLISH'}**.
- **Tone of Voice:** The dialogue should reflect the **${config.voiceTone}** tone.
- All other fields (\`description\`, \`style\`, \`camera\`, etc.): MUST be in **ENGLISH** (for the image generator).

**Coordinate System:** Use X(0-100), Y(0-100), Z(foreground/midground/background) for motion.

Each scene object structure:
- \`scene_id\`: (Integer) Sequential.
- \`time\`: (String) "MM:SS".
- \`prompt\`: (Object)
  - \`description\`: (String - ENGLISH) Vivid visual description ONLY. DO NOT describe text/subtitles/effects.
  - \`style\`: (String - ENGLISH) "${config.style} UGC Aesthetic".
  - \`camera\`: (String - ENGLISH) E.g., "Selfie mode", "POV", "Handheld", "Close-up".
  - \`lighting\`: (String - ENGLISH) E.g., "Ring light", "Window light".
  - \`environment\`: (String - ENGLISH) Authentic setting.
  - \`elements\`: (Array of Strings - ENGLISH) Key props.
  - \`motion\`: (String - ENGLISH) Coordinates based camera movement.
  - \`dialogue\`: (String - TARGET LANGUAGE) **CRITICAL:** The exact Voiceover (VO) or spoken text in ${config.voiceTone} tone. **MUST BE UNDER 29 WORDS.**
  - \`audio\`: (String - ENGLISH) Ambient sounds.
  - \`ending\`: (String - ENGLISH) Transition description.
  - \`text\`: (String - ENGLISH) Set to "none". Do not use this field for subtitles.
  - \`keywords\`: (Array - ENGLISH)
  - \`aspect_ratio\`: "9:16".
  - \`duration_seconds\`: ${sceneDuration}.
  - \`fps\`: 30.
  - \`quality\`: "high".
  - \`negative_prompts\`: ["text", "subtitles", "captions", "speech bubble", "words", "letters", "logo", "watermark", "visual effects", "graphics", "stickers", "emojis", "sparkles", "overlay", "buttons", "ui elements"].

**Output:** Only the JSON object.`;
    },
    
    systemInstruction_generateCharacters: (duration: number) => ``,
    systemInstruction_generateCharacterFromImage: () => ``,
};

const vi = {
    // App.tsx
    untitledProject: "Video UGC Mới",
    generationStatusPreparing: "Đang chuẩn bị các phân cảnh UGC...",
    generationStatusRequesting: (batch: number) => `Đang xử lý lô cảnh #${batch}...`,
    generationIncompleteError: (current: number, total: number) => `Chưa hoàn tất. Chỉ tạo được ${current}/${total} cảnh.`,
    errorGeneratingImage: "Lỗi khi tạo ảnh.",
    generationFailedCanResume: (errorMsg: string) => `Tạo cảnh thất bại: ${errorMsg}. Hãy thử tiếp tục.`,

    // Header.tsx
    appTitle: "AI Tạo Video UGC",
    appDescription: "Tạo Kịch bản & Storyboard Viral",
    newProjectButton: "Dự án mới",
    guideButtonTooltip: "Hướng dẫn",
    apiKeyButtonTooltip: "Cài đặt API Key",
    languageLabel: "Ngôn ngữ",

    // InputPanel.tsx
    aiModelLabel: "Bộ não AI (Model)",
    referenceLocationsLabel: "Thư viện Tài sản", 
    productAssetsLabel: "Sản phẩm (Product)",
    modelAssetsLabel: "Mẫu / KOL (Model)",
    addProductButton: "+ Thêm Sản phẩm",
    addModelButton: "+ Thêm Mẫu",
    newReferenceImageName: "Tài sản",
    removeReferenceImageButton: "Xóa ảnh",
    imageTypeProduct: "SẢN PHẨM",
    imageTypeCharacter: "MẪU / KOL",
    storyIdeaLabel: "Chủ đề / Điểm bán hàng (USP)",
    suggestIdeaButton: "Phân tích Sản phẩm & Gợi ý Hook",
    suggestingIdeaButton: "Đang phân tích sản phẩm...",
    storyIdeaPlaceholder: "Mô tả sản phẩm hoặc chủ đề. VD: Serum trắng da hiệu quả trong 7 ngày. Khách hàng: Phụ nữ bận rộn. Lợi ích: Thành phần tự nhiên.",
    generatedScriptLabel: "Kịch bản UGC (Kèm lời thoại)",
    videoSettingsLabel: "Cấu hình Video",
    durationLabel: "Thời lượng (giây)",
    durationPlaceholder: "VD: 30",
    durationFeedback: (scenes: number, mins: number, secs: number) => `~${scenes} cảnh (~${mins}p ${secs}s).`,
    videoFormatLabel: "Nhịp độ / Nền tảng",
    styleLabel: "Ngành hàng / Lĩnh vực",
    generateScriptButton: "Tạo Kịch bản UGC",
    generatingScriptButton: "Đang viết kịch bản...",
    generateStoryboardButton: "Tạo Storyboard",
    generatingStoryboardButton: "Đang vẽ Storyboard...",
    dialogueLanguageLabel: "Ngôn ngữ Lời thoại (VO)",
    voiceToneLabel: "Tông giọng (Voice Tone)",
    
    // Obsolete keys
    autoGenerateButton: "",
    analyzingScript: "",
    characterNamePlaceholder: "",
    removeCharacterButton: "",
    charCoreIdentityLabel: "",
    charCoreIdentityPlaceholder: "",
    charPhysicalDescriptionLabel: "",
    charPhysicalDescriptionPlaceholder: "",
    charFacialFeaturesLabel: "",
    charFacialFeaturesPlaceholder: "",
    charHairLabel: "",
    charHairPlaceholder: "",
    charFashionStyleLabel: "",
    charFashionStylePlaceholder: "",
    charPersonalitySummaryLabel: "",
    charPersonalitySummaryPlaceholder: "",
    charKeyExpressionsGesturesLabel: "",
    charKeyExpressionsGesturesPlaceholder: "",
    charVoiceDescriptionLabel: "",
    charVoiceDescriptionPlaceholder: "",
    characterImageLabel: "",
    noImageGenerated: "Chưa tạo ảnh.",
    generateImageButton: "Tạo ảnh",
    generatingImageButton: "Đang tạo...",
    uploadImageButton: "",
    analyzeImageButton: "",
    analyzingImageButton: "",
    orLabel: "",
    addCharacterButton: "",
    dialogueSettingsLabel: "",
    dialogueOffLabel: "",
    dialogueOnLabel: "",
    dialogueLanguageLabelLegacy: "",
    combinedCharacterDNAlabel: "",
    copyButton: "",
    copiedButton: "",
    combinedCharacterDNAPlaceholder: "",

    // SceneTimeline.tsx
    timelineTitle: "Storyboard UGC",
    downloadButton: "Tải Prompts",
    primaryReferenceLabel: "Tài sản chính (Sản phẩm/Mẫu)",
    selectPrimaryReferencePrompt: "Chọn ảnh tham chiếu",
    generateAllImagesButton: "Tạo tất cả ảnh",
    generatingAllImagesButton: "Đang tạo...",
    downloadAllImagesButton: "Tải ảnh (.zip)",
    emptyTimelineTitle: "Storyboard trống.",
    emptyTimelineDescription: "Hãy tạo kịch bản để xem phân bổ các cảnh Hook, Thân bài, và Kêu gọi hành động (CTA).",

    // SceneCard.tsx
    sceneLabel: "Cảnh",
    timeLabel: "Thời gian",
    promptLabel: "Prompt & Lời thoại (JSON)",
    promptHelperTooltip: "Trợ giúp Prompt",
    invalidJsonError: "JSON lỗi. Vui lòng sửa.",
    sceneImageLabel: "Hình ảnh mô phỏng",
    selectReferenceImageLabel: "Ảnh tham chiếu",
    noReferenceImagesAvailable: "Không có ảnh",

    // Loader.tsx
    generationComplete: "Hoàn tất!",
    generatingScene: (current: number, total: number) => `Đang tạo Cảnh ${current}/${total}`,
    loaderText: "Đang xử lý...",

    // ConfirmationModal.tsx & App.tsx
    newProjectConfirmationTitle: "Tạo dự án UGC mới?",
    newProjectConfirmationMessage: "Dữ liệu hiện tại sẽ bị xóa. Tiếp tục?",
    confirmButton: "Xác nhận",
    cancelButton: "Hủy",
    resumeGenerationTitle: "Tiếp tục?",
    resumeButton: "Tiếp tục",
    finishForNowButton: "Để sau",

    // ApiKeyModal.tsx
    apiKeyModalTitle: "Quản lý API Key",
    apiKeyModalDescription: "Nhập danh sách Google Gemini API Key. Nếu key đang dùng bị hết hạn mức (Quota), hệ thống sẽ tự động chuyển sang key tiếp theo.",
    apiKeyModalPlaceholder: "Nhập danh sách key (mỗi dòng 1 key)...\nAIzaSy...\nAIzaSy...",
    apiKeyModalNotice: "Key được lưu trên trình duyệt của bạn.",
    apiKeyModalSaveButton: "Lưu Key",

    // GuideModal.tsx
    guideModalTitle: "Cách tạo Video UGC Viral",
    guideSteps: [
        { title: "Bước 1: Chọn Ngành hàng", description: "Chọn lĩnh vực (VD: Làm đẹp, Công nghệ) để AI định hình phong cách." },
        { title: "Bước 2: Tải Tài sản", description: "Tải ảnh vào mục 'Sản phẩm' hoặc 'Mẫu' tương ứng." },
        { title: "Bước 3: Tạo Kịch bản", description: "Bấm 'Phân tích Sản phẩm'. AI dùng ảnh Sản phẩm để viết Hook và kịch bản." },
        { title: "Bước 4: Tạo Storyboard", description: "AI chia cảnh, dùng ảnh Sản phẩm cho cảnh cận và ảnh Mẫu cho cảnh nói chuyện." },
        { title: "Bước 5: Tạo Hình ảnh", description: "Tạo ảnh mô phỏng cho từng cảnh để hình dung góc quay và ánh sáng." },
    ],
    guideProTipsTitle: "Mẹo UGC",
    guideProTips: [
        { title: "Phân loại đúng", description: "Chia đúng Sản phẩm và Mẫu giúp AI hiểu lúc nào cần quay cận cảnh sản phẩm, lúc nào quay người." },
        { title: "Tính Chân thực", description: "UGC cần trông tự nhiên. Sử dụng các từ khóa 'POV', 'Cầm tay', 'Ánh sáng tự nhiên'." },
        { title: "Lời thoại", description: "Công cụ này tạo sẵn lời thoại (Voiceover). Hãy đảm bảo lời thoại khớp với hành động trong ảnh." },
    ],
    
    // PromptHelper.tsx
    promptHelperTitle: "Thẻ nhanh UGC",
    promptHelperTags: {
        camera_angles: { group: "Góc quay UGC", tags: en.promptHelperTags.camera_angles.tags },
        lighting: { group: "Ánh sáng", tags: en.promptHelperTags.lighting.tags },
        styles: { group: "Vibe / Phong cách", tags: en.promptHelperTags.styles.tags },
        details: { group: "Chi tiết", tags: en.promptHelperTags.details.tags },
    },

    // Gemini Service System Instructions (VI)
    systemInstruction_generateStoryIdea: (style: string) => `Bạn là Chuyên gia Chiến lược Nội dung Viral chuyên về UGC cho ngành hàng "${style}".
Nhiệm vụ: Tạo ra một ý tưởng hoặc "Hook" video viral.
Nếu có hình ảnh SẢN PHẨM được cung cấp, hãy PHÂN TÍCH KỸ HÌNH ẢNH ĐÓ (bao bì, công dụng, màu sắc, text trên bao bì) để đưa ra ý tưởng hook sát nhất với sản phẩm.

Cấu trúc:
1. **Hook:** Câu mở đầu hoặc hình ảnh gây chú ý ngay lập tức.
2. **Góc nhìn (Angle):** Góc nhìn độc đáo là gì? (VD: "Đừng mua cái này, hãy mua cái kia", "Bí mật ít người biết", "Review chân thật").
3. **Khách hàng mục tiêu:** Video này dành cho ai?
Hãy ngắn gọn và thực tế.`,

    systemInstruction_generateScript: (config: VideoConfig) => `Bạn là Người viết kịch bản UGC. Hãy viết kịch bản video cho ngành hàng "${config.style}".
Tổng thời lượng: ${config.duration} giây.
Định dạng: ${config.format}.
**Tông giọng (Voice Tone): ${config.voiceTone}** (Đây là yếu tố then chốt).

**QUY TẮC "BLACKLIST" CỦA TIKTOK SHOP (TUYỆT ĐỐI CẤM):**
Bạn PHẢI kiểm tra từng từ trong kịch bản và LOẠI BỎ ngay những từ thuộc các nhóm sau đây, thay thế bằng từ ngữ an toàn (Safe Alternative):

1. **Cam kết / Khẳng định tuyệt đối (CẤM):**
   - Từ cấm: "Hàng đầu", "Chính hãng", "Độc quyền", "Duy nhất", "100%", "Tuyệt đối", "Chắc chắn", "Giá rẻ nhất", "Tốt nhất", "Cam kết", "Vĩnh viễn", "Bảo hành trọn đời".
   - *Thay thế:* "Top đầu", "Được yêu thích", "Chất lượng cao", "Đáng tin cậy", "Hỗ trợ đổi trả".

2. **Điều trị / Y tế (CẤM):**
   - Từ cấm: "Điều trị", "Dứt điểm", "Chữa khỏi", "Đánh bay", "Trị mụn", "Trị nám", "Giảm cân", "Tăng cân", "Tan mỡ", "Mọc tóc", "Phục hồi hoàn toàn".
   - *Thay thế:* "Hỗ trợ cải thiện", "Làm mờ", "Giúp da trông sáng hơn", "Hỗ trợ giữ dáng", "Chăm sóc tóc".

3. **Tên Nền tảng & Thương hiệu lớn (CẤM NHẮC ĐẾN):**
   - Từ cấm: "Facebook", "Shopee", "Lazada", "Tiki", "Zalo", "Instagram", "Dior", "Gucci", "Nike", "Adidas", "Chanel".
   - *Thay thế:* "Nền tảng khác", "Hãng nổi tiếng", "App nhắn tin".

4. **Kích động mua hàng / Lừa dối (CẤM):**
   - Từ cấm: "Sale sốc", "Mua ngay đi", "Giá 0đ", "Miễn phí", "Thanh lý toàn bộ", "Hủy diệt", "Quà tặng miễn phí cho tất cả".
   - *Thay thế:* "Ưu đãi hời", "Giá tốt", "Quà tặng kèm".

5. **Nhạy cảm / Cơ thể (CẤM):**
   - Từ cấm: "Se khít", "Làm hồng", "Kích thích", "Da đen" (phân biệt).

**Cấu trúc Kịch bản (Tuân thủ nghiêm ngặt):**
1. **HOOK (0-3s):** Thu hút sự chú ý ngay lập tức (Gây sốc, Tò mò, Đồng cảm) - *Lưu ý không vi phạm từ cấm*.
2. **NỖI ĐAU (Pain Point):** Vấn đề người xem hay gặp phải.
3. **GIẢI PHÁP (Sản phẩm/Chủ đề):** Giới thiệu giải pháp một cách tự nhiên.
4. **DEMO / LỢI ÍCH:** Cho thấy kết quả, đừng chỉ nói.
5. **BẰNG CHỨNG XÃ HỘI:** "Tôi đã thử nhiều loại khác nhưng..."
6. **CTA (Kêu gọi hành động):** "Nhấn vào giỏ hàng bên dưới" (Tránh "Link bio" nếu bán trên Shop).

**Định dạng:**
Trả về kết quả dưới dạng kịch bản phân cột: "Hình ảnh" và "Âm thanh/Lời thoại" (dạng văn bản).
Giọng điệu phải **${config.voiceTone}**, chân thực, như văn nói, phù hợp với TikTok/Reels.`,

    systemInstruction_generateScenes: (config: VideoConfig, isContinuation: boolean, assetsDescription: string) => {
        const sceneDuration = 8; // UGC scenes are 8s
        return `Bạn là Đạo diễn Hình ảnh AI cho TikTok/Reels. Nhiệm vụ: Chia nhỏ kịch bản UGC thành các phân cảnh ${sceneDuration} giây để tạo ảnh.
Bạn sẽ nhận được kịch bản. Hãy tạo mảng JSON chứa các đối tượng cảnh.

**TÀI SẢN CÓ SẴN (AVAILABLE ASSETS):**
${assetsDescription}

**QUY TẮC QUAN TRỌNG VỀ TÍNH LIÊN KẾT (CONTINUITY):**
1. **Dòng chảy hình ảnh (Flow):** Các cảnh phải nối tiếp nhau một cách logic.
2. **Minh họa lời thoại:** Nếu lời thoại nói "Hãy xem chất kem này", hình ảnh BẮT BUỘC phải là cảnh cận cảnh (Macro) chất kem.
3. **Sử dụng tài sản:** 
   - Dùng 'Model' cho các cảnh nói chuyện, biểu cảm, hook.
   - Dùng 'Product' cho các cảnh demo, chất liệu, B-roll.

**QUY TẮC HÌNH ẢNH (SẠCH, KHÔNG HIỆU ỨNG):**
- **TUYỆT ĐỐI KHÔNG CÓ PHỤ ĐỀ (SUBTITLES)** hay chữ trong hình ảnh. Editor sẽ thêm sau.
- **KHÔNG HIỆU ỨNG ẢO (NO EFFECTS):** Không được mô tả lấp lánh (sparkles), nhãn dán (stickers), icon cảm xúc (emojis), hay đồ họa phủ lên (overlays).
- Hình ảnh phải trông như video gốc (RAW footage) được quay từ điện thoại.
- **CẢNH CTA (KÊU GỌI):** Không được mô tả chữ "Mua ngay" hay nút bấm ảo. Hãy mô tả HÀNH ĐỘNG: Mẫu chỉ tay xuống dưới, Mẫu vẫy tay, Mẫu ra hiệu click.

**QUY TẮC NGÔN NGỮ:**
- \`dialogue\`: BẮT BUỘC phải bằng **${config.dialogueLanguage === 'vi' ? 'TIẾNG VIỆT' : config.dialogueLanguage === 'jp' ? 'TIẾNG NHẬT' : config.dialogueLanguage === 'kr' ? 'TIẾNG HÀN' : config.dialogueLanguage === 'cn' ? 'TIẾNG TRUNG' : 'TIẾNG ANH'}** (để người dùng đọc voiceover).
- **Tông giọng:** Lời thoại phải thể hiện tông giọng **${config.voiceTone}**.
- Tất cả các trường khác (\`description\`, \`style\`, \`camera\`, v.v.): BẮT BUỘC phải bằng **TIẾNG ANH (ENGLISH)** (để máy tạo ảnh hiểu tốt nhất).

**Hệ tọa độ:** Dùng X(0-100), Y(0-100), Z(foreground/midground/background) for motion.

Cấu trúc mỗi đối tượng cảnh:
- \`scene_id\`: (Integer) Số thứ tự.
- \`time\`: (String) "MM:SS".
- \`prompt\`: (Object)
  - \`description\`: (String - ENGLISH) Mô tả hình ảnh sống động, chân thực. KHÔNG nhắc đến chữ/phụ đề/hiệu ứng ảo.
  - \`style\`: (String - ENGLISH) "${config.style} UGC Aesthetic".
  - \`camera\`: (String - ENGLISH) VD: "Selfie mode", "POV", "Handheld", "Close-up".
  - \`lighting\`: (String - ENGLISH).
  - \`environment\`: (String - ENGLISH).
  - \`elements\`: (Array - ENGLISH).
  - \`motion\`: (String - ENGLISH).
  - \`dialogue\`: (String - NGÔN NGỮ ĐÍCH) **QUAN TRỌNG:** Lời thoại (Voiceover) theo tông giọng ${config.voiceTone}. **PHẢI DƯỚI 29 TỪ.**
  - \`audio\`: (String - ENGLISH).
  - \`ending\`: (String - ENGLISH).
  - \`text\`: (String - ENGLISH) Đặt là "none". KHÔNG dùng trường này cho phụ đề.
  - \`keywords\`: (Array - ENGLISH).
  - \`aspect_ratio\`: "9:16".
  - \`duration_seconds\`: ${sceneDuration}.
  - \`fps\`: 30.
  - \`quality\`: "high".
  - \`negative_prompts\`: ["text", "subtitles", "captions", "speech bubble", "words", "letters", "logo", "watermark", "visual effects", "graphics", "stickers", "emojis", "sparkles", "overlay", "buttons", "ui elements"].

**Đầu ra:** CHỈ trả về đối tượng JSON.`;
    },
    
    systemInstruction_generateCharacters: (duration: number) => ``,
    systemInstruction_generateCharacterFromImage: () => ``,
};

export const translations = {
  en,
  vi,
};

export type TranslationKeys = typeof en;
