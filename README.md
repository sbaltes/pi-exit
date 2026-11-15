# pi-exit

A [pi](https://pi.dev) extension that quits pi with `/exit` or by typing `exit` on its own.

- `/exit` calls `ctx.shutdown()`, the same clean exit as Ctrl+C or Ctrl+D.
- `exit` typed alone (case-insensitive, surrounding whitespace ignored) quits without sending anything to the model. Only interactive input triggers it; RPC and extension messages pass through.

## Install

```bash
pi install git:gitlab.se-uhd.de/se-uhd/projects/pi-exit
```
