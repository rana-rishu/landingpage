import "./Navbar.css";

function Navbar() {
  let navbar = ["Home", "Explore", "About", "Contact"];

  return (
    <div className="nav">
      <div className="nav-logo">EV-olution</div>
      <ul className="nav-menu">
        {navbar.map((items) => (
          <li key={items} className={items === "Contact" ? "nav-contact" : ""}>
            {items}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Navbar;
