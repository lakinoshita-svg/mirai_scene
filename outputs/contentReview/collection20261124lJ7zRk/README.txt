ミライシーン　全344体験の原稿確認用
2026年11月24日

■ 原稿を読む
ZIPをすべて展開して startHere.html を開きます。職業名・分野・題名で原稿を探せます。閲覧にはブラウザーを使います。
各体験には3場面があります。場面ごとに3案を比較し、期待できる点と気を付ける点を確認します。画像はクリックで拡大できます。
対象は公開用原稿19件・追加原稿325件、84職種・41カテゴリーです。全1,032シーンと3,096選択肢を含みます。

■ 内容を確認する
source/outputs/operations/finalReview.html　体験ごとの参照資料と、3場面それぞれの確認理由。
source/outputs/operations/publicManuscript.html　公開用19件を読みやすく並べた資料。
source/drafts/各batch/manuscript.html　追加原稿の本文、選択肢、共通解説、振り返り。
source/drafts/各batch/review/answerChecks.md　個々の回答と成立条件の確認記録。
source/outputs/operations/contentInventory.html　職種・カテゴリー別の本数と運営状況。
source/outputs/operations/運用マニュアル.html　制作と受け渡しの手順。
確認依頼には、職業名・体験の題名・シーン番号・選択肢と、気になった文章・理由を添えてください。

■ 制作に使う
制作の元データは source/ です。公開用原稿は src/content/careers/、追加原稿は drafts/各batch/ 直下のJSONにあります。review/ は確認記録です。
contentScope.json は各原稿の所在・照合用の値と、画像を使う場面の一覧です。原稿を編集したときは職域と各案を読み合わせ、記録と原稿一覧をそろえます。
環境はNode.js 22.12以上、pnpm 10.32.1です。source/ で pnpm install --frozen-lockfile を実行します。
原稿確認の例は npm run content:verify-review -- batch-015、原稿一覧の生成は npm run content:export-drafts -- batch-015 です。
npm run build の対象は公開用19件です。全件の画面を確認する場合は、手元の確認用コピーの config/preview.json で batch-001 から batch-015 を選び、npm run build:preview を実行します。

■ 受け渡しと掲載
このZIPの用途は制作・原稿確認です。進路ナビでの掲載には公開対象の承認と、進路ナビ用の生成・取り込み工程があります。source/docs/DELIVERY-AND-CONTENT.md を参照してください。
職業資料との照合と本文の精読はCodexが行っています。実務家による監修、高校生による試読、公開承認は別工程です。
ZIPと同じフォルダーの manifest.json に、全収録ファイルとZIP本体のSHA-256を記録しています。
