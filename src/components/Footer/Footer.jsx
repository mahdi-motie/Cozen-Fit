import "./Footer.css";
import logo from "../../assets/images/cozen-logo-white.png";

const columns = [
  [
    { label: "Product", href: "#" },
    { label: "Brand OS", href: "#" },
    { label: "Brand Studio", href: "#" },
  ],
  [
    { label: "Enterprise", href: "#" },
    { label: "Teams", href: "#" },
  ],
  [
    { label: "Security", href: "#" },
    { label: "Trust Center", href: "#" },
  ],
  [
    { label: "Company", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  [
    { label: "Book a demo", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Acceptable Use", href: "#" },
    { label: "AI Policy", href: "#" },
    { label: "Privacy Choices", href: "#" },
    { label: "Terms", href: "#" },
  ],
  [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
];

export default function Footer({ company = "cozen", demoHref = "#" }) {
  return (
    <footer className="cz-footer">
      <div className="cz-footer__hero">
        <img className="cz-footer__logo" src={logo} alt="cozen" />
        <a className="cz-footer__cta" href={demoHref}>
          Contact Us
        </a>
      </div>

      <div className="cz-footer__bottom">
        <nav className="cz-footer__nav" aria-label="Footer">
          {columns.map((links, i) => (
            <ul className="cz-footer__col" key={i}>
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        
      </div>
    </footer>
  );
}