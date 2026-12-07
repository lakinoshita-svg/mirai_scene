# シーン画像の確認

確認日：2026-11-19。

- 既存324体験・972設問の見出し、問い、画像有無を一次点検。全既存原稿の業務事実を再調査した記録ではありません。
- 画像対象の既存12場面は、状況・問い・共通解説・全3案を読み合わせて画像と照合。
- 新規20体験・60場面・180案は職務と本文を確認し、4場面に画像を使用。
- 合計16点（AI生成写真4点、数値・位置を指定したSVG図12点）。画像の題材、代替文、文字切れ、図の数値を一覧で目視確認。写真は教材用のイメージ、図は実測・安全設計・実機設定を保証するものではありません。

[画像を一覧で見る](../../outputs/operations/sceneVisualAudit.html) ／ [全344件の点検データ](../../outputs/operations/sceneVisualAudit.json)

| 原稿 | 場面 | 画像の役割 | ファイル |
| --- | --- | --- | --- |
| chef-consistent-service | scene-2 | 盛り付けた一杯ごとの中身を比較する | [assets/soupServingComparison.webp](../../public/assets/soupServingComparison.webp) |
| pastry-baking-variation | scene-1 | 焼き色の差を可視化する | [assets/cookieBakingVariation.webp](../../public/assets/cookieBakingVariation.webp) |
| pastry-seasonal-fruit | scene-2 | 果物の大きさとフォークの関係を示す | [assets/peachCakeShape.webp](../../public/assets/peachCakeShape.webp) |
| fashion-designer-print-placement | scene-2 | 縫い目をまたぐ柄の意味を具体化する | [assets/garmentSeamPattern.webp](../../public/assets/garmentSeamPattern.webp) |
| architect-entry-storage | scene-2 | 扉の可動範囲と通路の重なりを示す | [assets/entryStorageDoor.svg](../../public/assets/entryStorageDoor.svg) |
| data-scientist-survey-scope | scene-2 | 本文の5件の数値と平均の関係を示す | [assets/waitingTimeRecords.svg](../../public/assets/waitingTimeRecords.svg) |
| logistics-picking-layout | scene-2 | 容量だけ違う商品と棚表示を具体化する | [assets/warehouseSimilarCases.svg](../../public/assets/warehouseSimilarCases.svg) |
| tourism-transit-connections | scene-1 | 時刻差と移動手続きの違いを示す | [assets/transitConnectionTime.svg](../../public/assets/transitConnectionTime.svg) |
| mechanical-designer-maintenance-cover | scene-2 | 製品外側の保守空間を示す | [assets/maintenanceCoverSpace.svg](../../public/assets/maintenanceCoverSpace.svg) |
| materials-research-recycled-resin | scene-2 | 平均とばらつきの違いを示す | [assets/materialResultSpread.svg](../../public/assets/materialResultSpread.svg) |
| video-director-scene-continuity | scene-2 | 出演者を基準にした位置の違いを示す | [assets/videoCupContinuity.svg](../../public/assets/videoCupContinuity.svg) |
| game-planner-checkpoint | scene-1 | 失敗後の再開までの流れを示す | [assets/gameRestartDistance.svg](../../public/assets/gameRestartDistance.svg) |
| supermarket-shelf-guide | scene-2 | 商品と値札の位置関係を示す | [assets/supermarketShelfLabels.svg](../../public/assets/supermarketShelfLabels.svg) |
| wind-maintenance-inspection | scene-2 | 専門的な部位名を位置と結ぶ | [assets/windTurbineParts.svg](../../public/assets/windTurbineParts.svg) |
| network-engineer-office-connection | scene-2 | 通信の区分を具体化する | [assets/networkAccessGroups.svg](../../public/assets/networkAccessGroups.svg) |
| building-cleaner-floor-plan | scene-2 | 清掃区画と利用者の動線を示す | [assets/cleaningSharedCorridor.svg](../../public/assets/cleaningSharedCorridor.svg) |

## 画像の使い分け

焼き色、具の量、果物の大きさ、柄のつながりは写真で示します。配置、動き、時間、データ、専門的な部位・区分は図で示します。聞き取りや引継ぎ等、文章だけで判断材料が足りる場面に装飾写真は付けません。画像なしは永久に不要という判断ではなく、高校生の試読で理解を確認します。

画像はpublic/assetsで管理し、原稿のimage.srcとaltから表示します。カードの4テーマ共通画像とは別です。画像と本文を同時に確認し、対象場面の確認記録と原稿ハッシュをそろえます。
