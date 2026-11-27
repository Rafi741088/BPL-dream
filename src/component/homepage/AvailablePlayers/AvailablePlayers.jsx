import { LiaUserSolid } from 'react-icons/lia';
import { FaFlag } from 'react-icons/fa';
const AvailablePlayers = ({ players }) => {
  return (
    <div className="container mx-auto grid gap-6 px-4 py-10 md:grid-cols-2 lg:grid-cols-3">
      {players.map((player) => (
        <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={player.img} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      <LiaUserSolid />
    {player.PlayerName}</h2>
    
    <div className="flex justify-between items-center">
      <div className='flex gap-2 items-center'>
        <FaFlag />
        <p>{player.playercountry}</p>
      </div>
      <button className="btn btn-ghost">{player.playertype}</button>
    </div>
  <div className="divider"></div>
     <h2>Rating({player.rating})</h2>
     <div className='flex justify-between items-center gap-2'>
        <p>{player.battingstyle}</p>
        <button className="btn btn-ghost">{player.bowlingstyle}</button>
        
  </div>
  <div className='flex justify-between items-center'>
          <p>${player.price}</p>
        <button className="btn btn-ghost">Choose Player</button>
        </div>
  </div>
  
</div>
      ))}
    </div>
  );
};

export default AvailablePlayers;
