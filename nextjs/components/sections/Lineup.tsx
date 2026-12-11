import type { CSSProperties } from 'react';

/** lineup: the bill: five act names set full width, each with a round portrait and day, stage and time (animation: scene:lineup) */
export default function Lineup() {
  return (
    <section id="lineup" className="slide" data-8b-section="lineup" aria-labelledby="lineup-title">
      <div className="lu-head wrap">
        <h2 className="m-text-3" id="lineup-title" data-8b-motion="heat">On the bill</h2>
        <p className="lu-lead m-text-5" data-8b-motion="rise" data-8b-enter="86%">Five headline acts across two nights, plus fourteen crews, DJs and rookies on the cover stage. Set times go live two weeks before the gates open.</p>
      </div>
      <ol className="lu-list" data-8b-items=":scope > li">
        <li className="lu-row">
          <figure className="lu-face">
            <img src="https://images.unsplash.com/photo-1687298703924-0d11be697d8b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a29yZWFuJTIwc2luZ2VyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTIzMjI4OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=60&amp;q=60" alt="Portrait of a young woman with slicked-back hair and red lips, looking over a bare shoulder" width="1600" height="2400" loading="lazy" />
          </figure>
          <div className="lu-name-box">
            <h3 className="lu-name m-text-2" style={{ '--len': "9" } as CSSProperties}>Nova Nine</h3>
          </div>
          <p className="lu-when m-text-4">
            <span>Saturday 12 June</span>
            <span>Main stage · 21:00</span>
          </p>
        </li>
        <li className="lu-row">
          <figure className="lu-face">
            <img src="https://images.unsplash.com/photo-1684598273404-2d94d7a7ce2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a29yZWFuJTIwc2luZ2VyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTIzMjI4OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=60&amp;q=60" alt="Portrait of a young woman in a black slip dress against a pale wall" width="1600" height="2032" loading="lazy" />
          </figure>
          <div className="lu-name-box">
            <h3 className="lu-name m-text-2" style={{ '--len': "9" } as CSSProperties}>Seora Kim</h3>
          </div>
          <p className="lu-when m-text-4">
            <span>Sunday 13 June</span>
            <span>Main stage · 20:30</span>
          </p>
        </li>
        <li className="lu-row">
          <figure className="lu-face">
            <img src="https://images.unsplash.com/photo-1611403119860-57c4937ef987?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a29yZWFuJTIwc2luZ2VyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTIzMjI4OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=60&amp;q=60" alt="A young man in a white shirt laughing against a weathered concrete wall" width="1600" height="2398" loading="lazy" />
          </figure>
          <div className="lu-name-box">
            <h3 className="lu-name m-text-2" style={{ '--len': "9" } as CSSProperties}>Halo Kids</h3>
          </div>
          <p className="lu-when m-text-4">
            <span>Saturday 12 June</span>
            <span>Main stage · 19:00</span>
          </p>
        </li>
        <li className="lu-row">
          <figure className="lu-face">
            <img src="https://images.unsplash.com/photo-1619193597120-1d1edb42e34b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a29yZWFuJTIwbWFuJTIwc3VpdCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyOTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=60&amp;q=60" alt="A young singer in a black top half hidden behind dark purple flowers" width="1600" height="2400" loading="lazy" />
          </figure>
          <div className="lu-name-box">
            <h3 className="lu-name m-text-2" style={{ '--len': "9" } as CSSProperties}>Moon June</h3>
          </div>
          <p className="lu-when m-text-4">
            <span>Sunday 13 June</span>
            <span>Cover stage · 18:00</span>
          </p>
        </li>
        <li className="lu-row">
          <figure className="lu-face">
            <img src="https://images.unsplash.com/photo-1611459293885-f8e692ab0356?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXNpYW4lMjBtYW4lMjBwb3J0cmFpdCUyMHJlZHxlbnwxfDF8fHwxNzkxMjMyMjkwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=60&amp;q=60" alt="A young man in round glasses and an orange shirt standing in tall grass" width="1600" height="2398" loading="lazy" />
          </figure>
          <div className="lu-name-box">
            <h3 className="lu-name m-text-2" style={{ '--len': "8" } as CSSProperties}>Parallel</h3>
          </div>
          <p className="lu-when m-text-4">
            <span>Saturday 12 June</span>
            <span>Battle floor · 17:30</span>
          </p>
        </li>
      </ol>
      <p className="lu-more wrap m-text-4">+ fourteen crews, DJs and cover-stage rookies, announced in May</p>
    </section>
  );
}
