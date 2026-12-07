ミライシーン：全344件の制作・確認データ

種類：原稿確認・制作データの受け渡し用
基準日：2026年11月20日
原稿：344体験・1,032シーン・3,096選択肢（公開元19件、下書き325件）
職種：84／カテゴリー：41

■ 最初に開くもの
ZIPをすべて展開し、startHere.htmlをブラウザーで開いてください。
原稿を読むだけならAstroのインストールは不要です。
原稿一覧の写真・図もフォルダー構成を保つと表示されます。

■ 直近の制作対象
batch-012：スーパー売場、レジ、コンビニ、書店、カフェの5件。
batch-013：林業作業、林業技術、沿岸漁業、養殖、環境分析の5件。
batch-014：太陽光・風力保守、ネットワーク、セキュリティ監視、システム運用の5件。
batch-015：トラック、タクシー、宅配、ビル清掃、ごみ収集の5件。
以上20件と、画像を参照する既存12件をcontentScope.jsonで特定できます。
この範囲のシーン画像は16点（写真4点・図12点）です。
全原稿の参照画像、共通カード・ロゴ・FV素材も含みます。

■ 内容を確認する方へ
source/drafts/各batch/manuscript.html：職種、3場面、全回答、解説、出典。
source/drafts/各batch/REVIEW.md：確認方法と未確認事項。
source/outputs/operations/contentInventory.html：全344件の内訳。
source/outputs/operations/sceneVisualAudit.html：16点の画像と使用場面。
指摘は「職種／シーン番号／選択肢／該当文／理由／確認者」で制作担当へ伝えます。
HTMLへの書き込みがJSONへ自動反映される機能はありません。

■ 制作・取り込み担当の方へ
source/が制作プロジェクトの構成です。JSON、画像、Astroの共通コード、連携設定、検証処理、手順を収録しています。
編集する原稿はsource/drafts/各batch/直下のJSONです。review内のJSONは確認記録です。
同じslugの原稿・画像を取り込む場合は、相手側の内容と確認記録を照合します。
既存12件の画像だけを置いても参照は増えません。対象原稿と画像を一緒に扱います。
学校・教材の定義、広告カテゴリー、検索の呼び名、画像の拡大はcontentScope.jsonのsharedFilesで確認できます。
導入先に共通コードや設定の違いがあるため、本ZIPをコンテンツだけの自動差分ZIPとして適用しません。

Node.js 22.12以上とpnpm 10.32.1を用意し、source/でpnpm install --frozen-lockfileを実行すると制作環境を準備できます。
原稿確認：npm run content:verify-review -- batch-012
個別バッチの画面生成：npm run content:verify-drafts -- batch-012
通常のnpm run buildは公開元19件が対象です。
config/preview.jsonの確認サイト設定は111件で、ZIPにある全344件とは区別します。
全件のプレビューを作る場合は、手元の確認用コピーでconfig/preview.jsonのbatchesをbatch-001〜batch-015に指定してnpm run build:previewを実行します。
tmp/previewBuild.jsonに示された出力を確認します。この操作自体は公開しません。

■ 進路ナビへの導入
これはサーバーへそのまま配置する導入用ZIPではありません。
公開対象と共通コード・設定を導入担当が確認し、HTML・JS等を生成して渡します。
公開用一式と差分の条件はsource/docs/DELIVERY-AND-CONTENT.mdとCONTENT-DELIVERY.mdを参照してください。
固定導入ZIP、依存パッケージ、.env、Gitの履歴、作業用コピー、生成済み公開サイトは収録しません。
設定に記載された固定配布版や配置済み版は別途保管する資料です。

■ 確認の範囲
原稿と確認記録の一致、全344件の画面生成と画像の参照、67項目のテスト、型チェックを確認しています。
内容は二巡の自己確認で、実務経験者の監修・高校生の試読・公開承認とは別です。
PC/SPでのクリック操作確認は、確認用ブラウザーの起動不具合で未完了です。
画像の検査はsource/outputs/operations/imageDelivery.jsonとimagePageChecks.jsonを参照してください。写真はWebP、図解はSVGを基本にします。配信画像は1点400KiBを上限とし、制作・確認ZIP全体を閲覧ページが読み込む構成ではありません。運用基準はsource/docs/IMAGE-DELIVERY.mdです。

■ ZIPの照合
ZIPと隣のmanifest.jsonを一緒に渡してください。
manifest.jsonにはZIPと全ファイルのSHA-256があり、contentManifest.jsonはZIP内の収録対象を示します。
配布ファイルの一致を確認する情報で、公開承認や電子署名ではありません。
