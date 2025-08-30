import './Navbar.css';
import logo from '../../assets/symbol.png';
import search from '../../assets/search1.svg';
import arrow from '../../assets/arrow-down.svg';
import searchwt from '../../assets/search.svg';
import addBtn from '../../assets/addButton.png';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/Firebase';
import { signOut } from 'firebase/auth';
import { useState } from 'react';

export default function Navbar({ toggleModal, status, toggleModalSell ,onCategorySelect}) {
  const [user] = useAuthState(auth);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div>
      <nav className="fixed z-50 w-full overflow-auto p-2 pl-3 pr-3 shadow-md bg-slate-100 border-b-4 border-solid border-b-white flex items-center">
        <img src={logo} alt="Logo" className="w-12 mr-3" />

        <div className="relative locality-search">
          <img src={search} alt="Search" className="absolute top-4 left-2 w-5 locality-search" />
          <input
            type="text"
            placeholder="search city, area, or locality..."
            className="w-[50px] sm:w-[150px] md:w-[230px] lg:w-[250px] p-3 pl-8 pr-8 border-black border-solid border-2 rounded-md truncate focus:outline-none focus:border-teal-300 placeholder:text-gray-400"
          />
          <img src={arrow} alt="Arrow" className="absolute top-4 right-3 w-5 cursor-pointer" />
        </div>

        <div className="ml-5 mr-2 relative w-full main-search">
          <input
            type="text"
            placeholder="Find Cars, Mobile phones, and More..."
            className="w-full p-3 pr-10 border-black border-2 border-solid rounded-md placeholder:text-ellipsis focus:outline-none focus:border-teal-300"
          />
          <div className="absolute top-1/2 right-3 -translate-y-1/2 bg-[] p-1 rounded">
            <img src={searchwt} alt="Search-icon" className="w-5 filter invert" />
          </div>
        </div>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden ml-3">
          <button onClick={toggleMenu} className="focus:outline-none p-2 rounded hover:bg-slate-200">
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
            </svg>
          </button>
        </div>

        {/* Menu Items for Desktop */}
        <div className="hidden md:flex md:items-center">
          <div className="mx-1 sm:ml-5 sm:mr-5 relative lang">
            <p className="font-bold mr-3">English</p>
            <img src={arrow} alt="Arrow" className="w-5 cursor-pointer" />
          </div>

          {user ? (
            <div className="relative flex items-center flex-col">
              <p style={{ color: '#002f34' }} className="font-bold ml-5 cursor-pointer">
                {user.displayName?.split(' ')[0]}
              </p>
              <p
                style={{ color: '#002f34' }}
                className="font-bold ml-5 cursor-pointer underline"
                onClick={handleLogout}
              >
                Logout
              </p>
            </div>
          ) : (
            <p
              className="font-bold underline ml-5 cursor-pointer"
              style={{ color: '#002f34' }}
              onClick={toggleModal}
            >
              Login
            </p>
          )}

          <div className='w-28 mr-3'>
            <img
              src={addBtn}
              onClick={user ? toggleModalSell : toggleModal}
              className="w-24 mx-1 sm:ml-5 sm:mr-5 shadow-xl rounded-full cursor-pointer "
              alt="Add Button"
            />
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed z-50 w-full bg-slate-100 shadow-md p-4 top-[68px]">

          <div className="relative small-search-box ">
            <img src={search} alt="Search" className="absolute top-4 left-2 w-5 locality-search" />
            <input
              type="text"
              placeholder="search city, area, or locality..."
              className="w-[50px] sm:w-[150px] md:w-[250px] lg:w-[270px] p-3 pl-8 pr-8 border-black border-solid border-2 rounded-md truncate focus:outline-none focus:border-teal-300 placeholder:text-gray-400"
            />
            <img src={arrow} alt="Arrow" className="absolute top-4 right-3 w-5 cursor-pointer" />
          </div>


          <div className="flex flex-col space-y-4">
            <div className="flex items-center lang">
              <p className="font-bold mr-3">English</p>
              <img src={arrow} alt="Arrow" className="w-5 cursor-pointer" />
            </div>

            {user ? (
              <div className="flex flex-col space-y-2">
                <p style={{ color: '#002f34' }} className="font-bold cursor-pointer">
                  {user.displayName?.split(' ')[0]}
                </p>
                <p
                  style={{ color: '#002f34' }}
                  className="font-bold cursor-pointer underline"
                  onClick={handleLogout}
                >
                  Logout
                </p>
              </div>
            ) : (
              <p
                className="font-bold underline cursor-pointer"
                style={{ color: '#002f34' }}
                onClick={toggleModal}
              >
                Login
              </p>
            )}

            <img
              src={addBtn}
              onClick={user ? toggleModalSell : toggleModal}
              className="w-24 shadow-xl rounded-full cursor-pointer"
              alt="Add Button"
            />
          </div>
        </div>
      )}

      <div className="w-full relative z-0 flex shadow-md p-2 pt-20 pl-10 pr-10 sm:pl-44 md:pr-44 sub-lists">
        <ul className="list-none flex items-center justify-between w-full">
          <div
            className="flex flex-shrink-0 cursor-pointer" 
            onClick={() => onCategorySelect(null)} 
          >
            <p className="font-semibold uppercase all-cats"> All categories</p>
            <img className="w-4 ml-2" src={arrow} alt="Arrow" />
          </div>

          <li className="cursor-pointer" onClick={() => onCategorySelect('Cars')}>Cars</li>
          <li className="cursor-pointer" onClick={() => onCategorySelect('Shirt')}>Shirt</li>
          <li className="cursor-pointer" onClick={() => onCategorySelect('Shoes')}>Shoes</li>
          <li className="cursor-pointer" onClick={() => onCategorySelect('Apartment')}>For sale: Houses & Apartments</li>
          <li className="cursor-pointer" onClick={() => onCategorySelect('Scooter')}>Scooter</li>
          <li className="cursor-pointer" onClick={() => onCategorySelect('Commercial & Other Vehicles')}>Commercial & Other Vehicles</li>
          <li className="cursor-pointer" onClick={() => onCategorySelect('For rent: Houses & Apartments')}>For rent: Houses & Apartments</li>
        </ul>
      </div>
    </div>
  );
}