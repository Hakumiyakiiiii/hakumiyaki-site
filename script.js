const openers = document.querySelectorAll("[data-window]");
const panels = document.querySelectorAll("[data-window-panel]");
const galleryButtons = document.querySelectorAll("[data-gallery]");
const galleryBack = document.querySelector("[data-gallery-back]");
const folderView = document.querySelector('[data-project-view="folders"]');
const galleryView = document.querySelector('[data-project-view="gallery"]');
const commerceShowcaseButtons = document.querySelectorAll("[data-commerce-showcase]");
const commerceImageShowcaseButtons = document.querySelectorAll("[data-commerce-image-showcase]");
const commerceShowcaseVideos = document.querySelectorAll("[data-commerce-showcase-video]");
const commerceShowcaseBack = document.querySelector("[data-commerce-showcase-back]");
const commerceImageShowcaseBack = document.querySelector("[data-commerce-image-showcase-back]");
const commerceShowcaseImages = document.querySelectorAll("[data-commerce-showcase-image]");
const detailRows = document.querySelectorAll("[data-detail-row]");
const resetIconsButton = document.querySelector("[data-reset-icons]");
const sizeWindowButtons = document.querySelectorAll("[data-size-window]");
const fullscreenWindowButtons = document.querySelectorAll("[data-fullscreen-window]");
const naturalVideos = document.querySelectorAll("[data-natural-video]");
const liveTime = document.querySelector("[data-live-time]");
const imageCards = document.querySelectorAll(".image-card");
const initialImageCardState = Array.from(imageCards).map((card) => ({
  className: card.className,
  html: card.innerHTML,
  commerceShowcase: card.getAttribute("data-commerce-showcase"),
  commerceImageShowcase: card.getAttribute("data-commerce-image-showcase"),
  detailRow: card.hasAttribute("data-detail-row"),
}));
let topZ = 30;
let suppressNextClick = false;

const galleryData = {
  commerce: {
    index: "01",
    title: "AI Commerce Visuals",
    subtitle: "Commercial image workflow",
    date: "2024 - 2026",
    description:
      "A modular visual system for product images, social assets, listings and campaign fragments. Built as a repeatable workflow rather than a single image set.",
    items: [
      "社媒宣传大片视频",
      "试衣视频",
      "带货口播视频",
      "视频复刻",
      "花瓶套图",
      "电商套图",
      "Workflow",
      "Editorial",
    ],
  },
  characters: {
    index: "02",
    title: "Character & Social Play",
    subtitle: "Avatar systems and social formats",
    date: "2025 - 2026",
    description:
      "A set of playful character formats for avatars, four-panel stories, cosplay references and platform-native image mechanics.",
    items: [
      "Avatar Set",
      "Four-Panel",
      "QQ Image",
      "Cosplay",
      "Sticker",
      "Prompt SOP",
      "IP Test",
      "Social Set",
    ],
  },
  spatial: {
    index: "03",
    title: "3D / Spatial / Exhibition",
    subtitle: "Scenes, figures and exhibition images",
    date: "2023 - 2025",
    description:
      "Three-dimensional works across cinematic scenes, character forms, spatial proposals and exhibition-oriented visual systems.",
    items: [
      "Her Writing",
      "Pangu",
      "Trace",
      "London Halloween",
      "UIC 3D Mark",
      "Tossing",
      "Material Study",
      "Motion Still",
    ],
  },
};

const commerceShowcaseData = {
  social: [
    "assets/commerce-social-01.mp4",
    "assets/commerce-social-02.mp4",
    "assets/commerce-social-03.mp4",
  ],
  hero: [
    "assets/commerce-hero-01.mp4",
    "assets/commerce-hero-02.mp4",
    "assets/commerce-hero-03.mp4",
    "assets/commerce-hero-04.mp4",
  ],
  talking: [
    "assets/commerce-talking-01.mp4",
    "assets/commerce-talking-02.mp4",
    "assets/commerce-talking-03.mp4",
    "assets/commerce-talking-04.mp4",
    "assets/commerce-talking-05.mp4",
    "assets/commerce-talking-06.mp4",
    "assets/commerce-talking-07.mp4",
  ],
  remake: [
    "assets/commerce-remake-01.mp4",
    "assets/commerce-remake-02.mp4",
  ],
};

