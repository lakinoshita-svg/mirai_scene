# batch-008 原稿案内

30職種・30体験・90シーン・270案の確認用下書きです。1体験は3シーン、各シーンは3案と共通解説・説明・良い点・懸念点を備えます。各シーンに内容固有の振り返り文があります。

[原稿一覧を読む](manuscript.html) ／ [制作・確認記録](REVIEW.md) ／ [題材とテーマ](review/coverage.md) ／ [根拠対照表](review/sourceEvidence.md) ／ [職種確認表](review/occupationChecks.md) ／ [270案の回答確認表](review/answerChecks.md) ／ [比較図](review/imageAssets.md)

## 確認する方へ

1. 原稿一覧をブラウザで開き、職業名から読みたい体験を選びます。比較図も原稿と一緒に読めます。
2. 状況・問い・共通解説と3案を読みます。選択肢の説明、良い点、懸念点が仕事の実際と合うか確かめてください。
3. 気になる箇所は「職業／シーン番号／A・B・C／該当文／理由／確認者」を制作担当へ伝えてください。JSONの操作は不要です。

全件 **editorial-draft**。二段階の自己確認を行った下書きであり、実務監修・高校生の試読・独立レビュー・公開承認は未実施です。

## 収録原稿

| 原稿 | 題材 | カテゴリー | 学びID |
| --- | --- | --- | --- |
| [医師（内科医）](physician-specialist-referral.json) | 次の診察へ、何をつなぐ？ | 医療 | medicine |
| [看護師](nurse-personal-care-support.json) | 「さっぱりしたい」を、無理のないケアへ。 | 医療 | nursing |
| [薬剤師](pharmacist-medicine-stock.json) | 薬を渡す前の、見えない準備。 | 医療 | pharmacy |
| [介護福祉士](care-worker-mealtime-environment.json) | 食べる時間を、その人の時間に。 | 福祉 | welfare |
| [医療事務](medical-clerk-claim-review.json) | 請求の数字を、診療の記録へたどる。 | 医療事務 | medical-administration |
| [材料研究者（高分子）](materials-research-film-requirements.json) | 薄くて丈夫、その両方を目指す。 | 研究 | materials |
| [機械設計技術者](mechanical-designer-maintenance-cover.json) | 直す時の手も、設計に入れる。 | 機械・製造 | mechanical |
| [自動車整備士](auto-mechanic-tire-wear.json) | タイヤの減り方に、何が見える？ | 自動車 | automotive |
| [食品メーカー営業](food-sales-restaurant-pack-size.json) | 一袋の値段から、一皿の提案へ。 | 営業 | business |
| [IT営業](it-sales-service-renewal.json) | 契約はある。でも使われている？ | 営業 | business・it |
| [不動産営業](real-estate-sales-viewing-details.json) | 間取り図の先に、暮らす姿を。 | 営業 | real-estate |
| [経理担当者](accountant-monthly-expense-analysis.json) | 今月の費用が多い、その中身は？ | 事務 | accounting |
| [人事担当者](hr-recruitment-job-description.json) | 「一緒に働きたい」を、伝わる募集へ。 | 事務 | business |
| [銀行窓口担当者](bank-teller-day-end-balance.json) | 窓口の一日を、数字で確かめる。 | 金融 | finance |
| [弁護士](lawyer-contract-delivery-terms.json) | 約束の「完成」を、同じ意味に。 | 法律 | law |
| [航空整備士](aircraft-mechanic-recurring-defect.json) | 繰り返す不具合から、次を考える。 | 航空 | aviation |
| [ファッションデザイナー](fashion-designer-uniform-material.json) | 服の表情と、毎日の扱いやすさ。 | 服飾 | fashion |
| [小学校教諭](primary-teacher-plant-observation.json) | 「大きくなった」を、観察の言葉へ。 | 教育 | education |
| [地方公務員（市区町村の行政事務）](municipal-officer-facility-use.json) | 公共の部屋を、使いやすい場所へ。 | 公務 | public-service |
| [スポーツインストラクター](sports-instructor-tennis-rally.json) | 続かないラリーを、練習の問いに。 | スポーツ | sports |
| [Webデザイナー](web-designer-empty-results.json) | 見つからない時にも、次の一歩。 | デザイン | design |
| [グラフィックデザイナー](designer-exhibition-map.json) | 地図を、行きたい場所への手がかりに。 | デザイン | design |
| [編集者](editor-book-project-scope.json) | 一冊に入れること、残しておくこと。 | 出版・メディア | media |
| [パティシエ](pastry-restaurant-dessert-service.json) | 最後の一皿を、食べる瞬間から。 | 食・調理 | pastry |
| [映像ディレクター](video-director-scene-continuity.json) | 別々に撮った映像を、一つの会話へ。 | 出版・メディア | video |
| [商品企画担当](product-developer-refill-notebook.json) | 使い終わった後から、商品を考える。 | 企画・運営 | business |
| [旅行プランナー](tourism-workshop-visit.json) | 工房を訪ねる旅を、双方に心地よく。 | 観光 | tourism |
| [美容師](beauty-shampoo-comfort.json) | 「大丈夫」の中にも、好みがある。 | 美容 | beauty |
| [データサイエンティスト](data-scientist-click-counts.json) | クリックが増えた。利用者も増えた？ | IT | it・business |
| [保育士](childcare-morning-separation.json) | 朝の「離れたくない」に、どう寄り添う？ | 保育 | childcare |

## 制作担当の確認

JSONが原稿の正本です。HTMLと読み手向け確認表はJSONと確認記録から生成します。

~~~powershell
npm run content:verify-review -- batch-008
npm run content:verify-drafts -- batch-008
npm run content:export-drafts -- batch-008
npm run content:inventory
~~~

## 連携と公開範囲

このバッチは既存の学びID 26種類、広告カテゴリー 23種類を使用します。カードの主テーマは既存の4種類です。原稿・画像と、導入先の学び／広告の共通設定を照合してください。学びIDや広告の定義がない環境へ原稿だけを置いても、すべての接続がそろうわけではありません。

batch-008は公開元とGitHub表示用設定の対象外です。公開元19件、GitHub表示用設定111件、原稿全体141件は別の集計です。進路ナビへの配置・承認状況をこの数から推測しません。

[担当別手順](../../docs/DELIVERY-AND-CONTENT.md) ／ [原稿・画像の差分配布](../../docs/CONTENT-DELIVERY.md) ／ [教材と学校検索の接続](../../LEARNING-LINKS.md)。固定導入版と配布ZIPはこのバッチの編集元ではありません。
