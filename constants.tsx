
import { Exercise } from './types';

export const BIBLE_VERSES = [
  { text: "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.", ref: "Colossians 3:23" },
  { text: "I can do all things through Christ who strengthens me.", ref: "Philippians 4:13" },
  { text: "No discipline seems pleasant at the time, but painful. Later on, however, it produces a harvest of righteousness.", ref: "Hebrews 12:11" },
  { text: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.", ref: "2 Timothy 1:7" },
  { text: "The soul of the sluggard craves and gets nothing, while the soul of the diligent is richly supplied.", ref: "Proverbs 13:4" },
  { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", ref: "Joshua 1:9" },
  { text: "Do you not know that in a race all the runners run, but only one gets the prize? Run in such a way as to get the prize.", ref: "1 Corinthians 9:24" },
  { text: "But as for you, be strong and do not give up, for your work will be rewarded.", ref: "2 Chronicles 15:7" },
  { text: "For physical training is of some value, but godliness has value for all things.", ref: "1 Timothy 4:8" },
  { text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.", ref: "Galatians 6:9" },
  { text: "The plans of the diligent lead to profit as surely as haste leads to poverty.", ref: "Proverbs 21:5" },
  { text: "A sluggard's appetite is never filled, but the desires of the diligent are fully satisfied.", ref: "Proverbs 13:4" },
  { text: "Strengthen the feeble hands, steady the knees that give way.", ref: "Isaiah 35:3" },
  { text: "Better is the end of a thing than its beginning, and the patient in spirit is better than the proud in spirit.", ref: "Ecclesiastes 7:8" },
  { text: "Suffering produces perseverance; perseverance, character; and character, hope.", ref: "Romans 5:3-4" }
];

export const INITIAL_EXERCISES: Exercise[] = [
  { id: 'p1', name: 'Push-Ups', category: 'Push' },
  { id: 'p2', name: 'Diamond Push-Ups', category: 'Push' },
  { id: 'p3', name: 'Dips', category: 'Push' },
  { id: 'p4', name: 'Pike Push-Ups', category: 'Push' },
  { id: 'pu1', name: 'Pull-Ups', category: 'Pull' },
  { id: 'pu2', name: 'Chin-Ups', category: 'Pull' },
  { id: 'pu3', name: 'Australian Rows', category: 'Pull' },
  { id: 'pu4', name: 'Dead Hangs', category: 'Pull' },
  { id: 'l1', name: 'Squats', category: 'Legs' },
  { id: 'l2', name: 'Lunges', category: 'Legs' },
  { id: 'l3', name: 'Bulgarian Split Squats', category: 'Legs' },
  { id: 'l4', name: 'Calf Raises', category: 'Legs' },
  { id: 'w1', name: 'Jumping Jacks', category: 'Warm-Up' },
  { id: 'w2', name: 'Arm Circles', category: 'Warm-Up' },
  { id: 'c1', name: 'Cobra Stretch', category: 'Cool Down' },
  { id: 'c2', name: 'Forward Fold', category: 'Cool Down' }
];

export const PERSONA_MESSAGES = {
  nothing: [
    { text: "Your future self is still waiting. Show up.", persona: "Babose" },
    { text: "Nothing has been done yet. Honor your word.", persona: "Shadreck" },
    { text: "Zero execution. Get on the rack and prove yourself.", persona: "Boss" }
  ],
  partial: [
    { text: "Good — you responded to the call. Now execute the full ritual.", persona: "Babose" },
    { text: "The job is half-finished. Integrity requires completion.", persona: "Shadreck" },
    { text: "Half-measures avail us nothing. Finish the cycle.", persona: "Boss" }
  ],
  complete: [
    { text: "You honored the demand. Discipline confirmed.", persona: "Babose" },
    { text: "Full execution achieved. You stayed aligned with the goal.", persona: "Shadreck" },
    { text: "Mission accomplished. You stayed in the fight today.", persona: "Boss" }
  ]
};