const commerceImageShowcaseData = {
  vase: [
    "assets/commerce-vase-01.jpeg",
    "assets/commerce-vase-02.jpeg",
    "assets/commerce-vase-03.jpeg",
    "assets/commerce-vase-04.jpeg",
    "assets/commerce-vase-05.jpeg",
    "assets/commerce-vase-06.jpeg",
    "assets/commerce-vase-07.jpeg",
    "assets/commerce-vase-08.jpeg",
    "assets/commerce-vase-09.jpeg",
    "assets/commerce-vase-10.jpeg",
  ],
  lamp: [
    "assets/commerce-lamp-01.jpeg",
    "assets/commerce-lamp-02.jpeg",
    "assets/commerce-lamp-03.jpeg",
    "assets/commerce-lamp-04.jpeg",
    "assets/commerce-lamp-05.jpeg",
    "assets/commerce-lamp-06.jpeg",
    "assets/commerce-lamp-07.jpeg",
    "assets/commerce-lamp-08.jpeg",
    "assets/commerce-lamp-09.jpeg",
  ],
  perfume: [
    "assets/commerce-perfume-01.png",
    "assets/commerce-perfume-02.jpeg",
    "assets/commerce-perfume-03.jpeg",
    "assets/commerce-perfume-04.jpeg",
    "assets/commerce-perfume-05.jpeg",
    "assets/commerce-perfume-06.png",
    "assets/commerce-perfume-07.png",
    "assets/commerce-perfume-08.png",
    "assets/commerce-perfume-09.png",
    "assets/commerce-perfume-10.png",
  ],
  winter: [
    "assets/commerce-winter-01.jpg",
    "assets/commerce-winter-02.jpg",
    "assets/commerce-winter-03.png",
    "assets/commerce-winter-04.jpg",
  ],
  reliefVase: [
    "assets/commerce-relief-vase-01.png",
    "assets/commerce-relief-vase-02.png",
    "assets/commerce-relief-vase-03.png",
    "assets/commerce-relief-vase-04.png",
    "assets/commerce-relief-vase-05.png",
    "assets/commerce-relief-vase-06.png",
    "assets/commerce-relief-vase-07.png",
    "assets/commerce-relief-vase-08.png",
    "assets/commerce-relief-vase-09.jpeg",
    "assets/commerce-relief-vase-10.png",
  ],
  bgRun: [
    "assets/commerce-bg-run-01.png",
    "assets/commerce-bg-run-02.png",
    "assets/commerce-bg-run-03.png",
    "assets/commerce-bg-run-04.png",
    "assets/commerce-bg-run-05.png",
    "assets/commerce-bg-run-06.png",
    "assets/commerce-bg-run-07.png",
    "assets/commerce-bg-run-08.png",
    "assets/commerce-bg-run-09.png",
    "assets/commerce-bg-run-10.png",
    "assets/commerce-bg-run-11.png",
  ],
  big: [
    "assets/commerce-big-01.png",
    "assets/commerce-big-02.png",
    "assets/commerce-big-03.png",
    "assets/commerce-big-04.png",
  ],
  halloween: [
    "assets/commerce-halloween-01.png",
    "assets/commerce-halloween-02.png",
    "assets/commerce-halloween-03.png",
    "assets/commerce-halloween-04.png",
  ],
  comfyBg: [
    "assets/commerce-comfy-bg-01.png",
    "assets/commerce-comfy-bg-02.png",
    "assets/commerce-comfy-bg-03.png",
    "assets/commerce-comfy-bg-04.png",
    "assets/commerce-comfy-bg-05.png",
    "assets/commerce-comfy-bg-06.png",
    "assets/commerce-comfy-bg-07.png",
    "assets/commerce-comfy-bg-08.png",
    "assets/commerce-comfy-bg-09.png",
  ],
  uglyThings: [
    "assets/commerce-ugly-things-01.png",
    "assets/commerce-ugly-things-02.png",
  ],
  listing: [
    "assets/commerce-listing-01.png",
    "assets/commerce-listing-02.png",
    "assets/commerce-listing-03.png",
    "assets/commerce-listing-04.png",
  ],
};

const detailData = {
  productSystem: {
    title: "AI Product Visual System",
    eyebrow: "AI Commerce Visuals · 2024 - 2026",
    media: "assets/product-system.jpeg",
    description:
      "A reusable image production system for product display, social campaigns, listings, banners and SOP-driven product photography.",
    facts: [
      "Role: AIGC visual workflow design / image direction",
      "Methods: prompt strategy, ComfyUI workflow, product-background synthesis",
      "Output: repeatable commerce image and video asset families",
    ],
    outcome:
      "The focus is not a single generated image, but a production method that can scale across SKUs, channels and campaign formats.",
  },
  characterPlay: {
    title: "Character Playgrounds",
    eyebrow: "Character & Social Play · 2025 - 2026",
    media: "assets/character-four-panel.jpeg",
    description:
      "A set of avatar, four-panel, cosplay and platform-native visual formats that turn AI image generation into shareable social mechanics.",
    facts: [
      "Role: character direction / prompt SOP / social content design",
      "Formats: avatar systems, four-panel stories, cosplay references, IP tests",
      "Output: lightweight templates for playful user-facing content",
    ],
    outcome:
      "These works show how image generation can become a content format, not just a visual style.",
  },
  herWriting: {
    title: "Her Writing 她写",
    eyebrow: "3D / Spatial / Exhibition · 2023",
    media: "assets/her-writing-hero.jpeg",
    description:
      "A dark, performance-like visual project combining cinematic scene design, sound context and exhibition imagery.",
    facts: [
      "Role: 3D visual design / cinematic image direction",
      "Context: presented around the IRCAM seminar at Centre Pompidou",
      "Output: exhibition-oriented image and moving image system",
    ],
    outcome:
      "The project anchors the portfolio's authorial side: atmospheric, bodily and spatial, with a strong image-first language.",
  },
  pangu: {
    title: "Pangu 盘古",
    eyebrow: "3D Character / Sculpture · 2024",
    media: "assets/pangu-hero.jpeg",
    description:
      "A sculptural 3D figure study with mythic scale, material presence and an exhibition-minded visual language.",
    facts: [
      "Role: 3D modeling / material and look development",
      "Tools: C4D, ZBrush, OC renderer, Substance Painter",
      "Output: character hero visual and exhibition stills",
    ],
    outcome:
      "Pangu strengthens the portfolio's 3D craft signal through figure, texture and monumental composition.",
  },
  trace: {
    title: "Trace of the Soul's Presence",
    eyebrow: "3D / Installation Image · 2023 - 2025",
    media: "assets/trace-hero.jpeg",
    description:
      "A cinematic 3D image series exploring organic forms, shadow, material tension and the residue of presence.",
    facts: [
      "Role: concept, 3D form design and rendering",
      "Tools: ZBrush, C4D, OC renderer, Substance Painter",
      "Output: large-format hero image and detail studies",
    ],
    outcome:
      "The work is one of the clearest bridges between technical 3D production and personal visual expression.",
  },
  halloween: {
    title: "London Halloween",
    eyebrow: "3D Scene / Campaign Visual · 2023",
    media: "assets/london-halloween.jpeg",
    description:
      "A staged Halloween scene with theatrical lighting, spatial storytelling and campaign-ready composition.",
    facts: [
      "Role: 3D scene design / mood and composition",
      "Focus: atmosphere, prop language and spatial narrative",
      "Output: final concept visual for XDMO",
    ],
    outcome:
      "This piece keeps the archive playful while still showing environment design and cinematic control.",
  },
  tossing: {
    title: "Tossing 重新审视鲁迅与许广平",
    eyebrow: "Visual System / Concept Design · 2022",
    media: "assets/tossing-system.jpeg",
    description:
      "A graphic and conceptual design system revisiting the relationship between Lu Xun and Xu Guangping through staged editorial language.",
    facts: [
      "Role: visual system design / editorial composition",
      "Focus: historical narrative, typography and exhibition board rhythm",
      "Output: identity-like visual system and presentation boards",
    ],
    outcome:
      "It closes the project archive with a more graphic, research-led side of the practice.",
  },
  blackhole: {
    title: "Motion Note",
    eyebrow: "Moving Image / Experiment",
    media: "assets/blackhole-note.mp4",
    description:
      "A short motion fragment used as an experimental note inside the desktop archive.",
    facts: [
      "Role: moving image experiment",
      "Focus: looping rhythm, texture and atmosphere",
      "Output: small video study",
    ],
    outcome:
      "The clip keeps the system open to sketches and moving experiments alongside finished projects.",
  },
};

