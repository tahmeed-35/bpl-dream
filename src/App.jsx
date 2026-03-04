import './App.css'
import navImg from "./assets/logo.png";

function App() {
  return (
    <div className="navbar bg-base-100 max-w-[1200px] mx-auto">
      <div className="flex-1">
        <a>
          <img className='h-[50px] w-[60px]' src={navImg} alt="" />
        </a>
      </div>
      <div className="flex-none">
        <p>🪙Coin :
          <span>60,000,000,000</span></p>
      </div>
    </div>
  )
}

const bplPlayers = fetch(D:\PH Refresh\Mission 2\bpl-dream\public\players.json).then console.log(bplPlayers[1]);


export default App
