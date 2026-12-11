import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two-screen opening: a full-bleed photo under a huge title, then nine round windows onto it with the day's schedule (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" className="slide" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-stage">
        <div className="op-intro">
          <div className="op-drift">
            <div className="op-zoom">
              <picture>
                <source media="(max-width: 767px)" srcSet="https://images.unsplash.com/photo-1733241712811-97dbba75bbd0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a29yZWFuJTIwd29tYW4lMjByZWQlMjBwb3J0cmFpdHxlbnwxfDB8fHwxNzkxMjMyMjQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;h=1340&amp;q=60" width="780" height="1340" />
                <img srcSet="https://images.unsplash.com/photo-1733241712811-97dbba75bbd0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a29yZWFuJTIwd29tYW4lMjByZWQlMjBwb3J0cmFpdHxlbnwxfDB8fHwxNzkxMjMyMjQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60 860w, https://images.unsplash.com/photo-1733241712811-97dbba75bbd0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a29yZWFuJTIwd29tYW4lMjByZWQlMjBwb3J0cmFpdHxlbnwxfDB8fHwxNzkxMjMyMjQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1380&amp;q=60 1380w" sizes="(max-width: 767px) 286px, 108vw" className="op-photo" src="https://images.unsplash.com/photo-1733241712811-97dbba75bbd0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a29yZWFuJTIwd29tYW4lMjByZWQlMjBwb3J0cmFpdHxlbnwxfDB8fHwxNzkxMjMyMjQxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1380&amp;q=60" alt="A young woman lit in red, strands of dark hair falling across her face" width="1600" height="1374" fetchPriority="high" />
              </picture>
            </div>
          </div>
        </div>
        <div className="op-shade" />
      </div>
      <div className="op-one">
        <div className="op-upper">
          <dl className="op-meta">
            <div>
              <dt className="m-text-4">Dates</dt>
              <dd>12–13 June 2027</dd>
            </div>
            <div>
              <dt className="m-text-4">Venue</dt>
              <dd>Pier Arena, Rotterdam</dd>
            </div>
          </dl>
          <p className="m-text-5">Dance battles, a beauty lab, street food and a live concert after dark: two days of Seoul at full heat, on the river.</p>
        </div>
        <h1 className="op-title m-text-2" id="opening-title" style={{ '--len': "13" } as CSSProperties}><span className="op-word op-word--a">Heat</span> <span className="op-word op-word--b">of</span> <span className="op-word op-word--c">Seoul</span></h1>
        <div className="op-lower">
          <p className="op-tag">Feel a Seoul night beat in the middle of Rotterdam. Come as you are and leave glowing.</p>
          <div className="op-actions">
            <a className="m-btn" href="#tickets">
              <span className="m-btn__label">Get tickets</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#lineup">
              <span className="m-btn-2__label">See the lineup</span>
            </a>
          </div>
        </div>
      </div>
      <div className="op-two">
        <svg className="op-veil" aria-hidden="true" focusable="false">
          {" "}
          <defs>
            {" "}
            <mask id="op-holes" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              {" "}
              <rect className="op-veil__base" width="100%" height="100%" fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "0", '--col': "0", '--row': "0" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "1", '--col': "1", '--row': "0" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "2", '--col': "2", '--row': "0" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "3", '--col': "0", '--row': "1" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "4", '--col': "1", '--row': "1" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "5", '--col': "2", '--row': "1" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "6", '--col': "0", '--row': "2" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "7", '--col': "1", '--row': "2" } as CSSProperties} fill="currentColor" />
              {" "}
              <circle className="op-veil__hole" style={{ '--i': "8", '--col': "2", '--row': "2" } as CSSProperties} fill="currentColor" />
              {" "}
              <rect className="op-veil__lid" width="100%" height="50%" fill="currentColor" />
              {" "}
            </mask>
            {" "}
          </defs>
          {" "}
          <rect className="op-veil__fill" width="100%" height="100%" mask="url(#op-holes)" />
          {" "}
        </svg>
        {" "}
        <div className="op-two__head">
          <h2 className="m-text-3" id="day">One day,<br />nine rings</h2>
          <div className="op-two__note">
            <p>Saturday and Sunday run on the same clock. Every ring is a moment on one of our stages: come for one, stay for all nine.</p>
            {" "}
            <a className="m-link" href="#lineup">Who plays when</a>
          </div>
        </div>
        <ol className="op-rings" data-8b-items=":scope > li" data-8b-fixed="9" aria-label="Festival day schedule">
          <li className="m-ring" style={{ '--i': "0", '--col': "0", '--row': "0" } as CSSProperties}>
            <span className="m-ring__time">12:00</span>
            <span className="m-ring__label">Gates open</span>
          </li>
          <li className="m-ring" style={{ '--i': "1", '--col': "1", '--row': "0" } as CSSProperties}>
            <span className="m-ring__time">13:00</span>
            <span className="m-ring__label">Cover stage</span>
          </li>
          <li className="m-ring" style={{ '--i': "2", '--col': "2", '--row': "0" } as CSSProperties}>
            <span className="m-ring__time">14:30</span>
            <span className="m-ring__label">Dance battle</span>
          </li>
          <li className="m-ring" style={{ '--i': "3", '--col': "0", '--row': "1" } as CSSProperties}>
            <span className="m-ring__time">16:00</span>
            <span className="m-ring__label">Beauty lab</span>
          </li>
          <li className="m-ring" style={{ '--i': "4", '--col': "1", '--row': "1" } as CSSProperties}>
            <span className="m-ring__time">17:00</span>
            <span className="m-ring__label">Drama screening</span>
          </li>
          <li className="m-ring" style={{ '--i': "5", '--col': "2", '--row': "1" } as CSSProperties}>
            <span className="m-ring__time">18:00</span>
            <span className="m-ring__label">Street style walk</span>
          </li>
          <li className="m-ring" style={{ '--i': "6", '--col': "0", '--row': "2" } as CSSProperties}>
            <span className="m-ring__time">19:00</span>
            <span className="m-ring__label">Main concert</span>
          </li>
          <li className="m-ring" style={{ '--i': "7", '--col': "1", '--row': "2" } as CSSProperties}>
            <span className="m-ring__time">21:00</span>
            <span className="m-ring__label">Fan photo wall</span>
          </li>
          <li className="m-ring" style={{ '--i': "8", '--col': "2", '--row': "2" } as CSSProperties}>
            <span className="m-ring__time">22:30</span>
            <span className="m-ring__label">Last song</span>
          </li>
        </ol>
        <div className="op-two__foot m-text-4">
          <p>Times in CEST · same schedule both days</p>
          <p>Pier Arena · Maashaven, Rotterdam</p>
        </div>
      </div>
    </OpeningSection>
  );
}
