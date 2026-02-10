---
description: how to push the project to GitHub
---

Follow these steps to push your MovieMate website to GitHub:

### 1. Move into the Project Folder
The core error is that you are in the `React1` folder, but your project is inside `pep`. You must run your commands inside the **`pep`** folder.

```powershell
cd pep
```

### 2. Stage and Commit Your Changes
Now that you are in the correct folder, you can save your changes.
// turbo
```powershell
git add .
git commit -m "Initialize MovieMate Project"
```

### 3. Connect and Push to GitHub
Now, link this folder to your GitHub repository and push:
// turbo
```powershell
git remote add origin https://github.com/Aditya2846/moviemate-react.git
git branch -M main
git push -u origin main
```

> [!TIP]
> If you get an error saying `remote origin already exists`, just run `git remote set-url origin https://github.com/Aditya2846/moviemate-react.git` instead.
