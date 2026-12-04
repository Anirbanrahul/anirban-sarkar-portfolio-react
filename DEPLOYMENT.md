# Deploying Portfolio to Netlify

You can deploy your portfolio for free using Netlify. Here are the simplest ways to do it.

## Method 1: Drag & Drop (Easiest)

This is the quickest way to get your site online.

1.  **Build your project**:
    You need to generate the production files. Run this command in your terminal:
    ```bash
    npm run build
    ```
    (We just ran this, so you should see a `dist` folder in your project directory).

2.  **Upload to Netlify**:
    *   Go to [Netlify Drop](https://app.netlify.com/drop).
    *   If you aren't logged in, sign up or log in.
    *   Locate the `dist` folder in your project (`h:\Code Practice with Antigravity\portfolio\dist`).
    *   Drag and drop the entire `dist` folder onto the area that says "Drag and drop your site folder here".

3.  **Done!**:
    Netlify will upload your files and give you a live URL immediately. You can click "Site settings" to change the domain name (e.g., to `anirbansarkar-portfolio.netlify.app`).

---

## Method 2: Git & GitHub (Recommended for Updates)

This method is better if you plan to update your portfolio frequently. Netlify will automatically rebuild your site whenever you push changes to GitHub.

1.  **Initialize Git** (if you haven't already):
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```

2.  **Push to GitHub**:
    *   Create a new repository on GitHub.
    *   Follow the instructions to push your code:
        ```bash
        git remote add origin <your-github-repo-url>
        git branch -M main
        git push -u origin main
        ```

3.  **Connect to Netlify**:
    *   Log in to Netlify.
    *   Click "Add new site" -> "Import from an existing project".
    *   Choose "GitHub".
    *   Select your portfolio repository.
    *   Netlify will detect the settings automatically (Build command: `npm run build`, Publish directory: `dist`).
    *   Click "Deploy".

## Method 3: Netlify CLI

If you prefer using the command line:

1.  Install the CLI:
    ```bash
    npm install netlify-cli -g
    ```
2.  Deploy:
    ```bash
    netlify deploy --prod
    ```
    Follow the prompts to link your site.

---

**Note**: Since your project uses `vite`, the build output is in the `dist` folder. Always ensure you are deploying the `dist` folder, not the `public` or `src` folder.
