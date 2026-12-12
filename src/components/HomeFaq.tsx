import { homeFaqs } from "@/data/faq";

export function HomeFaq() {
  return (
    <section className="section faq-band" id="faq">
      <div className="wrap">
        <div className="section-head">
          <span className="kicker">Common Questions</span>
          <h2>Junk Removal Questions, Answered</h2>
          <p>
            Straight answers on pricing, timing, and what we take across Metro
            Atlanta.
          </p>
        </div>
        <div className="faq-list faq-list-2">
          {homeFaqs.map((f) => (
            <div className="faq" key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
