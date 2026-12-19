
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import navigation from "../../data/navigation";

function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const toggleSubmenu = (title) => {
    setActiveMenu((current) =>
      current === title ? null : title
    );
  };

  return (
    <div className="mobile-navigation">
      <button
        className="mobile-menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {isOpen && (
        <div className="mobile-menu-panel">
          {navigation.map((item) => (
            <div className="mobile-nav-item" key={item.path}>
              <div className="mobile-nav-heading">
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                >
                  {item.title}
                </Link>

                {item.children && (
                  <button
                    onClick={() => toggleSubmenu(item.title)}
                    aria-label={`Toggle ${item.title} submenu`}
                    aria-expanded={activeMenu === item.title}
                  >
                    <ChevronDown
                      size={18}
                      className={
                        activeMenu === item.title ? "rotate-icon" : ""
                      }
                    />
                  </button>
                )}
              </div>

              {item.children && activeMenu === item.title && (
                <div className="mobile-submenu">
                  {item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      onClick={() => setIsOpen(false)}
                    >
                      {child.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MobileMenu;
