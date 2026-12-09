# data-set — 自治体別の調査データ

- 形式・保存コマンド・告知の書き方は [README.md](README.md) が正本。保存は `node scripts/research-dataset.mjs save ...` を使い、JSON を手で書き換えない。
- 事実は市町村の公式ページの根拠（`sourceUrls`）があるものだけ。キュレーション・個人サイトを根拠にしない。
- **「ない」（`no-program`）は、ユーザーが手で確かめてから書く**（2026-12-10 決定）。調べて見つからないだけなら `unconfirmed` とし、理由を `notes` に残す。
- 静岡県パイロットの省エネ4セグメントの正規データは、承認済みの保存先 `namagomi-techo/.workspace/.dataset/pref-date/comp-chubu/shizuoka/segments/` にある（ここではない）。
