# Sence Nail — 奶油簡約美甲預約

台北東區奶油極簡風格美甲工作室的前端預約網頁應用，提供作品集瀏覽、美甲師挑選、透明價目表、2027 年 1 月線上預約時刻與門市交通指引等功能。

- **線上預覽（GitHub Pages）**：<https://shan03332.github.io/nail/>
- **技術棧**：React 19、TypeScript、Vite 8、Tailwind CSS v4、`lucide-react`
- **路由模式**：Hash Routing（`#/...`），可直接部署於 GitHub Pages 等靜態託管服務而無需額外 rewrite 設定

---

## 環境需求

- Node.js `>= 20.0.0`（GitHub Actions 使用 Node.js `22`）
- npm（隨 Node.js 安裝）

> **Windows PowerShell 提示**：若執行 `npm` 時遇到 `PSSecurityException`（`npm.ps1 cannot be loaded because running scripts is disabled`），請改用 `npm.cmd`（例如 `npm.cmd install`、`npm.cmd run dev`），或在命令提示字元（CMD）／Git Bash 中直接執行 `npm`。

---

## 專案結構

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions 自動建置與部署至 GitHub Pages
├── design/                 # 原始設計稿與參考檔案
├── src/
│   ├── components/         # 共用元件（導覽列、預約彈窗、預約紀錄抽屜等）
│   ├── data/               # 工作室、美甲師、作品集與價目表靜態資料
│   ├── screens/            # 各頁面畫面（封面、目錄、作品集、價目表、預約、門市）
│   ├── App.tsx             # 應用程式主體與 Hash 路由控制
│   ├── index.css           # Tailwind CSS v4 主題變數與共用樣式
│   └── main.tsx            # React 進入點
├── .env.example            # 環境變數範例檔
├── .gitignore              # Git 忽略清單
├── index.html              # HTML 進入點與字型／SEO 設定
├── package.json            # 專案資訊、腳本與相依套件
├── package-lock.json       # 套件版本鎖定檔（確保 CI/CD 可使用 npm ci）
├── tsconfig.json           # TypeScript 設定
└── vite.config.ts          # Vite 建置與動態 base 路徑設定
```

---

## 本機開發與常用指令

```bash
# 1. 安裝相依套件
npm install

# 2. 啟動本機開發伺服器（http://localhost:3000/）
npm run dev

# 3. 執行 TypeScript 型別檢查
npm run typecheck

# 4. 建置正式環境靜態檔（輸出至 dist/）
npm run build

# 5. 本機預覽正式建置結果（http://localhost:4173/）
npm run preview

# 6. 清除 dist/ 建置產物（跨平台支援 Windows / macOS / Linux）
npm run clean
```

若要在本地模擬 GitHub Pages 子路徑（`/nail/`）建置：

- **PowerShell**：
  ```powershell
  $env:VITE_BASE_PATH='/nail/'; npm.cmd run build; Remove-Item Env:VITE_BASE_PATH
  ```
- **macOS / Linux / Git Bash**：
  ```bash
  VITE_BASE_PATH=/nail/ npm run build
  ```

---

## GitHub Actions 自動部署設定

本專案已於 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 設定 GitHub Pages 自動部署流程：

### 觸發條件
- 推送至 `main` 分支時自動觸發
- 支援於 GitHub Repository 的 **Actions** 頁面手動觸發（`workflow_dispatch`）

### 執行流程
1. **`build` 工作**
   - 檢出程式碼（`actions/checkout@v4`）
   - 設定 Node.js 22 與 npm 快取（`actions/setup-node@v4`）
   - 依 `package-lock.json` 安裝套件（`npm ci`）
   - 執行型別檢查（`npm run typecheck`）
   - 注入 `VITE_BASE_PATH=/${{ github.event.repository.name }}/` 建置正式檔案（`npm run build`）
   - 設定 GitHub Pages 並上傳 `dist/`（`actions/configure-pages@v5`、`actions/upload-pages-artifact@v3`）
2. **`deploy` 工作**
   - 部署至 `github-pages` 環境並產生線上網址（`actions/deploy-pages@v4`）

### 首次啟用步驟
1. 將本次變更（包含 `package-lock.json`、`.gitignore`、`vite.config.ts`、`.github/workflows/deploy.yml` 等）commit 並 push 至 GitHub `main` 分支。
2. 前往 GitHub Repository → **Settings** → **Pages**。
3. 在 **Build and deployment → Source** 下拉選單選擇 **GitHub Actions**。
4. 回到 **Actions** 頁籤確認 `Deploy to GitHub Pages` 工作完成，即可透過 `https://shan03332.github.io/nail/` 存取網站。

