export interface StoryCard {
  id: number;
  kicker: string;
  title: string;
  body: string;
  takeaway: string;
  imageUrl: string;
  imageAlt: string;
  fallbackLabel: string;
}

export interface FriendMessage {
  id: number;
  sender: string;
  relationship: string;
  context: string;
  sentAt: string;
  message: string;
  isRealInvite: boolean;
  cluePhrase: string;
  explanation: string;
}

export interface EnglishExpression {
  id: number;
  situation: string;
  phrase: string;
  vibe: string;
  whyItWorks: string;
  replyPreview: {
    friendLine: string;
    yourLine: string;
    friendFollowUp: string;
  };
}

export const STORY_CARDS: StoryCard[] = [
  {
    id: 1,
    kicker: 'Story 1 of 3 · The Warm Goodbye',
    title: 'It sounds like a dinner plan, but it usually means "Take care!"',
    body: 'On your first week in Korea, a classmate smiles after lecture and says, "Let\'s eat sometime!" Naturally, you pull out your phone ready to pick a restaurant. Most of the time, though, they are simply offering a warm, friendly goodbye rather than booking a table.',
    takeaway: 'Think of it like saying "See you around!" or "Let\'s catch up soon!" back home.',
    imageUrl: '/src/assets/images/story_warm_greeting_1796607873881.jpg',
    imageAlt: 'Two smiling college students waving goodbye outside a sunny campus cafe',
    fallbackLabel: 'Friendly Campus Goodbye',
  },
  {
    id: 2,
    kicker: 'Story 2 of 3 · Why Food Equals Care',
    title: 'In Korea, asking about meals is how people show warmth',
    body: 'Historically, sharing rice meant safety, comfort, and belonging. Even today, Korean friends express affection by checking in on whether you have eaten well. Saying "Let\'s grab a meal sometime" wraps up a chat on a cozy, caring note—it means "I like you, and I hope our paths cross again."',
    takeaway: 'It is never fake politeness; it is social warmth wrapped in food talk.',
    imageUrl: '/src/assets/images/story_shared_table_1796607874378.jpg',
    imageAlt: 'A cozy wooden dining table with two steaming bowls of rice and shared side dishes',
    fallbackLabel: 'Warmth Around the Table',
  },
  {
    id: 3,
    kicker: 'Story 3 of 3 · Spotting a Real Invite',
    title: 'Look for the calendar clues: a day, a time, or a spot',
    body: 'So how do you know when a Korean friend actually wants to hang out? Watch the details! Vague words like "sometime" or "soon" mean it is a greeting. When they switch to a real plan, they get specific right away—mentioning Friday at 6, a dish they are craving, or meeting near the campus gate.',
    takeaway: 'Vague timing = friendly greeting. Specific day or place = real invitation!',
    imageUrl: '/src/assets/images/story_calendar_clue_1796607875275.jpg',
    imageAlt: 'An open pocket calendar with a pen, iced latte, and speech bubble charm on a cream desk',
    fallbackLabel: 'Day, Time, or Place Clue',
  },
];

