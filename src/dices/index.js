import './dices.css';
import Button from 'react-bootstrap/Button';
import Dicepool from './dicepool/index.tsx';

function Dices() {

  return (
            <div className='flex flex-col h-full min-h-0 dices'>

                    <Dicepool ></Dicepool>
            </div>
  );
}

export default Dices;
