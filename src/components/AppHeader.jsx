import Logo from "../assets/img/dc-logo.png";

export default function AppHeader({ navbarLinks }) {
  return (
    <header>
      <nav className="container flex justify-content-between align-items-center">
        {/* Logo */}
        <a href="">
          <img className="logo" src={Logo} alt="Logo DC comics" />
        </a>

        {/* Navigation */}
        <ul className="flex g-10">
          {navbarLinks.map((link, index) => (
            <li key={index}>
              <a className={link.active ? "active" : ""} href="">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
