import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: { absolute: "Five Years of IFFAC · 2 December 2026, Accra" },
  description:
    "We launched IFFAC in Paris in October 2021. On 2 December we mark five years at home in Accra, with the designers, weavers and scholars whose work filled them.",
  openGraph: {
    title: "Five Years of IFFAC · 2 December 2026, Accra",
    description:
      "We launched IFFAC in Paris in October 2021. On 2 December we mark five years at home in Accra, with the designers, weavers and scholars whose work filled them.",
  },
};

const stations = {
  first: [
    { n: "1", title: "Legacy screens", detail: "Five years of IFFAC on screen" },
    { n: "2", title: "Brochures and visuals", detail: "Print and photography from past projects" },
    {
      n: "3",
      title: "Human mannequins",
      detail: "Looks from our Ghana incubator brands, with designers from Nigeria and Togo",
    },
    { n: "4", title: "Women weavers from the North", detail: "With the Nubuke Foundation" },
    { n: "5", title: "Live kente weaving", detail: "A master weaver from Bonwire" },
  ],
  second: [
    { n: "6", title: "BlueCrest scholars", detail: "Scholarship recipients and their work" },
    { n: "7", title: "Kayayei programme", detail: null },
    { n: "8", title: "Recycle, Rework, Reuse", detail: "Our sustainability work" },
    { n: "9", title: "The next five years", detail: null },
  ],
};

const runningOrder = [
  {
    time: "18:00",
    segment:
      "Doors open: drumming and dancing, stations, live weaving, models, canapés and cocktails",
  },
  { time: "18:30", segment: "Young artist set" },
  { time: "18:50", segment: "Spoken word" },
  { time: "19:00", segment: "Dignitaries arrive at the holding room; guests explore the stations" },
  { time: "About 19:45", segment: "Dignitary entrance and walk-through of the exhibition" },
  { time: "20:00", segment: "Formal programme, about 40 minutes", formal: true },
  { time: "20:40", segment: "Headline performance (Rocky Dawuni, to be confirmed)" },
  { time: "21:00", segment: "Partner introductions to heads of state; dignitaries depart" },
  { time: "21:00 to 22:00", segment: "Networking: cultural music, then DJ" },
];

const formalProgramme = [
  { item: "Roberta Annan: five years of IFFAC", minutes: 5 },
  { item: "The former President: culture and cultural exchange", minutes: 7 },
  { item: "Two BlueCrest scholars", minutes: 4 },
  { item: "Incubator alumni, including Kelvin and a Nigerian alumna", minutes: 8 },
  { item: "Sustainability: Recycle, Rework, Reuse and Kaya Loop", minutes: 3 },
  { item: "Lead partner, Zoomlion", minutes: 3 },
  { item: "Grants presentation, if funds allow", minutes: 8 },
];

