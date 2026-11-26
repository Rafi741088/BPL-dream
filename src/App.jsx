import { Suspense } from 'react';
import Navbar from './component/homepage/navbar/Navbar.jsx';
import Banner from './component/homepage/banner/Banner.jsx';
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
  return (
    <>
      <Navbar />
      <Banner />
      <Suspense fallback={<div>Loading players...</div>}>
        <Players playersPromise={playersPromise} />
      </Suspense>
    </>
  );
}

export default App;