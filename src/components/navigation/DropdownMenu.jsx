
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

function DropdownMenu({ items }) {
  return (
    <div className="dropdown-menu">
      {items.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className="dropdown-link"
        >
          {item.title}
          <ChevronRight size={14} />
        </Link>
      ))}
    </div>
  );
}

export default DropdownMenu;
