
import { use, useState } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers.jsx';

const Players = ({ playersPromise }) => {
  const data = use(playersPromise);
  const[selectedType,setselectedType]=useState("available");
  console.log(selectedType,"selectedType");

  return <div className="container mx-auto my-15">

    <div className='flex justify-between gap-4 items-center mb-5'>
      <h2 className="font-bold text-xl">Available Players</h2>
      <div>
        <button class="btn bg-[#EEFF00] rounded-r-none rounded-l-xl text-black">Available</button>
        <button class="btn bg-auto rounded-l-none rounded-r-xl ">Selected (0)</button>
      </div>
    </div>
    <AvailablePlayers players={data} />
  </div>;
};

export default Players;