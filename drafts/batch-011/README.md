# batch-011 原稿案内

未収録だった24職種の24体験・72シーン・216案です。全件は内容確認用の下書き（editorial-draft）です。

[原稿一覧](manuscript.html) ／ [確認範囲](REVIEW.md) ／ [配分](review/coverage.md) ／ [根拠対照表](review/sourceEvidence.md) ／ [職種確認](review/occupationChecks.md) ／ [回答確認](review/answerChecks.md)

## 確認する方へ

1. 原稿一覧を開き、職業と題材を選びます。
2. 状況・問い・共通解説と、各案の説明・良い点・懸念点を読みます。
3. 気になる箇所を「職業／シーン番号／選択肢／該当文／理由／確認者」で制作担当へ伝えます。JSONの操作は不要です。

二巡の自己確認と実務者による確認は別です。公開判断は内容確認の後に行います。

## 収録原稿

| 職業 | 題材 | カテゴリー | 学びID |
| --- | --- | --- | --- |
| [理学療法士](physical-therapist-home-route.json) | 「歩けた」を、家での一歩につなげる。 | 医療 | physical-therapy |
| [作業療法士](occupational-therapist-morning-task.json) | いつもの朝を、自分のやり方で。 | 医療 | occupational-therapy |
| [臨床検査技師](clinical-technologist-sample-record.json) | 検査の数字を、確かな情報に。 | 医療 | clinical-testing |
| [診療放射線技師](radiographer-examination-guidance.json) | 検査への不安を、話せる言葉に。 | 医療 | radiology |
| [歯科衛生士](dental-hygienist-daily-care.json) | 歯みがきの話を、毎日の暮らしへ。 | 医療 | dental-hygiene |
| [公認心理師（医療福祉分野）](psychologist-consultation-words.json) | 「うまく話せない」を、そのまま聞く。 | 心理 | psychology |
| [社会福祉士（医療ソーシャルワーカー）](social-worker-discharge-life.json) | 退院の先にある、暮らしの相談。 | 福祉 | social-work |
| [管理栄養士](dietitian-lunch-routine.json) | 食事の工夫を、続けられる毎日へ。 | 栄養 | nutrition |
| [食品開発技術者](food-developer-soup-texture.json) | 試作のおいしさを、製造につなぐ。 | 研究 | food-science |
| [バイオテクノロジー技術者](biotechnology-research-comparison.json) | 小さな違いから、生物の働きを探る。 | 研究 | biotechnology |
| [土木設計技術者](civil-engineer-pedestrian-route.json) | 歩く人の毎日を、道の計画に。 | 土木・測量 | civil-engineering |
| [測量士](surveyor-observation-points.json) | 見える位置から、土地の形を測る。 | 土木・測量 | civil-engineering |
| [電気工事士](electrician-shop-installation.json) | 使いたい場所に、電気を届ける準備。 | 電気・設備 | electrical |
| [ホテルフロント](hotel-front-stay-request.json) | 到着した人の、これからの時間を支える。 | 観光 | hotel |
| [衣料品販売員](apparel-sales-jacket-choice.json) | 似合うを決める前に、着たいを聞く。 | 販売・接客 | fashion-retail |
| [電車運転士](train-driver-duty-record.json) | いつもの路線を、今日の条件で確かめる。 | 交通・運輸 | transport |
| [路線バス運転士](bus-driver-passenger-guidance.json) | 行き先の不安を、短い案内でほどく。 | 交通・運輸 | transport |
| [空港グランドスタッフ](airport-staff-gate-information.json) | 搭乗までの道のりを、迷わず進める案内に。 | 航空 | airline |
| [警察官（都道府県警察）](police-officer-school-route.json) | 通学路の「気になる」を、安全の相談へ。 | 公務 | public-safety |
| [消防官](fire-officer-prevention-inspection.json) | 火事を防ぐために、普段の建物を見る。 | 公務 | public-safety |
| [獣医師](veterinarian-pet-history.json) | 言葉を話さない相手の、変化をたどる。 | 動物 | veterinary |
| [愛玩動物看護師](veterinary-nurse-hospital-care.json) | 小さな様子を、ケアにつなぐ。 | 動物 | veterinary-nursing |
| [通訳者](interpreter-meeting-preparation.json) | 二つの言葉の間で、意味をつなぐ。 | 語学・国際 | languages |
| [翻訳者](translator-guide-meaning.json) | 読んだ人が迷わない、一文をつくる。 | 語学・国際 | languages |

## 制作担当

~~~text
npm run content:verify-review -- batch-011
npm run content:verify-drafts -- batch-011
npm run content:export-drafts -- batch-011
npm run content:inventory
~~~

取り込みには[配布手順](../../docs/CONTENT-DELIVERY.md)と[学びの接続設定](../../LEARNING-LINKS.md)を使用します。20件の学び定義・7カテゴリーの広告枠・教材への戻りリンク設定と、3点のシーン画像が必要です。広告枠の空配列は掲載なしです。
