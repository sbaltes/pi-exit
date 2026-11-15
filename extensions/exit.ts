/**
 * Quit pi with `/exit` or by typing `exit` on its own.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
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
