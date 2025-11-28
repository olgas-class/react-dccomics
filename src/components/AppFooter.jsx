import FooterTop from "./FooterTop";

export default function AppFooter({ navbarLinks }) {
  return (
    <footer>
      <FooterTop navbarLinks={navbarLinks} />
      <section className="footer-bottom"></section>
    </footer>
  );
}
