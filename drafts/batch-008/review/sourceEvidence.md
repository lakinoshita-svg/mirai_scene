# batch-008 根拠対照表

資料本文確認日：2026-11-18。自社原文は [company-career-material.txt](../../../docs/editorial/company-career-material.txt)。job tagは各職業の「どんな仕事？」本文と業務項目を確認しています。検索結果の紹介文だけを根拠にしていません。書籍の書名・版・原本ページは未提供のため記載しません。

自社資料で対応する職業概要を土台にし、具体的な業務を厚生労働省 job tagで補います。直接の自社項目がない職種は、その不足を明示します。以下の業務は職種の範囲の根拠であり、設問の各案の効果を実証した資料ではありません。

| 職業・原稿 | 自社資料との対応 | 本文を確認した一次資料 | 確認した業務 | 架空の設定・根拠の限界 |
| --- | --- | --- | --- | --- |
| [医師（内科医）](../physician-specialist-referral.json) | 直接対応：12 医師。診察・診断・治療の概要。 | [job tag「内科医」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/404) | 診察・検査・患者への説明と、診療所で対応が難しい場合の総合病院等への紹介。 | 紹介状の具体的構成、患者の不安、検査資料は架空。紹介適応・緊急度・検査値を判断させない。 |
| [看護師](../nurse-personal-care-support.json) | 直接対応：12 看護師。療養上の世話と診療の補助。 | [job tag「看護師」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/156) | 患者の観察、清潔の保持、食事・休息等の療養支援、患者・家族との対話と医療チーム連携。 | 清潔ケアの希望と病棟の予定は架空。体調や制限を確認済みとし、介助技術の実践指示はしない。 |
| [薬剤師](../pharmacist-medicine-stock.json) | 直接対応：12 薬剤師。調剤、服薬指導、医薬品管理。 | [job tag「薬剤師」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/158) | 薬の作用等を確認する調剤・指導に加え、病院では医薬品の在庫を管理し記録する。 | 製造番号別の受入、発注相談、保管記録の空白は架空。保留はこの病院の手順であり全国一律の処置とはしない。 |
| [介護福祉士](../care-worker-mealtime-environment.json) | 直接対応：14 介護福祉士。日常生活の援助。job tagの施設介護員は資格保有者に限定されない。 | [job tag「施設介護員」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/134) | 食事・入浴・移動等の日常生活の援助、自立を支える関わり、記録と多職種連携。 | 食器配置と静かな席の希望は架空。食形態・嚥下の判断は出題せず支援計画内に限定。 |
| [医療事務](../medical-clerk-claim-review.json) | 直接対応：13 医療事務／医療秘書のうち受付・会計・請求の部分。秘書業務とは分ける。 | [job tag「医療事務」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/443) | 診療記録からのレセプト作成、点検、提出と、返戻への対応。 | 同日の同名検査、返戻理由、院内の確認手順は架空。算定条件を創作しない。 |
| [材料研究者（高分子）](../materials-research-film-requirements.json) | 該当職種なし：11 スポーツ用品研究者は用途の限られた関連職であり、高分子研究全般の根拠にしない。 | [job tag「高分子化学技術者」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/308) | 高分子材料の性質を調べ、市場のニーズを踏まえて材料や製品化技術を研究・開発する。 | 包装フィルムの要求と試験結果は架空。試験規格・目標値・環境効果を断定しない。 |
| [機械設計技術者](../mechanical-designer-maintenance-cover.json) | 該当職種なし：4の建築・CAD関連項目を機械設計の職務の代用にしない。 | [job tag「機械設計技術者」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/262) | 要望・仕様の確認、設計・試作・検証、図面作成と製造・組立・据付に関するフィードバック。 | カバー、壁との距離、工具の干渉は架空。保護機能と停止後の安全措置が共通条件。 |
| [自動車整備士](../auto-mechanic-tire-wear.json) | 直接対応：2 自動車整備士。点検・整備・修理。 | [job tag「自動車整備士」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/197) | 定期点検で摩耗や不具合を調べ、必要な整備を行い、状態や対応を利用者へ説明する。 | タイヤ摩耗の事例と見積もりは架空。交換基準、走行可否、原因の断定はしない。 |
| [食品メーカー営業](../food-sales-restaurant-pack-size.json) | 該当職種なし：9 マーチャンダイザーは関連職。メーカー営業の根拠はjob tagで確認。 | [job tag「食品営業（食品メーカー）」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/527) | 飲食店等に業務用食品を提案し、見積もり、試食や調理の確認、取引先の支援を行う。 | ソースの袋サイズ・取引条件・注文見込みは架空。保存条件は製品情報に従う。 |
| [IT営業](../it-sales-service-renewal.json) | 該当職種なし：1 システムエンジニアは協働相手であり営業と開発を区別する。 | [job tag「コンサルティング営業（IT）」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/452) | 顧客の業務課題を聞き、SE等と提案・見積もりを行い、導入後の説明や支援にも関わる。 | 文書共有の利用記録・契約内容は架空。許可された集計を使い、技術設定は技術担当と確認。 |
| [不動産営業](../real-estate-sales-viewing-details.json) | 該当職種なし：建築やインテリアの原文で不動産営業の職務を代用しない。 | [job tag「住宅・不動産営業」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/59) | 住まいを探す希望を聞き、物件の機能や環境の説明、現地案内、取引の手続きを支える。 | 机の採寸と昼夜の環境は架空。搬入保証や騒音の断定はせず、法定説明の役割を区別する。 |
| [経理担当者](../accountant-monthly-expense-analysis.json) | 直接対応：7 経理担当者。取引の記録・会計処理・決算。 | [job tag「経理事務」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/430) | 入出金・取引を記録し、月次等の資料や予算実績の管理資料をつくる。 | 開設費用と月次の増減は架空。社内分析用の内訳であり税法上の費用分類を提示しない。 |
| [人事担当者](../hr-recruitment-job-description.json) | 該当職種なし：7の経理・秘書等を人事業務全般の根拠にしない。 | [job tag「人事事務」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/432) | 人材の募集・採用、配置、教育訓練や労務に関する事務を担う。 | 受注事務部門の求人案と質問は架空。求人の具体的法定条件の解説は行わない。 |
| [銀行窓口担当者](../bank-teller-day-end-balance.json) | 該当職種なし：7の簿記・会計を銀行窓口の固有業務の根拠にしない。 | [job tag「銀行等窓口事務」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/438) | 預金や送金等の受付のほか、営業終了時に現金を確認し、その日の取引高と照合する。 | 差額・同額取引・窓口間移動は架空。報告と所定手順を前提とし内部の詳細手法は示さない。 |
| [弁護士](../lawyer-contract-delivery-terms.json) | 直接対応：7 弁護士。法律相談・交渉・裁判を通じた支援。 | [job tag「弁護士」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/89) | 依頼者の利益を守るため、法律相談、交渉、紛争の解決や予防に取り組む。 | 映像の制作契約と期間の提案は架空。法的な有効性、支払義務、修正回数の標準を断定しない。 |
| [航空整備士](../aircraft-mechanic-recurring-defect.json) | 直接対応：3 航空整備士。航空機や装備の点検・整備。 | [job tag「航空整備士」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/206) | 所定の手順による点検や部品交換に加え、使用する立場からメーカーへ改善を提案する。 | 反復する客室装備の不具合と記録集計は架空。運航可否や手順の承認は所定の役割に分ける。 |
| [ファッションデザイナー](../fashion-designer-uniform-material.json) | 直接対応：9 ファッションデザイナー。衣服の形・素材・色の設計。 | [job tag「ファッションデザイナー」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/340) | 対象やコンセプトに沿って素材・色・形を検討し、試作・試着と製作側との調整を行う。 | 書店の制服と手入れ試験は架空。特定生地の性能や洗濯表示の基準は断定しない。 |
| [小学校教諭](../primary-teacher-plant-observation.json) | 直接対応：17 小学校教諭。各教科の授業と児童の生活・成長の支援。 | [job tag「小学校教員」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/179) | 教科の授業を計画し教材を準備して、児童の学習状況に応じた指導を行う。 | 植物の観察記録と児童の発言は架空。学年固有の到達基準や植物の生育原因は断定しない。 |
| [地方公務員（市区町村の行政事務）](../municipal-officer-facility-use.json) | 直接対応：18 国家公務員／地方公務員のうち地方自治体の行政サービス。 | [job tag「地方公務員（行政事務）」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/139) | 自治体施策の企画・調査・予算等の事務、施設運営、住民相談に対応する。 | 会議室の予約と取消枠案内は架空の自治体設定。職員個人が制度や予算を決定しない。 |
| [スポーツインストラクター](../sports-instructor-tennis-rally.json) | 直接対応：11 スポーツインストラクター。施設等での実技指導。 | [job tag「スポーツインストラクター」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/120) | 目的・技能・身体能力に合わせて練習メニューを考え、安全に配慮して技術を指導する。 | テニスの参加者とラリーの変化は架空。特定練習の普遍的効果や安全な負荷の値は示さない。 |
| [Webデザイナー](../web-designer-empty-results.json) | 直接対応：6 Webデザイナー。Webのデザインと情報表現。 | [job tag「Webデザイナー（Web制作会社）」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/326) | サイトの目的を確認し、機能やレイアウトを設計・制作し、使いやすさを確かめる。実装は技術者と協働する。 | 講座検索、0件の状態、A/Bの画面は架空。検索処理は正しく動く共通条件。 |
| [グラフィックデザイナー](../designer-exhibition-map.json) | 直接対応：6 グラフィックデザイナー。文字・図等による視覚的な伝達。 | [job tag「グラフィックデザイナー」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/334) | 依頼の目的に応じた構成・ラフを考え、平面の視覚表現を制作して関係者と確認する。 | 会場・コーナーの位置と推奨順は架空。図は比較用で、実施設計・避難図・縮尺図の代用ではない。 |
| [編集者](../editor-book-project-scope.json) | 直接対応：6 編集者。企画、原稿整理、制作の進行。 | [job tag「図書編集者」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/210) | 読者の需要から図書のテーマ・内容を企画し、著者と打合せ、原稿や構成を整理する。 | 96ページの植物入門書と読者の反応は架空。栽培法や販売予測の実証を示さない。 |
| [パティシエ](../pastry-restaurant-dessert-service.json) | 直接対応：10 パティシエ／和菓子職人／パン職人のうち洋菓子製造。各職業を同一視しない。 | [job tag「洋菓子製造、パティシエ」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/3) | 洋菓子を製造し、レストランではデザートの盛り付けや提供も行う。 | ケーキ・アイス・ソースの試作と四皿注文は架空。具体的な保管温度や安全な待ち時間は示さない。 |
| [映像ディレクター](../video-director-scene-continuity.json) | 直接対応：5 映像・CMディレクター。企画・演出と撮影・編集スタッフとの協働。 | [job tag「放送ディレクター」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/217) | 放送ディレクターの構成・台本・演出、撮影時の指示や確認、編集指示と最終確認を参照。 | 短い紹介映像は架空。放送番組の体制を映像制作全体へ一律に転用せず、小規模チームの役割分担を明示。 |
| [商品企画担当](../product-developer-refill-notebook.json) | 関連のみ：9 マーチャンダイザー、11 スポーツ用品研究者。商品企画全般の直接資料ではない。 | [job tag「商品企画開発（チェーンストア）」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/461) | チェーンストアで消費者ニーズを調べ、自社商品の企画・生産・販売を検討し、販売実験を行う。 | 交換式ノートの商品案と試用計画は架空。供給期間、寿命、環境優位を保証しない。 |
| [旅行プランナー](../tourism-workshop-visit.json) | 該当職種なし：旅行会社での手配業務はjob tagで補う。 | [job tag「旅行会社カウンター係」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/109) | 旅行の希望を聞き、企画商品や希望に沿った旅を案内・手配し、出発前に利用方法や行程を説明する。 | 工房の日時・撮影ルール・行程は架空。現地の制作を指導する役でなく旅行会社の手配役。 |
| [美容師](../beauty-shampoo-comfort.json) | 直接対応：8 美容師。希望や状態を踏まえた美容施術。 | [job tag「美容師」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/116) | 髪や頭皮の状態と顧客の希望を確認し、シャンプー等の施術を行い、顧客記録を活用する。 | 加減や姿勢の好みと店の記録は架空。疾患診断・治療を行う描写はない。 |
| [データサイエンティスト](../data-scientist-click-counts.json) | 該当職種なし：1の情報システム関連職をデータ分析職の直接資料にはしない。 | [job tag「データサイエンティスト」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/323) | 事業上の目的とデータの背景を確かめ、分析・検証を行い、業務改善へ結果をつなげる。 | 動画サイトの操作記録と集計結果は架空。訪問を実人数と呼ばず、個人を特定する手法は示さない。 |
| [保育士](../childcare-morning-separation.json) | 直接対応：17 保育士。子どもの生活・発達を支え、保護者と連携する。 | [job tag「保育士」](https://shigoto.mhlw.go.jp/User/Occupation/Detail/131) | 健康と安全を確かめ、情緒の安定を基盤に個々の状態や興味に合う保育環境をつくり、保護者と情報を共有する。 | 3歳児の朝と発言は架空。年齢の標準行動、愛着や家庭事情を一場面から診断しない。 |

## 編集判断との区別

人物の発言、人数、日程、架空の企業・病院・自治体の手順、試作品や画面案、集計結果は教材の設定です。医療上の処置、具体的な法的結論、航空機の運航可否、食品や運動の安全基準をこの教材から実行する構成にはしていません。

90シーンの職務・問いの対応と270案の成立条件は [職種確認表](occupationChecks.md) と [回答確認表](answerChecks.md) に個別記載しています。資料が説明する業務の中で、どんな視点に興味を持てるかを考える体験です。資料確認を実務経験者の監修や公開判断とは呼びません。
