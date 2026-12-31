# Continuing Stratum in a new chat

Each new chat starts without memory of earlier ones, so it needs the project files and a short brief. Two steps:

**1. Download the latest version from GitHub.**
On your repository's main page, click the green **Code** button → **Download ZIP**. This is always the newest version, including the images the automatic build has downloaded.

**2. Start a new chat in Claude, attach that zip, and paste this message:**

> This is Stratum, a free Duolingo-style anatomy app for surgical residents that I'm building. The attached zip is the full repository. Please unzip it and read CLAUDE.md first; it explains the project, the content standards and how to work in a chat. Then build the next planned units from content/curriculum.json, as many as you can do completely and well, and run the build until it passes. Give me back one zip of the whole repository and tell me which units you added and what my reviewers should check. I don't have Claude Code, and I'm not a developer, so keep instructions simple.

**3. Put the result on GitHub.**
Unzip what Claude gives you. Open the `stratum` folder, make sure hidden files are hidden (**Cmd + Shift + .**), select everything with **Cmd + A**, and drag it onto your repository's **Add file → Upload files** page. Click **Commit changes**. GitHub replaces the files that changed. The automatic build then downloads new images and updates your website within a few minutes.
