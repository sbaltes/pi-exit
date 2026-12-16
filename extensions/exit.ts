/**
 * Quit pi with `/exit` or by typing `exit` on its own.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

// The copy of pi-exit that registered /exit answers on this channel of the event bus of the session.
const CHANNEL = "pi-exit:loaded";

export default function (pi: ExtensionAPI) {
	// When a package bundles pi-exit and pi-exit is also installed on its own, pi loads both copies and would
	// rename their commands to /exit:1 and /exit:2. A copy that gets an answer therefore registers nothing.
	const probe = { loaded: false };
	pi.events.emit(CHANNEL, probe);
	if (probe.loaded) return;
	pi.events.on(CHANNEL, (data) => {
		(data as { loaded: boolean }).loaded = true;
	});

	pi.registerCommand("exit", {
		description: "Exit pi",
		handler: async (_args, ctx) => {
			ctx.shutdown();
		},
	});

	pi.on("input", async (event, ctx) => {
		// Only react to text typed by the user, not RPC or extension messages.
		if (event.source !== "interactive") return { action: "continue" };
		if (event.text.trim().toLowerCase() !== "exit") return { action: "continue" };
		ctx.shutdown();
		return { action: "handled" };
	});
}
