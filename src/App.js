import './App.css';
import Menu from './menu';
import Side from './side/index.tsx';
import Dices from './dices';
import 'bootstrap/dist/css/bootstrap.min.css';
import { TooltipProvider } from "@/components/ui/tooltip.tsx"

function App() {
  return (
    <TooltipProvider delayDuration={200}>
      <div className="App">
          <div>
            {/* <Polygon
              sides={3}
              padding={5}
              borderWidth={1}
              style={{
                height: '200px',
                width: '200px',
                backgroundColor: 'rgb(255, 5, 5)',
                textAlign: 'center',
              }}
            >
              <div 
              style={{
                height: '67px', 
                fontSize: '40px', 
                fontWeight: 'bold', 
                margin: '20px 0px',
                display: 'flex',
                alignContent: 'end',
                flexWrap: 'wrap',
                justifyContent: 'center',
                }}>
                5
              </div>
            </Polygon> */}
            {/* <Menu /> */}
            {/* <div style={{height: 'calc(100vh - 50px)', display: 'grid', gridTemplateColumns: '1fr 22%'}}>
              <Dices />
              <Side />
            </div> */}
            <Side />
          </div>
      </div>
    </TooltipProvider>
  );
}

export default App;