---

## `.gitignore` 設計說明

[`.gitignore`](.gitignore) 已依 React / Vite 專案實務分類，避免將不必要或敏感檔案提交至版本庫：

| 分類 | 忽略項目範例 | 目的 |
| --- | --- | --- |
| 相依套件 | `node_modules/`、`.pnp.*`、`.yarn/*` | 體積龐大，應由 `package.json` 與 `package-lock.json` 還原 |
| 建置輸出與快取 | `dist/`、`build/`、`out/`、`coverage/`、`.vite/`、`.cache/`、`*.tsbuildinfo` | 由建置流程重新產生 |
| 記錄檔 | `logs/`、`*.log`、`npm-debug.log*` | 除錯暫存輸出 |
| 環境變數與隱私檔 | `.env`、`.env.*`（保留 `!.env.example`）、`*.pem`、`*.key`、`*.crt`、`secrets/`、`credentials*.json`、`service-account*.json` | 避免 API 金鑰、憑證與私密設定外洩 |
| 作業系統暫存檔 | `.DS_Store`、`._*`、`Thumbs.db`、`Desktop.ini` | macOS / Windows 系統自動產生 |
| 編輯器與 IDE | `.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`、`*.swp`、`*~` | 避免個人編輯器設定污染協作環境 |
| 臨時與部署工具檔 | `tmp/`、`temp/`、`*.tmp`、`*.bak`、`.vercel/`、`.netlify/` | 本機暫存與備份檔 |

---

## 工程設定調整與驗證紀錄

### 1. `package.json` 整理
- 更新專案名稱為 `sence-nail`、版本為 `1.0.0`，並補上 `description`、`homepage` 與 `engines.node >= 20.0.0`。
- 經檢查 `src/` 與設定檔並無後端或 AI SDK 呼叫，移除未使用的範本套件：`@google/genai`、`express`、`dotenv`、`@types/express`、`tsx`、`esbuild`、`autoprefixer`。
- 將建置相關套件（`vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`）移至 `devDependencies`，讓 `dependencies` 僅保留執行期套件（`react`、`react-dom`、`lucide-react`）。
- 新增 `typecheck` 腳本，並將 `clean` 改為跨平台的 Node.js 指令，避免 Windows 環境執行 `rm -rf` 失敗。

### 2. `vite.config.ts` 調整
- 新增 `base: process.env.VITE_BASE_PATH || '/'`，讓本機開發維持根路徑 `/`，而 GitHub Actions 部署時自動對應 `/<repo-name>/`。
- 將 `__dirname` 改為 `import.meta.dirname`，消除 Vite 8 關於 native config loader 的相容性警告。

### 3. 驗證結果
- `npm.cmd install`：成功安裝 44 個套件，`found 0 vulnerabilities`，並產生 `package-lock.json`。
- `npm.cmd run typecheck`：TypeScript 型別檢查通過（無錯誤）。
- `npm.cmd run build`：正式建置成功且無警告；另已驗證 `VITE_BASE_PATH=/nail/` 時產出之 `dist/index.html` 正確引用 `/nail/assets/...`。
- `npm.cmd run dev`：本機開發伺服器順利啟動於 `http://localhost:3000/`，實測回傳 HTTP `200` 且頁面標題與 `#root` 掛載節點皆正確。
