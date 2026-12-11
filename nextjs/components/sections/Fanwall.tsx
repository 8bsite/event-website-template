/** fanwall: photo wall: eight photos, rectangles and circles, red-tinted (animation: scene:fanwall) */
export default function Fanwall() {
  return (
    <section id="fanwall" className="slide" data-8b-section="fanwall" aria-labelledby="fanwall-title">
      <div className="fw-head wrap">
        <h2 className="m-text-3" id="fanwall-title" data-8b-motion="heat">The photo wall</h2>
        <p className="m-text-5" data-8b-motion="rise" data-8b-enter="86%">At 21:00 the wall by the river lights up. Every photo taken there lands on this page by midnight, tagged #ondoheat.</p>
      </div>
      <ul className="fw-wall wrap" data-8b-items=":scope > li">
        <li className="fw-item">
          <img src="https://images.unsplash.com/photo-1546708770-589dab7b22c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y29uY2VydCUyMHN0YWdlJTIwcmVkJTIwbGlnaHRzJTIwY3Jvd2R8ZW58MXwwfHx8MTc5MTIzMjI5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="Hands raised towards a stage washed in pink smoke" width="1600" height="1143" loading="lazy" />
          <span className="fw-grade" />
        </li>
        <li className="fw-item fw-item--round">
          <img src="https://images.unsplash.com/photo-1617622180031-0aa87235d893?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMHNlbGZpZSUyMG5pZ2h0fGVufDF8MHx8fDE3OTEyMzIzMjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="Two friends laughing together at a party" width="1600" height="1067" loading="lazy" />
          <span className="fw-grade" />
        </li>
        <li className="fw-item">
          <img src="https://images.unsplash.com/photo-1559228461-4fa1e7eb677c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y29uY2VydCUyMHN0YWdlJTIwcmVkJTIwbGlnaHRzJTIwY3Jvd2R8ZW58MXwwfHx8MTc5MTIzMjI5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="A crowd silhouetted against red stage lights" width="1600" height="1067" loading="lazy" />
          <span className="fw-grade" />
        </li>
        <li className="fw-item fw-item--round">
          <img src="https://images.unsplash.com/photo-1787990670507-33456221b940?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZnJpZW5kcyUyMHNlbGZpZSUyMG5pZ2h0fGVufDF8MHx8fDE3OTEyMzIzMjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A group of friends squeezing into a selfie in a dim restaurant" width="1600" height="1067" loading="lazy" />
          <span className="fw-grade" />
        </li>
        <li className="fw-item fw-item--round">
          <img src="https://images.unsplash.com/photo-1556340346-5e30da977c4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29uY2VydCUyMGNyb3dkJTIwbGlnaHRzdGlja3xlbnwxfDB8fHwxNzkxMjMyMjk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A crowd singing along with their phones up" width="1600" height="1067" loading="lazy" />
          <span className="fw-grade" />
        </li>
        <li className="fw-item">
          <img src="https://images.unsplash.com/photo-1508360566237-303a44e4d14b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y29uY2VydCUyMGNyb3dkJTIwbGlnaHRzdGlja3xlbnwxfDB8fHwxNzkxMjMyMjk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="Flames bursting over a stage in front of a cheering crowd" width="1600" height="1067" loading="lazy" />
          <span className="fw-grade" />
        </li>
        <li className="fw-item fw-item--round">
          <img src="https://images.unsplash.com/photo-1621407808155-770a27217758?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29uY2VydCUyMGNyb3dkJTIwbGlnaHRzdGlja3xlbnwxfDB8fHwxNzkxMjMyMjk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="People watching a concert at night under white beams" width="1600" height="1200" loading="lazy" />
          <span className="fw-grade" />
        </li>
        <li className="fw-item">
          <img src="https://images.unsplash.com/photo-1618901882475-4a8ce888ffda?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y29uY2VydCUyMGNyb3dkJTIwbGlnaHRzdGlja3xlbnwxfDB8fHwxNzkxMjMyMjk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Confetti falling over a festival crowd at night" width="1600" height="900" loading="lazy" />
          <span className="fw-grade" />
        </li>
      </ul>
      <p className="fw-tag wrap m-text-4">Photos from last year's wall, shared with permission</p>
    </section>
  );
}