const projectAssets = {
  commerce: [
    { label: "Social Product Video", preview: { type: "video", key: "social" } },
    { label: "Hero Scene", preview: { type: "video", key: "hero" } },
    { label: "Talking Video", preview: { type: "video", key: "talking" } },
    { label: "Video Remake", preview: { type: "video", key: "remake" } },
    { label: "Vase Set", preview: { type: "image", key: "vase" } },
    { label: "Lamp Set", preview: { type: "image", key: "lamp" } },
    { label: "Perfume SOP", preview: { type: "image", key: "perfume" } },
    { label: "Listing Set", preview: { type: "image", key: "listing" } },
  ],
  characters: [
    {
      label: "1-QQ秀",
      items: [
        "assets/character-play/1-QQ秀/21d25f96-6b1e-412c-9a9a-82b5dc1c6221.mp4",
        "assets/character-play/1-QQ秀/23a72cc5-769f-4c40-bc47-604362f78359.mp4",
        "assets/character-play/1-QQ秀/50786474-767a-4c63-9699-d162bba190c6.mp4",
        "assets/character-play/1-QQ秀/b2f04380-cf99-4a72-8eba-36ded799f5c1.mp4",
        "assets/character-play/1-QQ秀/CFNetworkDownload_lhJ8BF.MP4",
        "assets/character-play/1-QQ秀/f045ba84-aed1-4764-9718-ea2528074eb0.mp4",
        "assets/character-play/1-QQ秀/Image_20.png",
        "assets/character-play/1-QQ秀/Image_3 (7).png",
        "assets/character-play/1-QQ秀/Video_1.mp4",
        "assets/character-play/1-QQ秀/Video_3.mp4",
      ],
    },
    {
      label: "2-飞天小女警",
      items: [
        "assets/character-play/2-飞天小女警/24ace41bb85e045c11c89f877db887909752e9c6d63c4d47fa819457cc090625.png",
        "assets/character-play/2-飞天小女警/82ecf9fa69753011a2b38de655705f4046130adaf645b102ac1a35a2eff70a2c.png",
        "assets/character-play/2-飞天小女警/863549caf4ea267c67cb45b9cc3cb36fe40cbc51838e656279a86695d4e4ff23.png",
        "assets/character-play/2-飞天小女警/b06b6c8a15667b3bdbf7365b518e9797b83a4dd238f2652fd082771664bbb55b.png",
      ],
    },
    {
      label: "3-QQ拼贴",
      items: [
        "assets/character-play/3-QQ拼贴/Artflo_GPT Image-2_20260518005.jpg",
        "assets/character-play/3-QQ拼贴/Artflo_GPT Image-2_20260519001.jpg",
        "assets/character-play/3-QQ拼贴/Artflo_GPT Image-2_20260519010.jpg",
        "assets/character-play/3-QQ拼贴/Artflo_GPT Image-2_20260519022.jpg",
        "assets/character-play/3-QQ拼贴/Artflo_GPT Image-2_20260519024.jpg",
        "assets/character-play/3-QQ拼贴/Artflo_GPT Image-2_20260519025.jpg",
        "assets/character-play/3-QQ拼贴/Artflo_GPT Image-2_20260519026.jpg",
      ],
    },
    {
      label: "4-手绘人生4格",
      items: [
        "assets/character-play/4-手绘人生4格/IMG_5126.PNG",
        "assets/character-play/4-手绘人生4格/生成结果 (13).jpg",
        "assets/character-play/4-手绘人生4格/生成结果 (13)大.jpeg",
        "assets/character-play/4-手绘人生4格/生成结果 (6).png",
        "assets/character-play/4-手绘人生4格/生成结果 (8).jpg",
        "assets/character-play/4-手绘人生4格/生成结果_1779197224496.jpg",
        "assets/character-play/4-手绘人生4格/生成结果_1779199696454.jpg",
        "assets/character-play/4-手绘人生4格/生成结果_1779278245735.jpg",
        "assets/character-play/4-手绘人生4格/生成结果_1779288847940.jpg",
      ],
    },
    {
      label: "5-cos写真",
      items: [
        "assets/character-play/5-cos写真/Artflo_Nano Banana 2_20260312003.jpeg",
        "assets/character-play/5-cos写真/Artflo_Nano Banana 2_20260312004大.jpeg",
        "assets/character-play/5-cos写真/Artflo_Nano Banana 2_20260313002.png",
        "assets/character-play/5-cos写真/Artflo_Nano Banana Pro_20260407002.png",
        "assets/character-play/5-cos写真/Artflo_Nano Banana Pro_20260407005.png",
        "assets/character-play/5-cos写真/Artflo_Nano Banana Pro_20260407007.png",
        "assets/character-play/5-cos写真/Artflo_Nano Banana Pro_20260407009.png",
        "assets/character-play/5-cos写真/FE623ED2_3c42edef-9b33-4ac7-87e4-1e3994cb8bf4.jpg",
      ],
    },
    {
      label: "6-cos证件照",
      items: [
        "assets/character-play/6-cos证件照/Artflo_GPT Image-2_20260522003.jpg",
        "assets/character-play/6-cos证件照/Artflo_GPT Image-2_20260525004.jpg",
        "assets/character-play/6-cos证件照/Artflo_GPT Image-2_20260526013.jpg",
        "assets/character-play/6-cos证件照/Artflo_GPT Image-2_20260526016.jpg",
        "assets/character-play/6-cos证件照/Artflo_GPT Image-2_20260526019.jpg",
        "assets/character-play/6-cos证件照/Artflo_GPT Image-2_20260601001.jpg",
      ],
    },
    {
      label: "7-樱花cos写真",
      items: [
        "assets/character-play/7-樱花cos写真/生成结果_1776858102434.jpg",
        "assets/character-play/7-樱花cos写真/生成结果_1776858134753.jpg",
        "assets/character-play/7-樱花cos写真/生成结果_1776858352179.jpg",
        "assets/character-play/7-樱花cos写真/生成结果_1776910635795.jpg",
        "assets/character-play/7-樱花cos写真/生成结果_1776911578257大.jpeg",
      ],
    },
    {
      label: "8-时尚拼贴",
      items: [
        "assets/character-play/8-时尚拼贴/Artflo_Nano Banana 2_20260310001.png",
        "assets/character-play/8-时尚拼贴/Artflo_Nano Banana 2_20260310002.png",
        "assets/character-play/8-时尚拼贴/Artflo_Nano Banana 2_20260310003.png",
        "assets/character-play/8-时尚拼贴/Artflo_Nano Banana 2_20260310006.png",
      ],
    },
    {
      label: "9-大头贴系列",
      items: [
        "assets/character-play/9-大头贴系列/0be75e54-9246-419f-bc37-06c7fe716ef1.png",
        "assets/character-play/9-大头贴系列/9fc5ddcc-0aa2-4def-bf28-2dd03163f268.png",
        "assets/character-play/9-大头贴系列/Artflo_Nano Banana 2_20260601011.png",
        "assets/character-play/9-大头贴系列/Artflo_Nano Banana 2_20260601018.png",
        "assets/character-play/9-大头贴系列/Artflo_Nano Banana 2_20260601020.png",
        "assets/character-play/9-大头贴系列/Image_7 (2).jpeg",
        "assets/character-play/9-大头贴系列/Image_7 (5)大.jpeg",
        "assets/character-play/9-大头贴系列/Image_7.jpeg",
        "assets/character-play/9-大头贴系列/IMG_4988.JPG",
      ],
    },
    {
      label: "10-史迪奇薄巧限定",
      items: [
        "assets/character-play/10-史迪奇薄巧限定/1111.png",
        "assets/character-play/10-史迪奇薄巧限定/Artflo_GPT Image-2_20260605016.jpg",
        "assets/character-play/10-史迪奇薄巧限定/Artflo_GPT Image-2_20260609024.jpg",
        "assets/character-play/10-史迪奇薄巧限定/Artflo_GPT Image-2_20260610012.jpg",
      ],
    },
    {
      label: "11-老鼠干",
      items: [
        "assets/character-play/11-老鼠干/生成结果_1778582326926.jpg",
        "assets/character-play/11-老鼠干/生成结果_1778591022816.jpg",
        "assets/character-play/11-老鼠干/生成结果_1778658383520.jpg",
        "assets/character-play/11-老鼠干/生成结果_1778737390386.jpg",
        "assets/character-play/11-老鼠干/生成结果_1778831065407.jpg",
      ],
    },
  ],
  spatial: [
    {
      label: "Her Writing",
      detailTitle: "Her Writing 她写",
      meta: "2023.04 · C4D, UE5, OC渲染器, Substance Painter",
      hero: "assets/spatial-work/Her Writing/00.mp4",
      media: [
        "assets/spatial-work/Her Writing/01.gif",
        "assets/spatial-work/Her Writing/02.gif",
        "assets/spatial-work/Her Writing/04.png",
        "assets/spatial-work/Her Writing/05.png",
        "assets/spatial-work/Her Writing/her-writing-upload-01.png",
        "assets/spatial-work/Her Writing/her-writing-upload-02.png",
      ],
      theme: "her-writing",
      layout: [
        ["assets/spatial-work/Her Writing/01.gif", "assets/spatial-work/Her Writing/02.gif"],
        ["assets/spatial-work/Her Writing/04.png"],
        ["assets/spatial-work/Her Writing/05.png"],
        ["assets/spatial-work/Her Writing/her-writing-upload-01.png"],
        ["assets/spatial-work/Her Writing/her-writing-upload-02.png"],
      ],
    },
    {
      label: "Pangu盘古",
      detailTitle: "Pangu 盘古",
      meta: "2023.09 · Zbrush, C4D, OC渲染器",
      hero: "assets/spatial-work/Pangu盘古/00.MP4",
      media: [
        "assets/spatial-work/Pangu盘古/01.PNG",
        "assets/spatial-work/Pangu盘古/02.jpg",
        "assets/spatial-work/Pangu盘古/03.png",
        "assets/spatial-work/Pangu盘古/04.png",
        "assets/spatial-work/Pangu盘古/05.png",
        "assets/spatial-work/Pangu盘古/06.png",
        "assets/spatial-work/Pangu盘古/07.PNG",
      ],
      theme: "pangu",
      layout: [
        ["assets/spatial-work/Pangu盘古/01.PNG", "assets/spatial-work/Pangu盘古/02.jpg"],
        [
          "assets/spatial-work/Pangu盘古/03.png",
          "assets/spatial-work/Pangu盘古/04.png",
          "assets/spatial-work/Pangu盘古/05.png",
        ],
        ["assets/spatial-work/Pangu盘古/06.png", "assets/spatial-work/Pangu盘古/07.PNG"],
      ],
    },
    {
      label: "灵魂存在的痕迹",
      detailTitle: "Trace of the Soul's Presence 灵魂存在的痕迹",
      meta: "2023.06 · Zbrush, C4D, OC渲染器, Substance Painter",
      hero: "assets/trace-hero.jpeg",
      media: [
        "assets/spatial-work/灵魂存在的痕迹/01.png",
        "assets/spatial-work/灵魂存在的痕迹/02.png",
        "assets/spatial-work/灵魂存在的痕迹/03.png",
        "assets/spatial-work/灵魂存在的痕迹/04.png",
        "assets/spatial-work/灵魂存在的痕迹/05.png",
        "assets/spatial-work/灵魂存在的痕迹/06.png",
        "assets/spatial-work/灵魂存在的痕迹/07.png",
        "assets/spatial-work/灵魂存在的痕迹/08.png",
      ],
      theme: "trace",
      layout: [
        [
          "assets/spatial-work/灵魂存在的痕迹/01.png",
          "assets/spatial-work/灵魂存在的痕迹/02.png",
          "assets/spatial-work/灵魂存在的痕迹/03.png",
          "assets/spatial-work/灵魂存在的痕迹/04.png",
        ],
        ["assets/spatial-work/灵魂存在的痕迹/05.png"],
        ["assets/spatial-work/灵魂存在的痕迹/06.png", "assets/spatial-work/灵魂存在的痕迹/07.png"],
        ["assets/spatial-work/灵魂存在的痕迹/08.png"],
      ],
    },
    {
      label: "UIC",
      detailTitle: "UIC 3DIP For 朝阳文旅",
      meta: "2024.01 · 实景合成, C4D, OC渲染器, Substance Painter",
      hero: "assets/spatial-work/UIC/00.MP4",
      media: [
        "assets/spatial-work/UIC/01.PNG",
        "assets/spatial-work/UIC/02.PNG",
        "assets/spatial-work/UIC/03.PNG",
        "assets/spatial-work/UIC/04.PNG",
      ],
      theme: "uic",
      layout: [
        ["assets/spatial-work/UIC/01.PNG"],
        ["assets/spatial-work/UIC/02.PNG", "assets/spatial-work/UIC/03.PNG", "assets/spatial-work/UIC/04.PNG"],
      ],
    },
    {
      label: "Xosmo开门",
      detailTitle: "London Halloween Portal for XOSMO",
      meta: "2023.09 · 实景合成, C4D, OC渲染器, Substance Painter",
      link: "http://xhslink.com/O4jxcx",
      hero: "assets/spatial-work/Xosmo开门/00.mp4",
      media: [
        "assets/spatial-work/Xosmo开门/01.mp4",
        "assets/spatial-work/Xosmo开门/02.mp4",
      ],
      theme: "xosmo",
    },
    {
      label: "Tossing",
      detailTitle: "Tossing",
      meta: "2021.01 · Photoshop, After Effects",
      description: "形象设计插画与字体设计",
      hero: "assets/spatial-work/Tossing/01.mp4",
      media: [
        "assets/spatial-work/Tossing/01.mp4",
        "assets/spatial-work/Tossing/02.mp4",
        "assets/spatial-work/Tossing/03.mp4",
        "assets/spatial-work/Tossing/tossing-upload-01.png",
        "assets/spatial-work/Tossing/tossing-upload-02.png",
        "assets/spatial-work/Tossing/tossing-upload-03.png",
      ],
      hideHeroInDetail: true,
      theme: "tossing",
      layout: [
        [
          "assets/spatial-work/Tossing/01.mp4",
          "assets/spatial-work/Tossing/02.mp4",
          "assets/spatial-work/Tossing/03.mp4",
        ],
        ["assets/spatial-work/Tossing/tossing-upload-01.png"],
        ["assets/spatial-work/Tossing/tossing-upload-02.png"],
        ["assets/spatial-work/Tossing/tossing-upload-03.png"],
      ],
    },
  ],
};

