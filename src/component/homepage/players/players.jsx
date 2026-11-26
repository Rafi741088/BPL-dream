
import { use } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers.jsx';

const Players = ({ playersPromise }) => {
  const data = use(playersPromise);
  return <AvailablePlayers players={data} />;
};

export default Players;