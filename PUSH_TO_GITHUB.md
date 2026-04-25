# Push this project to GitHub

This folder is already a Git repository with the initial commit in place. You just need to create an empty repo on GitHub and push.

---

## Option A — with the GitHub CLI (one command)

If you have [`gh`](https://cli.github.com) installed and signed in:

```bash
cd check-clearance-app
gh repo create clearwave-check-tracker --public --source=. --remote=origin --push
```

That creates the repo under your account and pushes `main` in one go. Swap `--public` for `--private` if you prefer.

---

## Option B — with plain Git

1. Go to <https://github.com/new> and create an empty repo (don't add a README, .gitignore, or license — this project already has them). Name it anything, e.g. `clearwave-check-tracker`.

2. Copy the "HTTPS" or "SSH" URL GitHub gives you, then run:

   ```bash
   cd check-clearance-app
   git remote add origin https://github.com/<your-username>/clearwave-check-tracker.git
   git branch -M main
   git push -u origin main
   ```

   Replace `<your-username>` and the repo name with yours. GitHub will prompt for credentials (use a [personal access token](https://github.com/settings/tokens) as the password, or switch to SSH).

---

## If you downloaded the `-git.zip` bundle

The bundle keeps the `.git/` folder so your first commit is already there. After unzipping, go straight to one of the options above — no need to `git init` again.

## If you downloaded the plain `.zip` bundle (without `.git/`)

Initialize first, then push:

```bash
cd check-clearance-app
git init -b main
git add .
git commit -m "Initial commit: Clearwave check-clearance tracker"
# then follow Option A or B above
```

---

## A tiny housekeeping checklist before you push

- Double-check `.gitignore` — `node_modules/` is ignored, so your repo will stay small.
- If you later wire this to a real bank API, put credentials in `.env` (also ignored) and never commit them.
- The repo description on GitHub is a nice place for: *"Full-stack check-clearance tracker — React + Vite frontend, Node/Express backend, Mercury-inspired UI."*