const characterFeedItems = [
  "assets/character-play/feed流集/5b40e2e8-12e2-4fa4-9c78-3633fbd58ad3.jpeg",
  "assets/character-play/feed流集/73348fe3-bac9-4a40-863e-43a1fa05fdfe.jpg",
  "assets/character-play/feed流集/c05633c0-0b5a-4e95-9f8c-3403a900c7b6.jpeg",
  "assets/character-play/feed流集/ef05ee1f-3b58-42e4-826b-6296ced501f4.png",
  "assets/character-play/feed流集/圣诞换装大.jpeg",
  "assets/character-play/feed流集/封面-小灵通.png",
  "assets/character-play/feed流集/生成结果 (20).jpeg",
  "assets/character-play/feed流集/生成结果.jpeg",
  "assets/character-play/feed流集/生成结果_1776071182478.jpg",
  "assets/character-play/feed流集/生成结果_1777369016548.jpg",
];

const formatTime = () => {
  if (!liveTime) return;
  const now = new Date();
  liveTime.textContent = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(now);
};

formatTime();
window.setInterval(formatTime, 30000);

const openWindow = (name) => {
  const panel = document.querySelector(`[data-window-panel="${name}"]`);
  if (!panel) return;
  panel.classList.add("active");
  panel.style.zIndex = String(++topZ);
};

