/* ─────────────────────────────────────────────────────────────────────────────
   Abhay Yadav portfolio: content file.

   HOW TO ADD A NEW SAMPLE
   1. Put the files in /media (e.g. ugc_01.mp4, ugc_01.jpg).
      Final reel: 9:16 MP4. Poster: a 540x960 JPG frame from the reel.
      Raw clip (optional): MP4 + JPG frame. Leave rawVideo out if there is no "before".
   2. Copy one block in `projects`, give it the next id ('10', '11' ...).
   3. Type the real durations in rawSeconds / finalSeconds.
   featured: true     -> shown as a large card under "Four edits, up close"
   sourceStart        -> mm:ss in the podcast episode; puts the reel on the timeline.
                         Leave it out for work that is not from this episode.
   onTimeline: false  -> keeps a second edit of the same moment off the timeline.
   Case-study URL = #case-<id>.
   ───────────────────────────────────────────────────────────────────────────── */
window.PORTFOLIO_DATA = {
  owner: {
    name: 'Abhay Yadav',
    email: 'abhay041106@gmail.com',
    whatsappNumber: '917982744037',
    siteUrl: 'https://abhay040611.github.io/portfolio/'
  },

  sourceEpisode: '"Is Video Editing Still Worth It in 2026?", Tabish Khan Podcast, guest Dishant (62-min Hinglish episode, two-person split-screen setup).',

  /* Length of the source episode in minutes (sets the scale of the episode timeline). */
  episodeMinutes: 62,

  /* Durations below were measured from the actual files in /media (ffprobe, Dec 2026). */
  projects: [
    {
      id: '01',
      featured: true,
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
      featured: true,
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
      featured: true,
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
      featured: true,
      onTimeline: false,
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
      tools: []
    },
    {
      id: '05',
      title: 'Hard work? Nobody cares',
      category: 'Podcast clip',
      projectType: 'Demo project',
      styleLabel: 'Light motion-card stage',
      hook: '"Clients don\'t care ki tum kitna hard work karte ho."',
      sourceStart: '32:30',
      rawSeconds: 47.0,
      finalSeconds: 29.1,
      rawFormat: '16:9 landscape',
      rawAspect: '16 / 9',
      rawVideo: 'media/before_02.mp4',
      rawPoster: 'media/before_02.jpg',
      finalVideo: 'media/after_02.mp4',
      finalPoster: 'media/after_02.jpg',
      layoutMix: [65, 30, 5],
      loudness: '−14.0 LUFS',
      summary: 'Clients pay for results, not for hours. A 47-second answer cut to 29 seconds.',
      objective: 'Open on the strongest opinion and make the "2 hours vs 8 hours" line easy to picture.',
      contribution: [],
      breakdown: [
        'Starts straight on the hook line, with a title card',
        'A myth card strikes through "Zyada mehnat = zyada value"',
        'An animated timesheet compares actual hours with the hours shown to the client',
        'Full-screen speaker shots break up the card layout'
      ],
      tools: []
    },
    {
      id: '06',
      title: 'Too many effects',
      category: 'Podcast clip',
      projectType: 'Demo project',
      styleLabel: 'Light motion-card stage',
      hook: '"Kaunsa editing rule ab kaam ka nahi raha?"',
      sourceStart: '41:51',
      rawSeconds: 61.0,
      finalSeconds: 36.5,
      rawFormat: '16:9 landscape',
      rawAspect: '16 / 9',
      rawVideo: 'media/before_04.mp4',
      rawPoster: 'media/before_04.jpg',
      finalVideo: 'media/after_04.mp4',
      finalPoster: 'media/after_04.jpg',
      layoutMix: [51, 44, 6],
      loudness: '−14.1 LUFS',
      summary: 'On piling up effects and transitions. The host asks, the guest answers, and 61 seconds become 37.',
      objective: 'Keep the question and the answer in one reel, so it makes sense without the episode.',
      contribution: [],
      breakdown: [
        'Opens with a 2-second teaser, then the host\'s question as a quote card',
        '"Purane myths" checklist strikes out each old rule as it is spoken',
        'Switches between the two speakers in the same frame position',
        'Key words highlighted in the captions'
      ],
      tools: []
    },
    {
      id: '07',
      title: 'Deadlines beat creativity',
      category: 'Podcast clip',
      projectType: 'Demo project',
      styleLabel: 'Light motion-card stage',
      hook: '"Deadlines creativity se zyada matter karti hain."',
      sourceStart: '33:12',
      rawSeconds: 43.5,
      finalSeconds: 24.7,
      rawFormat: '16:9 landscape',
      rawAspect: '16 / 9',
      rawVideo: 'media/before_07.mp4',
      rawPoster: 'media/before_07.jpg',
      finalVideo: 'media/after_07.mp4',
      finalPoster: 'media/after_07.jpg',
      layoutMix: [43, 50, 7],
      loudness: '−14.1 LUFS',
      summary: 'Why delivering on time wins more work than one brilliant edit. 44 seconds cut to 25.',
      objective: 'Land one clear opinion quickly and give the deadline idea a visual.',
      contribution: [],
      breakdown: [
        'Starts on the hook line, with a title card',
        '"11:59 PM, aaj raat" card makes the deadline concrete',
        'A progress slider runs past the deadline marker',
        'A full-screen orange "Unprofessional" card lands the point'
      ],
      tools: []
    },
    {
      id: '08',
      title: 'Skill is not enough',
      category: 'Podcast clip',
      projectType: 'Demo project',
      styleLabel: 'Dark motion-card stage',
      hook: '"Clients nahi aa rahe? Skill kaafi nahi hai."',
      sourceStart: '29:53',
      rawSeconds: 61.0,
      finalSeconds: 41.6,
      rawFormat: '16:9 landscape',
      rawAspect: '16 / 9',
      rawVideo: 'media/before_09.mp4',
      rawPoster: 'media/before_09.jpg',
      finalVideo: 'media/after_09.mp4',
      finalPoster: 'media/after_09.jpg',
      layoutMix: [63, 36, 2],
      loudness: '−14.1 LUFS',
      summary: 'Why skill alone does not bring clients. 61 seconds cut to 42, on a dark stage.',
      objective: 'Turn a spoken list of advice into something the viewer can follow on screen.',
      contribution: [],
      breakdown: [
        'Starts on the hook line, with a title card',
        'A myth card strikes through "Skill = clients"',
        'Checklist builds "Visibility" and "Positioning" as they are said',
        'A counter animates the daily-DM target'
      ],
      tools: []
    },
    {
      id: '09',
      title: 'Talking to foreign clients',
      category: 'Podcast clip',
      projectType: 'Demo project',
      styleLabel: 'Dark stage, speaker-led',
      hook: '"Indian editors foreign clients ke saath ye galti karte hain…"',
      sourceStart: '57:25',
      rawSeconds: 74.0,
      finalSeconds: 58.8,
      rawFormat: '16:9 landscape',
      rawAspect: '16 / 9',
      rawVideo: 'media/before_06.mp4',
      rawPoster: 'media/before_06.jpg',
      finalVideo: 'media/after_06.mp4',
      finalPoster: 'media/after_06.jpg',
      layoutMix: [30, 66, 3],
      loudness: '−14.1 LUFS',
      summary: 'How to communicate with international clients. A longer, speaker-led cut: 74 seconds down to 59.',
      objective: 'Let the speaker carry a longer explanation, and use graphics only where they help.',
      contribution: [],
      breakdown: [
        'Opens with a 3-second teaser',
        'A client chat card sets up the situation',
        'Mostly full-screen speaker, with key words highlighted in the captions',
        'Closes on a full-screen "Results" type card'
      ],
      tools: []
    }
  ]
};