export const FRIEND_MESSAGES: FriendMessage[] = [
  {
    id: 1,
    sender: 'Minjun',
    relationship: 'Classmate from Intro to Design',
    context: 'Walking out of the lecture hall together before heading to different buses',
    sentAt: 'Tue · 3:15 PM',
    message: 'Let\'s eat sometime!',
    isRealInvite: false,
    cluePhrase: 'sometime',
    explanation:
      'Classic warm farewell! Without a specific day, time, or food spot, "sometime" means Minjun enjoyed chatting and wants to keep things friendly—no need to open your calendar app.',
  },
  {
    id: 2,
    sender: 'Jisoo',
    relationship: 'Language exchange partner',
    context: 'Texting you after you both finished midterm presentations',
    sentAt: 'Wed · 7:40 PM',
    message: 'Are you free Friday at 6?',
    isRealInvite: true,
    cluePhrase: 'Friday at 6',
    explanation:
      '100% a real invitation! Notice how Jisoo skipped vague words and gave an exact day and hour. That is your cue to check your schedule and reply with a yes or suggest another time.',
  },
  {
    id: 3,
    sender: 'Hyunwoo',
    relationship: 'Senior from the hiking club',
    context: 'Waving from across the student union lobby after orientation',
    sentAt: 'Thu · 1:05 PM',
    message: 'Hey, we should totally grab lunch soon!',
    isRealInvite: false,
    cluePhrase: 'soon',
    explanation:
      'Just a friendly greeting! "We should" paired with "soon" is warm social glue that leaves the door open without setting a date. Smile and say, "Yes, definitely!"',
  },
  {
    id: 4,
    sender: 'Yuna',
    relationship: 'Lab partner',
    context: 'Sending a quick chat right after your afternoon seminar ends',
    sentAt: 'Thu · 4:20 PM',
    message: 'Want to get spicy rice cakes near the main gate after our 2 PM class tomorrow?',
    isRealInvite: true,
    cluePhrase: 'near the main gate after our 2 PM class tomorrow',
    explanation:
      'Real invitation! Yuna named the exact food, the meetup spot, and the exact time tomorrow. Three concrete details like that mean dinner is actually happening!',
  },
  {
    id: 5,
    sender: 'Taehyun',
    relationship: 'Dorm neighbor',
    context: 'Replying to your campus sunset photo on social media',
    sentAt: 'Fri · 5:50 PM',
    message: 'Nice photo! Let\'s get coffee together one of these days!',
    isRealInvite: false,
    cluePhrase: 'one of these days',
    explanation:
      '"One of these days" is the twin cousin of "sometime." Taehyun is just keeping the vibe friendly and warm—reply with a cheerful "For sure, see you around!"',
  },
];

export const ENGLISH_EXPRESSIONS: EnglishExpression[] = [
  {
    id: 1,
    situation: 'Matching a warm greeting gracefully',
    phrase: 'Sounds great — let\'s definitely do that soon!',
    vibe: 'Warm & relaxed',
    whyItWorks:
      'When someone says "Let\'s eat sometime!" in passing, asking "Wait, which day?" can feel surprisingly intense. This cheerful reply matches their warmth without putting pressure on either of you.',
    replyPreview: {
      friendLine: 'Gotta run to my next class—let\'s eat sometime!',
      yourLine: 'Sounds great — let\'s definitely do that soon!',
      friendFollowUp: 'Yes! Have a good afternoon!',
    },
  },
  {
    id: 2,
    situation: 'Gently checking if they mean it',
    phrase: 'I\'d love to! Should we pick a day this week, or catch up later?',
    vibe: 'Friendly & zero-pressure',
    whyItWorks:
      'If you actually want to hang out with this classmate, this gives them an easy, polite off-ramp if they were just saying hi—and an easy green light if they want to make real plans.',
    replyPreview: {
      friendLine: 'We should grab lunch together sometime!',
      yourLine: 'I\'d love to! Should we pick a day this week, or catch up later?',
      friendFollowUp: 'Ooh actually, how about Thursday after noon class?',
    },
  },
  {
    id: 3,
    situation: 'Turning "sometime" into a real plan',
    phrase: 'Let\'s grab food this Friday around 6 — are you free?',
    vibe: 'Clear & proactive',
    whyItWorks:
      'Ready to turn a campus acquaintance into a real friend? Skip vague words and offer a specific day and time. In Korea, adding concrete details signals that you truly want to meet up.',
    replyPreview: {
      friendLine: 'Hey! Good seeing you in the library today.',
      yourLine: 'You too! Let\'s grab food this Friday around 6 — are you free?',
      friendFollowUp: 'Yes, I\'m free at 6! Let\'s go to the noodle place!',
    },
  },
];
