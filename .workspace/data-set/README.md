# 自治体別の補助金調査データ

`.workspace/research/` のテーマ別プロンプトや横断レポートから、自治体単位で確認した結果をこのフォルダに格納する。

```text
data-set/
├── municipalities.json
└── shizuoka/
    └── 浜松市/
        └── <テーマID>/
            └── <確認日 YYYY-MM-DD>.json
```

## 対象の一覧とフォルダを作る

```powershell
node scripts/research-dataset.mjs init
```

生ごみ手帖の地図作成に使う `.workspace/.dataset/geo/japan-city-N03-21.geojson` を参照する。生ごみ手帖の配置が兄弟ディレクトリ以外なら `init` の後ろにパスを指定する。GeoJSON がない場合は、生ごみ手帖の `scripts/build-japan-map.ts` が指定している元データを同パスに用意する。作成済みの一覧は `municipalities.json` を参照する。

データは2021年版。生ごみ手帖の地図と同じ対象外コードを除き、政令指定都市の行政区を市に集約し、東京23区を別々に数えると、47都道府県・1,741自治体。都道府県のIDは既存の参照マスタ、自治体名は日本語表記を使う。空フォルダはGitに記録されないため、必要な環境で `init` を実行する。初期化を繰り返しても調査記録は保持する。

## 調査結果を保存する

入力JSONに `checkedOn`（確認日）、`status`（下表）、`sourceUrls`（確認したURLの配列）、`notes`（判断と根拠のメモ）を入れる。制度名や対象など、追加の項目も保存できる。制度の有無を確定するときは、対象テーマの公式根拠を `sourceUrls` に入れる。

| `status` | 意味 |
|---|---|
| `confirmed` | 公式根拠で制度を確認した |
| `no-program` | 公式根拠で制度がないことを確認した |
| `unconfirmed` | 公式根拠が不足している、または取得できない |

```powershell
node scripts/research-dataset.mjs save shizuoka 浜松市 takuhaibox ./result.json
```

保存先は `<都道府県ID>/<自治体名>/<テーマID>/<確認日>.json`。同じ内容の再実行は既存の結果を使う。同じ自治体・テーマ・確認日に内容の異なる記録がある場合はエラーを返す。

## 重要な告知を保存する

`announcements` に、記事で読者へ伝えるべき公式告知を記録する。赤字や太字は抽出候補を探す手がかりに使い、見出しと前後の文から `type` を決める。通常の本文や表にある重要な日付も対象にする。

| `type` | 記録する内容 |
|---|---|
| `Notice` | 受付開始、二次募集、予定締切、受付終了、募集条件の変更など、公式に告知された事実 |
| `Caution` | 予算到達時の早期終了、抽選、設置後申請など、申請可否や手順に影響する条件 |

各項目に `summary`（要約）、`sourceUrl`（根拠ページ）、`section`（掲載箇所）、`emphasis`（観測した `red`・`bold` の配列）を入れる。色・太字がなければ `emphasis` は空配列。募集回が分かる場合は `round` を入れ、日付があれば `dates` に `scheduledFrom`（予定の受付開始）、`scheduledTo`（予定締切）、`closedOn`（実際の終了）、`deadlineLocalTime`（締切時刻）など、意味が分かる項目名で保存する。日付は `YYYY-MM-DD`、時刻は現地時刻の `HH:mm`。購入・設置の期限は `purchaseTo`・`installTo` として区別する。

記事の受付期間や対象時期は `applicationRounds` を使い、重要なお知らせ・申請前の注意欄は `announcements` から組み立てる。日付が両方にある場合は同じ `round` の値を照合する。たとえば「予算到達で早期終了する場合がある」は `Caution` とし、実際の終了日が確認できた時点で `Notice` の `closedOn` に記録する。
