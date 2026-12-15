/* Single source of truth for Abhay Yadav's portfolio content.
   Project classification is explicit and honest: all three showcased edits
   are demonstration projects cut from a single public podcast episode. */
window.PORTFOLIO_DATA = {
  owner: {
    name: 'Abhay Yadav',
    role: 'Video Editor · Motion Graphics Designer · AI Workflow Developer',
    city: 'Delhi, India (IST, UTC+5:30)',
    email: 'abhay041106@gmail.com',
    phoneDisplay: '+91 79827 44037',
    whatsappNumber: '917982744037',
    instagramHandle: '@abhaaaayyy_',
    instagramUrl: 'https://instagram.com/abhaaaayyy_',
    siteUrl: 'https://abhay040611.github.io/portfolio/'
  },

  sourceEpisode: '"Is Video Editing Still Worth It in 2026?", Tabish Khan Podcast, guest Dishant (62-min Hinglish episode, two-person split-screen setup).',

  /* Three complete, verified demonstration reels across three editing styles and topics. */
  projects: [
    {
      id: '01',
      num: '01',
      title: 'The first 3 seconds',
      category: 'Video Editing',
      projectType: 'Demonstration project',
      styleLabel: 'Light motion-card stage',
      hook: '"Pehle 3 second mein message nahi dena… audience ko rokna hai."',
      sourceRange: '35:35–36:05',
      selectedSeconds: 29,
      rawFileSeconds: 35,
      finalSeconds: 23,
      rawVideo: 'media/before_01.mp4',
      rawPoster: 'media/before_01.jpg',
      finalVideo: 'media/after_01.mp4',
      finalPoster: 'media/after_01.jpg',
      layoutMix: [59, 35, 7],
      maxStaticGap: '2.29',
      truePeak: '-2.1',
      opening: '2.1 s teaser cut, then hook title card',
      summary: 'Distills a 29-second explanation of hook psychology into a tight 23-second vertical reel with a front-loaded teaser, readable Hinglish captions, and paced motion cards.',
      objective: 'Hold viewer attention in the opening two seconds while keeping a single clear idea intact for viewers unfamiliar with the full podcast.',
      contribution: [
        'Clip selection and narrative trimming from the raw 62-minute source episode',
        'Front-loaded 2.1 s teaser cut, jump cuts, and pause tightening',
        'Custom light-stage hook card, progress bar reveal, and word-highlighted Hinglish captions',
        'Face-tracked 9:16 framing, music ducking, SFX cues, and −14 LUFS loudness mix'
      ],
      breakdown: [
        'Tightened spoken pauses above 0.25 s down to roughly 0.16 s',
        'Pulled the payoff hook forward with a short audio riser before the title card',
        'Used 100% → 112% punch-ins on emphasis phrases to avoid static stretches',
        'Kept captions inside Instagram Reels and YouTube Shorts UI safe zones'
      ],
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'ClipForge', 'FFmpeg'],
      stageNote: 'Light stage with speaker framed below the editorial card'
    },
    {
      id: '00',
      num: '02',
      title: 'The client is not always right',
      category: 'Motion Graphics',
      projectType: 'Demonstration project',
      styleLabel: 'Reference-style split layout',
      hook: '"The client is always right?" Not always.',
      sourceRange: '~42:45',
      selectedSeconds: 24,
      rawFileSeconds: 24,
      finalSeconds: 24,
      rawVideo: 'media/before_00.mp4',
      rawPoster: 'media/before_00.jpg',
      finalVideo: 'media/after_00.mp4',
      finalPoster: 'media/after_00.jpg',
      layoutMix: null,
      maxStaticGap: null,
      truePeak: null,
      opening: 'Chat-bubble opener matching one reference layout style',
      summary: 'A reference-style motion graphics recreation built on original podcast footage — pairing a clean upper editorial stage with a full-width speaker frame below.',
      objective: 'Demonstrate the ability to match a client-supplied visual reference on fresh footage without copying its subject matter or script.',
      contribution: [
        'Adapted visual hierarchy, pacing, and card grammar from a reference reel',
        'Designed chat-bubble opener, strike-through myth card, brief checklist, and bar-chart build',
        'Synchronized sentence-case white captions over the lower full-width speaker frame',
        'Completed final 9:16 export, safe-zone verification, and loudness check'
      ],
      breakdown: [
        'Opens on a relatable client message bubble ("Bhai, isko change kar do")',
        'Follows with a missing-brief card highlighting absent Goal, Style, and Audience inputs',
        'Strikes through "The client is always right" with a handwritten "(not always)" annotation',
        'Closes on a clean growth-chart motion graphic paired with the speaker takeaway'
      ],
      tools: ['After Effects', 'Premiere Pro', 'ClipForge', 'FFmpeg'],
      stageNote: 'Split editorial stage above full-width face-tracked footage'
    },
    {
      id: '03',
      num: '03',
      title: 'AI will replace average editors',
      category: 'Colour & Pacing',
      projectType: 'Demonstration project',
      styleLabel: 'Dark editorial stage',
      hook: '"AI average editors ko toh replace kar sakta hai."',
      sourceRange: '6:42–7:44',
      selectedSeconds: 62,
      rawFileSeconds: 69,
      finalSeconds: 54,
      rawVideo: 'media/before_03.mp4',
      rawPoster: 'media/before_03.jpg',
      finalVideo: 'media/after_03.mp4',
      finalPoster: 'media/after_03.jpg',
      layoutMix: [65, 31, 3],
      maxStaticGap: '2.20',
      truePeak: '-1.7',
      opening: '1.7 s teaser cut, then dark kinetic title card',
      summary: 'A 54-second dark-stage reel balancing longer argument structure with steady visual resets, colour consistency, checklist cards, and clean dialogue-first audio mixing.',
      objective: 'Keep a longer 54-second opinion piece visually engaging from opening question to closing payoff without distracting effects.',
      contribution: [
        'Moment extraction, pacing structure, and removal of filler pauses from a 62-second stretch',
        'Dark-stage editorial design with checklist motion card and yellow emphasis typography',
        'Full-screen speaker punch-ins for key emphasis lines and matched exposure across cuts',
        'Audio cleanup, ducked background music, subtle UI SFX, and −14 LUFS loudness delivery'
      ],
      breakdown: [
        'Alternates three layouts so no frame remains static longer than 2.20 s',
        'Balances dark graphic cards against warm natural skin tones in the speaker window',
        'Uses checklist reveal cards ("Audience / Structure / Storytelling / Cuts") to anchor ideas',
        'Ends on a tight full-frame punch-in for a clean spoken conclusion'
      ],
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'ClipForge', 'FFmpeg'],
      stageNote: 'Dark editorial stage alternating with full-frame talking head'
    }
  ],

  motionPlates: [
    {
      image: 'media/cap_a.jpg',
      width: 540,
      height: 960,
      label: 'Hook Title Card',
      tool: 'After Effects',
      note: 'High-contrast headline + pill tag hierarchy designed to communicate the topic within two seconds.',
      linkedProject: '01'
    },
    {
      image: 'media/cap_c.jpg',
      width: 540,
      height: 960,
      label: 'Checklist Progression',
      tool: 'After Effects',
      note: 'Step-by-step animated checklist cards that reinforce spoken structure without crowding the speaker.',
      linkedProject: '03'
    },
    {
      image: 'media/cap_d.jpg',
      width: 540,
      height: 960,
      label: 'Kinetic Emphasis Frame',
      tool: 'After Effects',
      note: 'Full-screen typographic beat used sparingly to punctuate a turning point in the argument.',
      linkedProject: '03'
    }
  ],

  workflowStages: [
    {
      num: '01',
      title: 'Human review & clip brief',
      kind: 'Human direction',
      detail: 'Start from your audience, tone, reference reels, and message — AI never decides creative intent on its own.'
    },
    {
      num: '02',
      title: 'ClipForge candidate scan',
      kind: 'AI-assisted',
      detail: 'My custom pipeline parses transcripts and timestamps to surface candidate moments from long podcasts faster.'
    },
    {
      num: '03',
      title: 'Face-tracked 9:16 prep',
      kind: 'Automation',
      detail: 'Automated reframing drafts vertical speaker crops and initial subtitle timing to remove repetitive timeline setup.'
    },
    {
      num: '04',
      title: 'Hands-on edit, motion & grade',
      kind: 'Human craft',
      detail: 'Real pacing, hooks, After Effects cards, DaVinci Resolve colour, and sound design are finished manually by me.'
    },
    {
      num: '05',
      title: 'Technical QC & export',
      kind: 'FFmpeg QC',
      detail: 'Every export is checked for safe-zone captions, no dead air, no black frames, and −14 LUFS loudness.'
    }
  ],

  services: [
    {
      title: 'Podcast & long-video clipping',
      tool: 'Premiere Pro · ClipForge',
      detail: 'Standalone Reels and Shorts extracted from full episodes, interviews, and YouTube videos.',
      deliverables: '9:16 MP4 (1080×1920, 30 fps), hook-first cut, −14 LUFS audio.'
    },
    {
      title: 'Talking-head short-form editing',
      tool: 'Premiere Pro',
      detail: 'Tight retention pacing, punch-ins, pause cleanup, and natural jump cuts for founders, educators, and creators.',
      deliverables: 'Ready-to-post vertical edits sized for Reels and Shorts.'
    },
    {
      title: 'Motion graphics & typography',
      tool: 'After Effects',
      detail: 'Hook title cards, editorial checklists, chart builds, lower thirds, and reference-style graphic systems.',
      deliverables: 'Custom reusable motion templates matched to your brand.'
    },
    {
      title: 'Colour grading & cleanup',
      tool: 'DaVinci Resolve',
      detail: 'Exposure balancing, white balance correction, natural skin tones, and consistent shot-to-shot look.',
      deliverables: 'Balanced, cohesive footage across multi-cam or guest setups.'
    },
    {
      title: 'Dynamic captions',
      tool: 'Premiere Pro · After Effects',
      detail: 'Clean Hinglish and English word-highlighted captions placed inside platform UI safe zones.',
      deliverables: 'Burned-in captions plus optional .srt transcript file.'
    },
    {
      title: 'Sound design & AI workflow setup',
      tool: 'Premiere Pro · ClipForge · FFmpeg',
      detail: 'Voice cleanup, music ducked under speech, restrained UI SFX, and repeatable clipping pipelines for teams.',
      deliverables: 'Loudness-normalized exports and documented ClipForge workflows.'
    }
  ],

  process: [
    {
      num: '01',
      title: 'Brief & footage',
      detail: 'Share a Google Drive, YouTube, or podcast link along with one reference style and your posting goals.'
    },
    {
      num: '02',
      title: 'Cut, graphics & grade',
      detail: 'Candidate selection, tight timeline editing, motion cards, Hinglish or English captions, colour, and sound mix.'
    },
    {
      num: '03',
      title: 'QC & delivery',
      detail: 'Manual review plus FFmpeg checks for safe zones, pacing, dead air, and −14 LUFS loudness before handoff.'
    }
  ],

  faqs: [
    {
      q: 'Are the three featured reels paid client projects or demonstrations?',
      a: 'They are clearly labeled demonstration projects edited from a public 62-minute episode of the Tabish Khan Podcast with guest Dishant. No fake client metrics or testimonials are used here.'
    },
    {
      q: 'How do you use AI and ClipForge without sacrificing editing quality?',
      a: 'ClipForge handles repetitive prep work — transcript indexing, candidate timestamps, initial 9:16 face-tracking, and loudness checks. Hook selection, storytelling, motion graphics, colour grading, and final polish are always done manually.'
    },
    {
      q: 'Which languages and formats do you deliver?',
      a: 'Hinglish and English captions delivered as 1080×1920, 30 fps MP4 exports mixed to −14 LUFS with safe-zone caption placement for Instagram Reels and YouTube Shorts.'
    },
    {
      q: 'Do you work with international clients outside India?',
      a: 'Yes. I am based in Delhi (IST, UTC+5:30) and work asynchronously over email and WhatsApp with clear written briefs, links, and structured delivery.'
    }
  ]
};
