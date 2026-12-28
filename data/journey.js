/*
 * Every text is { en: "English", bn: "বাংলা" }.
 *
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
    id: "birth", name: { en: "Birth", bn: "জন্ম" }, sky: "#f6cdb0",
    text: {
      en: "You arrive knowing nothing and owning nothing, with no sins behind you. Every child is born upon the fitrah, the natural inclination to worship Allah alone.",
      bn: "আপনি আসেন কিছুই না জেনে, খালি হাতে, আর আপনার কোনো গুনাহও থাকে না। প্রতিটি শিশু জন্ম নেয় ফিতরাতের ওপর, অর্থাৎ এক আল্লাহর ইবাদতের সহজাত প্রবণতা নিয়ে।"
    },
    src: ["bukhari 1385"],
    quote: {
      text: {
        en: "And Allah has extracted you from the wombs of your mothers not knowing a thing, and He made for you hearing and vision and intellect that perhaps you would be grateful.",
        bn: "আর আল্লাহ্‌ তোমাদেরকে নির্গত করেছেন তোমাদের মাতৃগর্ভ থেকে এমন অবস্থায় যে, তোমরা কিছুই জানতে না এবং তিনি তোমাদেরকে দিয়েছেন শ্রবণশক্তি, দৃষ্টিশক্তি এবং হৃদয়, যাতে তোমরা কৃতজ্ঞতা প্রকাশ কর।"
      },
      src: "quran 16:78"
    }
  },
  {
    id: "childhood", name: { en: "Childhood", bn: "শৈশব" }, sky: "#f8e2bb",
    text: {
      en: "A child’s sins are not recorded until puberty. These are years for learning, and the responsibility rests with the parents, who are told to teach their children to pray from the age of seven.",
      bn: "বালেগ হওয়ার আগ পর্যন্ত শিশুর গুনাহ লেখা হয় না। এ সময়টা শেখার, আর দায়িত্ব পিতা-মাতার। সাত বছর বয়স থেকেই সন্তানকে সালাত শেখানোর নির্দেশ তাদের দেওয়া হয়েছে।"
    },
    src: ["abudawud 4403 | sahih (al-Albani)", "abudawud 495 | hasan sahih (al-Albani)"],
    good: ["children", "orphans"],
    bad: ["orphans"]
  },
  {
    id: "puberty", name: { en: "Puberty", bn: "বয়ঃসন্ধি" }, sky: "#e6ecdf",
    text: {
      en: "The record opens. From here your deeds are written, and prayer and fasting become your own duty, no longer only practice.",
      bn: "আমলনামা খুলে যায়। এখন থেকে আপনার আমল লেখা হয়। সালাত ও সাওম আর শুধু অনুশীলন নয়, আপনার নিজের ফরয দায়িত্ব।"
    },
    src: ["abudawud 4403 | sahih (al-Albani)"],
    good: ["tawhid", "prayer", "fasting"],
    bad: ["tawhid", "prayer"]
  },
  {
    id: "youth", name: { en: "Youth", bn: "যৌবন" }, sky: "#c9e4ee",
    text: {
      en: "Strength, desire and free time all arrive together. A young person who grows up in the worship of Allah is among the seven He will shade on the Day when there is no shade but His.",
      bn: "শক্তি, আকাঙ্ক্ষা আর অবসর একসাথে আসে। যে তরুণ আল্লাহর ইবাদতে বেড়ে ওঠে, সে ওই সাত শ্রেণির একজন, যাদের আল্লাহ তাঁর ছায়ায় আশ্রয় দেবেন সেই দিন, যেদিন তাঁর ছায়া ছাড়া কোনো ছায়া থাকবে না।"
    },
    src: ["bukhari 660"],
    good: ["chastity", "truthfulness"],
    bad: ["chastity", "truthfulness"]
  },
  {
    id: "adulthood", name: { en: "Adulthood", bn: "পরিণত বয়স" }, sky: "#b9dcef",
    text: {
      en: "Midday. You earn, spend, and hold power over other people’s money, work and reputations. On the Day of Judgement you will be asked how you earned your wealth and where you spent it.",
      bn: "মধ্যদুপুর। আপনি উপার্জন করেন, খরচ করেন, আর অন্যের সম্পদ, কাজ ও সম্মান আপনার হাতে থাকে। কিয়ামতের দিন জিজ্ঞেস করা হবে, সম্পদ কীভাবে উপার্জন করেছেন আর কোথায় খরচ করেছেন।"
    },
    src: ["tirmidhi 2417 | sahih (al-Albani)"],
    good: ["charity", "earnings", "promises"],
    bad: ["charity", "earnings", "promises", "lending", "tongue"]
  },
  {
    id: "marriage", name: { en: "Marriage and family", bn: "বিবাহ ও পরিবার" }, sky: "#dbe6d3",
    text: {
      en: "Now you travel with company. How you treat the people behind your own front door is part of your worship.",
      bn: "এখন আপনার সফরসঙ্গী আছে। নিজের ঘরের মানুষদের সাথে আপনার আচরণও ইবাদতের অংশ।"
    },
    quote: {
      text: {
        en: "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.",
        bn: "আর তাঁর নিদর্শনাবলীর মধ্যে রয়েছে যে, তিনি তোমাদের জন্য তোমাদের মধ্য থেকে সৃষ্টি করেছেন তোমাদের জোড়া; যাতে তোমরা তাদের কাছে শান্তি পাও এবং সৃজন করেছেন তোমাদের মধ্যে ভালবাসা ও সহমর্মিতা।"
      },
      src: "quran 30:21"
    },
    good: ["family", "kinship"],
    bad: ["family", "kinship"]
  },
  {
    id: "old-age", name: { en: "Old age", bn: "বার্ধক্য" }, sky: "#f4d7a1",
    text: {
      en: "The light turns gold and strength returns to weakness. If your parents reach this stage, they are one of your greatest opportunities. If you reach it yourself, it is a time to turn back to Allah often.",
      bn: "আলো সোনালি হয়ে আসে, শক্তি আবার দুর্বলতায় ফেরে। আপনার পিতা-মাতা এ বয়সে পৌঁছালে তাঁরা আপনার জন্য সবচেয়ে বড় সুযোগগুলোর একটি। আর আপনি নিজে পৌঁছালে, এটি বারবার আল্লাহর দিকে ফিরে আসার সময়।"
    },
    quote: {
      text: {
        en: "Allah is the one who created you from weakness, then made after weakness strength, then made after strength weakness and white hair.",
        bn: "আল্লাহ্ তিনি তোমাদেরকে সৃষ্টি করেন দুর্বলতা থেকে, দুর্বলতার পর তিনি দেন শক্তি; শক্তির পর আবার দেন দুর্বলতা ও বার্ধক্য।"
      },
      src: "quran 30:54"
    },
    good: ["parents", "repentance"],
    bad: ["parents"]
  },
  {
    id: "death", name: { en: "Death", bn: "মৃত্যু" }, sky: "#eba574",
    text: {
      en: "Sunset. Your deeds stop here, except three that keep reaching you: ongoing charity, knowledge people still benefit from, and a righteous child who prays for you.",
      bn: "সূর্যাস্ত। আপনার আমল এখানেই থেমে যায়, শুধু তিনটি ছাড়া, যার সওয়াব পৌঁছাতেই থাকে: সদকায়ে জারিয়া, এমন জ্ঞান যা থেকে মানুষ উপকৃত হয়, আর নেক সন্তান যে আপনার জন্য দোয়া করে।"
    },
    src: ["muslim 1631"],
    quote: {
      text: {
        en: "Every soul will taste death, and you will only be given your [full] compensation on the Day of Resurrection.",
        bn: "জীবমাত্রই মৃত্যুর স্বাদ গ্রহণ করবে। কেবল কেয়ামতের দিনই তোমাদেরকে তোমাদের কর্মফল পূর্ণ মাত্রায় দেয়া হবে।"
      },
      src: "quran 3:185"
    }
  },
  {
    id: "grave", name: { en: "The grave", bn: "কবর" }, sky: "#10142b", dark: true,
    text: {
      en: "The mourners leave, and you hear their footsteps going. Two angels come and ask about your faith. The believer answers, is shown their place in Paradise, and the grave is widened and lit. The hypocrite can only say, “I do not know.” This is barzakh, the barrier between this life and the next.",
      bn: "দাফন শেষে সবাই ফিরে যায়, আর আপনি তাদের পায়ের আওয়াজ শুনতে পান। দুজন ফেরেশতা এসে ঈমান সম্পর্কে প্রশ্ন করেন। মুমিন উত্তর দেয়, তাকে জান্নাতে তার জায়গা দেখানো হয়, আর তার কবর প্রশস্ত ও আলোকিত করা হয়। মুনাফিক শুধু বলতে পারে, “আমি জানি না।” এটাই বারযাখ, এ জীবন ও পরের জীবনের মাঝের পর্দা।"
    },
    src: ["bukhari 1338", "tirmidhi 1071 | hasan (al-Albani)", "quran 23:100"],
    good: ["quran"],
    bad: ["peacemaking"]
  },
  {
    id: "resurrection", name: { en: "Resurrection", bn: "পুনরুত্থান" }, sky: "#f0dfc0",
    text: {
      en: "The Horn is blown and the night of the grave ends. Everyone who ever lived rises and goes to their Lord.",
      bn: "শিঙ্গায় ফুঁ দেওয়া হয়, কবরের রাত শেষ হয়। যত মানুষ কখনো বেঁচে ছিল, সবাই উঠে তাদের রবের দিকে যায়।"
    },
    quote: {
      text: {
        en: "And the Horn will be blown; and at once from the graves to their Lord they will hasten.",
        bn: "আর যখন শিংগায় ফুঁক দেয়া হবে তখনই তারা কবর থেকে ছুটে আসবে তাদের রবের দিকে।"
      },
      src: "quran 36:51"
    }
  },
  {
    id: "judgement", name: { en: "Judgement", bn: "বিচার" }, sky: "#f7efdc",
    text: {
      en: "You will not move on until you are asked about your life, your knowledge, your wealth and your body: what did you do with them? Everything you carried is now weighed.",
      bn: "জীবন, জ্ঞান, সম্পদ ও শরীর কী কাজে লাগিয়েছেন, এর জবাব না দেওয়া পর্যন্ত আপনি এক পা-ও নড়তে পারবেন না। যা কিছু সাথে এনেছেন, এখন সব ওজন করা হবে।"
    },
    src: ["tirmidhi 2417 | sahih (al-Albani)", "quran 21:47"],
    quote: {
      text: {
        en: "So whoever does an atom’s weight of good will see it, and whoever does an atom’s weight of evil will see it.",
        bn: "কেউ অণু পরিমাণ সৎকাজ করলে সে তা দেখবে। আর কেউ অণু পরিমাণ অসৎকাজ করলে সে তাও দেখবে।"
      },
      src: "quran 99:7-8"
    }
  },
  {
    id: "destination", name: { en: "The destination", bn: "গন্তব্য" }, sky: "#fbf7ec",
    text: {
      en: "The road ends at one of two gates.",
      bn: "পথ শেষ হয় দুটি দরজার একটিতে।"
    },
    ends: [
      { type: "good", name: { en: "Jannah", bn: "জান্নাত" },
        quote: {
          en: "Peace be upon you; you have become pure; so enter it to abide eternally therein.",
          bn: "তোমাদের প্রতি সালাম, তোমরা ভাল ছিলে সুতরাং জান্নাতে প্রবেশ কর স্থায়ীভাবে অবস্থিতির জন্য।"
        },
        src: "quran 39:73",
        text: {
          en: "“And no soul knows what has been hidden for them of comfort for eyes as reward for what they used to do.”",
          bn: "“কেউই জানে না তাদের জন্য চোখ জুড়ানো কী লুকিয়ে রাখা হয়েছে তাদের কৃতকর্মের পুরস্কারস্বরূপ!”"
        },
        src2: "quran 32:17"
      },
      { type: "bad", name: { en: "Jahannam", bn: "জাহান্নাম" },
        quote: {
          en: "Did there not come to you messengers from yourselves, reciting to you the verses of your Lord and warning you of the meeting of this Day of yours?",
          bn: "তোমাদের কাছে কি তোমাদের মধ্য থেকে রাসূল আসেনি যারা তোমাদের কাছে তোমাদের রবের আয়াতসমূহ তেলাওয়াত করত এবং এ দিনের সাক্ষাত সম্বন্ধে তোমাদেরকে সতর্ক করত?"
        },
        src: "quran 39:71",
        text: {
          en: "Even here mercy reaches: through intercession, people with as little as an atom’s weight of faith in their hearts will be brought out of the Fire.",
          bn: "এখানেও রহমত পৌঁছায়: যাদের অন্তরে অণু পরিমাণ ঈমানও আছে, সুপারিশের মাধ্যমে তাদের জাহান্নাম থেকে বের করে আনা হবে।"
        },
        src2: "bukhari 7510"
      }
    ]
  }
];
