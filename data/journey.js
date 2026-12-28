/*
 * The stages of the journey, in order.
 *
 * Stage:  id, name, sky (background colour), dark (true = light text), text,
 *         src [], quote {text, src}, ends [] (last stage only)
 *         good [] and bad []: ids of categories from data/categories/. The stage
 *         shows the first item of that side; the full-page panel shows both sides in full.
 * Source: "quran 2:261" | "bukhari 528" | "muslim 93a" | "tirmidhi 1071" | "abudawud 495"
 *         Optional grade after a bar: "tirmidhi 1071 | hasan (al-Albani)"
 */
window.JOURNEY = [
  {
    id: "birth", name: "Birth", sky: "#f6cdb0",
    text: "You arrive knowing nothing and owning nothing, with no sins behind you. Every child is born upon the fitrah, the natural inclination to worship Allah alone.",
    src: ["bukhari 1385"],
    quote: { text: "And Allah has extracted you from the wombs of your mothers not knowing a thing, and He made for you hearing and vision and intellect that perhaps you would be grateful.", src: "quran 16:78" }
  },
  {
    id: "childhood", name: "Childhood", sky: "#f8e2bb",
    text: "A child’s sins are not recorded until puberty. These are years for learning, and the responsibility rests with the parents, who are told to teach their children to pray from the age of seven.",
    src: ["abudawud 4403 | sahih (al-Albani)", "abudawud 495 | hasan sahih (al-Albani)"],
    good: ["children", "orphans"],
    bad: ["orphans"]
  },
  {
    id: "puberty", name: "Puberty", sky: "#e6ecdf",
    text: "The record opens. From here your deeds are written, and prayer and fasting become your own duty, no longer only practice.",
    src: ["abudawud 4403 | sahih (al-Albani)"],
    good: ["tawhid", "prayer", "fasting"],
    bad: ["tawhid", "prayer"]
  },
  {
    id: "youth", name: "Youth", sky: "#c9e4ee",
    text: "Strength, desire and free time all arrive together. A young person who grows up in the worship of Allah is among the seven He will shade on the Day when there is no shade but His.",
    src: ["bukhari 660"],
    good: ["chastity", "truthfulness"],
    bad: ["chastity", "truthfulness"]
  },
  {
    id: "adulthood", name: "Adulthood", sky: "#b9dcef",
    text: "Midday. You earn, spend, and hold power over other people’s money, work and reputations. On the Day of Judgement you will be asked how you earned your wealth and where you spent it.",
    src: ["tirmidhi 2417 | sahih (al-Albani)"],
    good: ["charity", "earnings", "promises"],
    bad: ["charity", "earnings", "promises", "lending", "tongue"]
  },
  {
    id: "marriage", name: "Marriage and family", sky: "#dbe6d3",
    text: "Now you travel with company. How you treat the people behind your own front door is part of your worship.",
    quote: { text: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.", src: "quran 30:21" },
    good: ["family", "kinship"],
    bad: ["family", "kinship"]
  },
  {
    id: "old-age", name: "Old age", sky: "#f4d7a1",
    text: "The light turns gold and strength returns to weakness. If your parents reach this stage, they are one of your greatest opportunities. If you reach it yourself, it is a time to turn back to Allah often.",
    quote: { text: "Allah is the one who created you from weakness, then made after weakness strength, then made after strength weakness and white hair.", src: "quran 30:54" },
    good: ["parents", "repentance"],
    bad: ["parents"]
  },
  {
    id: "death", name: "Death", sky: "#eba574",
    text: "Sunset. Your deeds stop here, except three that keep reaching you: ongoing charity, knowledge people still benefit from, and a righteous child who prays for you.",
    src: ["muslim 1631"],
    quote: { text: "Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection.", src: "quran 3:185" }
  },
  {
    id: "grave", name: "The grave", sky: "#10142b", dark: true,
    text: "The mourners leave, and you hear their footsteps going. Two angels come and ask about your faith. The believer answers, is shown their place in Paradise, and the grave is widened and lit. The hypocrite can only say, “I do not know.” This is barzakh, the barrier between this life and the next.",
    src: ["bukhari 1338", "tirmidhi 1071 | hasan (al-Albani)", "quran 23:100"],
    good: ["quran"],
    bad: ["peacemaking"]
  },
  {
    id: "resurrection", name: "Resurrection", sky: "#f0dfc0",
    text: "The Horn is blown and the night of the grave ends. Everyone who ever lived rises and goes to their Lord.",
    quote: { text: "And the Horn will be blown; and at once from the graves to their Lord they will hasten.", src: "quran 36:51" }
  },
  {
    id: "judgement", name: "Judgement", sky: "#f7efdc",
    text: "You will not move on until you are asked about your life, your knowledge, your wealth and your body: what did you do with them? Everything you carried is now weighed.",
    src: ["tirmidhi 2417 | sahih (al-Albani)", "quran 21:47"],
    quote: { text: "So whoever does an atom’s weight of good will see it, and whoever does an atom’s weight of evil will see it.", src: "quran 99:7-8" }
  },
  {
    id: "destination", name: "The destination", sky: "#fbf7ec",
    text: "The road ends at one of two gates.",
    ends: [
      { type: "good", name: "Jannah", quote: "Peace be upon you; you have become pure; so enter it to abide eternally therein.", src: "quran 39:73", text: "“And no soul knows what has been hidden for them of comfort for eyes as reward for what they used to do.”", src2: "quran 32:17" },
      { type: "bad", name: "Jahannam", quote: "Did there not come to you messengers from yourselves, reciting to you the verses of your Lord and warning you of the meeting of this Day of yours?", src: "quran 39:71", text: "Even here mercy reaches: through intercession, people with as little as an atom’s weight of faith in their hearts will be brought out of the Fire.", src2: "bukhari 7510" }
    ]
  }
];
