import { LiaUserSolid } from 'react-icons/lia';
import { FaFlag } from 'react-icons/fa';
const AvailablePlayers = ({ players, selectedPlayers, onChoosePlayer }) => {
  return (
    <div className="container mx-auto grid grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:py-10">
      {players.map((player) => (
        <div
          key={player.PlayerName}
          className="card bg-base-100 w-full shadow-sm"
        >
          <figure className=" overflow-hidden">
            <img
              src={player.img}
              alt={player.PlayerName}
              className="h-full w-full object-cover"
            />
          </figure>
          <div className="card-body p-4 sm:p-6">
            <h2 className="card-title text-lg sm:text-xl">
              <LiaUserSolid />
              {player.PlayerName}
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FaFlag />
                <p>{player.playercountry}</p>
              </div>
              <span className="badge badge-ghost">{player.playertype}</span>
            </div>

            <div className="divider my-1"></div>
            <h3 className="font-semibold">Rating ({player.rating})</h3>

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <p>{player.battingstyle}</p>
              <span className="badge badge-ghost text-center">{player.bowlingstyle}</span>
            </div>

            <div className="card-actions mt-2 items-center justify-between">
              <p className="font-bold">${player.price.toLocaleString()}</p>
              <button
                className="btn btn-ghost btn-sm sm:btn-md"
                onClick={() => onChoosePlayer(player)}
                disabled={selectedPlayers.some((selectedPlayer) => selectedPlayer.PlayerName === player.PlayerName)}
              >
                {selectedPlayers.some((selectedPlayer) => selectedPlayer.PlayerName === player.PlayerName)
                  ? 'Selected'
                  : 'Choose Player'}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AvailablePlayers;