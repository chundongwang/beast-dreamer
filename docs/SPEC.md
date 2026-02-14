# Dream Interpretation App (I Ching + Psychology) - MVP Spec

## Goal
A Next.js (App Router) web app with a 3-step flow:
1) Personality input (MBTI + Zodiac, optional)
2) Dream input (text + voice input via Web Speech API)
3) User selects one of 3 interpretation tones (bestie / mom / brutal), then reveal results.

## Pages
- `/` : landing + start button
- `/onboarding` : Step 1 personality
- `/dream` : Step 2 dream input + mic
- `/modes` : Step 3 choose tone (3 cards)
- `/result` : show interpretation sections + try another mode

## State
Use a simple client-side store (Zustand) to hold:
- mbtiType?: string
- zodiac?: string
- dreamText: string
- tone: "bestie" | "mom" | "brutal"
- lastResult?: object

## Components
- ProgressHeader (Step indicator)
- MbtiGrid
- ZodiacPicker
- DreamInput (textarea + mic)
- ToneCard
- ResultPanel

## API
POST `/api/interpret`
Request:
{
  "mbtiType": "ENTJ",
  "zodiac": "Aquarius",
  "dreamText": "...",
  "tone": "bestie"
}
Response:
{
  "title": "...",
  "sections": [
    { "heading": "I Ching Symbolic Reading", "content": "..." },
    { "heading": "Psychological Insight", "content": "..." },
    { "heading": "Actionable Reflection", "content": "..." }
  ]
}

## Prompting behavior
Interpretation must be:
- grounded in user dream fragments
- mix I Ching metaphors + modern psychology (Jung/archetypes/cognitive/emotion)
- tone adapter applies style without changing core meaning
- avoid medical diagnosis