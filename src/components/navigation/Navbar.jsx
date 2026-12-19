
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import navigation from "../../data/navigation";
import DropdownMenu from "./DropdownMenu";
import MobileMenu from "./MobileMenu";
import "../../styles/header.css";

function Navbar() {
  return (
    <nav className="main-navbar">
      <div className="container navbar-inner">

        <div className="desktop-navigation">
          {navigation.map((item) => (
            <div className="nav-item" key={item.path}>
              <Link
                to={item.path}
                className="nav-link"
              >
                {item.title}

                {item.children && (
                  <ChevronDown size={13} />
                )}
              </Link>

              {item.children && (
                <DropdownMenu items={item.children} />
              )}
            </div>
          ))}
        </div>

        <MobileMenu />
      </div>
    </nav>
  );
}

export default Navbar;
