import logo from '../../../assets/logo.png';
import coinIcon from '../../../assets/coin.png';

export default function Navbar({ coin }) {
    return (
        <div className="navbar  bg-base-100 shadow-sm container mx-auto">
            <div className="flex-1">
                <a className=" text-xl">
                    <img src={logo} alt="logo" className='h-11 w-auto'/>
                </a>
            </div>
            <div className="flex-none">
                <button className="btn justify-center flex gap-2">
                    {coin} coin
                    <img src={coinIcon} alt="Coin" className="inline-block h-5 w-5" />
                </button>
            </div>
        </div>
    );
}