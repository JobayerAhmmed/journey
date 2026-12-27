/*
 * All content of the page lives here.
 *
 * Stage:  id, name, sky (background colour), dark (true = light text),
 *         text, quote {text, src}, deeds [], ends [] (last stage only)
 * Deed:   type "good" | "bad", name, result, src, back (bad deeds: the way back)
 * Source: "quran 2:261" | "bukhari 528" | "muslim 1631" | "tirmidhi 1071" | "abudawud 495"
 *         Optional grade after a bar: "tirmidhi 1071 | hasan"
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
    deeds: [
      { type: "good", name: "Raising daughters well", result: "Whoever brings up two girls properly until they are grown will come on the Day of Resurrection close beside the Prophet ﷺ, like two fingers held together.", src: ["muslim 2631"] },
      { type: "good", name: "Caring for an orphan", result: "The one who looks after an orphan will be with the Prophet ﷺ in Paradise, as near as the index finger is to the middle finger.", src: ["bukhari 6005"] },
      { type: "bad", name: "Taking an orphan’s property", result: "“Indeed, those who devour the property of orphans unjustly are only consuming into their bellies fire. And they will be burned in a Blaze.”", src: ["quran 4:10"], back: "Return what was taken in full, and repent." }
    ]
  },
  {
    id: "puberty", name: "Puberty", sky: "#e6ecdf",
    text: "The record opens. From here your deeds are written, and prayer and fasting become your own duty, no longer only practice.",
    src: ["abudawud 4403 | sahih (al-Albani)"],
    deeds: [
      { type: "good", name: "Praying the five daily prayers", result: "Like bathing in a river at your door five times a day until no dirt is left, the prayers wash away sins. Those who carefully maintain them “will inherit al-Firdaus. They will abide therein eternally.”", src: ["bukhari 528", "quran 23:9-11"] },
      { type: "good", name: "Fasting", result: "Paradise has a gate called Ar-Rayyan. Only those who fasted will enter through it, and it closes behind them.", src: ["bukhari 1896"] },
      { type: "bad", name: "Neglecting prayer", result: "The people of Hell will be asked, “What put you into Saqar?” They will say, “We were not of those who prayed.”", src: ["quran 74:42-43", "quran 19:59"], back: "The warning is followed at once by an exception: “Except those who repent, believe and do righteousness; for those will enter Paradise.” (19:60) Begin with the next prayer." },
      { type: "bad", name: "Shirk: worshipping others beside Allah", result: "The gravest sin. “Indeed, Allah does not forgive association with Him, but He forgives what is less than that for whom He wills.” This is for whoever dies without repenting from it.", src: ["quran 4:48", "bukhari 5976"], back: "Whoever turns back to worshipping Allah alone before death is forgiven. (Qur’an 25:68–70)" }
    ]
  },
  {
    id: "youth", name: "Youth", sky: "#c9e4ee",
    text: "Strength, desire and free time all arrive together. A young person who grows up in the worship of Allah is among the seven He will shade on the Day when there is no shade but His.",
    src: ["bukhari 660"],
    deeds: [
      { type: "good", name: "Telling the truth", result: "Truthfulness leads to righteousness, and righteousness leads to Paradise.", src: ["bukhari 6094"] },
      { type: "good", name: "Refusing temptation for Allah’s sake", result: "The one who is invited to sin and answers “I fear Allah” is also among the seven under His shade.", src: ["bukhari 660"] },
      { type: "bad", name: "Lying", result: "Lying leads to wickedness, and wickedness leads to the Fire. A person can keep lying until they are written with Allah as a liar.", src: ["bukhari 6094"], back: "Stop, correct what your lie damaged, and keep to the truth until it becomes your habit." },
      { type: "bad", name: "Zina: sex outside marriage", result: "Named beside shirk and murder: “Multiplied for him is the punishment on the Day of Resurrection, and he will abide therein humiliated.”", src: ["quran 25:68-69"], back: "“Except for those who repent, believe and do righteous work. For them Allah will replace their evil deeds with good.” (25:70)" }
    ]
  },
  {
    id: "adulthood", name: "Adulthood", sky: "#b9dcef",
    text: "Midday. You earn, spend, and hold power over other people’s money, work and reputations. On the Day of Judgement you will be asked how you earned your wealth and where you spent it.",
    src: ["tirmidhi 2417 | sahih (al-Albani)"],
    deeds: [
      { type: "good", name: "Giving charity", result: "Like a seed that grows seven spikes with a hundred grains in each. Even a single date from honest earnings is nurtured by Allah until it is as big as a mountain.", src: ["quran 2:261", "bukhari 1410"] },
      { type: "bad", name: "Withholding zakat", result: "Hoarded gold and silver will be heated in the Fire and pressed to its owner’s forehead, sides and back: “This is what you hoarded for yourselves, so taste what you used to hoard.”", src: ["quran 9:34-35"], back: "Work out what you owe for past years and pay it." },
      { type: "bad", name: "Stealing and taking others’ wealth", result: "The Prophet ﷺ described the truly bankrupt: someone who arrives with prayer, fasting and zakat, but who consumed others’ wealth and abused them. Their good deeds are handed to the people they wronged. When those run out, they take on those people’s sins and are thrown into the Fire.", src: ["muslim 2581"], back: "Settle it in this life. Return what you took, or ask to be pardoned, before the Day when there is no money to pay with. (Sahih al-Bukhari 2449)" },
      { type: "bad", name: "Dealing in riba (interest)", result: "Those who consume it will stand on the Day of Resurrection “as one stands who is being beaten by Satan into insanity.”", src: ["quran 2:275"], back: "The same verse says that whoever stops when the admonition reaches them may keep what is past, and their affair rests with Allah." },
      { type: "bad", name: "Backbiting", result: "On the Night Journey the Prophet ﷺ passed people with copper nails, scratching their own faces and chests. They were those who used to backbite and attack people’s honour.", src: ["abudawud 4878 | sahih (al-Albani)", "quran 49:12"], back: "Repent, defend the person where you once spoke against them, and pray for them." }
    ]
  },
  {
    id: "marriage", name: "Marriage and family", sky: "#dbe6d3",
    text: "Now you travel with company. How you treat the people behind your own front door is part of your worship.",
    quote: { text: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.", src: "quran 30:21" },
    deeds: [
      { type: "good", name: "Being good to your spouse", result: "The Prophet ﷺ measured the best of people by this: “The best of you is the best to his wives.”", src: ["tirmidhi 3895 | sahih (al-Albani)"] },
      { type: "good", name: "Providing for your family", result: "What you spend on your family, hoping for Allah’s reward, is written for you as charity.", src: ["bukhari 55"] },
      { type: "bad", name: "Cutting off relatives", result: "“The person who severs the bond of kinship will not enter Paradise.”", src: ["bukhari 5984"], back: "Make the first call. Restoring the tie does not depend on who was right." }
    ]
  },
  {
    id: "old-age", name: "Old age", sky: "#f4d7a1",
    text: "The light turns gold and strength returns to weakness. If your parents reach this stage, they are one of your greatest opportunities. If you reach it yourself, it is a time to turn back to Allah often.",
    quote: { text: "Allah is the one who created you from weakness, then made after weakness strength, then made after strength weakness and white hair.", src: "quran 30:54" },
    deeds: [
      { type: "good", name: "Honouring your parents", result: "Allah placed kindness to parents directly after worshipping Him alone. Do not even say “uff” to them, and pray: “My Lord, have mercy upon them as they brought me up [when I was] small.”", src: ["quran 17:23-24"] },
      { type: "good", name: "Repenting", result: "Allah accepts a servant’s repentance until the soul reaches the throat. It is late, but it is not too late.", src: ["tirmidhi 3537 | hasan (al-Albani)"] },
      { type: "bad", name: "Mistreating parents", result: "The Prophet ﷺ named it among the greatest of the major sins, next to shirk.", src: ["bukhari 5976"], back: "Ask their forgiveness while they are alive. If they have died, pray for them and give charity on their behalf." }
    ]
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
    deeds: [
      { type: "good", name: "Reciting Surah al-Mulk", result: "A surah of thirty verses that intercedes for its companion until they are forgiven.", src: ["tirmidhi 2891 | hasan (al-Albani)"] },
      { type: "bad", name: "Spreading tales between people", result: "The Prophet ﷺ passed two graves whose occupants were being punished. One used to carry tales to cause enmity. The other did not keep himself clean of urine.", src: ["bukhari 218"], back: "Stop carrying the words, and mend what they broke between people." }
    ]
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