const closeWindow = (button) => {
  const panel = button.closest("[data-window-panel]");
  if (!panel) return;
  panel.classList.remove("active");
};

const getWindowPanel = (button) => button.closest("[data-window-panel]");

const toggleWindowSize = (button) => {
  const panel = getWindowPanel(button);
  if (!panel) return;
  panel.classList.remove("fullscreen-window");
  panel.classList.toggle("expanded-window");
  panel.style.zIndex = String(++topZ);
};

const toggleWindowFullscreen = (button) => {
  const panel = getWindowPanel(button);
  if (!panel) return;
  panel.classList.remove("expanded-window");
  panel.classList.toggle("fullscreen-window");
  panel.style.zIndex = String(++topZ);
};

const lockNaturalVideoSize = (video) => {
  const applyNaturalRatio = () => {
    if (!video.videoWidth || !video.videoHeight) return;
    video.style.setProperty("--natural-ratio", `${video.videoWidth} / ${video.videoHeight}`);
  };

  video.addEventListener("loadedmetadata", applyNaturalRatio);
  if (video.readyState >= 1) applyNaturalRatio();
};

const openCommerceShowcase = (key) => {
  if (!galleryView) return;
  if (!galleryView.classList.contains("commerce-gallery")) {
    openWindow("project-detail");
    return;
  }

  const videos = commerceShowcaseData[key] || commerceShowcaseData.social;
  commerceShowcaseVideos.forEach((video, index) => {
    const nextSource = videos[index];
    if (!nextSource) {
      video.pause();
      video.hidden = true;
      video.removeAttribute("src");
      video.load();
      return;
    }
    video.hidden = false;
    video.style.removeProperty("--natural-ratio");
    if (video.getAttribute("src") !== nextSource) {
      video.setAttribute("src", nextSource);
      video.load();
    }
    const playPromise = video.play();
    if (playPromise) playPromise.catch(() => {});
  });
  galleryView.classList.remove("show-commerce-image-showcase");
  galleryView.classList.add("show-commerce-showcase");
};

