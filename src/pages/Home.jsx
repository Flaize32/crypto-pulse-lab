import { useState, useRef, useEffect } from 'react';
import { useFetchCrypto } from '../hooks/useFetchCrypto';
import { useCrypto } from '../context/CryptoContext';
import MarketChart from '../components/MarketChart';
import { Search } from 'lucide-react';

const Home = () => {
  const { coins } = useCrypto();
  const { loading, error } = useFetchCrypto();
  
  // LocalStorage Sync: Load previous search on refresh
  const [search, setSearch] = useState(localStorage.getItem('lastSearch') || '');
  const inputRef = useRef(null);

  // Auto-focus and LocalStorage Effect
  useEffect(() => {
    inputRef.current?.focus();
    localStorage.setItem('lastSearch', search);
  }, [search]);

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="p-20 text-center text-cyan-400 animate-pulse font-mono">Scanning Blockchain...</div>;
  if (error) return <div className="p-20 text-center text-red-500 font-bold">Error: {error}</div>;

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Search Bar - Controlled Input */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-3 text-gray-400" size={20} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for a cryptocurrency..."
            className="w-full bg-gray-800 p-3 pl-12 rounded-lg border border-gray-700 focus:border-cyan-400 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <MarketChart />

        {/* Displaying Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filteredCoins.map(coin => (
            <div key={coin.id} className="p-5 bg-gray-800 rounded-2xl border border-gray-700 hover:border-cyan-500 transition-colors">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={coin.image} alt={coin.name} className="w-8 h-8" />
                  <span className="font-bold text-lg">{coin.name}</span>
                </div>
                <span className={coin.price_change_percentage_24h > 0 ? "text-green-400 font-bold" : "text-red-400 font-bold"}>
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </span>
              </div>
              <p className="mt-4 text-3xl font-mono tracking-tighter">${coin.current_price?.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;