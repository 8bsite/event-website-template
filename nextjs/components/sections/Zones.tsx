import type { CSSProperties } from 'react';

/** zones: venue plan with four round zone windows and a description of each (animation: scene:zones) */
export default function Zones() {
  return (
    <section id="zones" className="slide" data-8b-section="zones" aria-labelledby="zones-title">
      <div className="zn-head wrap">
        <h2 className="m-text-3" id="zones-title" data-8b-motion="heat">One hall, four heats</h2>
        <p className="m-text-5" data-8b-motion="rise" data-8b-enter="86%">Pier Arena opens wall to wall. Four zones run side by side all day, so you can leave the concert queue for tteokbokki and still make the chorus.</p>
      </div>
      <div className="zn-grid wrap">
        <div className="zn-plan-col">
          <div className="zn-plan" role="img" aria-label="Plan of Pier Arena with four zones: the main stage, the battle floor, the beauty lab and the food street">
            <div className="zn-map">
              <span className="zn-hall" />
              {" "}
              <figure className="zn-spot" style={{ '--x': "33%", '--y': "33%", '--s': "40%" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1682447404920-4be1294c2854?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29uY2VydCUyMHN0YWdlJTIwcmVkJTIwbGlnaHRzJTIwY3Jvd2R8ZW58MXwwfHx8MTc5MTIzMjI5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
                <figcaption className="m-badge">Main stage</figcaption>
              </figure>
              <figure className="zn-spot" style={{ '--x': "73%", '--y': "31%", '--s': "27%" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1588540111535-2b7ef1eb7833?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3RyZWV0JTIwZGFuY2UlMjBjcmV3fGVufDF8MHx8fDE3OTEyMzIyOTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="" width="1600" height="1065" loading="lazy" />
                <figcaption className="m-badge">Battle floor</figcaption>
              </figure>
              <figure className="zn-spot" style={{ '--x': "29%", '--y': "74%", '--s': "25%" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1626895872564-b691b6877b83?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cmVkJTIwbGlwc3RpY2slMjBiZWF1dHklMjBjbG9zZSUyMHVwfGVufDF8MXx8fDE3OTEyMzIzMjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="" width="1600" height="2000" loading="lazy" />
                <figcaption className="m-badge">Beauty lab</figcaption>
              </figure>
              <figure className="zn-spot" style={{ '--x': "68%", '--y': "70%", '--s': "32%" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1545324053-41b04f1a8e8a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a29yZWFuJTIwc3RyZWV0JTIwZm9vZHxlbnwxfDB8fHwxNzkxMjMyMzIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
                <figcaption className="m-badge">Food street</figcaption>
              </figure>
            </div>
          </div>
        </div>
        <ol className="zn-items" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="zn-item">
            <h3 className="m-text-6">Main stage</h3>
            <p className="m-badge">12:00 – 23:00</p>
            <p>The headliners at night, the cover stage by day. A standing floor for 6,000, a raised deck at the back for anyone who would rather see than be seen.</p>
          </li>
          <li className="zn-item">
            <h3 className="m-text-6">Battle floor</h3>
            <p className="m-badge">14:30 – 18:30</p>
            <p>A sprung dance floor ringed by bleachers. Open workshops in the morning, the crew battle from 14:30, random play dance for everyone at six.</p>
          </li>
          <li className="zn-item">
            <h3 className="m-text-6">Beauty lab</h3>
            <p className="m-badge">12:30 – 20:00</p>
            <p>Twelve chairs, Korean skincare brands and makeup artists working on the looks from this year's videos. Walk in or book a slot at the gate.</p>
          </li>
          <li className="zn-item">
            <h3 className="m-text-6">Food street</h3>
            <p className="m-badge">12:00 – 23:30</p>
            <p>Twenty stalls along the river wall: tteokbokki, corn dogs, hotteok, fried chicken and bingsu, plus a tea bar that stays quiet when the hall does not.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
