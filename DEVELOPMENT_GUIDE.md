# 🚀 E-FAST 採用LP 共同開発ガイド

> **このドキュメントは、エンジニア以外の方でも理解できるように、  
> 用語解説を交えながら開発参加の方法を説明しています。**

---

## 📖 用語集（まず読んでください）

| 用語 | 意味 |
|------|------|
| **リポジトリ（Repository）** | プロジェクトのファイル一式が保管されている場所。Google Driveのフォルダのようなもの |
| **クローン（Clone）** | リポジトリを自分のPCにダウンロードすること |
| **ブランチ（Branch）** | 本番に影響を与えずに、自分専用の作業スペースを作ること。Wordの「変更履歴」のような概念 |
| **コミット（Commit）** | ファイルの変更を記録すること。「セーブ」のようなもの |
| **プッシュ（Push）** | ローカル（自分のPC）の変更をGitHubにアップロードすること |
| **プルリクエスト（Pull Request / PR）** | 「この変更を本番に反映してもいいですか？」という確認リクエスト |
| **マージ（Merge）** | プルリクエストを承認して、変更を本番に統合すること |
| **npm** | JavaScript用のパッケージ管理ツール。アプリに必要な部品を自動でダウンロードしてくれる |
| **ターミナル** | PCに文字でコマンド（命令）を入力して操作する画面。Macでは「ターミナル.app」 |

---

## 🏗 このサイトの技術構成

```
「結局これ何でできてるの？」がわかる図
```

| 技術 | 役割 | 例えると... |
|------|------|-------------|
| **Next.js 14** | Webサイト全体の骨組み・土台 | 家の「基礎工事 + 骨組み」 |
| **React 18** | 画面のパーツ（ボタン、セクションなど）を作る仕組み | レゴブロックのように画面を組み立てる |
| **TypeScript** | JavaScriptをより安全に書くための言語 | スペルチェック付きのWord |
| **Tailwind CSS** | デザイン・見た目を整えるツール | 服のコーディネートセット |
| **Framer Motion** | アニメーション（動き）をつけるツール | 映像の特殊効果 |

---

## 📁 フォルダ構成（どこに何があるか）

```
efast-recruit-lp/
├── src/                          ← ✏️ 開発で触るメインのフォルダ
│   ├── app/                      ← ページの設定ファイル
│   │   ├── page.tsx              ← トップページ（ここが入口）
│   │   ├── layout.tsx            ← 全ページ共通のレイアウト
│   │   └── globals.css           ← サイト全体のスタイル（色・フォントなど）
│   │
│   └── components/lp/            ← ✨ LPの各セクション（主にここを編集）
│       ├── Hero.tsx              ← ファーストビュー（最初に見える大きな画面）
│       ├── StatementSection.tsx  ← メッセージ・理念セクション
│       ├── ValueCards.tsx        ← 価値提案カード
│       ├── BenefitsSection.tsx   ← メリット紹介
│       ├── FlowSection.tsx       ← 応募の流れ
│       ├── GallerySection.tsx    ← 写真ギャラリー
│       ├── RelevanceSection.tsx  ← こんな方におすすめ
│       ├── CareerFlow.tsx        ← キャリアフロー
│       ├── FaqAccordion.tsx      ← よくある質問
│       └── ClosingSection.tsx    ← 締めくくり・CTA
│
├── public/images/                ← 🖼 画像ファイルの置き場所
├── tailwind.config.ts            ← デザインの設定（色・フォントの定義）
├── package.json                  ← 使っている技術の一覧表
└── next.config.mjs               ← Next.jsの設定ファイル
```

> **💡 ポイント:** 実際に編集するのは `src/components/lp/` フォルダ内のファイルがほとんどです。  
> 各ファイルが1つのセクションに対応しているので、修正したいセクションのファイルを開けばOKです。

---

## 🖥 開発環境のセットアップ（初回のみ）

### ステップ1: 必要なソフトをインストール

以下の3つを先にインストールしてください。

