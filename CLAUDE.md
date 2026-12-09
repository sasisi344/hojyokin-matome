# hojyokin-matome（補助金まとめ）

## アクセス解析・収益改善

アクセス解析・収益改善の取得、判断、効果測定は HQ が担当する。サイト側は HQ の指示書に沿ってリライト・改修を実行し、変更箇所・確認結果・公開日と URL を返す。アクセスや収益の元データ、分析レポート、施策の判断資料は HQ に保管する。

## 概要

一般家庭向けの補助金・助成金を調査し、市区町村のQFO記事と都道府県の一覧で案内するプロジェクト。実際に申請できる地域と、読者の次の判断が分かる記事を重視する。ページ構成は [`.workspace/設計図.md`](.workspace/設計図.md) を参照する。

## Cursor / Claude Code 共通運用

本プロジェクトは **Cursor** と **Claude Code** を併用する。どちらに依頼しても同じルール・Skill で対処できるよう、正本を `.agents/` に集約している。

### 優先順位

本リポジトリは **344blog ルートから独立**して運用する。

1. 本書（`CLAUDE.md`）
2. `.cursor/rules/`（Cursor は自動適用。Claude セッションでも同等ルールを適用）
3. **`.agents/skills/`** — Skill の正本
4. 各ツールの入口（正本へ誘導）
   - Cursor: `.cursor/skills/`
   - Claude Code: `.claude/skills/`
5. ユーザー: `~/.claude/settings.json`
6. （ローカルで 344blog モノレポ内に置いている場合のみ参考）`C:\Users\sasis\344blog\CLAUDE.md`

### Skill への導線

| 作業 | 正本（両ツール共通） |
|------|----------------------|
| 補助金の調査・DeepResearch | `.agents/skills/hojyokin-research/SKILL.md` |
| 市区町村記事・都道府県一覧の執筆 | `.agents/skills/hojyokin-article/SKILL.md` |
| テーマ別の調査 | [調査セグメント一覧](.agents/README.md#調査セグメント) |
| 自治体マスタ・公式URL参照（namagomi-techo） | `.agents/skills/hojyokin-namagomi-refs/SKILL.md` |

入口の一覧・更新ルール: [`.agents/README.md`](.agents/README.md)

## 技術（未定）

サイト本体のフレームワーク・パッケージマネージャは未選定。決まり次第、本セクションと `README.md` を更新する。

## よく使うコマンド

```bash
node scripts/sync-namagomi-refs.mjs   # namagomi-techo → refs 同期
```

## 外部参照ナレッジ（namagomi-techo）

自治体のスラッグ・名称・`.lg.jp` 公式URLの索引は [namagomi-techo](https://github.com/sasisi344/namagomi-techo) から同期する。

- ガイド: `.workspace/refs/namagomi-techo.md`
- 索引: `.workspace/refs/municipalities-index.json`（約1,000自治体）
- 都道府県マスタ: `.workspace/refs/pref-slugs.json`
- 同期: `node scripts/sync-namagomi-refs.mjs`

**注意**: 索引の `officialUrl` は生ごみ処理機補助金のページ。hojyokin-matome の制度事実としてそのまま流用せず、ドメイン・自治体正規化の参照に限定する。

## 作業上の注意

- `.workspace/` は設計メモ・調査素材用。アプリ本体のソースと混同しない
- 変更は依頼範囲に限定する（不要なリファクタや無関係ファイルの編集をしない）
- コミット・ブランチ操作は明示されたときのみ
- 記事に画像生成プロンプトを書いた段階で生成してよい（2026-11-06 ユーザー決定。全サイト共通）
- 画像生成を行う場合は、ワークスペース共通ルールの指定スクリプトに従う

## 記事・調査の方針（たたき台）

以下は `.workspace/設計図.md` と `.workspace/research/README.md` に基づく初期方針。詳細ルールは `.cursor/rules/` および各 Skill に分離する。

- 制度がある場合は市区町村×テーマの記事を作る。県一覧は市区町村を探す入口とする。制度なしの案内は同じ自治体で使える関連制度につなぐ。
- 読者の判断が変わる地域固有の条件、申請順序、自己負担の比較を記事に反映する。
- **ソースの信頼度**: 公式（go.jp / 自治体）を事実の主軸とし、ブログ・SNSは感想セグメントに限定

## 未整備（TODO）

- [ ] サイト技術スタックの確定
- [ ] 記事テンプレート・フロントマター規約
- [ ] ビルド・チェック用 npm スクリプト

## SNS原稿とMuse（2026-12-06）

各ブログは記事の公開・アーカイブまで担当。公開後はタイトルと公開URLをHQの `hq/.workspace/sns/inbox/`（またはHQへの公開報告）に渡し、SNS原稿の作成・Driveへの投入・進捗管理はHQに任せる。各ブログから `sns-inbox` へは直接投入しない。詳細と通知テンプレートは [HQのSNS受け渡しルール](../hq/.workspace/task/org/muse-sns-handoff.md)。単体で開いて参照先がなければ [NotionのHQタスク](https://app.notion.com/p/42dabea8ee0781d383c1c61f40701ef1) を見る。
