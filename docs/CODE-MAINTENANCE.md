# 命名・コード管理ガイド

チャットを読まずに編集箇所と影響範囲を判断するためのガイド。

## 命名規則

- 内部のファイル名・変数・関数はlowerCamelCaseを基本にする。例：`cardThemes.ts`、`schoolAds.json`、`buildShinronavi.mjs`。
- Astroのファイル名は`careerCard.astro`、import時の識別子は`CareerCard`とする。型名・クラス名・コンポーネント識別子はPascalCaseで区別する。
- ファイル名は用途を表す。`trimmed`、`new`、`final2`などの作業段階を現行ファイル名にしない。配布物は版ごとに管理する。
- ファイル名・クラス名・関数名に `edit`、`updated` などの作業経緯を含めない。名称は対象と役割を表す。外部連携先の既定パスは連携契約として保持する。
- CSSの既存クラス・ID・data属性はHTMLとJavaScriptの接続契約。機械的に一括変更しない。新しい内部名はキャメルケースにし、既存名を変える場合はセレクターも同時に修正する。
- `astro.config.mjs`、`content.config.ts`、`[slug].astro`などの指定名、環境変数、npmコマンドは維持する。
- 公開URL、職業slug、教材slug、分野ID、学校検索の`fld[]`、保存済みの地域選択キーは互換性のため維持する。職業JSONのファイル名はslugと一致させるためハイフンを含んでよい。
- 進路ナビのPHPクラス名・ホスト由来のメソッド／プロパティ・rewrite設定は本体の規約を優先する。教材の既存コードや固定配布版も機械的に改名しない。

## 編集する場所

| 内容 | 編集元 |
| --- | --- |
| 画面部品 | `src/components/` |
| 操作の矢印 | `src/lib/actionArrows.mjs`、`src/components/actionArrow.astro` |
| シーン・完了画面の読み返しボタン | `src/components/sceneBackButton.astro` |
| 全ページの骨組み・CSSの読み込み順 | `src/layouts/siteLayout.astro` |
| 基本の見た目 | `src/styles/baseStyles.css` |
| ブランドの配色・装飾 | `src/styles/brandStyles.css` |
| 選択状態・非表示・キーボード操作 | `src/styles/interactionStyles.css` |
| 共通幅・余白 | `src/styles/layoutStyles.css` |
| TOP固有の一覧・教材エリア | `src/styles/homeStyles.css` |
| FVの説明・画像・配置 | `src/components/hero.astro` |
| ロゴ | [共通ロゴの管理](BRAND-ASSETS.md) |
| 分野・教材・学校検索の対応表 | `src/data/learningLinks.json` |
| カテゴリー共通広告・地域 | `src/data/schoolAds.json`、`adRegions.json` |
| 共通の判定・URL生成 | `src/lib/` |
| ブラウザ内の操作 | `src/scripts/` |
| ビルド・検証・Excel出力 | `scripts/` |
| 進路ナビ組み込み | `integrations/shinronavi/templates/` |
| 色・角丸・影・状態の統一 | [デザインシステム](DESIGN-SYSTEM.md) |

CSSは基本→ブランド→操作状態→共通配置→ロゴの順で読み込む。既存CSSには上書き関係がある。同じセレクターがあるだけで重複と判断して削除しない。部品固有のスタイルは各Astro内にもある。

生成済みHTML、`dist/`、`integrations/shinronavi/output/`、過去のExcelは編集元ではない。ルートにあるWeb公開用HTMLもビルド成果物。修正はsrc・scripts・templatesへ行い、必要な配布物を再生成する。固定ZIPは上書きしない。

## 保守の共通ルール

- 似た機能は既存のコンポーネント・ライブラリ・スクリプトへ集約する。ページ固有の差はデータまたはページルート内の設定で表現する。
- UIの色、角丸、影、操作状態は [デザインシステム](DESIGN-SYSTEM.md) に従う。色コードや状態スタイルを画面へ直接追加しない。
- CSSの読み込み順とHTML・JavaScript間のクラス、ID、`data-*` 属性を接続契約として扱う。変更時は参照先を同時に確認する。
- 内部名はlowerCamelCaseを基本にし、公開URL・データID・外部連携仕様は互換性を確認せずに変えない。
- 編集対象の場所は [ファイル案内](internalFileRenames.md) を参照する。
- 内容の正確さ、編集レビュー、実務経験者の確認、公開判断は別の確認事項として記録する。

## 確認手順

`npm run content:verify`で原稿構造・型・ビルド・既存テスト・教材連携データを確認する。導入用は`npm run build:shinronavi`で別ディレクトリへ生成する。`npm run release:verify-initial`で固定ZIPが保存時のままであることを確認する。

