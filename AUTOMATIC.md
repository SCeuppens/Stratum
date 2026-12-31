# Building units automatically

A GitHub Action builds one new unit every night through the Claude API and publishes it, until the curriculum is complete. You don't need to send any messages. Setup takes about 15 minutes, once.

## 1. Get an API key (Anthropic Console)

1. Go to **console.anthropic.com** and create an account (separate from your Claude chat account).
2. Under **Billing**, add a payment method and buy a small amount of credit. Set a **spending limit** so it can never cost more than you want.
3. Under **API keys**, click **Create key**, name it `stratum`, and copy the key. You will only see it once.

## 2. Give the key to GitHub (privately)

1. In your repository: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
2. Name: `ANTHROPIC_API_KEY`. Secret: paste the key. Click **Add secret**.

GitHub keeps it hidden; nobody visiting your repository can see it.

## 3. Add the two files

1. Open the **tools** folder → **Add file** → **Upload files** → drag in `auto_build.py` → **Commit changes**.
2. Go back to the main page → **Add file** → **Create new file** → name it `.github/workflows/auto-units.yml` → paste the contents of `auto-units.yml` → **Commit changes**.

## 4. Start it

**Actions** tab → **Build units automatically** (left) → **Run workflow** → type how many units to build now (start with 1) → **Run workflow**.

A unit takes roughly 20 to 40 minutes. When the run has a green tick, the new unit is on your website. After that it runs by itself every night. To stop it: **Actions** → **Build units automatically** → **⋯** → **Disable workflow**.

## Good to know

- Units built this way contain questions of all text types but **no custom drawings** yet. They are marked as automatically generated in their review documents. Drawings can be added later in a chat.
- If a run has a red cross, nothing is published that night; it tries again the next night.
