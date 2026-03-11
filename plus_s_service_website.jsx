export default function PlusSServiceWebsite() {
  const categories = [
    {
      id: "finance",
      title: "経営・資金繰りサポート",
      subtitle: "銀行口座開設から融資・事業計画まで、起業初期に必要な実務をまとめて支援",
      items: [
        { name: "銀行口座開設", platinum: "無料", basic: "無料", desc: "法人向け口座開設をサポート。新設法人やバーチャルオフィス利用でも進めやすいよう案内。" },
        { name: "借入・融資相談", platinum: "無料", basic: "30,000円／回", desc: "融資のポイント整理、必要書類の考え方、準備の進め方をサポート。" },
        { name: "事業計画書", platinum: "無料（簡易）", basic: "30,000円", desc: "エクセルを使った事業計画書の作り方をわかりやすく説明。" },
        { name: "議事録・契約書など", platinum: "無料", basic: "5,000円／回", desc: "各種ひな形の提供と、使い方のポイントを案内。" },
        { name: "決算診断", platinum: "無料", basic: "10,000円", desc: "2年分の決算書をもとに経営診断レポートを作成。" },
        { name: "役員報酬シミュレーション", platinum: "無料", basic: "10,000円", desc: "役員報酬をいくらにすると手取りが増えやすいか試算。" },
      ],
    },
    {
      id: "system",
      title: "システム関連サポート",
      subtitle: "会計・給与・請求・電子納税まで、バックオフィスを最短で整えるための支援",
      items: [
        { name: "会計ソフト導入", platinum: "無料", basic: "30,000円", desc: "会計ソフトの選び方、初期設定、基本操作をサポート。" },
        { name: "給与ソフト導入", platinum: "無料", basic: "30,000円", desc: "給与ソフトの設定や操作、社会保険まわりの初歩を整理。" },
        { name: "請求書ソフト導入", platinum: "無料", basic: "10,000円", desc: "請求書作成ソフトの設定と運用の流れをサポート。" },
        { name: "AI活用", platinum: "無料", basic: "10,000円／1時間", desc: "業務効率化、ブログ作成、動画活用などの実践サポート。" },
        { name: "電子納税", platinum: "無料", basic: "5,000円／回", desc: "e-Tax・eLTAXを画面共有しながら操作説明。" },
      ],
    },
    {
      id: "tax",
      title: "節税や制度設計",
      subtitle: "制度を知るだけで終わらせず、実際に使える形に落とし込む支援",
      items: [
        { name: "旅費日当", platinum: "無料", basic: "30,000円", desc: "出張がある会社向けに日当制度を整え、節税につなげる支援。" },
        { name: "社宅制度設計", platinum: "無料", basic: "30,000円", desc: "自宅を社宅扱いにする制度設計の考え方を案内。" },
        { name: "経営セーフティ共済・小規模企業共済", platinum: "無料", basic: "3,000円", desc: "会社・個人の節税で活用しやすい共済制度をわかりやすく比較。" },
        { name: "iDeCo・DC・はぐくみ年金", platinum: "無料", basic: "5,000円", desc: "老後資金づくりと節税を両立しやすい制度の違いを説明。" },
        { name: "生命保険", platinum: "無料", basic: "無料", desc: "法人保険の考え方を整理し、比較検討しやすいようサポート。" },
        { name: "ふるさと納税・NISAなど", platinum: "無料", basic: "5,000円／回", desc: "個人の所得税・住民税まわりの基本的な節税策を案内。" },
      ],
    },
    {
      id: "risk",
      title: "リスク対策",
      subtitle: "税務リスクや判断ミスを減らすための予防型サポート",
      items: [
        { name: "税務調査対策チェック", platinum: "無料", basic: "30,000円", desc: "税務調査に備えるための事前チェックや考え方を案内。" },
        { name: "消費税対策", platinum: "無料", basic: "10,000円", desc: "輸出還付、インボイス制度など消費税の重要論点を整理。" },
        { name: "セカンドオピニオン", platinum: "無料", basic: "30,000円／1か月", desc: "顧問税理士の判断確認や、自社の経理処理の見直し相談。" },
      ],
    },
  ];

  const highlights = [
    "税理士視点で、起業・経理・節税・資金繰りをまとめて相談しやすい",
    "個室契約者・プラチナプランは多くのサポートが無料で利用しやすい",
    "ベーシック／ライトでも必要な支援だけをスポットで追加しやすい",
  ];

  const planRows = [
    ["銀行口座開設", "無料", "無料"],
    ["借入・融資相談", "無料", "30,000円／回"],
    ["会計ソフト導入", "無料", "30,000円"],
    ["AI活用", "無料", "10,000円／1時間"],
    ["旅費日当", "無料", "30,000円"],
    ["社宅制度設計", "無料", "30,000円"],
    ["消費税対策", "無料", "10,000円"],
    ["セカンドオピニオン", "無料", "30,000円／1か月"],
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm">税理士が運営するレンタルオフィス向け支援サービス</p>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">住所利用だけで終わらない。<br />起業後の実務まで相談できるウェブサイトへ。</h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 md:text-lg">
                レンタルオフィス プラスエスの強みは、オフィス提供だけではなく、
                銀行口座開設、融資、会計ソフト、節税制度、税務リスク対策までまとめて相談しやすいこと。
                起業初期の「何から手を付ければいいかわからない」を減らす導線を意識した構成です。
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#contact" className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5">内覧予約をする</a>
                <a href="#plans" className="rounded-2xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">料金とサポートを見る</a>
              </div>
            </div>
            <div className="rounded-3xl bg-white/10 p-6 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-white p-6 text-slate-900">
                <h2 className="text-xl font-bold">選ばれやすい理由</h2>
                <ul className="mt-5 space-y-4">
                  {highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7">
                      <span className="mt-2 h-2.5 w-2.5 rounded-full bg-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl bg-slate-100 p-4 text-sm leading-7">
                  <p className="font-semibold">おすすめの見せ方</p>
                  <p className="mt-1">「個室契約＋税理士サポート」という組み合わせを前面に出すと、価格競争に巻き込まれにくくなります。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.18em] text-blue-700">POINT</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">このサイトで最初に伝えるべきこと</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              起業予定者やひとり社長は、「オフィスを借りる」こと自体よりも、
              その後の口座開設、融資、会計、節税、税務リスクへの不安を抱えています。
              なので、サービス一覧を並べるだけでなく、
              「ここに入ると経営の土台づくりまで相談できる」と伝わる設計が効きます。
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { title: "集客", text: "住所利用や個室だけでなく、起業後サポートまで一緒に見せることで差別化。" },
              { title: "内覧誘導", text: "サービス内容を知るほど、実際に相談したくなる導線にする。" },
              { title: "クロージング", text: "プラチナの無料特典を明確に見せ、月額の納得感をつくる。" },
            ].map((card) => (
              <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-blue-700">{card.title}</p>
                <p className="mt-3 text-lg font-bold">{card.title}で効く設計</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{card.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="plans" className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold tracking-[0.18em] text-blue-700">PLAN</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">プランの違いがひと目でわかる比較表</h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                料金表は細かいほど親切に見えますが、読み手は途中で迷子になります。
                まずは主要サービスだけを比較表で見せ、詳細は各カテゴリで補足する構成がわかりやすいです。
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white text-left text-sm">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="px-5 py-4 font-semibold">主なサービス</th>
                      <th className="px-5 py-4 font-semibold">個室・プラチナ</th>
                      <th className="px-5 py-4 font-semibold">ベーシック／ライト</th>
                    </tr>
                  </thead>
                  <tbody>
                    {planRows.map((row, index) => (
                      <tr key={row[0]} className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                        <td className="px-5 py-4 font-medium">{row[0]}</td>
                        <td className="px-5 py-4">{row[1]}</td>
                        <td className="px-5 py-4">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.18em] text-blue-700">SERVICE</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">相談できる内容をカテゴリ別に整理</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              PDFの内容をもとに、サービスを4つのカテゴリに分けています。ページを分けず1ページで見せる場合でも、
              このくらい整理すると読みやすくなります。
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {categories.map((category) => (
              <section key={category.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <div className="md:flex md:items-end md:justify-between">
                  <div className="max-w-3xl">
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{category.subtitle}</p>
                  </div>
                  <a href="#contact" className="mt-4 inline-flex rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 md:mt-0">この内容を相談する</a>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {category.items.map((item) => (
                    <article key={item.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                      <h4 className="text-lg font-bold">{item.name}</h4>
                      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded-2xl bg-white p-3">
                          <p className="text-xs text-slate-500">個室・プラチナ</p>
                          <p className="mt-1 font-semibold text-blue-700">{item.platinum}</p>
                        </div>
                        <div className="rounded-2xl bg-white p-3">
                          <p className="text-xs text-slate-500">ベーシック／ライト</p>
                          <p className="mt-1 font-semibold text-slate-900">{item.basic}</p>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-slate-600">{item.desc}</p>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-blue-300">FAQ</p>
                <h2 className="mt-3 text-3xl font-bold">よくある質問</h2>
                <div className="mt-8 space-y-5">
                  {[
                    ["プラチナを強く見せるには？", "無料になる支援を一覧で見せることです。『月額に含まれる価値』が伝わると比較されにくくなります。"],
                    ["全部をトップに載せるべきですか？", "全部を最初から見せると重くなります。主要サービス→カテゴリ詳細→問い合わせの順が見やすいです。"],
                    ["税務の内容は断定してよいですか？", "個別事情で判断が変わるので、一般論として説明しつつ、最終判断は個別相談へつなげるのが安全です。"],
                  ].map(([q, a]) => (
                    <div key={q} className="rounded-2xl bg-white/5 p-5">
                      <p className="font-semibold">{q}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-200">{a}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div id="contact" className="rounded-3xl bg-white p-8 text-slate-900 shadow-xl">
                <p className="text-sm font-semibold tracking-[0.18em] text-blue-700">CONTACT</p>
                <h2 className="mt-3 text-3xl font-bold">内覧予約・ご相談はこちら</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  実際に公開する際は、この部分を問い合わせフォームやLINE導線、予約ページに差し替えるとそのまま使いやすいです。
                </p>
                <div className="mt-8 grid gap-4">
                  <a href="#" className="rounded-2xl bg-slate-900 px-6 py-4 text-center text-sm font-semibold text-white">内覧予約フォームへ</a>
                  <a href="#" className="rounded-2xl border border-slate-300 px-6 py-4 text-center text-sm font-semibold text-slate-900">お問い合わせはこちら</a>
                </div>
                <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                  <p className="font-semibold text-slate-900">公開前の確認ポイント</p>
                  <ul className="mt-3 space-y-2">
                    <li>・料金、無料範囲、対象プランの表記ゆれを統一する</li>
                    <li>・実際の申込導線（フォーム、LINE、電話）を必ず接続する</li>
                    <li>・税務・節税表現は個別判断が必要な旨を補足する</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
