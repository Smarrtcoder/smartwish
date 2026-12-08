// All personalized content and assets for Arshia's birthday experience.
// Every sentence preserved exactly as specified.

export const PASSWORD = "01022007";

const musicUrl = "https://res.cloudinary.com/pfrukuux/video/upload/v1796673518/audio.mp3";
const heroUrl = "https://res.cloudinary.com/pfrukuux/image/upload/v1796727321/IMG_20261208_16222378.jpg";
import photo1 from "./assets/photo1.jpg";
import photo2 from "./assets/photo2.jpg";
import photo3 from "./assets/photo3.jpg";
import photo4 from "./assets/photo4.jpg";
import photo5 from "./assets/photo5.jpg";
import video1 from "./assets/video1.mp4";
import video2 from "./assets/video2.mp4";
import video3 from "./assets/video3.mp4";
import video4 from "./assets/video4.mp4";

export const ASSETS = {
  music: musicUrl,
  hero: heroUrl,
  photos: [
    {
      src: photo1,
      caption: "Birthday",
      rotate: -5,
      objectPos: "center 26%",
    },
    {
      src: heroUrl,
      caption: "Happy",
      rotate: 4,
      objectPos: "center 20%",
    },
    {
      src: photo3,
      caption: "ARSHIA",
      rotate: -3,
      objectPos: "center top",
    },
    {
      src: photo4,
      caption: "night vibes",
      rotate: 6,
      objectPos: "center 22%",
    },
    {
      src: photo5,
      caption: "little moments",
      rotate: -6,
      objectPos: "center 30%",
    },
  ],
  galleryPhotos: [
    {
      src: "https://res.cloudinary.com/pfrukuux/image/upload/v1796727322/IMG_20261208_16221479.jpg",
      caption: null,
      rotate: -5,
      objectPos: "center 22%",
    },
    {
      src: "https://res.cloudinary.com/pfrukuux/image/upload/v1796727321/IMG_20261208_162252.jpg",
      caption: null,
      rotate: 4,
      objectPos: "center 18%",
    },
    {
      src: "https://res.cloudinary.com/pfrukuux/image/upload/v1796727321/IMG_20261208_16214082.jpg",
      caption: null,
      rotate: -3,
      objectPos: "center 12%",
    },
    {
      src: photo4,
      caption: "night vibes",
      rotate: 6,
      objectPos: "center 22%",
    },
    {
      src: photo5,
      caption: "little moments",
      rotate: -6,
      objectPos: "center 30%",
    },
  ],
  videos: [
    {
      src: video1,
      title: "Golden Hour",
    },
    {
      src: video2,
      title: "Diwali 2025",
    },
    {
      src: video3,
      title: "A Little Memory",
    },
    {
      src: video4,
      title: "Moving Moment",
    },
  ],
};

export const TIMELINE = [
  {
    title: "We Met",
    subtitle: "The Beginning",
    description: "The day in the 5F02 classroom, I met Kiddo. 🌸",
  },
  {
    title: "Pen Story 😂",
    subtitle: "Exam Memories",
    description: "The best moment when I asked you for a pen during the exam.",
  },
  {
    title: "Meeting Again at JSS",
    subtitle: "Unexpected Reunion",
    description: "Another unexpected meeting, this time at the JSS exam center. ✨",
  },
  {
    title: "Grateful for You",
    subtitle: "Best Friendship",
    description: "Grateful to have a best friend like youuu. 🤍",
  },
  {
    title: "And The Story Continues...",
    subtitle: "Forever",
    description:
      "Here's to every little memory we're still going to make. This chapter never really ends. 🤍",
  },
];

export const MEMORIES = [
  "🌸 Funny how one exam seating arrangement turned into so many beautiful memories.",
  "⏰ I was so shy that I always chose to sit on the bench behind you while pretending to revise my notes. 😂",
  "📚 Somehow, those few minutes before every exam became unexpectedly special.",
  "😊 Sometimes, a simple \"Hi\" and \"Bye\" can mean more than long conversations.",
  "📝 That Infrared Spectroscopy topic from your Chemistry exam will always remind me of you. 😂",
  "🤝 That little goodbye handshake... still one of the sweetest memories.",
  "🚶 Who knew we'd accidentally meet again at the JSS exam center after our college exams? 😂",
  "💬 But one thing I still like about you... even when your phone is in your hand, you still manage to reply late. 😂",
  "🌼 Some of the best people enter your life completely by accident.",
  "❤️ Don't know about your opinion, but you're my first and last mahila mitra at ABESIT whose vibe truly matched mine. I never really considered anyone else the way I consider you.",
];

