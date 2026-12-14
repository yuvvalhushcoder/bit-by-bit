# Bit by Bit

Learn CSS and JavaScript by solving 40 puzzles with Bit the robot. Edit a solution, check it against the level requirements and return later with saved progress.

[Open live demo](https://yuvvalhushcoder.github.io/bit-by-bit/)

![bit-by-bit preview](https://github.com/user-attachments/assets/658ff288-0c40-4994-8a1b-bcb6ff992641)

## Try it locally

```sh
bun install
bun run dev
```

Open http://localhost:3000. Try the first puzzle, submit a correction and refresh to check that your progress persists.

## Explore the code

- [Level definitions](src/data/levels.ts) describe the challenges.
- [App](src/App.tsx) connects the editor, validation and game state.
- [Storage](src/utils/storage.ts) saves, loads and resets progress.

Run `bun run lint` for TypeScript checks and `bun run build` for the production bundle.