export default function FiveYearsPage() {
  return (
    <div className="fy">
      <style>{`
        .fy{font-family:var(--font-sans);font-size:18px;line-height:1.7;color:var(--color-black);background:var(--color-off-white)}
        .fy .wrap{max-width:1120px;margin:0 auto;padding:0 40px}
        .fy .eyebrow{font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--color-yellow);margin:0 0 20px}
        .fy .dark{background:var(--color-black);color:#EDEDED}
        .fy h1,.fy h2,.fy h3{font-family:var(--font-display);font-weight:500;letter-spacing:-.01em;margin:0}
        .fy h2{font-size:52px;line-height:1.08}
        .fy .btn{display:inline-block;font-size:15px;font-weight:600;text-decoration:none;padding:15px 26px;border:1px solid transparent;white-space:nowrap}
        .fy .btn.o{background:var(--color-orange);color:var(--color-black)}
        .fy .btn.g{border-color:#8A8A8A;color:#F2F2F2}
        .fy .more{font-size:15px;font-weight:600;text-decoration:none}
        .fy section[id]{scroll-margin-top:96px}

        /* hero */
        .fy .hero{position:relative;background:#111 url(/events/five-years/weave.jpg) 70% 40%/cover}
        .fy .hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,20,20,.95) 0%,rgba(20,20,20,.82) 48%,rgba(20,20,20,.3) 100%)}
        .fy .hero .wrap{position:relative;padding-top:120px;padding-bottom:70px}
        .fy .hero h1{font-size:96px;line-height:.95;color:#fff;letter-spacing:-.02em}
        .fy .hero .sub{font-family:var(--font-display);font-style:italic;font-size:34px;color:var(--color-orange);margin:14px 0 0}
        .fy .hero p.lead{max-width:500px;color:#D6D6D6;margin:30px 0 34px;font-size:18px}
        .fy .hero .ctas{display:flex;gap:14px;flex-wrap:wrap}
        .fy .when{position:relative;border-top:1px solid #3a3a3a;margin-top:80px;padding-top:24px;display:flex;gap:56px;flex-wrap:wrap;font-size:15px;color:#BDBDBD}
        .fy .when b{display:block;color:#fff;font-weight:600;font-size:16px}

        .fy section{padding:110px 0}

        /* about */
        .fy .about{display:grid;grid-template-columns:5fr 7fr;gap:80px}
        .fy .about p{margin:0 0 20px;color:#3F3F3F}
        .fy .about p.small{font-size:15px;color:var(--color-gray-mid)}

        /* programme */
        .fy .prog{margin-top:50px;border-left:1px solid #4a4a4a;margin-left:6px}
        .fy .item{position:relative;padding:0 0 34px 40px}
        .fy .item:last-child{padding-bottom:0}
        .fy .item:before{content:"";position:absolute;left:-5px;top:12px;width:9px;height:9px;background:var(--color-black);border:1px solid #8a8a8a}
        .fy .item.t:before{background:var(--color-orange);border-color:var(--color-orange)}
        .fy .item .time{font-size:13px;font-weight:600;letter-spacing:.14em;color:var(--color-orange);text-transform:uppercase}
        .fy .item h3{font-size:24px;color:#fff;line-height:1.3;max-width:620px}

        /* formal programme, nested in the 20:00 item */
        .fy .formal{margin:16px 0 0;max-width:620px}
        .fy .formal ol{margin:0;padding:0;border-top:1px solid #3a3a3a}
        .fy .formal li{list-style:none;display:grid;grid-template-columns:26px 1fr auto;gap:0 14px;padding:11px 0;border-bottom:1px solid #3a3a3a;align-items:baseline}
        .fy .formal .n{font-family:var(--font-display);font-size:18px;color:var(--color-orange);line-height:1.4}
        .fy .formal b{font-weight:500;font-size:16px;color:#D8D8D8}
        .fy .formal .dur{font-size:13px;color:#8E8E8E;white-space:nowrap}

        /* room */
        .fy .room{display:grid;grid-template-columns:1fr 1fr;gap:0 64px;margin-top:50px;border-top:1px solid #E2E0DC}
        .fy .room li{list-style:none;display:grid;grid-template-columns:44px 1fr;padding:18px 0;border-bottom:1px solid #E2E0DC}
        .fy .room ol{margin:0;padding:0}
        .fy .room .n{font-family:var(--font-display);font-size:22px;color:var(--color-orange);line-height:1.3}
        .fy .room b{font-weight:600;font-size:17px}
        .fy .room span.d{display:block;font-size:15px;color:var(--color-gray-mid);line-height:1.5}

        /* practical */
        .fy .practical{background:var(--color-light-gray)}
        .fy .pgrid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:start}
        .fy dl{margin:28px 0 0;border-top:1px solid #D9D6D0}
        .fy dl div{display:grid;grid-template-columns:140px 1fr;gap:20px;padding:16px 0;border-bottom:1px solid #D9D6D0}
        .fy dt{font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--color-gray-mid);padding-top:4px}
        .fy dd{margin:0;font-size:16.5px;line-height:1.55}
        .fy .pics{position:relative;height:520px}
        .fy .pics img{object-fit:cover}

        /* story */
        .fy .story{display:grid;grid-template-columns:5fr 7fr;gap:80px}
        .fy .story p{margin:0 0 18px;color:#C4C4C4}
        .fy .years{display:flex;gap:44px;margin:6px 0 26px}
        .fy .years div{font-size:14px;color:#9C9C9C;line-height:1.4;max-width:170px}
        .fy .years b{display:block;font-family:var(--font-display);font-weight:500;font-size:44px;color:var(--color-orange);line-height:1}

        /* partners */
        .fy .partners{padding:80px 0}
        .fy .prow{display:flex;gap:70px;flex-wrap:wrap;align-items:flex-start}
        .fy .prow .lab{font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--color-gray-mid);margin-bottom:18px}
        .fy .logos{display:flex;gap:40px;align-items:center;flex-wrap:wrap}
        .fy .logos img{height:52px;width:auto}
        .fy .logos .txt{font-family:var(--font-display);font-size:28px;font-weight:600;color:#555}

        @media (max-width:900px){
          .fy .wrap{padding:0 22px}
          .fy .hero:before{background:rgba(20,20,20,.8)}
          .fy .hero h1{font-size:62px}
          .fy .hero .sub{font-size:26px}
          .fy h2{font-size:40px}
          .fy .about,.fy .story,.fy .pgrid,.fy .room{grid-template-columns:1fr;gap:28px}
          .fy .room{gap:0}
          .fy section{padding:76px 0}
          .fy .when{gap:22px}
          .fy dl div{grid-template-columns:1fr;gap:2px}
          .fy .years{flex-wrap:wrap;gap:24px}
        }
      `}</style>

      {/* ─── Hero ─── */}
      <div className="hero dark">
        <div className="wrap">
          <p className="eyebrow">Opening Cultural Reception</p>
          <h1>
            Five Years
            <br />
            of IFFAC
          </h1>
          <p className="sub">2 December 2026, Accra</p>
          <p className="lead">
            We launched IFFAC in Paris in October 2021. On 2 December we mark five years at home in
            Accra, with the designers, weavers and scholars whose work filled them.
          </p>
          <div className="ctas">
            <a className="btn o" href="#programme">
              Programme &rarr;
            </a>
            <a className="btn g" href="#practical">
              Venue and dress code
            </a>
          </div>
          <div className="when">
            <div>
              <b>Wednesday 2 December 2026</b>18:00 to 22:00
            </div>
            <div>
              <b>Kempinski Hotel Gold Coast City</b>Accra
            </div>
            <div>
              <b>African Glam</b>Dress code
            </div>
            <div>
              <b>By invitation</b>Bring your QR entry pass
            </div>
          </div>
        </div>
      </div>

      {/* ─── About the evening ─── */}
      <section>
        <div className="wrap about">
          <div>
            <p className="eyebrow">About the evening</p>
            <h2>A standing reception, built around the work.</h2>
          </div>
          <div style={{ paddingTop: 42 }}>
            <p>
              The reception is held at the request of the Office of H.E. Olusegun Obasanjo, former
              President of the Federal Republic of Nigeria. It opens the Special High-Level
              Leaders&apos; Dialogue on Africa, which runs in Accra from 2 to 5 December.
            </p>
            <p>
              There is no seated dinner. Around the room are nine stations, from a master weaver
              from Bonwire at the loom to the BlueCrest scholars and the women trained through our
              Kayayei programme. Someone from the work stands at each one, so come ready to ask
              questions.
            </p>
            <p className="small">
              Guests include invited delegations, our partners and investors, and IFFAC&apos;s alumni
              and designers.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Programme ─── */}
      <section className="dark" id="programme">
        <div className="wrap">
          <p className="eyebrow">Programme</p>
          <h2>On the night</h2>
          <div className="prog">
            {runningOrder.map((r, i) => (
              <div key={r.time} className={i === 0 || i === runningOrder.length - 1 ? "item t" : "item"}>
                <div className="time">{r.time}</div>
                <h3>{r.segment}</h3>
                {r.formal && (
                  <div className="formal">
                    <ol>
                      {formalProgramme.map((f, n) => (
                        <li key={f.item}>
                          <span className="n">{n + 1}</span>
                          <b>{f.item}</b>
                          <span className="dur">{f.minutes} min</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Nine stations ─── */}
      <section>
        <div className="wrap">
          <p className="eyebrow">In the room</p>
          <h2>Nine stations</h2>
          <div className="room">
            <ol>
              {stations.first.map((s) => (
                <li key={s.n}>
                  <span className="n">{s.n}</span>
                  <div>
                    <b>{s.title}</b>
                    {s.detail && <span className="d">{s.detail}</span>}
                  </div>
                </li>
              ))}
            </ol>
            <ol start={6}>
              {stations.second.map((s) => (
                <li key={s.n}>
                  <span className="n">{s.n}</span>
                  <div>
                    <b>{s.title}</b>
                    {s.detail && <span className="d">{s.detail}</span>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ─── Practical information ─── */}
      <section className="practical" id="practical">
        <div className="wrap pgrid">
          <div>
            <p className="eyebrow">Practical information</p>
            <h2>Venue, arrival and dress code</h2>
            <dl>
              <div>
                <dt>Venue</dt>
                <dd>
                  Kempinski Hotel Gold Coast City, Accra
                  <br />
                  <a className="more" href="#">
                    Map &rarr;
                  </a>
                </dd>
              </div>
              <div>
                <dt>Arrival</dt>
                <dd>Doors open at 18:00, and the stations are open all evening.</dd>
              </div>
              <div>
                <dt>Entry</dt>
                <dd>
                  By invitation only. Show the QR code from your invitation at the door, on your
                  phone or printed.
                </dd>
              </div>
              <div>
                <dt>Dress code</dt>
                <dd>African Glam</dd>
              </div>
            </dl>
          </div>
          <div className="pics">
            <Image
              src="/events/five-years/lobby.jpg"
              alt="The lobby at Kempinski Hotel Gold Coast City"
              fill
              sizes="(max-width: 900px) 100vw, 520px"
            />
          </div>
        </div>
      </section>

      {/* ─── Where this started ─── */}
      <section className="dark">
        <div className="wrap story">
          <div>
            <p className="eyebrow">Five years</p>
            <h2>Where this started</h2>
          </div>
          <div style={{ paddingTop: 42 }}>
            <div className="years">
              <div>
                <b>2012</b>The African Fashion Foundation begins its work
              </div>
              <div>
                <b>2021</b>IFFAC launches in Paris on 4 October
              </div>
              <div>
                <b>2026</b>Five years, marked in Accra
              </div>
            </div>
            <p>
              Since 2021 IFFAC has run three incubators and fifteen initiatives, and counts forty
              alumni. Next come equity in the businesses we incubated, Gulf retail for our
              designers, textile cooperatives and microfinance for women and young people in Ghana,
              Nigeria and Liberia, and the Kaya Loop Initiative.
            </p>
            <Link className="more" href="/about" style={{ color: "#fff" }}>
              Our story &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Partners ─── */}
      <section className="partners">
        <div className="wrap prow">
          <div>
            <div className="lab">Presented by</div>
            <div className="logos">
              <Image
                src="/events/five-years/iffac-dark.svg"
                alt="IFFAC"
                width={106}
                height={62}
                style={{ height: 62, width: "auto" }}
              />
              <Image
                src="/events/five-years/acp-dark.png"
                alt="Annan Capital Partners"
                width={76}
                height={60}
                style={{ height: 60, width: "auto" }}
              />
            </div>
          </div>
          <div>
            <div className="lab">With</div>
            <div className="logos">
              <Image
                src="/events/five-years/oof.png"
                alt="Olusegun Obasanjo Foundation"
                width={96}
                height={52}
                style={{ height: 52, width: "auto" }}
              />
              <Image
                src="/events/five-years/aff.png"
                alt="African Fashion Foundation"
                width={139}
                height={38}
                style={{ height: 38, width: "auto" }}
              />
              <span className="txt">Mi Prime</span>
              <Image
                src="/events/five-years/nubuke.png"
                alt="Nubuke Foundation"
                width={123}
                height={46}
                style={{ height: 46, width: "auto" }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
