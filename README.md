# Edie Chatbot

Status: legacy cleanup.

Edie Chatbot is an early experiment in chat-style response generation. The project is being cleaned up so it can become a compliant bot and offline dataset playground instead of a selfbot-era Discord script.

## What Changed

- Removed the selfbot implementation and bundled dependency archive.
- Removed the old Discord bot dependency archive and selfbot-tainted lock file.
- Added a local response engine in `src/` with Node tests.
- Moved training work into `edie-chatbot-trainer`, which now works offline from approved local exports.

## Quick Start

```bash
npm test
npm run demo
```

## Next Rebuild

The next active version should include:

- official bot-account setup only
- `.env.example` instead of hardcoded secrets
- a small local Markov or retrieval engine that can run without Discord
- tests for filtering, deduplication, and response selection
- clear privacy notes for any message data

## Safety

Do not use user-account tokens, selfbot libraries, or non-consensual message collection.