#### 1. **Git**（ファイルのバージョン管理ツール）
- Mac: ターミナルで `git --version` を実行。未インストールなら自動でインストールが始まります
- Windows: [git-scm.com](https://git-scm.com/) からダウンロード

#### 2. **Node.js**（JavaScriptを動かすために必要）
- [nodejs.org](https://nodejs.org/) から **LTS版**（推奨版）をダウンロード
- インストール後、ターミナルで確認:
  ```bash
  node --version    # v18以上ならOK
  npm --version     # 一緒にインストールされます
  ```

#### 3. **コードエディタ**（コードを書くためのソフト）
- **[Visual Studio Code（VS Code）](https://code.visualstudio.com/)** を推奨
- インストール後、以下の拡張機能を入れるとさらに便利:
  - `Japanese Language Pack`（日本語化）
  - `ES7+ React/Redux/React-Native snippets`（コード入力補助）
  - `Tailwind CSS IntelliSense`（デザインの入力補助）

---

### ステップ2: プロジェクトを自分のPCにダウンロード

ターミナルを開いて、以下を1行ずつ実行してください:

```bash
# ① 好きな場所に移動（例: デスクトップ）
cd ~/Desktop

# ② リポジトリをクローン（ダウンロード）
git clone https://github.com/E-FAST-Takagi/efast-recruit-lp.git

# ③ プロジェクトフォルダに移動
cd efast-recruit-lp

# ④ 開発ブランチに切り替え
git checkout ver5

# ⑤ 必要なパッケージをインストール（初回のみ・少し時間がかかります）
npm install
```

---

### ステップ3: 開発サーバーを起動してサイトを表示

```bash
npm run dev
```

ターミナルに `http://localhost:3000` と表示されたら、ブラウザでそのURLを開いてください。  
**サイトが表示されれば成功です！🎉**

> **💡 ヒント:** ファイルを編集して保存すると、ブラウザが自動で更新されます（ホットリロード）。  
> 開発を終了するには、ターミナルで `Ctrl + C` を押します。

---

## 🔄 日々の開発フロー

### 毎回の作業手順

```
① ブランチを作る → ② コードを書く → ③ コミットする → ④ プッシュする → ⑤ PRを出す
```

#### ① 新しいブランチを作る
```bash
# 最新の状態を取得
git pull origin ver5

# 作業用ブランチを作成（名前は作業内容がわかるように）
git checkout -b feature/hero-text-update
```

**ブランチ名の例:**
| 作業内容 | ブランチ名 |
|----------|------------|
| ヒーローの文言変更 | `feature/hero-text-update` |
| FAQ追加 | `feature/add-faq-items` |
| 画像の差し替え | `feature/update-gallery-images` |
| バグ修正 | `fix/button-link-broken` |

#### ② コードを編集する
VS Codeでファイルを編集して保存します。  
`npm run dev` を実行していれば、ブラウザで変更がリアルタイムに確認できます。

#### ③ 変更をコミット（保存）する
```bash
# 変更したファイルを確認
git status

# すべての変更をステージング（コミット対象に追加）
git add .

# コミット（変更内容がわかるメッセージをつける）
git commit -m "ヒーローセクションのキャッチコピーを変更"
```

#### ④ GitHubにプッシュ（アップロード）する
```bash
git push origin feature/hero-text-update
```

#### ⑤ プルリクエスト（PR）を作成する
1. GitHubの [リポジトリページ](https://github.com/E-FAST-Takagi/efast-recruit-lp) を開く
2. 黄色いバナー「Compare & pull request」をクリック
3. 変更内容の説明を書いて「Create pull request」をクリック
4. レビュー担当者（高木さん）が確認してマージします

---

## ⚠️ よくあるトラブルと対処法

### 「npm install でエラーが出る」
```bash
# node_modulesを削除してやり直し
rm -rf node_modules
npm install
```

### 「git push できない」
```bash
# 最新の変更を取り込んでから再度プッシュ
git pull origin ver5
git push origin feature/あなたのブランチ名
```

### 「他の人の変更と競合（コンフリクト）した」
→ 高木さんに相談してください。一緒に解決します。

### 「間違えてコミットしてしまった」
```bash
# 直前のコミットを取り消す（ファイルの変更は残ります）
git reset --soft HEAD~1
```

---

## 📞 困ったときは

- **GitHubのIssue** で質問や報告をする
- **直接連絡** して画面共有しながら解決する

> **大切なこと:** 失敗しても `ver5` ブランチを直接触らなければ安全です。  
> ブランチを作って作業していれば、何をやっても本番には影響しません。安心して開発してください！