const setProjectDetail = (key) => {
  const data = detailData[key] || detailData.herWriting;
  const windowTitle = document.querySelector('[data-window-panel="project-detail"] .popup-titlebar h2');
  const title = document.querySelector("[data-project-detail-title]");
  const eyebrow = document.querySelector("[data-project-detail-eyebrow]");
  const description = document.querySelector("[data-project-detail-description]");
  const facts = document.querySelector("[data-project-detail-facts]");
  const outcome = document.querySelector("[data-project-detail-outcome]");
  const image = document.querySelector("[data-project-detail-image]");
  const video = document.querySelector("[data-project-detail-video]");

  if (windowTitle) windowTitle.textContent = data.title;
  if (title) title.textContent = data.title;
  if (eyebrow) eyebrow.textContent = data.eyebrow;
  if (description) description.textContent = data.description;
  if (facts) {
    facts.innerHTML = "";
    data.facts.forEach((fact) => {
      const item = document.createElement("li");
      item.textContent = fact;
      facts.appendChild(item);
    });
  }
  if (outcome) outcome.textContent = data.outcome;

  if (data.media.endsWith(".mp4") || data.media.endsWith(".mov")) {
    if (image) {
      image.hidden = true;
      image.removeAttribute("src");
    }
    if (video) {
      video.hidden = false;
      if (video.getAttribute("src") !== data.media) {
        video.setAttribute("src", data.media);
        video.load();
      }
      const playPromise = video.play();
      if (playPromise) playPromise.catch(() => {});
    }
  } else {
    if (video) {
      video.pause();
      video.hidden = true;
      video.removeAttribute("src");
      video.load();
    }
    if (image) {
      image.hidden = false;
      image.setAttribute("src", data.media);
    }
  }

  openWindow("project-detail");
};

const openCommerceImageShowcase = (key) => {
  if (!galleryView) return;
  if (!galleryView.classList.contains("commerce-gallery")) {
    openWindow("project-detail");
    return;
  }

  const images = commerceImageShowcaseData[key] || commerceImageShowcaseData.listing;
  commerceShowcaseImages.forEach((image, index) => {
    const nextSource = images[index];
    if (!nextSource) {
      image.hidden = true;
      image.removeAttribute("src");
      return;
    }
    image.hidden = false;
    if (image.getAttribute("src") !== nextSource) image.setAttribute("src", nextSource);
  });
  galleryView.classList.remove("show-commerce-showcase");
  galleryView.classList.add("show-commerce-image-showcase");
};

const isVideoSource = (source) => /\.(mp4|mov|m4v)$/i.test(source);

const cleanProjectLabel = (label) => label.replace(/^\d+\s*[-－]\s*/, "");

const createMediaElement = (source, className = "", options = {}) => {
  const element = document.createElement(isVideoSource(source) ? "video" : "img");
  element.src = source;
  element.className = className;
  if (element.tagName === "VIDEO") {
    element.autoplay = true;
    element.muted = true;
    element.loop = true;
    element.playsInline = true;
    element.preload = "metadata";
    if (options.controls) element.controls = true;
  } else {
    element.alt = "";
    if (options.lazy !== false) element.loading = "lazy";
  }
  return element;
};

const renderCharacterStack = (preview, items) => {
  preview.className = "commerce-image-preview commerce-image-stack character-media-stack";
  preview.innerHTML = "";
  items.forEach((source) => {
    preview.appendChild(createMediaElement(source));
  });
};

const renderCharacterFeed = () => {
  const masonry = document.querySelector(".image-masonry");
  if (!masonry) return;

  const section = document.createElement("section");
  section.className = "character-feed-section";

  const heading = document.createElement("h3");
  heading.textContent = "feed流集";
  section.appendChild(heading);

  const grid = document.createElement("div");
  grid.className = "character-feed-masonry";
  characterFeedItems.forEach((source) => {
    const item = document.createElement("figure");
    item.appendChild(createMediaElement(source));
    item.addEventListener("click", () => openCharacterShowcase("feed流集", [source]));
    grid.appendChild(item);
  });
  section.appendChild(grid);
  masonry.appendChild(section);
};

const renderSpatialPreview = (preview, asset) => {
  preview.className = "spatial-work-preview";
  preview.innerHTML = "";
  preview.appendChild(createMediaElement(asset.hero, "spatial-work-hero-preview"));
};

const ensureSpatialDetail = () => {
  let section = document.querySelector(".spatial-detail-view");
  if (section) return section;

  section = document.createElement("section");
  section.className = "spatial-detail-view";
  section.setAttribute("aria-label", "3D / Spatial / Exhibition 作品详情");
  section.innerHTML = `
    <button class="back-button" type="button" data-spatial-detail-back>← 返回作品列表</button>
    <div class="spatial-detail-hero" data-spatial-detail-hero></div>
    <div class="spatial-detail-copy">
      <div>
        <h3 data-spatial-detail-title></h3>
      </div>
      <p data-spatial-detail-description></p>
    </div>
    <div class="spatial-detail-media-grid" data-spatial-detail-media></div>
  `;
  galleryView.appendChild(section);
  section.querySelector("[data-spatial-detail-back]").addEventListener("click", () => {
    galleryView.classList.remove("show-spatial-detail");
  });
  return section;
};

const openSpatialDetail = (asset) => {
  if (!galleryView || !asset) return;
  const section = ensureSpatialDetail();
  const hero = section.querySelector("[data-spatial-detail-hero]");
  const title = section.querySelector("[data-spatial-detail-title]");
  const description = section.querySelector("[data-spatial-detail-description]");
  const mediaGrid = section.querySelector("[data-spatial-detail-media]");

  section.dataset.spatialTheme = asset.theme || "";
  hero.innerHTML = "";
  hero.hidden = Boolean(asset.hideHeroInDetail);
  if (!asset.hideHeroInDetail) {
    hero.appendChild(createMediaElement(asset.hero, "", { controls: true, lazy: false }));
  }
  title.innerHTML = "";
  if (asset.link) {
    const link = document.createElement("a");
    link.href = asset.link;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = asset.detailTitle || asset.label;
    title.appendChild(link);
  } else {
    title.textContent = asset.detailTitle || asset.label;
  }
  description.innerHTML = "";
  if (asset.description) {
    const copy = document.createElement("span");
    copy.textContent = asset.description;
    description.appendChild(copy);
    description.appendChild(document.createElement("br"));
  }
  if (asset.meta) {
    const meta = document.createElement("em");
    meta.textContent = asset.meta;
    description.appendChild(meta);
  }
  mediaGrid.innerHTML = "";
  const rows = asset.layout || [asset.media];
  rows.forEach((row) => {
    const group = document.createElement("div");
    group.className = `spatial-media-row spatial-media-row-${row.length}`;
    row.forEach((source) => {
      const figure = document.createElement("figure");
      figure.appendChild(createMediaElement(source, "", { controls: true }));
      group.appendChild(figure);
    });
    mediaGrid.appendChild(group);
  });

  galleryView.classList.remove("show-commerce-showcase");
  galleryView.classList.remove("show-commerce-image-showcase");
  galleryView.classList.remove("show-character-showcase");
  galleryView.classList.add("show-spatial-detail");
};

