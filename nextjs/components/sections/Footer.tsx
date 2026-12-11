import type { CSSProperties } from 'react';

/** footer: width-filling ONDO 온도 wordmark, links, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="slide" data-8b-section="footer">
      <p className="ft-mark m-text-2" style={{ '--len': "7" } as CSSProperties} data-8b-motion="heat">ONDO <span lang="ko">온도</span></p>
      <div className="ft-row m-text-4">
        <ul className="ft-links">
          <li>
            <a className="m-link" href="#tickets">Tickets</a>
          </li>
          <li>
            <a className="m-link" href="#partners">Partners</a>
          </li>
          <li>
            <a className="m-link" href="#contact">Contact</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
          </li>
        </ul>
        {" "}
        <small>© 2027 ONDO Festival B.V. · Rotterdam · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></small>
      </div>
    </footer>
  );
}
