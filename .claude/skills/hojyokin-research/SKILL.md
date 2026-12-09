---
name: hojyokin-research
description: 補助金まとめの制度調査の共通手順。行政区 × 補助金セグメントの調査で、公式ソースの区分・2段階の調べ方・自治体別データへの保存を確かめるときと、テーマ別の調査スキルを選ぶときに開く。
---

# Hojyokin Research Skill

## 確定した調べ方（2026-12-10）

行政区 × 補助金セグメントの調査は、[設計図「調査とデータ」](../../../.workspace/設計図.md)に従う。

- 正本は市町村の公式サイト（`*.lg.jp`、`city.` `town.` `vill.`）と、政府・都道府県の公式。キュレーション・個人サイトは手がかりだけ。
- 第1段階で補助金の一覧から有無を判定し、第2段階で候補の個別ページから対象と受付を確定して、原文を引用で残す。1行政区ずつ検索語にして調べる方式は取らない。
- 見つからない「ない」は `unconfirmed` とし、ユーザーが手で確かめてから断定する。
- 扱うセグメントと優先順は [補助金ネタ](../../../.workspace/補助金ネタ.md)。

下の「目的」以降は、テーマ横断の DeepResearch（`.workspace/research/`）の旧手順。行政区 × セグメントの調査には使わない。

[スキル一覧](../README.md#調査セグメント)でテーマ専用スキルを確認する。対応するスキルがある場合は、その対象範囲・比較項目を使う。自治体別の結果は[データセット](../../../.workspace/data-set/README.md)に保存し、横断レポートは用途に応じて作る。

## 目的

- 補助金テーマごとに **1セッション = 1テーマ** で調査する
- 公式ソースを軸に事実を整理し、利用者の声は別セグメントに分離する
- 自治体別の構造化記録を保存し、横断調査では必要に応じて `.workspace/research/output/{テーマ}/` にレポートをまとめる

## 正本

- 調査設計・出力形式・信頼度ルール: `.workspace/research/README.md`
- テーマ別プロンプト: `.workspace/research/prompts/`
- ネタ・候補テーマ: `.workspace/補助金ネタ.md`
- 自治体名・`.lg.jp` ドメインのたたき台: `.workspace/refs/municipalities-index.json`（Skill: `hojyokin-namagomi-refs`）

## 実行フロー（たたき台）

1. 対象テーマのプロンプト（`prompts/01-*.md` 等）を確認する
2. DeepResearch に投入し、**1テーマずつ** 実行する（混在させない）
3. 横断レポートを作る場合は `output/{テーマ}/` の所定ファイル名で配置する。自治体別の記録はデータセットへ渡す
4. 品質チェックリスト（`.workspace/research/README.md` 末尾）で提出前確認する

## 出力フォルダ（各テーマ共通）

```
output/{テーマ}/
├── 00-executive-summary.md
├── 01-subsidy-inventory.md
├── 02-rarity-analysis.md
├── 03-introduction-timeline.md
├── 04-user-voice.md
└── sources/
    ├── official-urls.md
    ├── secondary-urls.md
    └── rejected-urls.md
```

## 信頼度（要約）

| ランク | 用途 |
|--------|------|
| A（go.jp / 自治体など） | 金額・期限・要件などの**事実** |
| B（co.jp 等） | 制度リスト・申請フロー補足。**Aと矛盾したらA** |
| C（ブログ・SNS等） | **利用者の感想のみ** |

## 未整備（TODO）

- [ ] テーマ追加時のプロンプト命名規則
- [ ] 横断比較（`03-cross-compare.md`）の実行基準
- [ ] 調査結果から記事下書きへの引き渡し手順