export const LETTERS = [
  {
    id: "happy",
    emoji: "😊",
    label: "Open when you're Happy",
    color: "#FFD1DC",
    title: "For Your Happy Days",
    body: `Yayyy! 😄\n\nAgar tum ye letter happy hoke padh rahi ho, to bas isi tarah hasti rehna.\n\nHappiness tum par genuinely suit karti hai.\n\nI hope aaj jo smile hai, woh kal aur bhi badi ho.\n\nAur haan...\n\nagar itni khush ho,\n\nto ek Dairy Milk deserve karti ho.\n\nGo to the nearest store...\n\nya phir redeem it when you'll meet me. 😂🍫`,
  },
  {
    id: "sad",
    emoji: "🤍",
    label: "Open when you're Sad",
    color: "#E6E6FA",
    title: "For Your Tough Days",
    body: `Hey Arshia... 🌸\n\nShayad aaj ka din thoda tough ho.\n\nBas ek baat yaad rakhna—\n\nHar bad day temporary hota hai.\n\nTum jitni strong lagti ho,\n\nusse kahin zyada strong ho.\n\nJo problem tumhe aaj badi lag rahi hai,\n\nnext few days mein usi problem ko yaad karke tum khud hasogi.\n\nAur sochogi—\n\n"Main iske liye itni sad thi?"\n\nIsliye tension lo...\n\nlekin itni bhi nahi ki dimag hi kharab ho jaye.\n\nKal shayad perfect na ho...\n\nbut definitely aaj se better hoga.\n\n❤️`,
  },
  {
    id: "motivation",
    emoji: "✨",
    label: "Open when you need Motivation",
    color: "#FFCBA4",
    title: "Engineer Mode ON",
    body: `Engineer Mode ON 😎\n\nAgar tum ye padh rahi ho,\n\nto shayad thoda motivation chahiye.\n\nTrust yourself.\n\nTumne jitna achieve kiya hai,\n\nwoh bhi kabhi impossible lagta hoga.\n\nEk chapter aur.\n\nEk assignment aur.\n\nEk exam aur.\n\nFir dekhna...\n\ntum khud apni progress dekhkar smile karogi.\n\nAur kabhi bhi college exams,\n\nattendance,\n\nya marks ki unnecessary tension lene ki zarurat nahi hai.\n\nAt the end...\n\nkoi bhi detain nahi hota.\n\nStay chill. 😄\n\nAur yaad rakhna—\n\nI'm always just one text away.\n\nChahe academic help ho,\n\nya non-academic.\n\n🤍`,
  },
  {
    id: "smiling",
    emoji: "😄",
    label: "Open when you're Smiling",
    color: "#D8BFD8",
    title: "For That Smile",
    body: `Wait...\n\nYou're already smiling? 😄\n\nMission accomplished.\n\nBas isi smile ko sambhal ke rakhna.\n\nWaise bhi...\n\nSmile tumhari best accessory hai.\n\nKeep smiling,\n\nArshia Ma'am.\n\n🤍`,
  },
  {
    id: "bored",
    emoji: "😂",
    label: "Open when you're Bored",
    color: "#87CEEB",
    title: "Boredom Buster",
    body: `Congratulations.\n\nTum officially bore ho chuki ho. 😂\n\nChalo ek challenge.\n\nSmile karo.\n\nSirf padhna nahi hai...\n\njaldi smile karo.\n\nSuna nahi kya? 😑\n\nHo gaya?\n\nAchha.\n\nAb phone uthao.\n\nInstagram kholo.\n\nReels chala lo.\n\nProblem solved. 😂\n\nAur haan...\n\nphone haath mein hote hue bhi\n\nlate reply mat kiya karo. 📱😂`,
  },
  {
    id: "miss",
    emoji: "🎂",
    label: "Open whenever you miss this Birthday",
    color: "#FFFDD0",
    title: "Whenever You Miss This",
    body: `Maybe months...\n\nMaybe years later...\n\n🌙\n\nIf you're reading this again,\n\nI hope this little website still brings the same smile\n\nthat it brought the first time.\n\nSome birthdays slowly fade away.\n\nBut I genuinely hope\n\nthis one never does.\n\nHappy Birthday once again,\n\nKiddo. ❤️`,
  },
];

