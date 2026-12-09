# 補助金まとめの共通スキル

本ディレクトリは Codex・Cursor・Claude Code が参照するスキルの正本です。

## 優先順位（両ツール共通）

1. ルート [`CLAUDE.md`](../CLAUDE.md)
2. [`.cursor/rules/`](../.cursor/rules/)（Cursor は自動適用、Claude は本書・`CLAUDE.md` から同等ルールを参照）
3. **`.agents/skills/`** — Skill 正本（本ディレクトリ）
4. 各ツールの入口（正本へ誘導する薄いラッパー）
   - Cursor: [`.cursor/skills/`](../.cursor/skills/)
   - Claude Code: [`.claude/skills/`](../.claude/skills/)
5. ユーザー設定: `~/.claude/settings.json`

## Skill 一覧

| Skill | 正本 | 用途 |
|-------|------|------|
| `hojyokin-research` | [skills/hojyokin-research/SKILL.md](skills/hojyokin-research/SKILL.md) | 補助金の DeepResearch・制度調査 |
| `hojyokin-article` | [skills/hojyokin-article/SKILL.md](skills/hojyokin-article/SKILL.md) | 市区町村のQFO記事と県一覧の構成・執筆・更新 |
| `hojyokin-namagomi-refs` | [skills/hojyokin-namagomi-refs/SKILL.md](skills/hojyokin-namagomi-refs/SKILL.md) | namagomi-techo の自治体・公式URL参照 |

## 調査セグメント

| セグメント | テーマID | 専用スキル | 実行例 |
| --- | --- | --- | --- |
| 家庭用エアコン購入補助 | `energy-saving-air-conditioner` | [hojyokin-research-aircon](skills/hojyokin-research-aircon/SKILL.md) | [浜松市・小城市・日立市の調査](../.workspace/codex/reports/2026-12-09-aircon-research-pilot.md) |

次の作業は、調査セグメントごとの専用スキルを確定すること。エアコン補助の手順を参照し、テーマごとに対象範囲・公式の確認先・比較項目・保存項目を決め、少数の自治体で試してから一覧へ登録する。

### セグメントの追加手順

1. 対象となる支出と調査範囲を決め、データセットで使うテーマIDを登録する。スキル名は `hojyokin-research-<テーマを表す語>` とする。
2. `.agents/skills/<スキル名>/SKILL.md` に、対象の判定、公式の確認先、結論が変わる比較項目、保存形式を記載する。共通の検索語・出典判定は[調査README](../.workspace/research/README.md)、告知・受付日付の共通形式は[データセットREADME](../.workspace/data-set/README.md)を参照させる。
3. 上の表に1行追加し、`.claude/skills/` と `.cursor/skills/` に正本を指す同名の入口を置く。試行後は、実例として使えるレポートを表から参照できるようにする。

記事を書き始めるときは、専用スキルで保存した自治体別データと公式出典を `hojyokin-article` に渡す。

## 運用ルール

- 本文は `.agents/skills/` の正本を編集する。入口の説明は、スキルの対象範囲が変わった場合にそろえる。
- 新規 Skill 追加時は正本を `.agents/skills/` に置き、両入口に同名ラッパーを追加する
- プロジェクト全体のルール変更は `CLAUDE.md` と `.cursor/rules/` を同期する
