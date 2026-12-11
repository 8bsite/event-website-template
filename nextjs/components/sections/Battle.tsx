/** battle: split screen: two sides with a moving VS line (demo: a dance crew battle) (animation: scene:battle) */
export default function Battle() {
  return (
    <section id="battle" className="slide" data-8b-section="battle" aria-labelledby="battle-title">
      <div className="bt-stage">
        <figure className="bt-side bt-side--a">
          <img src="https://images.unsplash.com/photo-1611418608118-e6afdb56c35e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3RyZWV0JTIwZGFuY2UlMjBjcmV3fGVufDF8MHx8fDE3OTEyMzIyOTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1280&amp;q=60" alt="A dancer in a white hoodie leaps above a packed battle circle" width="1600" height="1280" loading="lazy" />
        </figure>
        <figure className="bt-side bt-side--b">
          <img src="https://images.unsplash.com/photo-1621976498727-9e5d56476276?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3RyZWV0JTIwZGFuY2UlMjBjcmV3fGVufDF8MHx8fDE3OTEyMzIyOTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1530&amp;q=60" alt="A crew of dancers bent low in unison on a dark stage" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="bt-shade" />
        <div className="bt-line" aria-hidden="true">
          <span className="bt-vs">VS</span>
        </div>
        <div className="bt-copy">
          <div className="bt-intro">
            <h2 className="m-text-3" id="battle-title">Crew battle</h2>
            <p>Saturday 14:30 on the battle floor. Last year's final, rematched: eight crews, three rounds, one circle, and the crowd votes with lightsticks.</p>
            {" "}
            <a data-8b-placeholder="email" className="bt-enter m-link" href="mailto:battle@ondo.example">Enter your crew for 2027</a>
          </div>
          <ol className="bt-rounds" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="bt-round">
              <span className="m-text-4">Round 1</span>
              <span>Footwork</span>
            </li>
            <li className="bt-round">
              <span className="m-text-4">Round 2</span>
              <span>Choreo</span>
            </li>
            <li className="bt-round">
              <span className="m-text-4">Final</span>
              <span>Freestyle</span>
            </li>
          </ol>
          <p className="bt-name bt-name--a">
            <span className="m-text-4">Rotterdam</span>
            <span className="bt-crew m-text-3">Red Line</span>
          </p>
          <p className="bt-name bt-name--b">
            <span className="m-text-4">Seoul</span>
            <span className="bt-crew m-text-3">Night Shift</span>
          </p>
        </div>
      </div>
    </section>
  );
}