export const SECRET_LETTER = `Dear Kiddo, ❤️\n\nFirst of all...\n\nHappiest Birthday to you! 🎉🎂\n\nI hope this year brings you everything you've been secretly wishing for (haan haan... even the wishes you haven't told anyone 😌✨).\n\nStay exactly the way you are—kind, cheerful, a little dramatic sometimes 😂, and someone who can make people smile without even trying.\n\nMay your smile always stay this bright, your dreams keep getting bigger, and your happiness never run out. I hope every new day gives you another reason to laugh, make beautiful memories, and become an even better version of yourself.\n\nAur haan... thoda sa kam late replies bhi de diya karo. 😂📱\n\nKeep shining, keep smiling, and keep spreading your positive vibes wherever you go. The world genuinely needs more people like you. 🌸\n\nOnce again...\n\nHappy Birthday, ARSHIA MA'AM! 🥳❤️\n\nDo good in your studies too... as you always do. 📚✨\n\nEnjoy your day to the fullest... after all, today is officially your day! 🎈🎁🎂\n\nWith lots of best wishes,\n\nPrashant 🤍`;

export const WHEEL = [
  {
    label: "Cute Compliment",
    emoji: "🌸",
    color: "#FFD1DC",
    messages: [
      "Your smile has a way of making everything around you feel brighter.\n\nKeep smiling, ARSHIAAA. 😊",
    ],
  },
  {
    label: "Funny Challenge",
    emoji: "😂",
    color: "#FFCBA4",
    messages: [
      "Mini Mission 😂\n\nSmile for the next 10 seconds.\n\nNo cheating.\n\nAnd yes...\n\nPhone haath mein hote hue bhi\n\nlate reply mat dena. 📱😂",
    ],
  },
  {
    label: "Sweet Memory",
    emoji: "💭",
    color: "#E6E6FA",
    messages: [
      "Funny how one exam seating arrangement turned into so many beautiful memories. 🌸",
    ],
  },
  {
    label: "Tiny Motivation",
    emoji: "✨",
    color: "#D8BFD8",
    messages: [
      "Shut up...\n\nYou don't need motivation.\n\nWhenever you need it...\n\nJust connect to me.\n\nGot it? 😌\n\nKeep going.\n\n🤍",
    ],
  },
  {
    label: "Birthday Wish",
    emoji: "🎂",
    color: "#87CEEB",
    messages: [
      "May this year bring more smiles,\n\nmore happiness,\n\nand countless beautiful memories.\n\nHappy Birthday once again,\n\nKiddo. 🎉",
    ],
  },
  {
    label: "Virtual Treat",
    emoji: "🍫",
    color: "#FFCBA4",
    messages: [
      "Congratulations!\n\nYou've unlocked a Virtual Chocolate. 🍫\n\nCalories: 0\n\nHappiness: Unlimited 😂\n\nNeed a real chocolate?\n\nRedeem it when you meet me.",
    ],
  },
  {
    label: "Lucky Prediction",
    emoji: "🌈",
    color: "#FFD1DC",
    messages: [
      "Prediction says...\n\nVery soon\n\nI'm getting a ride in\n\nARSHIA'S BMW. 😂\n\nSo keep working hard.\n\nMany achievements are waiting for you.",
    ],
  },
  {
    label: "Secret Message",
    emoji: "🤫",
    color: "#E6E6FA",
    messages: [
      "LinkedIn post ka description\n\nGPT se generate mat kiya karo. 😂\n\nAnd btw...\n\nYou're appreciated more\n\nthan you actually realize.\n\n🌸",
    ],
  },
  {
    label: "Hidden Surprise",
    emoji: "🎁",
    color: "#D8BFD8",
    messages: [
      "Surprise unlocked!\n\nToday you've earned\n\none extra reason\n\nto smile.\n\n😊",
    ],
  },
  {
    label: "Kind Reminder",
    emoji: "💌",
    color: "#87CEEB",
    messages: [
      "No matter how busy life gets...\n\nNever stop being\n\nthe kind,\n\ncheerful,\n\nand genuine person\n\nyou already are.\n\nThat is your real superpower.\n\n🤍",
    ],
  },
];

