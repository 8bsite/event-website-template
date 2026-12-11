/** faq: questions and answers (native <details>) with a contact e-mail */
export default function Faq() {
  return (
    <section id="faq" className="slide" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid wrap">
        <div className="fq-head">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="heat">Before you come</h2>
          <p>Still unsure about something? The ticket desk answers within a day.</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@ondo.example">hello@ondo.example</a>
        </div>
        <div className="fq-list" data-8b-items=":scope > details" data-8b-motion="rise" data-8b-enter="86%">
          <details className="fq-item m-surface">
            <summary className="m-text-6">Is there an age limit?</summary>
            <p>All ages are welcome. Under-16s need an adult with them on the standing floor, and under-12s go free with a paying adult.</p>
          </details>
          <details className="fq-item m-surface">
            <summary className="m-text-6">Can I bring my lightstick?</summary>
            <p>Yes: official lightsticks, banners up to A3 and one small bag. No poles, chairs or cameras with detachable lenses.</p>
          </details>
          <details className="fq-item m-surface">
            <summary className="m-text-6">Do I need cash?</summary>
            <p>No. Food street and the merch stand take cards and phones only, and there is a top-up point by the gate for prepaid cards.</p>
          </details>
          <details className="fq-item m-surface">
            <summary className="m-text-6">Is the hall accessible?</summary>
            <p>Step-free from the tram stop to every zone, a raised viewing deck by the main stage and a quiet room next to the beauty lab. Companions go free.</p>
          </details>
          <details className="fq-item m-surface">
            <summary className="m-text-6">What if a set time changes?</summary>
            <p>The schedule on this page and in the app updates live, and we send a push note an hour before any change on the main stage.</p>
          </details>
          <details className="fq-item m-surface">
            <summary className="m-text-6">Can I get a refund?</summary>
            <p>Up to 30 days before the festival, minus a €5 fee. After that you can resell your pass at face value through our official exchange.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
