import './menu.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faKhanda, faArrowDownShortWide } from "@fortawesome/free-solid-svg-icons";

function Menu() {
  return (
          <div className="menu">
            <div>
                <FontAwesomeIcon className='menu-icon' icon={faKhanda} />
                <FontAwesomeIcon className='menu-icon' icon={faArrowDownShortWide} />
            </div>
            <div>
                SpiderWEB
            </div>
            <div>
                A
            </div>
          </div>
  );
}

export default Menu;