大文字・小文字だけの改名はWindowsでは見落としやすい。Gitへ登録する際は正しいファイル名が記録されていることを確認する。導入先では同一版のファイルを使用し、配置対象をmanifestの一覧と照合する。

GitHub Pages用の生成物を更新するときは、HTMLが参照する`_astro/`のファイル名とGitに登録された名前を、大文字・小文字まで一致させる。Windowsと公開先では大文字・小文字の扱いが異なる場合があるため、生成物の参照と実ファイルの両方を確認する。生成済みHTMLの参照だけを手で書き換えず、ビルド結果を正本にする。

GitHub確認サイトの配信は `publish.ps1` が担当する。`config/preview.json` を使う確認用ビルドを必ず実行し、成功した出力だけを配置する。`-PrepareOnly` は配置までで終了し、Gitを操作しない。通常の `dist/` は導入用の原稿だけを含むため、確認サイトの配信元には使わない。pushの成功とGitHub Pagesの配信完了は別に確認する。

一覧JSON・追加カードのHTTP取得はキャッシュを再検証する。同じURLの原稿を配信しても、ブラウザーに残る件数や文章だけを無条件で再利用しない。ページ内のカードは既存のメモリキャッシュを共有し、同じ表示中の検索・追加表示で重複取得を避ける。

## 資料の記述

現行の目的・仕様・手順・未設定項目を直接説明する。経緯や過去との比較は説明資料に含めない。版番号・配布物のハッシュ・確認者・確認範囲は照合情報として保持する。

マニュアルの編集元は `docs/operationsManual.html`、配布設定は `config/delivery.json`。`npm run manual:build` で閲覧用HTMLを生成する。`npm run build:shinronavi` は同じ生成処理を含む。ZIPは `npm run release:package` で全ファイルの照合まで行う。

マニュアル生成処理は `scripts/lib/operationsManual.mjs` の `buildOperationsManual(root)` に集約する。CLIと導入ビルドは関数を明示的に呼び出し、戻り値の出力先を利用する。モジュールの読み込みだけではファイルを生成しない。型チェックは編集元を対象とし、配布物・閲覧用出力は除外する。

## 運営の照合

制作・配布の手順は [制作・配布運用](OPERATIONS.md)。入力ファイルの照合は sourceSnapshot.mjs、一覧復帰先の検証は catalogNavigation.mjs、計測の接続は analytics.ts に集約する。生成物を直接編集せず、承認者・公開日・担当者をAIで補完しない。

差分配布の判定・配置は `integrations/shinronavi/templates/contentDelivery.mjs` に集約する。`scripts/buildContentDelivery.mjs` が計画を生成し、`installContent.mjs` が同じ判定を再確認して配置する。共通実装の互換性は `scripts/lib/sourceSnapshot.mjs` の `runtimeHash` で判断する。詳細は [差分配布手順](CONTENT-DELIVERY.md)。

## 下書きの確認・受け渡し

| 役割 | 管理場所 |
|---|---|
| バッチID・原稿の読み込み・件数集計 | `scripts/lib/draftBatch.mjs` |
| 二段階・回答別の記録と原稿ハッシュの照合 | `scripts/lib/editorialReview.mjs` |
| 原稿一覧HTML・読み手用の確認表 | `scripts/lib/draftReviewDocuments.mjs` |
| 運営一覧・体験数と職種数の集計・確認資料の照合 | `scripts/lib/contentInventory.mjs` |
| 原稿一覧の見た目 | `scripts/templates/draftManuscript.css` |
| 確認用HTML・ZIPで使う画像の照合 | `scripts/lib/draftAssets.mjs` |
| 確認用ZIPの対象・案内・manifest | `scripts/lib/contentReviewPackage.mjs` |
| ZIP作成と展開内容のハッシュ照合 | `scripts/lib/contentReviewArchive.ps1` |

運営一覧は `collectContentInventory()` で読み取り・集計、`renderContentInventory()` で表示、`buildContentInventory()` で書き出す。公開元・下書きの読込は `loadManuscriptDirectory()`、確認資料の生成内容は `renderDraftDocuments()` を共有し、集計側で別の原稿解釈や確認表を作らない。同じslugは体験総数に重複計上せず、重複ファイル自体は要確認として表示する。

CLIは `verifyEditorialReview.mjs`・`exportDraftManuscript.mjs`・`packageDrafts.mjs`。CLIの読み込みだけでファイルを生成せず、検証・生成はライブラリの明示的な関数で実行する。原稿JSONと `review/occupationChecks.json` を編集元とし、HTML・Markdownの確認表・ZIPはコマンドで生成する。`REVIEW.md` の資料と確認範囲は編集者が記録する。
