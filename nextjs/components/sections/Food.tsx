/** food: menu board with prices, names in two languages, two photos */
export default function Food() {
  return (
    <section id="food" className="slide" data-8b-section="food" aria-labelledby="food-title">
      <div className="fd-grid wrap">
        <div className="fd-head">
          <h2 className="m-text-3" id="food-title" data-8b-motion="heat">Food street</h2>
          <p className="m-text-5" data-8b-motion="rise" data-8b-enter="86%">Twenty stalls along the river wall, cards and phones only. Everything on the board costs less than a lightstick.</p>
        </div>
        <figure className="fd-wide">
          <img src="https://images.unsplash.com/photo-1624176193860-dd7866e5a8aa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a29yZWFuJTIwc3RyZWV0JTIwZm9vZHxlbnwxfDB8fHwxNzkxMjMyMzIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Trays of Korean street food under warm light: skewers, fried dumplings and fish cakes" width="1600" height="939" loading="lazy" />
        </figure>
        <figure className="fd-ring" data-8b-motion="ringdraw" data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1552912470-ee2e96439539?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a29yZWFuJTIwc3RyZWV0JTIwZm9vZHxlbnwxfDB8fHwxNzkxMjMyMzIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" alt="A cook tending a crowded street-food stall at night" width="1600" height="1263" loading="lazy" />
        </figure>
        <ul className="fd-board" data-8b-items=":scope > li" data-8b-motion="rise" data-8b-enter="86%">
          <li className="fd-item">
            <span className="fd-ko m-text-4" lang="ko">떡볶이</span>
            <span className="fd-name m-text-6">Tteokbokki</span>
            <span className="fd-note">Rice cakes in gochujang, fish cake, a soft egg</span>
            <span className="fd-price m-text-6">€7</span>
            <span className="fd-rule" data-rule="" />
          </li>
          <li className="fd-item">
            <span className="fd-ko m-text-4" lang="ko">핫도그</span>
            <span className="fd-name m-text-6">Corn dog</span>
            <span className="fd-note">Mozzarella inside, sugar crust, mustard</span>
            <span className="fd-price m-text-6">€6</span>
            <span className="fd-rule" data-rule="" />
          </li>
          <li className="fd-item">
            <span className="fd-ko m-text-4" lang="ko">호떡</span>
            <span className="fd-name m-text-6">Hotteok</span>
            <span className="fd-note">Pan-fried pancake, brown sugar and seeds</span>
            <span className="fd-price m-text-6">€4</span>
            <span className="fd-rule" data-rule="" />
          </li>
          <li className="fd-item">
            <span className="fd-ko m-text-4" lang="ko">김밥</span>
            <span className="fd-name m-text-6">Kimbap</span>
            <span className="fd-note">Rolled to order with five fillings</span>
            <span className="fd-price m-text-6">€7</span>
            <span className="fd-rule" data-rule="" />
          </li>
          <li className="fd-item">
            <span className="fd-ko m-text-4" lang="ko">양념치킨</span>
            <span className="fd-name m-text-6">Yangnyeom chicken</span>
            <span className="fd-note">Double-fried, sweet chilli glaze, pickled radish</span>
            <span className="fd-price m-text-6">€9</span>
            <span className="fd-rule" data-rule="" />
          </li>
          <li className="fd-item">
            <span className="fd-ko m-text-4" lang="ko">빙수</span>
            <span className="fd-name m-text-6">Bingsu</span>
            <span className="fd-note">Shaved milk ice, strawberries, condensed milk</span>
            <span className="fd-price m-text-6">€8</span>
            <span className="fd-rule" data-rule="" />
          </li>
        </ul>
      </div>
    </section>
  );
}
