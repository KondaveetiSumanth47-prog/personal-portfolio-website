const links = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"]
];

const Navbar = () => (
  <nav className="app-nav">
    <a className="brand" href="#top" aria-label="Go to home">
      <span>AP</span>
      Alex Parker
    </a>
    <div className="nav-links">
      {links.map(([label, href]) => (
        <a href={href} key={label}>
          {label}
        </a>
      ))}
    </div>
  </nav>
);

export default Navbar;
