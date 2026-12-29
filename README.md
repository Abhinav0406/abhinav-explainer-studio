# Abhinav Explainer Studio

A code-first studio for polished 9:16 educational Reels. The first production is a Supabase explainer using the approved Tenglish college-assignment workflow.

## Stack
- React + Remotion for composition and MP4 rendering
- SVG/CSS scenes for crisp, editable 2D motion graphics
- FFmpeg (via Remotion) for final video encoding
- Optional narration and music assets placed in `public/audio/`

## Requirements
- Node.js 20. (Node 20 LTS recommended)
- npm
- FFmpeg available on PATH

## Quick start
```bash
npm install
npm run studio
```

## Render
Put the approved narration at `public/audio/supabase-tenglish.mp3`, then run:
```bash
npm run render
```

Output: `out/supabase-explained.mp4` (1080x1920, 30 fps).

For a silent visual preview while narration is being prepared:
```bash
npm run render:preview
```

## Project structure
- `src/SupabaseExplainer.tsx` — scenes, transitions, narration timeline
- `src/Root.tsx` — Remotion composition registration
- `public/audio/` — narration and music assets
- `out/` — rendered MP4 output (git-ignored)

## Narration timing
The composition is authored for a brisk, natural 75–80 second Tenglish read. If the final voiceover duration differs, update `AUDIO_DURATION_SECONDS` and scene frame boundaries in `src/SupabaseExplainer.tsx`.

## First production
The story follows a college assignment submission app:
1. Student signs in with Supabase Auth (JWT)
2. Assignment metadata is saved in PostgreSQL
3. Row Level Security protects student submissions
4. PDFs are stored in Supabase Storage buckets
5. An Edge Function calls an external email provider for faculty notifications

Important: Supabase Edge Functions do not send email automatically; the function calls an email service API.

## License
Private project. Add your preferred license before publishing or redistributing.
