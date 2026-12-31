# Getting started

Two parts: putting Stratum on GitHub (once, about 15 minutes), then asking Claude Code to build units (every time you want more).

## Part 1: put Stratum on GitHub (once)

1. **Create a GitHub account** at github.com if you don't have one (free).
2. **Create the repository.** Click **+** (top right) → **New repository**. Name it `stratum`, choose **Public** (GitHub Pages is free for public repositories), leave "Add a README" **unticked**, and click **Create repository**.
3. **Allow the automatic build to save its work.** In the new repository: **Settings** → **Actions** → **General** → scroll to **Workflow permissions** → choose **Read and write permissions** → **Save**.
4. **Upload the files.** Unzip `stratum.zip` on your computer. Back on the repository's main page, click the link **uploading an existing file**. Open the unzipped `stratum` folder, select everything inside it, and drag it onto the page. Wait until all files are listed, then click **Commit changes**.
5. **Check the hidden build file.** On the main page you should see a folder called `.github`. If it is missing (Mac and Windows hide folders starting with a dot), click **Add file** → **Create new file**, type `.github/workflows/build.yml` as the name, paste the contents of `build.yml`, and click **Commit changes**.
6. **Turn on the website.** **Settings** → **Pages** → under "Build and deployment", Source **Deploy from a branch**, Branch **main**, folder **/docs** → **Save**.
7. **Check the first build.** Open the **Actions** tab. After a minute or two, "Build Stratum" should have a green tick. If it has a red cross, open it and click **Re-run jobs** (this happens if step 3 was done after the upload).
8. **Open your app.** Back in **Settings** → **Pages**, the address is shown at the top, e.g. `https://yourname.github.io/stratum/`. Send it to your colleagues; it works on phones too.

## Part 2: build units with Claude Code (every time)

Claude Code runs in your browser; nothing to install. It needs a Claude Pro, Max, Team or Enterprise plan.

**The first time:**

1. Go to **claude.ai/code** and sign in with your Claude account.
2. When asked, **connect GitHub** and approve.
3. When asked, **install the Claude GitHub App** and give it access to the `stratum` repository.
4. A **Default** environment is created for you; keep it as it is.

**Every time:**

1. At claude.ai/code, choose the **stratum** repository in the selector below the message box.
2. In the **+** menu, set **Permission mode** to **Auto** (or **Accept edits**), so Claude doesn't stop to ask about every file.
3. Type, for example:
   > Read CLAUDE.md and build the next planned unit in the curriculum. Make sure the build passes, then create a pull request.
4. Wait. A unit takes a while; you can close the tab and come back, the session keeps running.
5. When it's done, click **Create PR** in the Changes card if Claude hasn't already.
6. On GitHub, open **Pull requests** → the new one. Your reviewers can read the generated document in `review/` here and leave comments. When you're happy, click **Merge pull request** → **Confirm merge**.
7. The automatic build runs (Actions tab) and a few minutes later the new unit is live in your app.

**Useful things to ask Claude Code:**

- "Build the next two units, one pull request each."
- "Apply the reviewer's comments on the pull request for the peritoneum unit."
- "Add ten more questions to the pathology lesson of the inguinal unit."
- "The figure of the rectus sheath is wrong: the arcuate line should be lower. Fix it."
