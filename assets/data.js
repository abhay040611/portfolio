/* ─────────────────────────────────────────────────────────────────────────────
   Abhay Yadav portfolio — content file.

   HOW TO ADD A NEW SAMPLE (e.g. a UGC or Hinglish-caption reel)
   1. Put the files in /media (keep names simple, e.g. ugc_01.mp4, ugc_01.jpg).
      Final reel: 9:16 MP4. Poster: a 540×960 JPG frame from the reel.
      Raw clip (optional): MP4 + a JPG frame. Leave rawVideo out if there is no "before".
   2. Copy one block in `projects` below, give it the next id ('04', '05' …),
      and set `style` to one of the names in `styles` (exact spelling).
   3. Measure the real durations and type them in rawSeconds / finalSeconds
      (VLC → Tools → Media Information, or `ffprobe file.mp4`).
   The empty "[EDIT: add video]" slot for that style disappears automatically
   once a project with that style exists. Case-study URL = #case-<id>.
   ───────────────────────────────────────────────────────────────────────────── */
window.PORTFOLIO_DATA = {
  owner: {
    name: 'Abhay Yadav',
    email: 'abhay041106@gmail.com',
    whatsappNumber: '917982744037',
    siteUrl: 'https://abhay040611.github.io/portfolio/'
  },

  sourceEpisode: '"Is Video Editing Still Worth It in 2026?", Tabish Khan Podcast, guest Dishant (62-min Hinglish episode, two-person split-screen setup).',

  /* Styles shown in Selected Work. A style with no project gets an empty slot. */
  styles: [
    { name: 'Podcast clip', hint: 'Long episode → standalone reel' },
    { name: 'Coach / founder talking-head', hint: 'Single speaker, direct to camera' },
    { name: 'UGC / product', hint: 'Product demo or creator ad' },
    { name: 'Educational', hint: 'Explainer with on-screen structure' },
    { name: 'Hinglish-caption reel', hint: 'Caption-led Hinglish edit' }
  ],

  /* Durations below were measured from the actual files in /media (ffprobe, Dec 2026). */
  projects: [
    {
      id: '01',
      style: 'Podcast clip',
      title: 'The first 3 seconds',
      category: 'Video editing',
      projectType: 'Demo project',
      styleLabel: 'Light motion-card stage',
      hook: '"Pehle 3 second mein message nahi dena… audience ko rokna hai."',
      sourceStart: '35:35',
      rawSeconds: 35.2,   /* media/before_01.mp4 */
      finalSeconds: 22.5, /* media/after_01.mp4 */
      rawFormat: '16:9 landscape',
      rawAspect: '16 / 9',
      rawVideo: 'media/before_01.mp4',
      rawPoster: 'media/before_01.jpg',
      finalVideo: 'media/after_01.mp4',
      finalPoster: 'media/after_01.jpg',
      layoutMix: [59, 35, 7],
      loudness: '−14.1 LUFS',
      truePeak: '−2.0 dBTP',
      summary: 'Cuts a 35-second raw stretch about hook psychology down to a 23-second vertical reel with a front-loaded teaser, readable Hinglish captions and paced motion cards.',
      objective: 'Stop the scroll in the first two seconds while keeping one clear idea that makes sense without the full podcast.',
      contribution: [
        'Picked and trimmed the moment from the 62-minute source episode',
        'Front-loaded a 2.1 s teaser cut, then jump cuts and pause tightening',
        'Light-stage hook card, progress-bar reveal and word-highlighted Hinglish captions',
        '9:16 speaker framing, music ducking, SFX cues and a −14 LUFS loudness mix'
      ],
      breakdown: [
        'Shortened long spoken pauses so the reel keeps moving',
        'Pulled the payoff line forward with a short riser before the title card',
        'Used 100% → 112% punch-ins on emphasis phrases',
        'Kept captions inside the Instagram Reels and YouTube Shorts UI safe zones'
      ],
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'FFmpeg']
    },
    {
      id: '02',
      style: 'Podcast clip',
      title: 'The client is not always right',
      category: 'Motion graphics',
      projectType: 'Demo project',
      styleLabel: 'Reference-style split layout',
      hook: '"The client is always right?" Not always.',
      sourceStart: '42:45',
      rawSeconds: 24.0,   /* media/before_00.mp4 */
      finalSeconds: 24.0, /* media/after_00.mp4 */
      rawFormat: 'Speaker crop',
      rawAspect: '640 / 518',
      rawVideo: 'media/before_00.mp4',
      rawPoster: 'media/before_00.jpg',
      finalVideo: 'media/after_00.mp4',
      finalPoster: 'media/after_00.jpg',
      layoutMix: null,
      loudness: '−14.1 LUFS',
      truePeak: '−1.6 dBTP',
      summary: 'A reference-style motion graphics recreation on original podcast footage: a clean editorial stage on top, a full-width speaker frame below. Same length as the raw clip; the work here is the design, not the trim.',
      objective: 'Show that I can match a client-supplied visual reference on fresh footage without copying its subject or script.',
      contribution: [
        'Adapted visual hierarchy, pacing and card style from a reference reel',
        'Designed the chat-bubble opener, strike-through myth card, brief checklist and bar-chart build',
        'Synced sentence-case white captions over the lower speaker frame',
        'Final 9:16 export, safe-zone check and loudness check'
      ],
      breakdown: [
        'Opens on a relatable client message bubble ("Bhai, isko change kar do")',
        'Follows with a missing-brief card showing absent Goal, Style and Audience inputs',
        'Strikes through "The client is always right" with a handwritten "(not always)"',
        'Closes on a growth-chart motion graphic paired with the speaker takeaway'
      ],
      tools: ['After Effects', 'Premiere Pro', 'FFmpeg']
    },
    {
      id: '03',
      style: 'Podcast clip',
      title: 'AI will replace average editors',
      category: 'Colour & pacing',
      projectType: 'Demo project',
      styleLabel: 'Dark editorial stage',
      hook: '"AI average editors ko toh replace kar sakta hai."',
      sourceStart: '6:42',
      rawSeconds: 68.5,   /* media/before_03.mp4 */
      finalSeconds: 54.3, /* media/after_03.mp4 */
      rawFormat: '16:9 landscape',
      rawAspect: '16 / 9',
      rawVideo: 'media/before_03.mp4',
      rawPoster: 'media/before_03.jpg',
      finalVideo: 'media/after_03.mp4',
      finalPoster: 'media/after_03.jpg',
      layoutMix: [65, 31, 3],
      loudness: '−14.1 LUFS',
      truePeak: '−1.7 dBTP',
      summary: 'A 54-second dark-stage reel that keeps a longer argument moving with regular layout changes, consistent colour, checklist cards and dialogue-first audio.',
      objective: 'Keep a longer opinion piece watchable from the opening question to the closing line without distracting effects.',
      contribution: [
        'Picked the moment, built the pacing structure and removed filler pauses',
        'Dark-stage editorial design with a checklist motion card and yellow emphasis type',
        'Full-screen speaker punch-ins on key lines, with exposure matched across cuts',
        'Audio cleanup, ducked background music, subtle UI SFX and −14 LUFS delivery'
      ],
      breakdown: [
        'Switches between three layouts plus punch-ins so the frame keeps changing',
        'Balances dark graphic cards against natural skin tones in the speaker window',
        'Checklist reveal cards ("Audience / Structure / Storytelling / Cuts") anchor each idea',
        'Ends on a tight full-frame punch-in for the spoken conclusion'
      ],
      tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'FFmpeg']
    },
    {
      id: '04',
      style: 'Hinglish-caption reel',
      title: 'Same clip, bolder cut',
      category: 'Motion graphics',
      projectType: 'Demo project',
      styleLabel: 'Dark red motion stage',
      hook: '"Most editors think client is always right."',
      sourceStart: '42:45',
      rawSeconds: 24.0,   /* media/before_00.mp4 (same raw moment as demo 02) */
      finalSeconds: 24.9, /* media/redcut_final.mp4 */
      rawFormat: 'Speaker crop',
      rawAspect: '640 / 518',
      rawVideo: 'media/before_00.mp4',
      rawPoster: 'media/before_00.jpg',
      finalVideo: 'media/redcut_final.mp4',
      finalPoster: 'media/redcut_final.jpg',
      layoutMix: null,
      loudness: '−14.0 LUFS',
      truePeak: '−0.2 dBTP',
      summary: 'The same raw moment as demo 02, edited in a second style: a dark red stage, Hinglish captions with red power words, and a new motion card on almost every idea. Shows how one clip can be packaged two different ways.',
      objective: 'Give the "client is not always right" idea a bolder, faster look, with graphics that explain each point as it is spoken.',
      contribution: [
        'Opened on an "ALWAYS RIGHT?" hook title over the speaker frame',
        'Word-highlighted Hinglish captions with red emphasis words',
        'Built motion cards: client chat with a 10× revisions tag, "Same look?" tools card, edit-timeline "Cut – why?" card',
        'Final 9:16 export at 1080×1920, 30 fps with a −14 LUFS mix'
      ],
      breakdown: [
        'A red-framed speaker window sits in the same place all through, so the graphics change around it',
        'Niche target card (Audience / Content / Edit style) lands on "ye tumhara niche hai"',
        '"This type of edit" checklist: bold captions, punch-in zooms, B-roll + SFX, motion graphics',
        'Engagement bar chart builds on "that will bring engagement", then closes on "Client is NOT always right"'
      ],
      tools: ['[EDIT: tools used]']
    }
  ]
};
