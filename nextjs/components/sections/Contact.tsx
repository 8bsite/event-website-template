/** contact: contact block framed by rings: e-mail, venue address, travel, phone, press e-mail (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="slide" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-rings" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="ct-grid wrap">
        <h2 className="m-text-3" id="contact-title">See you on<br />the river</h2>
        {" "}
        <a data-8b-placeholder="email" className="ct-mail m-link" href="mailto:hello@ondo.example">hello@ondo.example</a>
        {" "}
        <dl className="ct-list">
          <div>
            <dt className="m-text-4">Venue</dt>
            <dd>Pier Arena, Riverside Quay 2, Rotterdam</dd>
          </div>
          <div>
            <dt className="m-text-4">Getting there</dt>
            <dd>Tram 20 or 23 to the quay, then four minutes on foot. Bike parking at the north gate.</dd>
          </div>
          <div>
            <dt className="m-text-4">Ticket desk</dt>
            <dd><a data-8b-placeholder="phone" className="m-link" href="tel:+31100000000">+31 10 000 0000</a>, daily 10:00–18:00</dd>
          </div>
          <div>
            <dt className="m-text-4">Partners and press</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:partners@ondo.example">partners@ondo.example</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
