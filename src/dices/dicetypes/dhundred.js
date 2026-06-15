import Polygon from 'react-polygon';
import { Draggable } from 'react-beautiful-dnd';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faShield } from "@fortawesome/free-solid-svg-icons";
import image from './../../dados/d100.png'

function Dhundred() {


  return (
    <div style={{position: 'relative', width: '200px', height: '200px'}}>
        <img
            src={image}
        >
        </img>
        <div style={{position: 'absolute', left: '0', right: '0', top: '30%', fontSize: '50px', fontWeight: 'bold', color: 'white'}}>
            {Math.floor(Math.random() * 100) + 1}
        </div>
    </div>
  );
}

export default Dhundred;