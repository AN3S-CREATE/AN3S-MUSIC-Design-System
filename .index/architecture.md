# Architecture

- `tokens.an3s-music.json` is the additive token source. Parent colors and type system are preserved verbatim.
- `an3s-music.css` and `tailwind.an3s-music.config.js` map those source tokens to delivery formats.
- `src/` contains importable components; `assets/` contains copied parent assets, new standalone vectors, and render outputs.
- `docs/` holds positioning, production, governance, and implementation guidance.
- Parent wordmark geometry is immutable. Use supplied official assets at documented sizes.
- User supplied and historic chat images remain separate references under the workspace's `user_supplied/` and `chat_files/`; do not label them official parent assets.
