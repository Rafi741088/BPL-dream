const AvailablePlayers = ({ players }) => {
  return (
    <div className="container mx-auto grid gap-6 px-4 py-10 md:grid-cols-2 lg:grid-cols-3">
      {players.map((player) => (
        <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{player.playerName}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
      ))}
    </div>
  );
};

export default AvailablePlayers;
