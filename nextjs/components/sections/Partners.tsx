import type { CSSProperties } from 'react';

/** partners: for sponsors: audience in four columns with bars sized by share, a portrait and a deck button (animation: scene:partners) */
export default function Partners() {
  return (
    <section id="partners" className="slide" data-8b-section="partners" aria-labelledby="partners-title">
      <figure className="pt-man">
        <img src="https://images.unsplash.com/photo-1543132220-4bf3de6e10ae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YXNpYW4lMjBtYW4lMjBibGFjayUyMHN1aXQlMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTIzMjMyMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A young man in a black blazer and white shirt looking straight at the camera" width="1600" height="2400" loading="lazy" />
      </figure>
      <div className="pt-top wrap">
        <h2 className="m-text-3" id="partners-title">Who fills<br />the hall</h2>
        <div className="pt-side">
          <ul className="pt-avatars" aria-label="Creators who covered ONDO last year">
            <li data-8b-motion="ringdraw" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1766650577318-8caa905fb9e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGlwJTIwaG9wJTIwZGFuY2VyJTIwcmVkfGVufDF8MXx8fDE3OTEyMzIyOTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A creator in sunglasses making a hand sign in red light" width="1600" height="2233" loading="lazy" />
            </li>
            <li data-8b-motion="ringdraw" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1616189221668-386d14f76678?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMHNlbGZpZSUyMG5pZ2h0fGVufDF8MHx8fDE3OTEyMzIzMjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A creator in a white dress raising a glass at a night party" width="1600" height="1069" loading="lazy" />
            </li>
            <li data-8b-motion="ringdraw" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1758272134331-c953bea718a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJpZW5kcyUyMHNlbGZpZSUyMG5pZ2h0fGVufDF8MHx8fDE3OTEyMzIzMjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="Two friends taking a selfie against city lights" width="1600" height="900" loading="lazy" />
            </li>
            <li className="pt-plus" data-8b-motion="ringdraw" data-8b-enter="90%">
              <span aria-hidden="true">+</span>
              <span className="visually-hidden">and more than a hundred others</span>
            </li>
          </ul>
          <p className="m-text-5">Eighteen thousand visitors over two days, and nearly all of them film something. Bring a product, a booth or a stage moment to the people who will share it.</p>
          {" "}
          <a data-8b-placeholder="email" className="m-btn" href="mailto:partners@ondo.example">
            <span className="m-btn__label">Request the partner deck</span>
          </a>
        </div>
      </div>
      <ol className="pt-cols wrap" data-8b-items=":scope > li">
        <li className="pt-col" style={{ '--share': "40" } as CSSProperties}>
          <h3 className="m-text-6">K-pop fandoms</h3>
          <ul className="pt-points">
            <li>Age 14–30, loyal and loud</li>
            <li>They post what they love, brands included</li>
          </ul>
          <div className="pt-pane m-surface">
            <p className="m-text-4"><span>40%</span> of visitors</p>
          </div>
        </li>
        <li className="pt-col" style={{ '--share': "30" } as CSSProperties}>
          <h3 className="m-text-6">Fashion followers</h3>
          <ul className="pt-points">
            <li>Age 18–35, trend-led and brand-aware</li>
            <li>They try, buy and share on launch day</li>
          </ul>
          <div className="pt-pane m-surface">
            <p className="m-text-4"><span>30%</span> of visitors</p>
          </div>
        </li>
        <li className="pt-col" style={{ '--share': "20" } as CSSProperties}>
          <h3 className="m-text-6">Culture explorers</h3>
          <ul className="pt-points">
            <li>Age 20–40, curious and thoughtful</li>
            <li>Open to new formats and cultural brands</li>
          </ul>
          <div className="pt-pane m-surface">
            <p className="m-text-4"><span>20%</span> of visitors</p>
          </div>
        </li>
        <li className="pt-col" style={{ '--share': "10" } as CSSProperties}>
          <h3 className="m-text-6">Creators</h3>
          <ul className="pt-points">
            <li>Age 16–30, made for visuals</li>
            <li>They carry your brand far past the hall</li>
          </ul>
          <div className="pt-pane m-surface">
            <p className="m-text-4"><span>10%</span> of visitors</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
