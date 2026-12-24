import type { LessonContent, QuizQuestion } from "../appTypes";

export const lesson: LessonContent = {
    lessonDate: "December 27, 2026",
    lessonTitle: "Change Initiated by His Coming",

    memoryVerse:
        "For God sent not His Son into the world to condemn the world; but that the world through Him might be saved. – John 3:17",
    memoryVerseRef: "John 3:17",

    introScriptures: ["Luke 2:3-7", "John 3:17"],
    lessonIntroScriptures: ["Luke 2:3-7"],

    introduction:
        "Christmas is a commemoration of the birth of our Lord and Saviour, Jesus Christ. It is true in every sense that without Christ, there would be no Christmas. Many people celebrate Christmas without knowing or appropriating the purpose with the season. His coming changed the order of things in and for humanity. Is the season changing you toward God? If not, then your celebration lacks its true meaning.",

    aims: "To reveal the transformational intent of His coming.",
    objectives:
        "That believers may have a true celebration of the Changer and experience personal transformation.",

    lessonIntro:
        "Joseph and Mary were required to travel to their ancestral hometown for a census, and there Mary gave birth to our Lord and Saviour, Jesus Christ. Though they were denied standard accommodation, this humble occasion orchestrated a divine announcement and great excitement. It also initiated a positive change in both people and places. Let us examine how the season we celebrate affected people in the past and how it can transform your life today.",

    lessonPoints: [
        {
            title: "RETURN TO THE ROOT: VS 4",
            content:
                "Christ did not come until Joseph and Mary returned to Bethlehem which is their root as the scriptures had said - Micah 5: 2. His coming changed their location. Where are you today as we celebrates Christmas; in Christ or in the World? Jesus Christ is the root in God and your coming to him will produce a change in you as required in this season. John 14: 6. Return not only yourself but also your family and sundry.",
            refs: ["Luke 2:4", "Micah 5:2", "John 14:6"],
            subPoints: [],
        },
        {
            title: "CHANGE OF STATUS: VS 5",
            content:
                "Joseph and Mary were single individuals but for Christmas to come, their statuses were changed to double. Have you noticed any positive change in you for the sake of this season because the coming of Christ changes things? Turn from what you been toward God.",
            refs: ["Luke 2:5"],
            subPoints: [],
        },
        {
            title: "EXPECTATION: VS 5",
            content:
                "These people expected Jesus, the Will of God. Amidst your expectations in this season, the only thing that will please God is your expectation of His Will. As you expect His Will all other of your expectations will come through.",
            refs: ["Luke 2:5"],
            subPoints: [],
        },
        {
            title: "TIME FOR MANIFESTATION: VS 6 - 7",
            content:
                "At that time Christ was born and manifested. It is your responsibility to reveal Him to men in this season and beyond.",
            refs: ["Luke 2:6-7"],
            subPoints: [],
        },
        {
            title: "MANGER OR ROOM: VS 7",
            content:
                "The choice of where to place Christ is entirely yours especially now as we reflect his first coming. The people had no room for him and so he was left in a manger. Are you also leaving Him in a manger or you've made Him a room? The Room you make for him will change you for better - Matt 11:28. Don't keep Jesus on hold but receive him as we reflect his birth in celebration.",
            refs: ["Luke 2:7", "Matthew 11:28"],
            subPoints: [],
        },
    ],

    conclusion:
        "His coming has changed a lot of people and places and you are next in his desire. Remember that He is the reason for the season; therefore fulfill the purpose.",
    conclusionScriptures: ["John 3:17", "Matthew 11:28"],

    application:
        "Reflect on whether Christmas is drawing you closer to God. Return to Christ as your root along with your family, align your expectations with God's will, intentionally reveal Him to others, and make full room for Him in your heart rather than keeping Him on hold.",

    prayerPoints: [
        "Lord, draw me and my family back to You as our true root. Let this season produce genuine spiritual transformation in our lives.",
        "Father, turn my heart away from my past and toward You. Let the coming of Christ bring a positive change of status in every area of my life.",
        "Holy Spirit, align my expectations with the Will of God. Help me to desire Your purpose above everything else in this season.",
        "Lord Jesus, I make full room for You in my heart. I refuse to keep You on hold—empower me to reveal You to others in this season and beyond.",
    ],
};

