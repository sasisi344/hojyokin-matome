# hojyokin-matome（補助金まとめ）

一般家庭向けの補助金・助成金を調査し、市区町村の個別記事と都道府県の一覧で案内するプロジェクトです。生ごみ手帖（namagomi-techo）で得た知見を活かし、地域ごとに申請できる条件と次に取れる行動を整理します。

## 目的

- 全国でも珍しい・話題になりやすい補助金を発掘する
- 制度があるテーマは市区町村ごとに詳しく案内し、県一覧で実施状況を探せるようにする
- 公式ソースを軸にした信頼できる制度情報と、利用者の声を分離して整理する

## 想定ユーザー

- 防犯グッズ・宅配ボックスなど特定品目の補助を探している個人
- ニッチ制度の有無や希少性を比較したい読者
- 制度の導入時期や申請の実感を知りたい方

## リポジトリ方針

- **GitHub**: https://github.com/sasisi344/hojyokin-matome
- **344blog ルートから独立**した単独リポジトリとして運用（モノレポのサブフォルダではない）
- 兄弟サイト [namagomi-techo](https://github.com/sasisi344/namagomi-techo) の自治体・公式URL索引を参照ナレッジとして同期可能

## ディレクトリ構成

```
hojyokin-matome/
├── README.md                 # 本ファイル（プロジェクトの入口）
├── CLAUDE.md                 # プロジェクト全体のルール（正本）
├── AGENTS.md                 # Codex 向け。CLAUDE.md とスキルを読む順だけを書く
├── .claude/
│   └── skills/               # スキルの正本
├── scripts/                  # 同期・保存のスクリプト（CLAUDE.md あり）
└── .workspace/               # 設計メモ・調査素材（フォルダごとに CLAUDE.md）
    ├── 設計図.md
    ├── 補助金ネタ.md
    ├── refs/                 # namagomi-techo 由来の参照ナレッジ
    ├── research/             # テーマ調査のプロンプト・出力
    ├── data-set/             # 自治体別の調査データ
    └── codex/                # Codex の指示・下書き・報告
```

## AI 運用（Claude Code が主、Codex も参照）

- ルールの正本は `CLAUDE.md` と `.claude/skills/`。フォルダごとの決まりは各フォルダの `CLAUDE.md` に書き、そのフォルダの作業ではそちらを優先する。
- Codex は `AGENTS.md` から同じルールを読む。Cursor のルールは使わない（2026-12-10）。

### スキル一覧

| Skill | 用途 |
|-------|------|
| [hojyokin-research](.claude/skills/hojyokin-research/SKILL.md) | 補助金の制度調査（共通） |
| [hojyokin-article](.claude/skills/hojyokin-article/SKILL.md) | 行政区 × セグメントの記事と県一覧の執筆・更新 |
| [調査セグメント一覧](.claude/skills/README.md#調査セグメント) | エアコン補助金などのテーマ別スキルと追加手順 |
| [hojyokin-namagomi-refs](.claude/skills/hojyokin-namagomi-refs/SKILL.md) | namagomi-techo の自治体・公式URL参照 |

### namagomi-techo 参照ナレッジ

自治体名・スラッグ・公式 `.lg.jp` URL の索引を同期できます。

```bash
node scripts/sync-namagomi-refs.mjs
```

詳細: [.workspace/refs/README.md](.workspace/refs/README.md)

## 参考ドキュメント

| ファイル | 内容 |
|----------|------|
| [.workspace/設計図.md](.workspace/設計図.md) | ページ構成・調査とデータの決まり（2026-12-10 確定） |
| [.workspace/補助金ネタ.md](.workspace/補助金ネタ.md) | 扱うセグメントと優先順 |
| [.workspace/research/README.md](.workspace/research/README.md) | DeepResearch の出力形式・信頼度ルール |

## 調査セグメント

静岡県パイロットで、生ごみ処理機・省エネ4つ（エアコン・LED照明・給湯器・冷蔵庫）・家具の転倒防止・自転車ヘルメットを扱う。一覧と優先順は [補助金ネタ](.workspace/補助金ネタ.md)。

## ライセンス

未定（`LICENSE` は後日追加予定）。

## 貢献

Issue・Pull Request 歓迎です。公式出典 URL や制度改正の情報共有にご協力いただけると助かります。
