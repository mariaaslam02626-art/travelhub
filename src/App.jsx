import { useState } from 'react';
import './App.css';

import parisImage from './assets/paris.jpg';
import istanbulImage from './assets/istanbul.jpg';
import maldivesImage from './assets/maldives.jpg';
import tokyoImage from './assets/tokyo.jpg';
import dubaiImage from './assets/dubai.jpg';
import hunzaImage from './assets/hunza.jpg';

const destinations = [
  {
    id: 1,
    name: 'Paris',
    country: 'France',
    image: parisImage,
  },
  {
    id: 2,
    name: 'Istanbul',
    country: 'Turkey',
    image: istanbulImage,
  },
  {
    id: 3,
    name: 'Maldives',
    country: 'Maldives',
    image: maldivesImage,
  },
  {
    id: 4,
    name: 'Tokyo',
    country: 'Japan',
    image: tokyoImage,
  },
  {
    id: 5,
    name: 'Dubai',
    country: 'United Arab Emirates',
    image: dubaiImage,
  },
  {
    id: 6,
    name: 'Hunza Valley',
    country: 'Pakistan',
    image: hunzaImage,
  },
];

function App() {
  const [favourites, setFavourites] = useState([]);
  const [showFavourites, setShowFavourites] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loginError, setLoginError] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [signupError, setSignupError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState('');

  const addToFavourites = (destination) => {
    setFavourites((currentFavourites) => [
      ...currentFavourites,
      destination,
    ]);
  };

  const removeFromFavourites = (destinationId) => {
    setFavourites((currentFavourites) =>
      currentFavourites.filter(
        (destination) => destination.id !== destinationId
      )
    );
  };

  const search = searchTerm.trim().toLowerCase();

  const filteredDestinations = destinations.filter(
    (destination) =>
      destination.name.toLowerCase().includes(search) ||
      destination.country.toLowerCase().includes(search)
  );

  const handleLogin = (event) => {
    event.preventDefault();

    if (!email.trim() || !phone.trim()) {
      setLoginError('Please enter both your email and phone number.');
      return;
    }

    if (!/^\d{11}$/.test(phone)) {
      setLoginError('Phone number must contain exactly 11 digits.');
      return;
    }

    setLoginError('');
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPhone('');
    setShowFavourites(false);
  };

  const openLogin = () => {
    setShowLogin(true);
    setShowSignup(false);
    setLoginError('');
    setSignupError('');
    setSignupSuccess('');
  };

  const openSignup = () => {
    setShowSignup(true);
    setShowLogin(false);
    setSignupError('');
    setSignupSuccess('');
  };

  const handleSignup = (event) => {
    event.preventDefault();

    if (
      !signupName.trim() ||
      !signupEmail.trim() ||
      !signupPhone.trim() ||
      !signupPassword ||
      !confirmPassword
    ) {
      setSignupError('Please fill in all fields.');
      setSignupSuccess('');
      return;
    }

    if (!/^\d{11}$/.test(signupPhone)) {
      setSignupError('Phone number must contain exactly 11 digits.');
      setSignupSuccess('');
      return;
    }

    if (signupPassword.length < 6) {
      setSignupError('Password must contain at least 6 characters.');
      setSignupSuccess('');
      return;
    }

    if (signupPassword !== confirmPassword) {
      setSignupError('Passwords do not match.');
      setSignupSuccess('');
      return;
    }

    setSignupError('');
    setSignupSuccess(
      'Account created successfully! You can now log in.'
    );

    setEmail(signupEmail);
    setPhone(signupPhone);

    setSignupName('');
    setSignupEmail('');
    setSignupPhone('');
    setSignupPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h1 className="logo">TravelHub</h1>

        <div className="nav-links">
          <button
            onClick={() => {
              setShowFavourites(false);
              setShowLogin(false);
              setShowSignup(false);
            }}
          >
            Home
          </button>

          <button
            onClick={() => {
              setShowFavourites(true);
              setShowLogin(false);
              setShowSignup(false);
            }}
          >
            Favourites ({favourites.length})
          </button>

          {isLoggedIn ? (
            <button onClick={handleLogout}>Logout</button>
          ) : (
            <button onClick={openLogin}>Login</button>
          )}
        </div>

        <input
          type="text"
          placeholder="Search destinations..."
          className="search-input"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </nav>

      <main className="home">
        {showLogin ? (
          <section className="login-section">
            <div className="login-card">
              <h2>Welcome to TravelHub</h2>

              <p>Login to continue your travel journey.</p>

              <form onSubmit={handleLogin}>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                />

                <input
                  type="tel"
                  placeholder="Phone number (11 digits)"
                  value={phone}
                  maxLength="11"
                  onChange={(event) => {
                    const value = event.target.value;

                    if (/^\d*$/.test(value)) {
                      setPhone(value);
                    }
                  }}
                />

                {loginError && (
                  <p className="login-error">{loginError}</p>
                )}

                <button
                  type="submit"
                  className="login-button"
                >
                  Login
                </button>
              </form>

              <p className="account-switch">
                Don't have an account?
                <button
                  type="button"
                  className="switch-button"
                  onClick={openSignup}
                >
                  Sign Up
                </button>
              </p>
            </div>
          </section>
        ) : showSignup ? (
          <section className="login-section">
            <div className="login-card">
              <h2>Create an Account</h2>

              <p>
                Join TravelHub and start exploring the world.
              </p>

              <form onSubmit={handleSignup}>
                <input
                  type="text"
                  placeholder="Full name"
                  value={signupName}
                  onChange={(event) =>
                    setSignupName(event.target.value)
                  }
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={signupEmail}
                  onChange={(event) =>
                    setSignupEmail(event.target.value)
                  }
                />

                <input
                  type="tel"
                  placeholder="Phone number (11 digits)"
                  value={signupPhone}
                  maxLength="11"
                  onChange={(event) => {
                    const value = event.target.value;

                    if (/^\d*$/.test(value)) {
                      setSignupPhone(value);
                    }
                  }}
                />

                <input
                  type="password"
                  placeholder="Password (minimum 6 characters)"
                  value={signupPassword}
                  onChange={(event) =>
                    setSignupPassword(event.target.value)
                  }
                />

                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                />

                {signupError && (
                  <p className="login-error">{signupError}</p>
                )}

                {signupSuccess && (
                  <p className="signup-success">
                    {signupSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  className="login-button"
                >
                  Create Account
                </button>
              </form>

              <p className="account-switch">
                Already have an account?
                <button
                  type="button"
                  className="switch-button"
                  onClick={openLogin}
                >
                  Login
                </button>
              </p>
            </div>
          </section>
        ) : !showFavourites ? (
          <>
            <h2>Explore the World</h2>

            <p>
              Discover beautiful destinations around the world.
            </p>

            {filteredDestinations.length === 0 ? (
              <p>No destinations found.</p>
            ) : (
              <div className="destination-grid">
                {filteredDestinations.map((destination) => {
                  const isFavourite = favourites.some(
                    (favourite) =>
                      favourite.id === destination.id
                  );

                  return (
                    <div
                      className="destination-card"
                      key={destination.id}
                    >
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="destination-image"
                      />

                      <div className="destination-content">
                        <h3>{destination.name}</h3>

                        <p>{destination.country}</p>

                        <button
                          className="favorite-button"
                          onClick={() =>
                            isFavourite
                              ? removeFromFavourites(
                                  destination.id
                                )
                              : addToFavourites(destination)
                          }
                        >
                          {isFavourite
                            ? 'Remove from Favourites'
                            : 'Add to Favourites'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <>
            <h2>Your Favourites</h2>

            {favourites.length === 0 ? (
              <p>
                You haven't added any destinations to your
                favourites yet.
              </p>
            ) : (
              <div className="destination-grid">
                {favourites.map((destination) => (
                  <div
                    className="destination-card"
                    key={destination.id}
                  >
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="destination-image"
                    />

                    <div className="destination-content">
                      <h3>{destination.name}</h3>

                      <p>{destination.country}</p>

                      <button
                        className="favorite-button"
                        onClick={() =>
                          removeFromFavourites(
                            destination.id
                          )
                        }
                      >
                        Remove from Favourites
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;