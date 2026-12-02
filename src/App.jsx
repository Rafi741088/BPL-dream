import { Suspense, useState } from 'react';
import Navbar from './component/homepage/navbar/Navbar.jsx';
import Banner from './component/homepage/Banner/Banner.jsx';
import Players from './component/homepage/players/players.jsx';

import './App.css';

const fetchPlayers = async () => {
  const response = await fetch('/data.json');
  if (!response.ok) {
    throw new Error('Failed to fetch players');
  }
  return response.json();
};
const playersPromise = fetchPlayers();


function App() {
  const [coin, setcoin] = useState(50000);
  
  return (
    <>
      <Navbar coin={coin} />
      <Banner />
      <Suspense fallback={<div>Loading players...</div>}>
        <Players playersPromise={playersPromise} setcoin={setcoin} coin={coin} />
      </Suspense>
    </>
  );
}

export default App;