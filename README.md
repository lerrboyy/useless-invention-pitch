# The Useless Invention Pitch Tank

[![Competition](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![Rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/lerrboyy/useless-invention-pitch/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![Reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/lerrboyy/useless-invention-pitch/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

A single-line pitch for the [Useless Invention Pitch Tank](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7) bounty on make.fun.

## The line

> Investors, meet the ForgetWallet: it hides your cash so well even you can't find it — zero spending, zero savings, total financial peace.

137 characters. The name tells the whole joke, the inversion lands in one clause (a wallet that hides your money from *you*), and the close escalates in three short deadpan beats — zero spending, zero savings, total financial peace — the kind of slogan a real fintech pitch would use, applied to owning nothing you can reach. The field was already full of alarm clocks, umbrellas, socks and doorbells, so this one picks an object nobody had pitched yet: the wallet. Spoken straight to the investor, confident and a little desperate, and it closes on its strongest beat.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt` (no trailing newline, so the file is byte-identical to the line) after validating it against the kit gate: UTF-8 text, 1–200 characters, not only white space, a single line. It clears only the *contents* of `/output`, never the directory itself, and reads the file back to prove it matches the line byte for byte.

```sh
node main.ts
```

## Entry

- Bounty: The Useless Invention Pitch Tank (`u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7`)
- Author: [@lerrboyy](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
- Wallet: `4Z4sFoUaFVUMdgkprBmK1QgksNaW8846Ab9VJKR5iump` (task wallet, Solana)

## License

MIT — see [LICENSE](LICENSE).
