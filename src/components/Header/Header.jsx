import React from "react";
import { Link } from "react-router";

const Header = () => {
  return (
    <div>
      <h2>Navbar</h2>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About Us</Link> |{" "}
        <Link to="/contact-us">Contact Us</Link> |{" "}
      </nav>
    </div>
  );
};

export default Header;
