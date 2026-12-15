import photo1 from "../assets/photo-1.jpeg";
import photo2 from "../assets/photo-2.jpeg";
import photo3 from "../assets/photo-3.jpeg";
import photo4 from "../assets/photo-4.jpeg";
import photo5 from "../assets/photo-5.jpeg";
import photo6 from "../assets/photo-6.jpeg";
import friendsTogether from "../assets/friends-together.jpeg";

export const birthdayConfig = {
  recipientName: "Pottoda ♡",
  senderName: "Your Friend ♡",
  greeting: "Hey Pottoda ♡",
  subtext: "Click the balloons to start your birthday surprise...",
  finalHeading: "Happy Birthday\nPottoda ♡",
  finalSubheading: "Best Friends Forever ♡",
  finalSignoff: "With Lots Of Love,\nYour Friend ♡",
  finalHeartInside: "I'm so lucky to have a friend like you ♡",
  finalHeartBelow:
    "Thank you for all the memories, the laughter, the mini fights, the endless gossips, and the happiness.",
  finalCelebrationLine: "Happy Birthday ra Pottoda ♡ 🫂🥳🎉",
  letter: [
    "Happiest birthday pottoda 😘🫂🥰🎉🎊🥳",
    "May all ur dreams come true and enjoy ur day with lots of love, joy, blessings and wishes🥰",
    "Never thought that I would be this much close to one person missing you so much 🥺",
    "missing the days that we spent with laughter and mini fights and lots of gossips 😅",
    "I wish we would go to past and stay little longer.",
    "Anyways u always my cute potti kodipilla 😍",
    "love you ❤️",
    "once again happy birthday pottoda 🫂",
    "♡ Your Friend",
  ],
};

export const memories = [
  {
    image: photo1,
    title: "Safe Space",
    caption: "Comfort, laughter, and endless conversations",
  },
  {
    image: photo2,
    title: "Work Besties",
    caption: "Turning office hours into our favorite hours.",
  },
  {
    image: photo3,
    title: "Sweetest Celebration",
    caption: "Celebrating another year of friendship, laughter, and sweet memories.",
  },
  {
    image: photo4,
    title: "Side by Side",
    caption: "Some bonds just feel like home.",
  },
  {
    image: photo5,
    title: "Golden Hour Crew",
    caption: "Golden hour hits differently with the right crew.",
  },
  {
    image: photo6,
    title: "Pure Joy",
    caption: "Just two best friends caught in a happy moment.",
  },
];

export const specialFriendshipPhoto = friendsTogether;

export const dedicatedSong = {
  title: "Birthday Song For Pottoda",
  artist: "Your Friend",
  audio: `${import.meta.env.BASE_URL}music/rasagulla-Hi.mp3`,
  cover: friendsTogether,
};

export const stageNames = [
  "Welcome",
  "Happy Balloon",
  "Birthday Balloon",
  "Bestie Balloon",
  "Special Gift",
  "Friendship Letter",
  "Memories",
  "Dedicated Song",
  "Forever",
] as const;