/** looks: sideways track of three items, each a tall photo with times, name, text and three steps (demo: make-up looks) (animation: scene:looks) */
export default function Looks() {
  return (
    <section id="looks" className="slide slide--light" data-8b-section="looks" aria-labelledby="looks-title">
      <div className="lk-head wrap">
        <h2 className="m-text-3" id="looks-title" data-8b-motion="rise" data-8b-enter="86%">Idol looks</h2>
        <p className="m-text-5" data-8b-motion="rise" data-8b-enter="86%">The beauty lab runs three looks on repeat, twenty minutes each, with every product on the counter to try and take home.</p>
      </div>
      <div className="lk-scroll">
        <div className="lk-viewport">
          <ol className="lk-track" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="lk-panel">
              <figure className="lk-photo">
                <img src="https://images.unsplash.com/photo-1612982799870-b5528fea59a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHBhbGUlMjBza2luJTIwcmVkJTIwbGlwc3xlbnwxfDF8fHwxNzkxMjcyNDQ0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" alt="Close-up of a pale face with clear, dewy skin, grey eyes and a glossy coral-red lip" width="1600" height="2397" loading="lazy" />
              </figure>
              <div className="lk-text">
                <span className="lk-badge m-badge">12:30 · 16:00</span>
                {" "}
                <h3 className="m-text-6">Glass skin</h3>
                <p>Skin so clear it reflects the stage lights. Thin layers, no powder, one bright lip.</p>
                <ul className="lk-steps m-text-4">
                  <li>Essence pressed in three thin coats</li>
                  <li>Cushion only where the light hits</li>
                  <li>Lip tint blotted to a stain</li>
                </ul>
              </div>
            </li>
            <li className="lk-panel">
              <figure className="lk-photo">
                <img src="https://images.unsplash.com/photo-1716913887731-e899c78297e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fG1hdHRlJTIwcmVkJTIwbGlwJTIwbWFrZXVwJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTI3MDAwNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="Portrait of a woman with brown eyes and a matte red lip, her chin on her hand, in a white jacket" width="1600" height="1936" loading="lazy" />
              </figure>
              <div className="lk-text">
                <span className="lk-badge m-badge">13:30 · 17:00</span>
                {" "}
                <h3 className="m-text-6">Stage red</h3>
                <p>The look of the concert hour: a matte red mouth, soft brown eyes and nothing that smudges in a jump.</p>
                <ul className="lk-steps m-text-4">
                  <li>Long-wear base set with a mist</li>
                  <li>Brown shadow pulled to the temple</li>
                  <li>Matte red, lined then filled</li>
                </ul>
              </div>
            </li>
            <li className="lk-panel">
              <figure className="lk-photo">
                <img src="https://images.unsplash.com/photo-1706821114509-2065d0dd9ff8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YXNpYW4lMjBiZWF1dHklMjBwb3J0cmFpdCUyMHJlZCUyMGJhY2tncm91bmR8ZW58MXwwfHx8MTc5MTIzMjI1N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=830&amp;q=60" alt="A woman in red light, eyes closed, her hair swinging across her shoulder" width="1600" height="1280" loading="lazy" />
              </figure>
              <div className="lk-text">
                <span className="lk-badge m-badge">14:30 · 18:30</span>
                {" "}
                <h3 className="m-text-6">After dark</h3>
                <p>For the fan photo wall at nine: glossed lids, a darker lip and hair set to move.</p>
                <ul className="lk-steps m-text-4">
                  <li>Clear gloss over a wine lid</li>
                  <li>Berry lip with a blurred edge</li>
                  <li>Texture spray, then shake it out</li>
                </ul>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
