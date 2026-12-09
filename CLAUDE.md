# hojyokin-matome（補助金まとめ）

## 概要

一般家庭向けの自治体補助金を、1 行政区 × 1 補助金セグメントで調べて記録し、「補助金ある？ない？」に答える記事の材料にするプロジェクト。公開先は生ごみ手帖のドメイン（ジモトの補助金手帖。方針 A、2026-12-10 確定）。ページ構成と調査の決まりは [`.workspace/設計図.md`](.workspace/設計図.md)、扱うセグメントと優先順は [`.workspace/補助金ネタ.md`](.workspace/補助金ネタ.md)。

## ルールの置き方（2026-12-10 ユーザー決定）

- **Claude Code が主**。ルールの正本は `CLAUDE.md` と `.claude/skills/` だけに置く。Cursor のルールは使わない。
- **フォルダごとに `CLAUDE.md` を置き、そのフォルダの作業はそこで個別に決める**。本書は全体の決まりだけを書き、フォルダの決まりと食い違うときは、そのフォルダの `CLAUDE.md` を優先する。
- **Codex** はルートの [`AGENTS.md`](AGENTS.md) から、本書・フォルダの `CLAUDE.md`・`.claude/skills/` を読む。`AGENTS.md` にはルールを書かず、読む順だけを書く。食い違うときは `CLAUDE.md` を正とし、`AGENTS.md` を直す。
- 本書は150行まで（ワークスペース共通の決まり）。

| フォルダ | 決まり |
|---|---|
| `.claude/skills/` | スキルの正本。一覧と追加手順は [README](.claude/skills/README.md) |
| `.workspace/` | 設計・調査素材 → [`.workspace/CLAUDE.md`](.workspace/CLAUDE.md) |
| `.workspace/research/` | テーマ調査のプロンプトと出力 → [CLAUDE.md](.workspace/research/CLAUDE.md) |
| `.workspace/data-set/` | 自治体別の調査データ → [CLAUDE.md](.workspace/data-set/CLAUDE.md) |
| `.workspace/refs/` | namagomi-techo からの参照ナレッジ → [CLAUDE.md](.workspace/refs/CLAUDE.md) |
| `.workspace/codex/` | Codex の指示・下書き・報告 → [CLAUDE.md](.workspace/codex/CLAUDE.md) |
| `scripts/` | 同期・保存のスクリプト → [CLAUDE.md](scripts/CLAUDE.md) |

## スキル

| 作業 | 開くもの |
|---|---|
| 記事の作成・更新 | `.claude/skills/hojyokin-article/SKILL.md` |
| 調査（共通） | `.claude/skills/hojyokin-research/SKILL.md` |
| テーマ別の調査 | [調査セグメント一覧](.claude/skills/README.md#調査セグメント) |
| 自治体マスタ・公式URL参照（namagomi-techo） | `.claude/skills/hojyokin-namagomi-refs/SKILL.md` |

## アクセス解析・収益改善

取得・判断・効果測定は HQ が担当する。サイト側は HQ の指示書に沿って実行し、変更箇所・確認結果・公開日と URL を返す。元データ・分析レポート・判断資料は HQ に保管する。

## 調査と記事の大きな決まり

- 事実の根拠は市町村の公式サイト（`*.lg.jp`、`city.` `town.` `vill.`）と、政府・都道府県の公式。キュレーション・個人ブログ・業者のページは手がかりにだけ使う。
- 調査は2段階（一覧で有無 → 個別ページで対象を確定）。「ない」はユーザーが手で確かめてから断定する。
- 制度ありの記事は行政の数字・申請方法・おすすめの製品や対応。制度なしの記事は、同じ行政区で補助のある別セグメントへ内部リンクする。

## 技術（未定）

サイト本体のフレームワークは未選定（公開は生ごみ手帖側）。決まったら本節と `README.md` を更新する。

## よく使うコマンド

```bash
node scripts/sync-namagomi-refs.mjs   # namagomi-techo → refs 同期
node scripts/research-dataset.mjs init  # 自治体別データのフォルダを作る
```

## 作業上の注意

- 変更は依頼範囲に限定する。無関係なリファクタはしない
- コミット・ブランチ操作は明示されたときのみ（344blog の自動デプロイ規則の対象外。deploy はない）
- 記事に画像生成プロンプトを書いた段階で生成してよい（2026-11-06 ユーザー決定。全サイト共通）
- 画像（サムネイル・インフォグラフィック）の作成は Codex に任せ、Codex の組み込み画像生成 `image_gen` で作る。Codex のリソースがないときだけ、ワークスペース共通ルールの指定スクリプト（Antigravity-nanobana。Gemini API）で作る（2026-11-27 ユーザー決定。`C:\Users\sasis\344blog\hq\.workspace\task\org\codex-imagegen.md`）

## SNS原稿とMuse（2026-12-06）

各ブログは記事の公開・アーカイブまで担当。公開後はタイトルと公開URLをHQの `hq/.workspace/sns/inbox/`（またはHQへの公開報告）に渡し、SNS原稿の作成・Driveへの投入・進捗管理はHQに任せる。各ブログから `sns-inbox` へは直接投入しない。詳細と通知テンプレートは [HQのSNS受け渡しルール](../hq/.workspace/task/org/muse-sns-handoff.md)。単体で開いて参照先がなければ [NotionのHQタスク](https://app.notion.com/p/42dabea8ee0781d383c1c61f40701ef1) を見る。