const ensureCharacterShowcase = () => {
  let section = document.querySelector(".character-media-showcase");
  if (section) return section;

  section = document.createElement("section");
  section.className = "character-media-showcase";
  section.setAttribute("aria-label", "Character & Social Play 作品查看");
  section.innerHTML = `
    <button class="back-button" type="button" data-character-showcase-back>← 返回作品列表</button>
    <h3 data-character-showcase-title></h3>
    <div class="character-showcase-strip" data-character-showcase-strip></div>
  `;
  galleryView.appendChild(section);
  section.querySelector("[data-character-showcase-back]").addEventListener("click", () => {
    galleryView.classList.remove("show-character-showcase");
  });
  return section;
};

const openCharacterShowcase = (title, items) => {
  if (!galleryView || !items?.length) return;
  const section = ensureCharacterShowcase();
  section.querySelector("[data-character-showcase-title]").textContent = cleanProjectLabel(title);
  const strip = section.querySelector("[data-character-showcase-strip]");
  strip.innerHTML = "";
  items.forEach((source) => {
    strip.appendChild(createMediaElement(source, "", { controls: true, lazy: false }));
  });
  galleryView.classList.remove("show-commerce-showcase");
  galleryView.classList.remove("show-commerce-image-showcase");
  galleryView.classList.add("show-character-showcase");
};

const updateCommercePreview = (card, visible) => {
  card.querySelectorAll("[data-src]").forEach((media) => {
    if (visible && !media.hasAttribute("src")) media.src = media.dataset.src;
    if (media.tagName !== "VIDEO") return;
    if (visible) media.play().catch(() => {});
    else media.pause();
  });
};

const previewObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => updateCommercePreview(target, isIntersecting));
    }, { root: document.querySelector(".selected-work-content"), rootMargin: "80px 0px" })
  : null;

const renderProjectAssets = (key) => {
  previewObserver?.disconnect();
  const assets = projectAssets[key] || [];
  const isCommerce = key === "commerce";
  const usesCommerceLayout = key === "commerce" || key === "characters";
  document.querySelector(".character-feed-section")?.remove();

  imageCards.forEach((card, index) => {
    const initial = initialImageCardState[index];
    if (initial) {
      card.className = initial.className;
      card.innerHTML = initial.html;
      if (initial.commerceShowcase) {
        card.setAttribute("data-commerce-showcase", initial.commerceShowcase);
      } else {
        card.removeAttribute("data-commerce-showcase");
      }
      if (initial.commerceImageShowcase) {
        card.setAttribute("data-commerce-image-showcase", initial.commerceImageShowcase);
      } else {
        card.removeAttribute("data-commerce-image-showcase");
      }
      if (initial.detailRow) {
        card.setAttribute("data-detail-row", "");
      } else {
        card.removeAttribute("data-detail-row");
      }
      delete card.dataset.projectDetail;
      delete card.dataset.characterIndex;
      delete card.dataset.spatialIndex;
    }

    const asset = assets[index];
    card.hidden =
      (key === "commerce" && initial?.detailRow) ||
      (key === "characters" && !asset) ||
      (!usesCommerceLayout && !asset);
    if (isCommerce && !card.hidden) {
      if (previewObserver) previewObserver.observe(card);
      else updateCommercePreview(card, true);
    }
    if (!asset) return;
    const label = card.querySelector("em");
    const preview = card.querySelector("span");
    if (label) label.textContent = key === "characters" ? cleanProjectLabel(asset.label) : asset.label;
    if (asset.detail) {
      card.dataset.projectDetail = asset.detail;
    } else {
      delete card.dataset.projectDetail;
    }

    if (asset.preview) return;
    card.removeAttribute("data-commerce-showcase");
    card.removeAttribute("data-commerce-image-showcase");
    if (!preview) return;
    if (key === "spatial" && asset.hero) {
      card.dataset.spatialIndex = String(index);
      renderSpatialPreview(preview, asset);
      return;
    }
    if (asset.items) {
      card.dataset.characterIndex = String(index);
      renderCharacterStack(preview, asset.items);
      return;
    }
    if (asset.placeholder) {
      preview.className = "framework-placeholder";
      preview.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>";
      return;
    }
    preview.className = "project-thumb";
    preview.innerHTML = "";
    if (asset.video) {
      const video = document.createElement("video");
      video.src = asset.video;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "metadata";
      preview.appendChild(video);
    } else if (asset.image) {
      const image = document.createElement("img");
      image.src = asset.image;
      image.alt = "";
      preview.appendChild(image);
    }
  });

  if (key === "characters") renderCharacterFeed();
};

const setGallery = (key) => {
  const data = galleryData[key];
  if (!data || !folderView || !galleryView) return;
  document.querySelector("[data-gallery-index]").textContent = data.index;
  document.querySelector("[data-gallery-title]").textContent = data.title;
  document.querySelector("[data-gallery-subtitle]").textContent = data.subtitle;
  document.querySelector("[data-gallery-date]").textContent = data.date;
  document.querySelector("[data-gallery-description]").textContent = data.description;
  data.items.forEach((item, index) => {
    const label = document.querySelector(`[data-gallery-item="${index}"]`);
    if (label) label.textContent = item;
  });
  renderProjectAssets(key);
  galleryView.classList.toggle("commerce-gallery", key === "commerce" || key === "characters");
  galleryView.classList.toggle("framework-gallery", key === "characters");
  galleryView.classList.toggle("spatial-gallery", key === "spatial");
  galleryView.classList.remove("show-commerce-showcase");
  galleryView.classList.remove("show-commerce-image-showcase");
  galleryView.classList.remove("show-character-showcase");
  galleryView.classList.remove("show-spatial-detail");
  folderView.classList.remove("active");
  galleryView.classList.add("active");
};

