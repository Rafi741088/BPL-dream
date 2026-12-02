
import { use, useState } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers.jsx';

const Players = ({ playersPromise, setcoin, coin }) => {
  const players = use(playersPromise);
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [selectedType, setSelectedType] = useState('available');

  const handleChoosePlayer = (player) => {
    if (selectedPlayers.some((selectedPlayer) => selectedPlayer.PlayerName === player.PlayerName)) {
      return;
    }

    if (coin < player.price) {
      alert('Not enough coins to select this player!');
      return;
    }

    setSelectedPlayers((currentPlayers) => [...currentPlayers, player]);
    setcoin((currentCoin) => currentCoin - player.price);
    alert(`${player.PlayerName} has been selected!`);
  };

  return <div className="container mx-auto my-15">

    <div className='flex justify-between gap-4 items-center mb-5'>
     { selectedType === 'available' ? <h2 className="font-bold text-xl">Available Players</h2>:<h2 className="font-bold text-xl">Selected ({selectedPlayers.length}/6) Players</h2> }
      <div>
        <button
        onClick={() => setSelectedType('available')}
        className={`btn ${selectedType === 'available' ? 'bg-[#EEFF00]' : ''} rounded-r-none rounded-l-xl text-black`}>Available</button>


        <button
        onClick={() => setSelectedType('selected')}
        className={`btn ${selectedType === 'selected' ? 'bg-[#EEFF00]' : ''} bg-auto rounded-l-none rounded-r-xl`}>Selected ({selectedPlayers.length})</button>
      </div>
    </div>
    <AvailablePlayers
      players={selectedType === 'available' ? players : selectedPlayers}
      selectedPlayers={selectedPlayers}
      onChoosePlayer={handleChoosePlayer}
    />
  </div>;
};

export default Players;