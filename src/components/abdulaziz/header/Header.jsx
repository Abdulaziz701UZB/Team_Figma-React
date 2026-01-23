import "./Header.css";
import { BsPerson } from "react-icons/bs";
import { IoMdHeartEmpty } from "react-icons/io";
import { RiShoppingBagLine } from "react-icons/ri";

const Header = ({ nav, img, btn }) => {
  return (
    <div>
      <nav className="nav">
        <ul>
          {nav.map((item, index) => {
            return (
              <li key={index}>
                <a href="/">{item}</a>
              </li>
            );
          })}
        </ul>
        <img src={img} />
        <BsPerson className="icon icon1" />
        <IoMdHeartEmpty className="icon icon2" />
        <RiShoppingBagLine className="icon icon3" />
        <button>{btn}</button>
      </nav>
    </div>
  );
};

export default Header;
