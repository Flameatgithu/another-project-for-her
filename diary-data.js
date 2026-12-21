/* ============================================================
   Yours, From Here — diary content (English edition)
   A one-week (7-day) long-distance diary, written from Pakistan.
   Both of you are living in different cities,
   holding on across the distance.
   Edit this file to change the words directly, or use the
   "Make it yours" panel inside the diary for names, cities,
   dates, and the "things I know by heart".
   {her} is replaced with her name throughout.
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
    epigraph: "I’m not writing this because I think you’ll forget me. I’m writing it because the distance keeps eating our evenings, and I wanted one thing that was just ours.",
    noteTitle: "Why this exists",
    note: [
      "My {her},",
      "I made you a diary. It isn’t a grand gesture. I checked the price of getting flowers delivered to your city and nearly fell off my chair, so you’re getting paper instead.",
      "Long distance is mostly admin. Signal bars. Charging cables. Counting the hours between calls. Asking when we’ll next hear each other and then talking until the night runs out. That stuff is real, but it isn’t us. This is the other part: what I noticed, what I’d say if you were here beside me, what I got wrong.",
      "Some pages are love letters. One is from the night I was angry at you and I don’t come out of it looking great. I kept it in because you’d know if I’d tidied myself up too much.",
      "Read it however you like. Out of order. In the bath. One page tonight and then nothing for two days. The last spreads have envelopes in them, for the days when a book can’t do much.",
      "We’re not on pause. I don’t know who needs to hear that. Probably me. Turn the page."
    ]
  },

  weeks: [
    {
      id: 1,
      roman: "I",
      word: "One",
      look: "kraft",
      title: "Seven Days, Between Calls",
      titleHtml: "Seven Days, <em>Between</em> Calls",
      epigraph: "Different clocks, different weather, different beds. The same heart, waiting for the green call screen.",
      note: "This week is seven days of ordinary us across the distance. A charger beside a late-night phone. Two cities under different skies. A bun kabab with too much chutney. A fight that happened in voice notes. A call plan I keep instead of a promise I forget. A list on my phone called “things to tell you.” We cannot share a room yet, but we still share the day. That’s what I’m writing about.",
      motif: "clock"
    }
  ],

  days: [
    {
      day: 1, week: 1, look: "ruled", motif: "key", tone: "sand",
      title: "Your charger is still on the video call",
      remembered: "You charge your phone like it’s a personal insult. You wait until it’s on 2%, then ring me from the kitchen because the cable won’t reach the bed. I keep listening until the call says low battery.",
      ps: "Send me the tiny mess of your desk. I don’t need to see you doing anything important. I want to know where you are.",
      sought: "I sent you a photo of my charging cable, then called you while I was making tea.",
      letter: [
        "Your charger is still bright on my desk. You’re not here to leave it behind, but every night I plug my phone in and see your contact at the top of the screen.",
        "The room is too quiet after a call. Not tragic. Just off. I keep opening my camera app because I’m used to seeing your face there, then I close it and text you something small.",
        "People say long distance is hard because of the big things. The missing. The waiting. Fine. But mostly it’s this: I charged my phone at exactly 11 percent, because that is when you usually call, and I checked the signal like it could bring you closer.",
        "We can’t sit in the same room tonight. We’ve never pretended that makes us less together. On day one I’m not going to act cool about it. I miss you. I’ll keep the call open until one of us finally says goodnight."
      ]
    },
    {
      day: 2, week: 1, look: "postcard", motif: "clock", tone: "blue",
      title: "Different clocks, one sky",
      remembered: "You send weather updates like breaking news. “It’s raining.” “The power’s gone.” “The wind’s amazing.” I can’t feel any of it from here and I still open your messages first.",
      ps: "Tell me before you sleep. Not a big speech. Just “chalo, so rahi hoon.” I sleep better after it.",
      sought: "I sent you two screenshots, my weather and yours, then called you while I was making chai.",
      letter: [
        "It’s 7:40 here and 11:10 where you are. I keep converting the hours even though I know the difference by heart. When I’m eating dinner, you’re usually just waking from a short sleep. When I can’t sleep, your day is already moving.",
        "The weather is never the same. You send me rain from your window and I send you the dust from mine. The sun reaches you, then it reaches me. Two photos of the same sky, taken from the wrong ends of the map.",
        "Today you sent me a voice note from outside your office. Just traffic and your footsteps and you saying, “I’m walking to get lunch, what are you doing?” I listened to it twice in the kitchen. Twenty-two seconds. Nothing in it. Everything in it.",
        "I don’t know if I’m explaining this right. One blue sky has been divided by miles and two small phones. I still don’t know what your sky looks like until you show me. So keep showing me. I’ll keep showing you mine."
      ]
    },
    {
      day: 3, week: 1, look: "receipt", motif: "cup", tone: "blush",
      title: "The lunch I ate while missing you",
      remembered: "You read a menu like it’s a legal document and then order the same thing as last time. And before you order anything you ask what I’m having, even when I’m a thousand kilometres away.",
      ps: "Send a picture of the plate. Even if it’s ugly. Especially if it’s ugly. And don’t say “just biscuits” and leave it at that.",
      sought: "I sent you a picture of my lunch and asked what you’d had. Not to be polite. I actually wanted to know.",
      letter: [
        "I had a bun kabab from the stall outside my office today. Eighty rupees. The man put too much chutney on it and it went down my wrist. I sent you the evidence. You replied, “that looks so unserious,” and then sent me your lunch: leftover biryani you’d eaten standing up, straight from the pan. No plate. No shame.",
        "This is what we talk about. Not the future. Not the big decisions. Whether the chai at the corner is better than the chai at your work. How many spoons of sugar. Whether it’s normal to eat toast at 11 p.m. (It is.) I get a whole picture of your day from a photo of your lunch, and I keep collecting them.",
        "My mum sends food with me every time I go home, even though I tell her I can cook. These days she packs enough for two. Last week she put in two boxes of paneer and said, “One’s for her.” I didn’t tell her I wasn’t seeing you that day. I ate both. I’m sorry.",
        "I know food isn’t the same as being there. But when you tell me what you ate, I know you’ve eaten. That’s not nothing. So tell me every day. I’ll tell you mine and you can judge the chutney."
      ]
    },
    {
      day: 4, week: 1, look: "night", motif: "umbrella", tone: "lilac",
      title: "The call dropped in the middle of the fight",
      remembered: "When you’re angry you don’t shout. You type something, delete it, type it again. I can see “typing…” and then nothing for a whole minute. I’ve learned to be scared of that “typing…”.",
      ps: "I’m not going to pretend I was right. I’ll call you in the morning. Don’t be nice to me if I haven’t earned it.",
      sought: "I called you back after you hung up. Twice. The first time it rang out. The second time you picked up and didn’t say anything for a minute. I waited.",
      letter: [
        "Tonight’s fight was stupid. And not stupid. You said your manager wants you to stay late all next week, maybe the weekend too, and I said “fine” in the voice you hate, and you said, “Why do you say fine like that?” Then we were off.",
        "I said you always choose work over us. You said I make plans without asking you. Then you said, “It’s easy for you. You can change your evening and expect me to drop everything.” That one landed. I wanted to say something clever and instead I said, “Fine. Forget the call.” The call dropped. Maybe the connection. Maybe you hung up. I sat looking at the screen for a while.",
        "Here’s what I was thinking, and was too much of an idiot to say. I know it isn’t easy for you. I know you can’t tell your boss to get lost. I know my plans can sound simple when really I’m asking you to fit me around a job that already takes everything. I don’t want to be another thing on your list. I want to make the list bearable.",
        "I’m still annoyed a little. I won’t pretend I’m not. But I’m not going anywhere either. I’ll call you when I’ve stopped being a proper idiot. Probably tomorrow morning. Pick up."
      ]
    },
    {
      day: 5, week: 1, look: "receipt", motif: "camera", tone: "blush",
      title: "I made a plan we can keep",
      remembered: "You say you are good at waiting, then send me every little update until the call begins. I save the screenshots. They are better than any reminder.",
      ps: "We don’t need a dramatic reunion to prove this is real. We need two free evenings and both phones charged.",
      sought: "I sent you a list of call times instead of a booking screenshot. We both circled the one that worked.",
      letter: [
        "Morning. We’re okay. I know because you sent me a voice note at 9:14, not a long one. Just you saying, “I’m sorry too.” I kept burning the egg and replaying it. Even the burnt egg tasted good that morning.",
        "I’m sorry about last night. Not a sorry to make the argument stop. I read what I sent and I sounded like a man giving a lecture to someone who was already tired. You aren’t taking me on as a hobby. You have a job and a boss and a family and me. I should’ve asked what your week looked like before I started planning my dramatic entrance.",
        "So I made the plan we can keep. Sunday evening, not a flight, but a two-hour call with no scrolling and no one multitasking. I put it in the calendar. It has a little heart as the title.",
        "I’m not pretending distance is cheap or easy. We lose hours trying to make one hour fit. But we are choosing it again. One planned call is not the whole answer. It is proof that we will keep showing up."
      ]
    },
    {
      day: 6, week: 1, look: "grid", motif: "suitcase", tone: "lilac",
      title: "Things we will do across the distance",
      remembered: "You write lists on the backs of receipts and send me photographs of them. The last one said: “milk, call Ammi, ask him if he slept.” I kept it.",
      ps: "Six alarms for tomorrow. One of them is called “Make time for her.” I’m packing nothing but patience.",
      sought: "I started a note on my phone called “for the next call” and sent it to you. You added three things and made it better.",
      letter: [
        "I’ve made a list. Not a big life plan, don’t worry. It’s the one on my phone called “for the next call.”",
        "One: watch the sunset together and count down the final minute by the time on our screens. Two: share a plate from our own cities at the same hour. Three: put on the film we keep claiming to have seen. Four: let you tell me the story you have been saving for the right moment. Five: stay on the call even after we run out of things to say.",
        "I keep thinking about the small things that prove we are here. Turning the camera toward the rain. Sending a photo before the tea cools. Looking up at the same moon and typing “did you see it?” I don’t need the distance to disappear. I want to know how to live inside it.",
        "You said last night, “What if this never becomes ordinary?” I think ordinary is already here. The daily updates, the dumb jokes, the goodnight call, the photos with no occasion. We are building a life from the distance we have."
      ]
    },
    {
      day: 7, week: 1, look: "board", motif: "camera", tone: "rose",
      title: "Still here, still calling",
      remembered: "You turn away for a second during calls to hide a laugh. I always notice the reflection in the window. It is not the same as being beside you, but I have learned to see you in it.",
      ps: "Seven days. That’s the whole diary. Whatever I said on the other pages, this one is just a message before sleep. I’m putting my phone under the pillow now.",
      sought: "For seven days I looked for you in voice notes, meal photos, weather screenshots, and calls that lasted past midnight.",
      letter: [
        "This is the last one, and I’m writing it while I wait for your call to connect. The screen says calling. I keep looking at the name even though I know it is already yours.",
        "The call connects. You are tired, the room behind you is dark, and I can hear the fan. I do not need anything dramatic. I just need to hear you say “you’re still here.”",
        "I’ve been thinking about this week. Seven days of writing to you. The charger, the weather, the bun kabab, the fight, the call plan, the list. It doesn’t add up to anything huge. It’s just a week of one ordinary person missing you and choosing you anyway.",
        "I’m nervous about saying the wrong thing. I’m nervous about the call ending first. But I know your voice, and I know the silence between our words is not empty. It is us waiting together.",
        "My phone is about to dim. Yours is too. I’m saving this one last line: yours, from here — and yours on the next call."
      ]
    }
  ],

  finale: {
    look: "airmail",
    eyebrow: "After day seven",
    titleHtml: "For the nights <em>between</em> calls",
    intro: "The diary has to end. The distance doesn’t, not yet. So I put six envelopes at the back for the nights when a page can’t fix it: the ones where the call drops, the ones where we fight, the ones where you forget why we’re doing this. Open whichever one sounds like your night.",
    hint: "Each envelope is for a different kind of night. Open them as often as you need.",
    listEyebrow: "A running list of things I know by heart",
    listTitleHtml: "The things I’d know <em>with my eyes shut</em>",
    closing: "…and about a thousand more. I’ll keep adding to it."
  },

  envelopes: [
    {
      id: "miss", color: "blush", when: "missing me won’t go away",
      title: "Open when missing me won’t go away",
      body: [
        "{her},",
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
        "Picture me on the other side of the bed, not saying anything, just there. I’m not going anywhere. In the morning I’ll text you something boring about chai and you’ll feel better than you do right now. Honestly. It’s embarrassing how well it works.",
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
        "What I will say is this: you don’t have to decide the whole future tonight. Not the city, not the job, not the distance. Nobody has to do all of that at once.",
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

  details: [
    { id: "chai", label: "Your chai", value: "two sugars, extra strong, and then you say “I barely put any sugar.”" },
    { id: "phone", label: "Your phone", value: "always at 4%, always says “I’ll charge it later.” Never charges it later." },
    { id: "alarms", label: "Your alarms", value: "seven of them, named things like “GET UP” and “I’m serious.”" },
    { id: "handwriting", label: "Your handwriting", value: "tiny and round, with a little circle over every “i”. You write “okay” like “ok.”" },
    { id: "bad-mood", label: "Your “I’m fine”", value: "goes up half a pitch. It means “ask me once more and bring samosas.”" },
    { id: "show", label: "The show you “don’t even watch”", value: "the one you claim is just background noise. You’ve seen every episode. Twice." },
    { id: "hand-hold", label: "The way you look at the screen", value: "you lean closer when I say something serious, even though we are only pixels apart." },
    { id: "hug", label: "Your goodnight", value: "one quiet minute longer than we planned, while neither of us wants to end the call." }
  ]
};
