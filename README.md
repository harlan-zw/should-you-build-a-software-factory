# Should You Build a Software Factory?

Harlan Wilton's talk for AI Engineer Sydney 2026.

```sh
cd deck
pnpm install --frozen-lockfile
pnpm dev
```

Open [the deck](http://localhost:3031/). Press **P** for speaker notes, **O** for the slide overview, or **F** for fullscreen.

Edit slides and speaker notes in `deck/app/slides-sydney/`. Run `pnpm build` from `deck/` to build the presentation.

The audience QR opens the room console at `/room` on the deck's own server. Attendees tap their role, split a budget, and vote on one Review finding. Stage slides show the tallies live. Set `NUXT_PUBLIC_ROOM_URL` to the public address of the deck server, and `NUXT_ROOM_STAGE_KEY` to a secret. Open the stage deck once with `?roomKey=<secret>` so it can open and close questions.

Slides numbered 900 and above are spares: cut from the main run but kept for their visuals.

The deck comes from the Sydney cut at `61a35f8` in [the original talk repo](https://github.com/harlan-zw/chasing-the-ai-dragon/pull/7).
