# Should You Build a Software Factory?

Harlan Wilton's talk for AI Engineer Sydney 2026.

```sh
cd deck
pnpm install --frozen-lockfile
pnpm dev
```

Open [the deck](http://localhost:3031/). Press **P** for speaker notes, **O** for the slide overview, or **F** for fullscreen.

Edit slides and speaker notes in `deck/app/slides-sydney/`. Run `pnpm build` from `deck/` to build the presentation.

The audience QR opens the room console at `/room` on the deck's own server. It is a short questionnaire that places each attendee on the fast, good, cheap triangle, labelled Ship time, Code quality and Money:

1. Tap your role.
2. Say whether you run a software factory.
3. Answer three either-or trade-offs, one for each pair of corners. Each answer adds one point to one corner. The phone then shows where you sit.

Later, the same page asks the room to vote Block or Fold on one Review finding. The room console slide shows one dot per phone on the triangle as answers land. The reveal slide splits the dots by who runs a factory and adds the speaker's own two marks. Answers stay in server memory, one per phone; a later answer replaces the earlier one.

Set these environment variables on the deck server:

- `NUXT_PUBLIC_ROOM_URL`: the public address of the room page, for example `https://deck.example.com/room`. The QR codes encode it. Until it is an `http` or `https` URL, the codes encode `PLACEHOLDER`.
- `NUXT_ROOM_STAGE_KEY`: a secret. When it is set, only a request with a matching `x-room-key` header can open or close a question, or reset the room. Open the stage deck once with `?roomKey=<secret>` so it can send that header.

Slides numbered 900 and above are spares: cut from the main run but kept for their visuals.

The deck comes from the Sydney cut at `61a35f8` in [the original talk repo](https://github.com/harlan-zw/chasing-the-ai-dragon/pull/7).
