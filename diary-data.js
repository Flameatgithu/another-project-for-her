/* ============================================================
   Yours, From Here — diary content (English edition)
   A one-week (7-day) long-distance diary, written from Pakistan.
   Both of you are in the same country, on the same clock,
   in two different cities.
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
    epigraph: "I’m not writing this because I think you’ll forget me. I’m writing it because the distance keeps eating our evenings with ticket prices and leave requests, and I wanted one thing that was just ours.",
    noteTitle: "Why this exists",
    note: [
      "My {her},",
      "I made you a diary. It isn’t a grand gesture. I checked the price of getting flowers delivered to your city and nearly fell off my chair, so you’re getting paper instead.",
      "Long distance is mostly admin. Bus timings. Ticket prices. Leave requests. Whether the flight is cheaper on a Tuesday. Asking when we’ll next see each other and then talking about when we’ll next see each other. That stuff is real, but it isn’t us. This is the other part: what I noticed, what I’d say if you were here on the sofa, what I got wrong.",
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
      title: "Seven Days, Same Clock",
      titleHtml: "Seven Days, <em>Same</em> Clock",
      epigraph: "Same country, same time, same news. Different weather, different bed, different kettle.",
      note: "This week is seven days of ordinary us. The charger you left plugged in beside my bed. Two cities under the same clock and different skies. A bun kabab with too much chutney. A fight that happened in voice notes. A ticket I finally paid for. A list on my phone called “when I land.” There’s no time-zone maths in this one. We’re in the same country, on the same clock, and you still feel far away. That’s what I’m writing about.",
      motif: "clock"
    }
  ],

  days: [
    {
      day: 1, week: 1, look: "ruled", motif: "key", tone: "sand",
      title: "Your charger is still in my room",
      remembered: "You charge your phone like it’s a personal insult. You wait until it’s on 2%, then ring me from the kitchen because the cable won’t reach the sofa. The cable is still plugged in beside my bed.",
      ps: "I’m not washing the mug either. Don’t ask me for a photo of it. It’s a mug.",
      sought: "I sent you a photo of the charger from work, then called you on my walk to the bus stop.",
      letter: [
        "You left your charger plugged in beside my bed. The white one with the tape around the wire. I’ve walked past it for two days and haven’t unplugged it.",
        "The room’s been strange since you went back. Not tragic. Just off. Your mug’s still in the sink, and I keep opening the wrong cupboard for the sugar because I got used to you making the chai. I’ve been eating cereal at night like a student and texting you about nothing.",
        "People say long distance is hard because of the big things. The missing. The waiting. Fine. But mostly it’s this: I found one of your hairs on my pillow today and had a whole feeling about it. I’m not proud. I left it there. The charger stays in the wall.",
        "We’ve done this before and we’ll do it again. But on day one I’m not going to act cool about it. I miss you. I’ll leave the charger plugged in until you come back and use it yourself."
      ]
    },
    {
      day: 2, week: 1, look: "postcard", motif: "clock", tone: "blue",
      title: "Same clock, different sky",
      remembered: "You send weather updates like breaking news. “It’s raining.” “The power’s gone.” “The wind’s amazing.” I can’t feel any of it from here and I still open your messages first.",
      ps: "Tell me before you sleep. Not a big speech. Just “chalo, so rahi hoon.” I sleep better after it.",
      sought: "I sent you two screenshots, my weather and yours, then called you while I was making chai and put you on the counter. You had the fan on and were eating a biscuit.",
      letter: [
        "It’s 7:40 here and 7:40 where you are. Same clock. I keep finding that strange. There’s no time difference to work out. When I’m eating dinner, you’re eating dinner. When I can’t sleep, you’re probably awake too, watching something on your phone.",
        "But the weather’s different. It’s always different. The sun sets earlier where you are, and I know because you send me a picture of it. Half an hour later it goes down here and I send you mine. Two photos of the same sun. I look at yours before it’s gone and think about you standing wherever you are, looking up.",
        "Today you sent me a voice note from outside your office. Just traffic and your footsteps and you saying, “I’m walking to get lunch, what are you doing?” I listened to it twice in the kitchen. Twenty-two seconds. Nothing in it. Everything in it.",
        "I don’t know if I’m explaining this right. Same country. Same time. Same news on the TV. But I still don’t know what your sky looks like until you show me. So keep showing me. I’ll keep showing you mine."
      ]
    },
    {
      day: 3, week: 1, look: "receipt", motif: "cup", tone: "blush",
      title: "What did you eat today?",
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
        "I said you always choose work over us. You said I make plans without asking you. Then you said, “It’s easy for you. You just book a ticket and turn up and expect me to be free.” That one landed. I wanted to say something clever and instead I said, “Fine. Forget the ticket.” The call dropped. Maybe the connection. Maybe you hung up. I sat looking at the screen for a while.",
        "Here’s what I was thinking, and was too much of an idiot to say. I know it isn’t easy for you. I know you can’t tell your boss to get lost. I know when I talk about booking flights I make it sound romantic, when really I’m asking you to fit me around a job that already takes everything. I don’t want to be another thing on your list. I want to make the list bearable.",
        "I’m still annoyed a little. I won’t pretend I’m not. But I’m not going anywhere either. I’ll call you when I’ve stopped being a proper idiot. Probably tomorrow morning. Pick up."
      ]
    },
    {
      day: 5, week: 1, look: "ticket", motif: "ticket", tone: "blush",
      title: "I booked the flight",
      remembered: "You fall asleep before the plane even takes off. You say you hate flying, then you’re out cold with your mouth open before the seatbelt sign goes off. I’ve seen it. I have photos.",
      ps: "You don’t have to take any leave. I’ll sit in your room and wait for you like a very excited dog.",
      sought: "I sent you the booking screenshot before I’d even put my card back in my wallet. Then I checked the flight time three more times.",
      letter: [
        "Morning. We’re okay. I know because you sent me a voice note at 9:14, not a long one. Just you saying, “I’m sorry too.” I kept burning the egg and replaying it. Even the burnt egg tasted good that morning.",
        "I’m sorry about last night. Not a sorry to make the argument stop. I read what I sent and I sounded like a man giving a lecture to someone who was already tired. You aren’t taking me on as a hobby. You have a job and a boss and a family and me. I should’ve asked what your week looked like before I started planning my dramatic entrance.",
        "So I did the thing I said I’d do. I booked the flight. Sunday afternoon, ten past four, to your city. Seat 12A. I’m looking at the confirmation right now. It cost fifteen thousand rupees and I had to move some money around, and I’m not going to lie to you about that. But it’s done. A real ticket. Not a “we’ll see.”",
        "I can hear you telling me off about the money. Let me be told off after you’ve seen me. I’ll bring my own tea if you’re worried about expenses. You don’t have to take a single day off. I’ll work from your place if I have to. I just want to be in the same city for a few days. I want to see where you have lunch. I want to pick you up from the bus stop."
      ]
    },
    {
      day: 6, week: 1, look: "grid", motif: "suitcase", tone: "lilac",
      title: "Things I want to do in your city",
      remembered: "You write lists on the backs of receipts and leave them in your coat pockets. The last one I found said: “milk, call Ammi, don’t panic.” I kept it.",
      ps: "Six alarms for tomorrow. One of them is called “Get up, she’ll be waiting.” I packed a shirt you like. It’s got a stain on the sleeve. I’m hoping airport lights are forgiving.",
      sought: "I started a note on my phone called “when I land” and sent it to you. You added three things and made it better.",
      letter: [
        "I’ve made a list. Not a big life plan, don’t worry. It’s the one on my phone called “when I land.”",
        "One: eat at the chaat place you’re always fighting with your brother about. Two: sit on your roof after sunset and let you show me the neighbour’s cat. Three: go with you to the corner shop so I can finally see how you buy one onion and two potatoes like a person in a film. Four: let you fall asleep in the middle of the film and not say anything. Five: wake up before you and make chai in your kitchen, with your kettle, in your mugs.",
        "I keep thinking about the boring parts. That’s what I want. The taxi from the airport, when we’ll both be awkward for the first ten minutes. Putting my bag down. You telling me I packed too much. The first cup of tea. I don’t need the trip to be a holiday. I want to be in your ordinary Tuesday.",
        "You said last night, when we were okay again, “What if it’s weird in person?” It won’t be weird. Or it’ll be weird for an hour and then it won’t. I’ve been weird in person before. I recover."
      ]
    },
    {
      day: 7, week: 1, look: "board", motif: "plane", tone: "rose",
      title: "Landed, and looking for you",
      remembered: "You stand at the arrivals barrier on your toes, even though you’re tall enough to see over everyone. You did it when you came to see me last time. I plan to do the same.",
      ps: "Seven days. That’s the whole diary. Whatever I said on the other pages, this one’s just a man at an arrivals gate typing with his thumb. I’m putting my phone away now.",
      sought: "For seven days I looked for you in voice notes and weather photos. Today I get to look for you at arrivals, standing up, at the actual barrier.",
      letter: [
        "This is the last one, and I’m writing it standing at arrivals with my bag between my feet. I keep checking the board even though it already says Landed.",
        "The flight was fine. One hour and forty-five minutes. I slept for eleven of them and woke up with my mouth open, which you would’ve found hilarious. Now I’m just waiting for the doors to open.",
        "I’ve been thinking about this week. Seven days of writing to you. The charger, the weather, the bun kabab, the fight, the ticket, the list. It doesn’t add up to anything huge. It’s just a week of one ordinary person missing you and doing something about it. I think that’s what I wanted to prove. Not that I can write, because I’m not sure I can. That when I’m not with you, I’m still on your side of the story.",
        "I’m nervous. Stupid thing to write. I know what you look like. I know what your voice sounds like when you’re tired. But the doors are opening and I might forget my own name. If I just stand there and say something dumb like “hi,” don’t let me start us off wrong.",
        "The doors are opening now. People are looking for other people. I’m putting my phone away. Yours, from here — and in about two minutes, from right in front of you."
      ]
    }
  ],

  finale: {
    look: "airmail",
    eyebrow: "After day seven",
    titleHtml: "For the days <em>between</em> visits",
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
        "What I will say is this: you don’t have to decide the whole future tonight. Not the city, not the job, not the ticket prices. Nobody has to do all of that at once.",
        "What we have to do is take the next step. Mine is the next ticket. I don’t know when yet, but there’ll be a next one. Yours is whatever’s in front of you. If that feels too big, we can do it in pieces.",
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
    { id: "hand-hold", label: "Your hand in mine", value: "your thumb presses into my knuckle without noticing. Every single time." },
    { id: "hug", label: "Your hug", value: "a second longer than normal, then one more squeeze before you let go." }
  ]
};
