/* ============================================================
   Yours, From Here — diary content (English edition)
   A one-week (7-day) long-distance diary, written from Pakistan.
   This is a non-personalized long-distance diary.
   Its words are meant to feel universal, without names or cities.
   Each day's "look" picks its paper and typeface (see styles.css).
   ============================================================ */
window.DIARY = {
  meta: {
    title: "Yours, From Here",
    subtitle: "A long-distance diary",
    tagline: "7 days · one week · one heart in two places"
  },

  defaults: {
    herName: "",
    hisName: "",
    herCity: "Karachi",
    hisCity: "Lahore",
    herTz: "Asia/Karachi",
    hisTz: "Asia/Karachi",
    startDate: ""
  },

  dedication: {
    look: "linen",
    eyebrow: "Seven days, written from this side of the map",
    epigraph: "I am not writing this because I think you will forget. I am writing it because distance is loud, and some feelings deserve a quiet place.",
    noteTitle: "Why this exists",
    note: [
      "For you,",
      "This is a small diary for the nights that feel too far away.",
      "Long distance is made from ordinary things: waiting for a reply, checking the time, saving a voice note, and wishing one hour could stretch for longer.",
      "These pages do not promise that distance is easy. They only say that it is possible to remain close in small, honest ways.",
      "Read slowly. Leave a page for tomorrow. Keep whatever feels true.",
      "There is no grand answer here. Only seven quiet reasons to stay."
    ]
  },

  weeks: [
    {
      id: 1,
      roman: "I",
      word: "One",
      look: "kraft",
      title: "Seven Days, Still Close",
      titleHtml: "Seven Days, <em>Still</em> Close",
      epigraph: "Two quiet days. One shared moon. A thousand little reasons to try again.",
      note: "This week follows seven ordinary days at a distance. A late message. A familiar voice. A silence that does not feel empty. The words we meant to say and the courage to say them better.",
      motif: "clock"
    }
  ],

  days: [
    {
      day: 1, week: 1, look: "ruled", motif: "key", tone: "sand",
      title: "The Goodnight We Delay",
      poem: [
        "The call goes quiet,",
        "but neither of us hangs up.",
        "Outside, the ordinary night",
        "keeps moving through its windows.",
        "Inside this small rectangle of light,",
        "two voices make a shelter.",
        "We wait for one more word;",
        "it is enough to keep the warmth."
      ],
      letter: [
        "Tonight, I keep checking the time even though it cannot change anything.",
        "The hardest part is not the distance. It is the last minute of a call, when every word feels too small to leave with.",
        "So I send one more message. Not an important message. Just proof that the day had a name and you were part of it.",
        "For now, closeness can be a voice at the end of the hallway of the night.",
        "Goodnight. I am still here, even when the screen goes dark."
      ]
    },
    {
      day: 2, week: 1, look: "postcard", motif: "clock", tone: "blue",
      title: "Two Hours Apart",
      poem: [
        "I look for you in the evening sky:",
        "the pale moon, the crowded stars,",
        "the clouds that pass like unfinished letters.",
        "You see a different sky.",
        "Perhaps the same moon.",
        "Perhaps a different silence.",
        "Still, somewhere above both of us,",
        "the dark has room for every name."
      ],
      letter: [
        "There are two kinds of distance: the number of kilometres, and the few quiet seconds before a reply.",
        "I do not always know what your sky looks like, but I know the feeling of looking up and thinking of you.",
        "A photograph, a weather update, a voice note in the middle of a walk — these are small things, but they make a map.",
        "Maybe love across distance is mostly learning how to turn ordinary moments into proof.",
        "A sunset. A song. A line left unfinished.",
        "I see you in all of them."
      ]
    },
    {
      day: 3, week: 1, look: "receipt", motif: "cup", tone: "blush",
      title: "Tell Me What You Ate",
      poem: [
        "Tell me what the day tasted like:",
        "the hurried lunch,",
        "the drink left warming beside you,",
        "the small comfort of knowing",
        "where your evening began.",
        "Ordinary details become constellations",
        "when they are all I have",
        "of the distance between us."
      ],
      letter: [
        "Sometimes I ask the smallest questions because I want to see the whole day.",
        "What did you eat? How was the weather? Did you sleep? Which song stayed with you?",
        "You answer, and suddenly there is a place for you in my afternoon.",
        "It is easy to overlook this kind of love: no grand scenes, no perfect timing.",
        "Just the quiet habit of being told and of listening.",
        "Tell me the details. I collect them like loose pages."
      ]
    },
    {
      day: 4, week: 1, look: "night", motif: "umbrella", tone: "lilac",
      title: "In the Middle of the Fight",
      poem: [
        "A call breaks in the middle",
        "of a sentence we should have softened.",
        "The screen becomes a mirror",
        "for everything neither of us meant.",
        "I hold the silence too tightly;",
        "it bruises into midnight.",
        "Still, beneath every unanswered word,",
        "I hear the wish to begin again."
      ],
      letter: [
        "Tonight we let one small misunderstanding become a storm.",
        "You said something, I answered badly, and the screen went silent before either of us knew what it meant.",
        "I wish I had listened before trying to be right.",
        "Distance does not make arguments smaller. It removes the comfort of a room, a look, or a hand reaching across it.",
        "Still, I will call again.",
        "Not to win. To understand.",
        "I am sorry for the words that landed too hard."
      ]
    },
    {
      day: 5, week: 1, look: "receipt", motif: "camera", tone: "blush",
      title: "A Plan Made of Minutes",
      poem: [
        "No map is needed for this meeting:",
        "one evening reserved,",
        "one hour left unclaimed",
        "by anyone or anything else.",
        "We arrive through numbers",
        "and leave through a goodnight.",
        "In the space between our voices",
        "a small road opens."
      ],
      letter: [
        "This morning we are quieter than yesterday. Not because nothing happened, but because we finally know what matters.",
        "I make a plan that can fit inside a phone: one evening, no hurry, no one else talking over us.",
        "Maybe plans do not need to be grand to be promises.",
        "Some of them are just a time, a name, and the decision to show up.",
        "I do not need distance to become easy.",
        "I only need us to keep making room."
      ]
    },
    {
      day: 6, week: 1, look: "grid", motif: "suitcase", tone: "lilac",
      title: "Small Things for the Next Call",
      poem: [
        "Turn the camera toward the rain.",
        "Let the wet window become the view.",
        "Save the song before it ends.",
        "Name the things we almost forgot.",
        "Stay when the conversation grows quiet;",
        "quiet does not mean alone.",
        "Two lives may share one silence",
        "and make it feel like a place."
      ],
      letter: [
        "I keep a list of small things we can do before the distance has to feel like an ending.",
        "Watch a sunset together. Share a song. Describe the view outside your window.",
        "Tell me the story you have been saving. Let the call run after we run out of news.",
        "These are not substitutes.",
        "They are the ways we stay in each other's hands.",
        "One ordinary moment at a time."
      ]
    },
    {
      day: 7, week: 1, look: "board", motif: "camera", tone: "rose",
      title: "Still Here",
      poem: [
        "At the end of seven days",
        "I carry no grand proof:",
        "only one line beside the other",
        "until it becomes a bridge.",
        "A message in the morning.",
        "A voice in the dark.",
        "A promise made gently:",
        "even from far away,",
        "neither of us walks alone."
      ],
      letter: [
        "This is the last page, but not the last conversation.",
        "Seven days has been enough to notice how much distance can hold: doubt, patience, care, and a little stubborn hope.",
        "I do not know which page I will need next, or what tomorrow will ask from us.",
        "I only know that small choices matter.",
        "Answering.",
        "Listening.",
        "Trying again.",
        "For now, let this be enough:",
        "you are missed, and you are worth the call.",
      ]
    }
  ],

  finale: {
    look: "airmail",
    eyebrow: "After day seven",
    titleHtml: "For the nights <em>between</em> calls",
    intro: "The diary ends here. The distance does not. Six envelopes remain for the nights when words feel difficult: when missing becomes heavy, when sleep will not come, or when both of you need to begin again.",
    hint: "Each envelope is for a different kind of night. Open them as often as you need.",
    listEyebrow: "A few words to carry",
    listTitleHtml: "The things I would <em>remember</em>",
    closing: "There are always more reasons. They do not need to be written down to be kept."
  },

  envelopes: [
    {
      id: "miss", color: "blush", when: "missing me won’t go away",
      title: "Open when missing me won’t go away",
      body: [
        "For you,",
        "Some nights it won’t go away. That isn’t you failing at long distance. That’s the bill for loving someone this much.",
        "So don’t try to fix it tonight. Put your hand on your chest. I’m on the other side of the same ache, somewhere under the same sky. It doesn’t make the distance shorter. It just means you’re not carrying it alone.",
        "I miss you too. Right now. Specifically. Not in a poetic way. In an “I saw something today and reached for my phone” way. Same as you.",
        "Call me if you want. Or don’t, and I’ll call you when I’m done with the dishes. Either way, I’m here."
      ]
    },
    {
      id: "sleep", color: "blue", when: "it’s 3 a.m. and you can’t sleep",
      title: "Open when it’s 3 a.m. and you can’t sleep",
      body: [
        "Nothing you’re thinking about at this hour is the whole truth. The 3 a.m. brain is a liar with a good vocabulary.",
        "Here’s what you’re going to do. Put the phone down for a second. Turn onto your side. Steal all the blanket, you always do. Breathe out longer than you breathe in. That’s it. That’s the whole assignment.",
        "Picture someone quiet beside the quiet you are carrying. Not saying anything. Just there.",
        "And if you still can’t sleep after that, text me. I’ll be blurry and half asleep but I’ll answer. I’ll always answer."
      ]
    },
    {
      id: "hard-day", color: "sand", when: "we’ve had a fight over text",
      title: "Open after we’ve had a fight over text",
      body: [
        "We’re going to be okay. I’m not saying that to skip the apology. I’ll say the apology properly.",
        "I know it’s awful, fighting like this. All caps and blue ticks and three minutes of silence that feel like a week. I know you read my message and I know I read yours too many times. I know you can’t slam a door in someone’s face when they’re inside a screen.",
        "Here’s what I want you to remember while we’re both cooling off. I’m on your side. Even when I’m being stubborn and technical and annoying about something I was wrong about. I’m on your side.",
        "So eat something. Drink some water. When you’re ready, call me. I’ll pick up on the first ring. I’m already holding the phone."
      ]
    },
    {
      id: "doubt", color: "sage", when: "someone asks how long this can last",
      title: "Open when this feels too hard to keep going",
      body: [
        "I’m not going to give you a speech about how nothing worth having is easy. You know that. I know that. It’s not helpful at 11 p.m.",
        "What I will say is this: you don’t have to decide the whole future tonight. Not the distance. Not the pace. Nobody has to do all of that at once.",
        "What we have to do is take the next step. Mine is the next call. I don’t know when yet, but we’ll find the hour. Yours is whatever’s in front of you. If that feels too big, we can do it in pieces.",
        "And if you want to talk about it properly, I’m here. If you want to sit quietly on the phone and not talk about it at all, I’m here too. I’m not going to run away from a hard conversation. Not from you."
      ]
    },
    {
      id: "loved", color: "rose", when: "you feel like too much",
      title: "Open when you feel like too much",
      body: [
        "You’re not too much.",
        "I know you think you are. I know you’ve been told you are. I know you try to shrink yourself in rooms so nobody has to deal with you. I’ve watched you do it.",
        "I’m a big fan of you at full size. The whole thing. The overthinking, the laughing too loud, the three-hour stories about people I’ve never met, the mood that arrives without a weather warning. I want all of it. I’ve been trying to get all of it for months.",
        "You are not a lot to handle. You are a lot to miss. That’s different. Come here."
      ]
    },
    {
      id: "proud", color: "lilac", when: "you did the thing and nobody noticed",
      title: "Open when you did the thing and nobody noticed",
      body: [
        "I noticed.",
        "I know you won’t post about it. It’s not the kind of thing that goes on a story. It’s the email you finally sent. The appointment you kept. The apology you made first. The day you got out of bed when it would have been easier not to.",
        "So this is me, noticing. Officially. On the record. I’m proud of you. Not the version of you that has everything together. The real one. The one who keeps going.",
        "Tell me about it tonight. I want to hear it from the start. Even the boring part. Especially the boring part."
      ]
    }
  ],

  details: []
};