// NOTE: the correct answer is always written first here. The app shuffles the
// options every time the quiz starts, so learners can't just tap the first one.
export const quizQuestions: QuizQuestion[] = [
    {
        q: "According to the memory verse (John 3:17), why did God send His Son into the world?",
        a: [
            "That the world through Him might be saved",
            "To condemn the world for its sins",
            "To establish an earthly political kingdom",
            "To abolish the census in Judea",
        ],
        correct: 0,
        why: "John 3:17 states that God sent not His Son into the world to condemn the world, but that the world through Him might be saved.",
    },
    {
        q: "Which scripture is the main text for this lesson?",
        a: ["Luke 2:3-7", "Matthew 1:18-25", "John 1:1-5", "Isaiah 9:6-7"],
        correct: 0,
        why: "The lesson focuses on Luke 2:3–7, detailing Joseph and Mary's journey to Bethlehem and the birth of Jesus.",
    },
    {
        q: "Why did Joseph and Mary travel to Bethlehem?",
        a: [
            "They were required to go to their ancestral hometown for a census",
            "They were fleeing a famine in Nazareth",
            "They went to attend the Feast of Tabernacles",
            "They were visiting relatives for a wedding",
        ],
        correct: 0,
        why: "Joseph and Mary returned to Bethlehem, their ancestral root, as required for the census and in fulfillment of Micah 5:2.",
    },
    {
        q: "Which Old Testament prophecy foretold Bethlehem as the birthplace of Christ?",
        a: ["Micah 5:2", "Psalm 23:1", "Malachi 4:5", "Ezekiel 37:1"],
        correct: 0,
        why: "Micah 5:2 foretold that Christ would come forth from Bethlehem.",
    },
    {
        q: "In point 1 ('Return to the Root'), who is described as our root in God?",
        a: ["Jesus Christ", "Joseph", "Moses", "John the Baptist"],
        correct: 0,
        why: "Jesus Christ is our root in God (John 14:6), and coming to Him produces the change we need.",
    },
    {
        q: "According to the lesson, what is the only expectation that truly pleases God this season?",
        a: [
            "Expecting His Will",
            "Expecting material wealth",
            "Expecting praise from people",
            "Expecting festive entertainment",
        ],
        correct: 0,
        why: "Amidst all our expectations, seeking and expecting God's Will pleases Him and brings our other expectations to pass.",
    },
    {
        q: "What responsibility do believers have in 'Time for Manifestation' (Luke 2:6–7)?",
        a: [
            "To reveal Christ to others in this season and beyond",
            "To keep their faith private during the holidays",
            "To focus solely on family traditions",
            "To wait until next year to share the Gospel",
        ],
        correct: 0,
        why: "Just as Christ was born and manifested to the world at the appointed time, it is our responsibility to reveal Him to others.",
    },
    {
        q: "Why was Jesus laid in a manger when He was born?",
        a: [
            "The people had no room for Him",
            "Joseph preferred the barn to an inn",
            "The innkeepers were away for the census",
            "Mary requested a manger",
        ],
        correct: 0,
        why: "Because there was no room for Him, Jesus was placed in a manger—challenging believers today to make room for Him in their hearts.",
    },
    {
        q: "Which scripture is cited in point 5 to show that making room for Jesus changes us for the better?",
        a: ["Matthew 11:28", "Romans 8:28", "Philippians 4:13", "Genesis 1:1"],
        correct: 0,
        why: "Matthew 11:28 is referenced to emphasize receiving Christ fully and finding transformation in Him.",
    },
    {
        q: "What is the central conclusion of the lesson?",
        a: [
            "He is the reason for the season—therefore, fulfill His purpose",
            "Christmas is mainly about holiday rest and travel",
            "Only historical figures were changed by His coming",
            "Celebration matters more than personal transformation",
        ],
        correct: 0,
        why: "His coming has changed countless people and places, and you are next in His desire—so remember He is the reason for the season and fulfill His purpose.",
    },
];

export const quickQuestions = [
    "Why is Christ called our root in God?",
    "What does 'Manger or Room' mean for believers today?",
    "How should our expectations align with God's Will?",
    "What is the true purpose of celebrating Christmas?",
];

interface Topic {
    keys: string[];
    answer: string;
}

const TOPICS: Topic[] = [
    {
        keys: ["root", "bethlehem", "micah 5:2", "john 14:6", "return", "location", "luke 2:4"],
        answer:
            "Christ did not come until Joseph and Mary returned to Bethlehem, their ancestral root (Micah 5:2). Spiritually, Jesus Christ is our root in God (John 14:6), and returning to Him with our families produces lasting change.",
    },
    {
        keys: ["status", "single", "together", "past", "luke 2:5"],
        answer:
            "Joseph and Mary moved from single individuals to coming together as Christ's coming drew near. In the same way, the coming of Christ changes things and calls us to turn away from our past and toward God.",
    },
    {
        keys: ["expectation", "expect", "will", "pleases"],
        answer:
            "The people expected Jesus—the Will of God. Amidst all our expectations this season, expecting God's Will is what truly pleases Him, and as we seek it, our other expectations come to pass.",
    },
    {
        keys: ["manifestation", "reveal", "responsibility", "luke 2:6"],
        answer:
            "At the appointed time, Christ was born and manifested to the world (Luke 2:6–7). It is now every believer's responsibility to reveal Him to others in this season and beyond.",
    },
    {
        keys: ["manger", "room", "heart", "hold", "matthew 11:28", "luke 2:7"],
        answer:
            "Because there was no room for Him, Jesus was laid in a manger (Luke 2:7). The lesson challenges us not to keep Jesus on hold, but to make full room for Him in our hearts so He can change us for the better (Matthew 11:28).",
    },
    {
        keys: ["memory", "john 3:17", "purpose", "christmas", "season", "conclusion"],
        answer:
            "God sent His Son not to condemn the world, but to save it (John 3:17). Celebrating Christmas without appropriating the purpose with the season misses its true meaning—let Him change you and fulfill His purpose.",
    },
    {
        keys: ["pray", "prayer"],
        answer:
            "Check the Prayer tab for four prayer points focused on returning to Christ as our root, experiencing a positive change of status, aligning expectations with God's Will, and making full room for Him.",
    },
    {
        keys: ["hello", "hi ", "blessing", "good morning", "good evening"],
        answer:
            "Blessings! Ask me about returning to the root, expectations, manifestation, or making room for Christ this season.",
    },
];

const FALLBACK =
    "In Change Initiated by His Coming, we learn that Christmas is about personal transformation—returning to Christ as our root, aligning our expectations with God's Will, revealing Him to others, and making full room for Him. Try asking about 'Manger or Room', Bethlehem, or John 3:17.";

/** Rule-based answer: the topic with the most keyword hits wins. */
export function tutorReply(question: string): string {
    const q = ` ${question.toLowerCase()} `;
    let best: Topic | null = null;
    let bestScore = 0;
    for (const t of TOPICS) {
        const score = t.keys.reduce((n, k) => (q.includes(k) ? n + 1 : n), 0);
        if (score > bestScore) {
            best = t;
            bestScore = score;
        }
    }
    return best ? best.answer : FALLBACK;
}