const showFolders = () => {
  if (!folderView || !galleryView) return;
  previewObserver?.disconnect();
  galleryView.querySelectorAll("video").forEach((video) => video.pause());
  galleryView.classList.remove("show-commerce-showcase");
  galleryView.classList.remove("show-commerce-image-showcase");
  galleryView.classList.remove("show-character-showcase");
  galleryView.classList.remove("show-spatial-detail");
  galleryView.classList.remove("active");
  folderView.classList.add("active");
};

openers.forEach((opener) => {
  opener.addEventListener("click", (event) => {
    if (suppressNextClick) {
      event.preventDefault();
      suppressNextClick = false;
      return;
    }
    openWindow(opener.dataset.window);
  });
});

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => setGallery(button.dataset.gallery));
});

if (galleryBack) {
  galleryBack.addEventListener("click", showFolders);
}

commerceShowcaseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (galleryView && galleryView.classList.contains("commerce-gallery") && button.dataset.commerceShowcase) {
      openCommerceShowcase(button.dataset.commerceShowcase);
      return;
    }
    if (button.dataset.projectDetail) setProjectDetail(button.dataset.projectDetail);
  });
});

commerceImageShowcaseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (
      galleryView &&
      galleryView.classList.contains("commerce-gallery") &&
      button.dataset.commerceImageShowcase
    ) {
      openCommerceImageShowcase(button.dataset.commerceImageShowcase);
      return;
    }
    if (button.dataset.projectDetail) setProjectDetail(button.dataset.projectDetail);
  });
});

detailRows.forEach((row) => {
  row.addEventListener("click", () => {
    if (row.dataset.projectDetail) setProjectDetail(row.dataset.projectDetail);
  });
});

imageCards.forEach((card) => {
  card.addEventListener("click", () => {
    if (!galleryView?.classList.contains("framework-gallery")) return;
    const index = Number(card.dataset.characterIndex);
    const asset = projectAssets.characters[index];
    if (asset?.items?.length) openCharacterShowcase(asset.label, asset.items);
  });

  card.addEventListener("click", () => {
    if (!galleryView?.classList.contains("spatial-gallery")) return;
    const index = Number(card.dataset.spatialIndex);
    const asset = projectAssets.spatial[index];
    if (asset?.hero) openSpatialDetail(asset);
  });
});

if (commerceShowcaseBack && galleryView) {
  commerceShowcaseBack.addEventListener("click", () => {
    commerceShowcaseVideos.forEach((video) => video.pause());
    galleryView.classList.remove("show-commerce-showcase");
  });
}

if (commerceImageShowcaseBack && galleryView) {
  commerceImageShowcaseBack.addEventListener("click", () => {
    galleryView.classList.remove("show-commerce-image-showcase");
  });
}

const resetDesktopIcons = () => {
  document.querySelectorAll(".desktop-icon").forEach((icon) => {
    icon.style.left = "";
    icon.style.top = "";
    icon.style.right = "";
    icon.style.bottom = "";
    icon.style.transform = "";
  });
};

if (resetIconsButton) {
  resetIconsButton.addEventListener("click", (event) => {
    if (suppressNextClick) {
      event.preventDefault();
      suppressNextClick = false;
      return;
    }
    resetDesktopIcons();
  });
}

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => closeWindow(button));
});

sizeWindowButtons.forEach((button) => {
  button.addEventListener("click", () => toggleWindowSize(button));
});

fullscreenWindowButtons.forEach((button) => {
  button.addEventListener("click", () => toggleWindowFullscreen(button));
});

naturalVideos.forEach(lockNaturalVideoSize);

panels.forEach((panel) => {
  panel.addEventListener("pointerdown", () => {
    panel.style.zIndex = String(++topZ);
  });
});

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const makeElementDraggable = (element, handle = element, options = {}) => {
  let drag = null;

  handle.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    if (element.classList.contains("fullscreen-window")) return;
    if (event.target.closest("[data-close]")) return;
    if (event.target.closest("[data-size-window]")) return;
    if (event.target.closest("[data-fullscreen-window]")) return;

    const rect = element.getBoundingClientRect();
    const parentRect = (options.container || document.body).getBoundingClientRect();

    if (options.normalizePosition) {
      element.style.left = `${rect.left - parentRect.left}px`;
      element.style.top = `${rect.top - parentRect.top}px`;
      element.style.right = "auto";
      element.style.bottom = "auto";
      element.style.transform = "none";
    }

    drag = {
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      moved: false,
      parentRect,
    };

    element.classList.add("dragging");
    element.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  handle.addEventListener("pointermove", (event) => {
    if (!drag) return;

    const movedX = Math.abs(event.clientX - drag.startX);
    const movedY = Math.abs(event.clientY - drag.startY);
    if (movedX > 4 || movedY > 4) drag.moved = true;

    const parentRect = drag.parentRect;
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const maxLeft = parentRect.width - width;
    const maxTop = parentRect.height - height;
    const nextLeft = clamp(event.clientX - parentRect.left - drag.offsetX, 0, Math.max(0, maxLeft));
    const nextTop = clamp(event.clientY - parentRect.top - drag.offsetY, 0, Math.max(0, maxTop));

    element.style.left = `${nextLeft}px`;
    element.style.top = `${nextTop}px`;
    element.style.right = "auto";
    element.style.bottom = "auto";
    element.style.transform = "none";
  });

  const endDrag = (event) => {
    if (!drag) return;
    if (drag.moved && options.suppressClickAfterDrag) suppressNextClick = true;
    element.classList.remove("dragging");
    element.releasePointerCapture(event.pointerId);
    drag = null;
    window.setTimeout(() => {
      suppressNextClick = false;
    }, 0);
  };

  handle.addEventListener("pointerup", endDrag);
  handle.addEventListener("pointercancel", endDrag);
};

document.querySelectorAll(".desktop-icon").forEach((icon) => {
  makeElementDraggable(icon, icon, {
    container: document.querySelector(".desktop-icons"),
    normalizePosition: true,
    suppressClickAfterDrag: true,
  });
});
