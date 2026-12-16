# pi-exit

A [pi](https://pi.dev) extension that quits pi with `/exit` or by typing `exit` on its own.

- `/exit` calls `ctx.shutdown()`, the same clean exit as Ctrl+C or Ctrl+D.
- `exit` typed alone (case-insensitive, surrounding whitespace ignored) quits without sending anything to the model. Only interactive input triggers it; RPC and extension messages pass through.

## Install

```bash
pi install git:git@gitlab.se-uhd.de:se-uhd/projects/pi-exit
```

The source uses SSH, because the GitLab server refuses the TLS handshake of the LibreSSL in macOS, which git uses for HTTPS.

## Bundle it in another pi package

A pi package can load pi-exit for its users. Add pi-exit to `dependencies`, pinned to a commit, and add its extension to `pi.extensions` next to the package's own entry:

```json
{
  "dependencies": {
    "pi-exit": "git+ssh://git@gitlab.se-uhd.de/se-uhd/projects/pi-exit.git#<commit>"
  },
  "pi": {
    "extensions": ["./index.ts", "./node_modules/pi-exit/extensions/exit.ts"]
  }
}
```

Pi loads every copy of pi-exit that it finds, for example the bundled copy and one from `pi install`. Two registrations of `/exit` would turn into `/exit:1` and `/exit:2`, so the first copy answers on the event bus of the session, and a later copy that gets an answer registers nothing.

pi-exit does not declare pi as a peer dependency. npm would then count pi as a production dependency of the bundling package, and `npm ci --omit=dev` would install all of pi into its `node_modules`. The extension imports only types from pi, which TypeScript removes.
