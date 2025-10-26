# How to Push Your Portfolio to GitHub

Your local Git repository is already set up! Follow these steps to push it to GitHub:

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub.com](https://github.com) and log in
2. Click the **+** icon in the top right corner
3. Select **New repository**
4. Fill in the details:
   - **Repository name**: `portfolio-website` (or any name you prefer)
   - **Description**: "My personal portfolio website showcasing my Angular/Frontend development skills"
   - **Public** or **Private**: Choose based on your preference
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **Create repository**

## Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

### Option A: If you want to use HTTPS

```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git branch -M main
git push -u origin main
```

### Option B: If you want to use SSH (recommended if you have SSH keys set up)

```bash
git remote add origin git@github.com:YOUR_USERNAME/portfolio-website.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

## Step 3: Quick Commands to Run

Open your terminal in the project folder and run:

```bash
# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

## Step 4: Enable GitHub Pages (Optional - Free Hosting!)

To host your website for free on GitHub Pages:

1. Go to your repository on GitHub
2. Click on **Settings**
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select **main** branch
5. Click **Save**
6. Your website will be live at: `https://YOUR_USERNAME.github.io/portfolio-website/`

## Future Updates

After making changes to your website:

```bash
# Check what files changed
git status

# Add all changes
git add .

# Commit with a message
git commit -m "Description of changes"

# Push to GitHub
git push
```

## Common Issues

### If you get an authentication error:
You may need to set up a Personal Access Token:
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Use the token as your password when pushing

### If you want to check your remote:
```bash
git remote -v
```

### If you made a mistake with the remote URL:
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/CORRECT_REPO_NAME.git
```

## Status Check

Run this command to see your repository status:
```bash
git status
```

Run this to see your commit history:
```bash
git log --oneline
```

---

**Your repository is ready to push!** 🚀

Just follow Step 2 above to connect to GitHub and push your code.