export const COMPLIMENTS = [
  "You have one of the most genuine smiles. 😊\n\nSach mein,\n\naapki smile dekh ke\n\nkisi ka bhi mood achha ho sakta hai.",
  "You have such a positive vibe.\n\nAap bina try kiye hi\n\nsabse alag lagti ho.",
  "Your laugh is honestly adorable.",
  "Aapki simplicity hi\n\naapki sabse achhi quality hai.",
  "You make ordinary moments\n\nfeel special.",
  "Aap genuinely\n\none of the sweetest people lagti hai.",
  "Bas hamesha\n\naise hi khush rehna.\n\nThat smile really suits you.\n\n❤️",
  "bhyyy ek toh mai bata du aapko complements ki zarurat ni hai , samjhe aaap , ur the queen itself .",
  "aap Messi ki tarah ho… difference bas itna hai ki Messi football mein magic karta hai, aur aap bina try kiye meri poori vibe change kar deti ho. ✨",
  "Chehra aapka noor,\naur smile mashhoor. ❤️",
];

export const BIRTHDAY_WISH = `Happy Birthday, Kiddo! ❤️\n\nMay every wish you made today slowly become reality.\n\nMay this year give you happiness,\n\npeace,\n\nsuccess,\n\ngood health,\n\nlots of laughter,\n\nand beautiful memories.\n\nNever stop smiling.\n\nBecause your smile genuinely makes the world brighter.\n\n🎉🎂🤍`;

export const METER_REASONS = [
  "Shared memories ✔",
  "Exam partner moments ✔",
  "Pen story ✔",
  "JSS meetings ✔",
  "Late replies ✔😂",
  "Unlimited positive vibes ✔",
];


export const TWELVE_REASONS = [
  { emoji: "🌸", trait: "Kindness", text: "Your kindness is effortless — you make people feel valued without even trying. 🌸" },
  { emoji: "😊", trait: "That Smile", text: "That smile of yours is pure magic. It genuinely lights up every room you walk into. 😊" },
  { emoji: "✨", trait: "Positivity", text: "You carry a kind of positivity that quietly makes everyone around you feel lighter. ✨" },
  { emoji: "📚", trait: "Intelligence", text: "You're so much smarter than you give yourself credit for. Your mind is beautiful. 📚" },
  { emoji: "💫", trait: "Confidence", text: "There's a calm confidence in the way you carry yourself — it's honestly admirable. 💫" },
  { emoji: "😂", trait: "Humor", text: "Your sense of humor is adorable. You can turn the most ordinary moment into fun. 😂" },
  { emoji: "🤍", trait: "Caring Nature", text: "The way you care about people is rare. You notice the little things others miss. 🤍" },
  { emoji: "🔥", trait: "Determination", text: "Once you decide something, you go for it. That determination will take you far. 🔥" },
  { emoji: "🌼", trait: "Simplicity", text: "Your simplicity is your superpower — you stay real in a world full of pretending. 🌼" },
  { emoji: "🎨", trait: "Creativity", text: "You see beauty and ideas where others see nothing. Your creativity is truly special. 🎨" },
  { emoji: "🌈", trait: "Optimism", text: "Even on hard days, you find a reason to hope. Your optimism is quietly contagious. 🌈" },
  { emoji: "🫶", trait: "Comfort", text: "Being around you feels safe and easy. You make people feel completely comfortable. 🫶" },
];

export const FINALE_MESSAGE = `Thank you for being the most wonderful mitra of my life.\n\nMay your smile always stay this beautiful.\n\nHappy Birthday!`;
export const FINALE_SIGNATURE = "A Cute Surprise from Prashant 🤍";
