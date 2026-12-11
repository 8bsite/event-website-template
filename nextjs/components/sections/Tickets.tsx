import type { CSSProperties } from 'react';

/** tickets: three ticket tiers as wristband passes with prices and buttons (animation: scene:tickets) */
export default function Tickets() {
  return (
    <section id="tickets" className="slide slide--light" data-8b-section="tickets" aria-labelledby="tickets-title">
      <div className="tk-head wrap">
        <h2 className="m-text-3" id="tickets-title" data-8b-motion="rise" data-8b-enter="86%">Passes</h2>
        <p className="m-text-5" data-8b-motion="rise" data-8b-enter="86%">Wristbands are posted three weeks before the festival and scanned at the gate. Prices include all fees.</p>
      </div>
      <ol className="tk-passes wrap" data-8b-items=":scope > li" data-8b-fixed="3">
        <li className="tk-pass tk-pass--day" style={{ '--tickets-li-tk-pass-translate-from': "-10%", '--tickets-li-tk-pass-rotate-from': "-5deg" } as CSSProperties}>
          <div className="tk-top">
            <span className="m-badge">Saturday or Sunday</span>
            <h3 className="tk-name m-text-3">Day pass</h3>
          </div>
          <ul className="tk-list">
            <li>All four zones for one day</li>
            <li>Standing floor at the main stage</li>
            <li>Beauty lab walk-ins</li>
          </ul>
          <div className="tk-stub">
            <p className="tk-price">€69</p>
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Choose day</span>
            </a>
          </div>
        </li>
        <li className="tk-pass tk-pass--weekend" style={{ '--tickets-li-tk-pass-translate-from': "10%", '--tickets-li-tk-pass-rotate-from': "5deg" } as CSSProperties}>
          <div className="tk-top">
            <span className="m-badge">Both days</span>
            <h3 className="tk-name m-text-3">Weekend</h3>
          </div>
          <ul className="tk-list">
            <li>Both days, every zone</li>
            <li>Early entry at 11:30</li>
            <li>A bleacher seat at the battle</li>
          </ul>
          <div className="tk-stub">
            <p className="tk-price">€119</p>
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Choose weekend</span>
            </a>
          </div>
        </li>
        <li className="tk-pass tk-pass--pit" style={{ '--tickets-li-tk-pass-translate-from': "-10%", '--tickets-li-tk-pass-rotate-from': "-5deg" } as CSSProperties}>
          <div className="tk-top">
            <span className="m-badge">Both days · 400 only</span>
            <h3 className="tk-name m-text-3">Front pit</h3>
          </div>
          <ul className="tk-list">
            <li>The pit in front of the main stage</li>
            <li>Saturday soundcheck at 16:00</li>
            <li>A reserved slot at the photo wall</li>
          </ul>
          <div className="tk-stub">
            <p className="tk-price">€189</p>
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Choose pit</span>
            </a>
          </div>
        </li>
      </ol>
      <p className="tk-note wrap m-text-4">Under-12s go free with a paying adult. Group of eight or more? Write to the ticket desk.</p>
    </section>
  );
}
