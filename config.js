// ============================================================
// CUSTOMIZE YOUR PROPOSAL HERE!
// Edit any text or audio file paths below, save, and refresh index.html.
// Sender name is intentionally omitted everywhere.
// ============================================================

window.PROPOSAL_CONFIG = {
  // Recipient name (sender name is intentionally never displayed)
  crushName: "Jovina",

  // Stage 1: Wax-Sealed Envelope
  envelopeLabel: "Special Delivery ✨",
  envelopeSubtitle: "A Little Secret For Jovina",
  envelopeHint: "Tap the wax seal to open 🤍",

  // Stage 2: Letter-by-Letter Intro (BEFORE asking the question)
  introMessage:
    "I know you don't really know me yet, and I even tried to hold back these efforts—but my heart simply wouldn't let me. If you're comfortable with it, maybe we can just start as friends. Everything I'm doing comes from a place of quiet hope and endless love for you. 🤍",
  introTypingSpeedMs: 38,
  introContinueText: "See My Question 🤍",

  // Stage 3: Proposal Question & Playful "Yes"-Nudge Mechanics
  questionTitle: "Will you accept my friend proposal?",
  questionSubtitle:
    "No pressure at all—just an honest heart hoping for a gentle beginning with you.",
  yesButtonText: "Yes! 💖",
  noButtonText: "No 😢",

  // First 3 clicks on "No": pleading lines + sad emojis
  noResponses: [
    {
      emoji: "🥺",
      message: "Please? Just one small chance, Jovina..."
    },
    {
      emoji: "😢",
      message: "Even starting as friends would mean the world to me..."
    },
    {
      emoji: "🥹",
      message: "Are you really sure? My heart is still hoping for you..."
    }
  ],

  // After 3 pleading clicks, the "No" button playfully dodges with these lines:
  dodgeMessages: [
    { emoji: "😜", message: "Too slow! 😜" },
    { emoji: "💕", message: "Wrong way! 💕" },
    { emoji: "🦋", message: "Can't catch me! 🦋" }
  ],
  convertedYesText: "Fine... Yes! 🥰",
  convertedYesMessage: "Hehe, even the button knows we're meant to smile together 🥰",

  // Stage 4: Celebration Screen
  yesHeadline: "I Love You! ❤️",
  yesSubheadline:
    "Thank you for opening your heart to me, Jovina! You just made my whole world brighter.",
  yesEmojis: ["🥰", "😍", "💖", "💕", "💘", "🫶", "✨", "🌹"],
  nextPageButtonText: "Read My Heart 💌",

  // Stage 5: Final Keepsake Letter Page
  letterTitle: "For You, Jovina 💖",
  loveLetterParagraphs: [
    "Thank you for giving me a little space in your heart—even if we begin gently as friends and let every step unfold naturally.",
    "Getting to know your smile, listening to your thoughts, and showing up with quiet kindness is all I could ever ask for.",
    "No rush, no pressure—just sincerity, warmth, and someone who will always cherish you from a place of quiet hope. 🤍"
  ],
  promisesTitle: "Little Promises For You 🤍",
  promises: [
    {
      icon: "🌸",
      title: "Always Gentle",
      text: "I will always respect your pace, your space, and your comfort."
    },
    {
      icon: "☀️",
      title: "Quiet Support",
      text: "Even on quiet or tiring days, I'll be cheering softly for your happiness."
    },
    {
      icon: "🫶",
      title: "True Patience",
      text: "No rushing—starting as friends and letting trust grow naturally is enough."
    },
    {
      icon: "✨",
      title: "Honest Care",
      text: "Everything I give comes purely from sincerity, warmth, and endless care."
    }
  ],
  letterClosing: "With quiet hope & endless love 🤍",
  showerHeartsButtonText: "Shower Hearts 💖",
  copyReplyButtonText: "Copy 'Yes' Reply to Send 💬",
  replyToCopy: "Yes! 💖 I'd love to start as friends and see where this goes 🤍✨",
  copyToastText: "Copied! Paste & send your sweet reply 💌",

  // Optional Custom Background Music (MP3/WAV/OGG file paths or URLs)
  // Built-in Remo-inspired romantic flute & piano BGM plays automatically when empty "".
  // To play the exact movie track, place "remo-bgm.mp3" in this folder and set:
  //   introSongUrl: "remo-bgm.mp3",
  //   happySongUrl: "remo-bgm.mp3"
  introSongUrl: "",
  sadSongUrl: "",
  happySongUrl: ""
};
