/**
 * The Naura voice on the website: a teaser of the app's personality, not how it works.
 * Lines come from the app's approved library (mobile src/voice/templates.ts). Same rules:
 * - Tease the spending, never the person.
 * - Never mention tribe, religion, family, health, debt, gambling or hardship.
 * - Anything serious (failed payments, fees, scams) is always plain, so it never appears here.
 */

export type Tone = 'plain' | 'playful' | 'wahala';
export type Line = { title: string; body: string };

export const TONES: { id: Tone; label: string }[] = [
  { id: 'plain', label: 'Plain' },
  { id: 'playful', label: 'Playful' },
  { id: 'wahala', label: 'Full Wahala' },
];

export type VibeEvent = { id: string; label: string; lines: Record<Tone, Line[]> };

export const EVENTS: VibeEvent[] = [
  {
    id: 'credit',
    label: 'Money in',
    lines: {
      plain: [{ title: 'Money received', body: '₦25,000.00 from Tunde.' }],
      playful: [
        { title: 'Credit alert! 🔔', body: 'Tunde just sent you ₦25,000. Love to see it.' },
        { title: 'Ding ding! 💰', body: '₦25,000 from Tunde. Somebody remembered you today.' },
        { title: 'Money in, vibes up', body: 'Tunde sent ₦25,000. Say thank you before you spend am.' },
      ],
      wahala: [
        { title: 'Na who send you? 👀', body: '₦25,000 from Tunde. Your phone suddenly has confidence.' },
        {
          title: 'Who get this money?! 😤',
          body: 'Tunde just dropped ₦25,000. Before you start forming big man, remember last month.',
        },
        { title: 'Alert don sound! 🚨', body: '₦25,000 from Tunde. Your account just breathed for the first time this week.' },
        { title: 'E don land 🛬', body: 'Tunde sent ₦25,000. Abeg no use am buy shawarma for people wey no go remember you.' },
      ],
    },
  },
  {
    id: 'salary',
    label: 'Payday',
    lines: {
      plain: [{ title: 'Salary received', body: '₦350,000.00 has landed in your account.' }],
      playful: [
        { title: 'Alert don land! 🎉', body: '₦350,000 just entered. Pay yourself first, then enjoy small.' },
        { title: 'Salary day, best day', body: '₦350,000 is in. Want to move some to savings before the vibes start?' },
      ],
      wahala: [
        { title: 'Payday energy ⚡', body: '₦350,000 is here. Sapa has been told you are not available this month.' },
        {
          title: 'Omo, money don land!',
          body: '₦350,000 just touched down. Make we no finish am before the 10th this time abeg 😅',
        },
      ],
    },
  },
  {
    id: 'food',
    label: 'Food spending',
    lines: {
      plain: [
        { title: 'Spending update', body: "You've spent ₦48,000 on food delivery this month. Your usual is about ₦20,000." },
      ],
      playful: [
        { title: 'Small check-in 👀', body: '₦48,000 on food delivery this month. Your usual na ₦20,000. We dey watch, lovingly.' },
      ],
      wahala: [
        {
          title: 'Who is spending like this? 👀',
          body: "₦48,000 on food delivery this month, your usual na ₦20,000. Your wallet dey whisper 'calm down'.",
        },
        { title: 'Aura check: -50', body: 'Food delivery don collect ₦48,000 this month (usual: ₦20,000). Small brake no go kill us.' },
      ],
    },
  },
  {
    id: 'balance',
    label: 'Balance',
    lines: {
      plain: [{ title: 'Balance', body: 'Your balance is ₦184,500.00.' }],
      playful: [
        { title: 'Steady like Lagos traffic', body: '₦184,500 sitting pretty. Not too much, not too small.' },
        { title: 'Balance dey gym', body: '₦184,500. Keep feeding am, e go grow.' },
      ],
      wahala: [
        { title: 'Middle class behaviour', body: '₦184,500. You fit buy suya, but you no fit buy the suya man.' },
        { title: 'Comfortable-ish 😌', body: '₦184,500. Enough to form, not enough to show off. Choose wisely.' },
        { title: 'Account dey breathe', body: '₦184,500. No be say you rich, but you no dey beg either.' },
      ],
    },
  },
];

/** The hero's "Money in" bubble: tap it and it talks back. */
export const HERO_CHIP: { small: string; big: string }[] = [
  { small: 'Money in', big: '+₦25,000.00' },
  { small: 'Alert don land! 🎉', big: '+₦25,000.00' },
  { small: 'Na who send you? 👀', big: 'Tunde · ₦25,000' },
  { small: 'Your phone suddenly has confidence', big: '+₦25,000.00 😎' },
  { small: 'Sapa has left the chat', big: '+₦25,000.00 🚪' },
];
