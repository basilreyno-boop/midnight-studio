# Midnight Studio

A mod for Claude Code and the Claude desktop app. It adds ten animated themes (Midnight Studio, Relic Hunter, Ad Astra, Cosmic Nonsense, Abyss, Neon Rain, Sakura Dusk, Ember Forge, Arctic Aurora, Phosphor Terminal), each with its own moving backdrop, colours, message styling and optional sound, plus a live Studio pane that lists your prompts and tool calls.

## Install

At the prompt of a Claude Code terminal session:

    /plugin install midnight-studio --marketplace basilreyno-boop/midnight-studio

Or from a shell:

    claude plugin install midnight-studio --marketplace basilreyno-boop/midnight-studio

Answer `y` to add the marketplace, then pick the user scope. In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `basilreyno-boop/midnight-studio`, then Add plugin.

New sessions load it from then on. The themes draw in the Claude desktop and mobile apps; the terminal shows the Studio pane and status lines only.

Preview all ten themes: https://claude-theme-picker.vercel.app

## Use

- `/vibe` cycles themes, `/vibe neon` jumps to one, `/vibe list` shows all names.
- `/studio` reopens the Studio pane.
