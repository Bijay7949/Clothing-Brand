import logo from "../assets/images/TheShop.png";
import { Link } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { HiShoppingBag } from "react-icons/hi2";
import { IoMdSearch } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";

function Header() {
  const navItems = [
    {
      title: "Collection",
      path: "/",
      icon: <IoIosArrowDown />,
    },
    {
      title: "About",
      path: "/about",
    },
    {
      title: "Shop",
      path: "/shop",
    },
    {
      title: "Contact",
      path: "/contact",
    },
  ];
  return (
    <header className=" px-2 py-4 ">
      <div className="px-36 flex items-center justify-between">
        <Link to="/">
          <img src={logo} alt="logo" className="h-8" />
        </Link>
        <nav className="flex gap-20">
          {navItems.map((val, i) => {
            return (
              <Link key={i} to={val.path} className="uppercase">
                <div className="flex gap-1 items-center ">
                  {val.title} {val.icon}
                </div>
              </Link>
            );
          })}
        </nav>
        <div className="flex gap-7 items-center">
          <FaUser style={{ color: "#494646", fontSize: "30px" }} />
          <HiShoppingBag style={{ color: "#494646", fontSize: "30px" }} />
          <IoMdSearch style={{ color: "#494646", fontSize: "30px" }} />
        </div>
      </div>
    </header>
  );
}

export default Header;
