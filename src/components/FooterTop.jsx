export default function FooterTop({ navbarLinks }) {
  return (
    <section className="footer-top">
      <nav className="flex container">
        <div className="col">
          <h3>DC COMICS</h3>
          <ul>
            {navbarLinks.map((link, index) => (
              <li key={index}>
                <a href="">{link.name}</a>
              </li>
            ))}
          </ul>
          <h3>DC COMICS</h3>
          <ul>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
          </ul>
        </div>
        <div className="col">
          <h3>DC COMICS</h3>
          <ul>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
          </ul>
        </div>
        <div className="col">
          <h3>DC COMICS</h3>
          <ul>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
            <li>
              <a href="">Link</a>
            </li>
          </ul>
        </div>
      </nav>
    </section>
  );
}
