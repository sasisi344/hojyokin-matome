# 補助金まとめの共通スキル

本ディレクトリは Claude Code と Codex が参照するスキルの正本です。

## 置き方

Claude Code が主。スキルの正本はこのフォルダ（`.claude/skills/`）だけに置く。Codex はルートの `AGENTS.md` から、ここと各フォルダの `CLAUDE.md` を読む。

## Skill 一覧

| Skill | 正本 | 用途 |
|-------|------|------|
| `hojyokin-research` | [skills/hojyokin-research/SKILL.md](hojyokin-research/SKILL.md) | 補助金の DeepResearch・制度調査 |
| `hojyokin-article` | [skills/hojyokin-article/SKILL.md](hojyokin-article/SKILL.md) | 市区町村のQFO記事と県一覧の構成・執筆・更新 |
| `hojyokin-namagomi-refs` | [skills/hojyokin-namagomi-refs/SKILL.md](hojyokin-namagomi-refs/SKILL.md) | namagomi-techo の自治体・公式URL参照 |

## 調査セグメント

| セグメント | テーマID | 専用スキル | 実行例 |
| --- | --- | --- | --- |
| 家庭用エアコン購入補助 | `energy-saving-air-conditioner` | [hojyokin-research-aircon](hojyokin-research-aircon/SKILL.md) | [浜松市・小城市・日立市の調査](../.workspace/codex/reports/2026-12-09-aircon-research-pilot.md) |

次の作業は、調査セグメントごとの専用スキルを確定すること。エアコン補助の手順を参照し、テーマごとに対象範囲・公式の確認先・比較項目・保存項目を決め、少数の自治体で試してから一覧へ登録する。

### セグメントの追加手順

1. 対象となる支出と調査範囲を決め、データセットで使うテーマIDを登録する。スキル名は `hojyokin-research-<テーマを表す語>` とする。
2. `.claude/skills/<スキル名>/SKILL.md` に、対象の判定、公式の確認先、結論が変わる比較項目、保存形式を記載する。共通の検索語・出典判定は[調査README](../.workspace/research/README.md)、告知・受付日付の共通形式は[データセットREADME](../.workspace/data-set/README.md)を参照させる。
3. 上の表に1行追加する。試行後は、実例として使えるレポートを表から参照できるようにする。

記事を書き始めるときは、専用スキルで保存した自治体別データと公式出典を `hojyokin-article` に渡す。

## 運用ルール

- スキルは `.claude/skills/` だけに置く（入口のラッパーは作らない）。
- プロジェクト全体のルールは `CLAUDE.md`、フォルダごとのルールはそのフォルダの `CLAUDE.md` に書く。
