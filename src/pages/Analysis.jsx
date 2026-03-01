import { useCrypto } from '../context/CryptoContext';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Analysis = () => {
  const { coins } = useCrypto();

  // Preparing data for a Market Share visualization
  const data = coins.slice(0, 5).map(coin => ({
    name: coin.name,
    value: coin.market_cap
  }));

  const COLORS = ['#22d3ee', '#818cf8', '#c084fc', '#fb7185', '#fbbf24'];

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white">
      <h2 className="text-3xl font-bold mb-8 text-cyan-400">Market Cap Analysis</h2>
      <div className="bg-gray-800 p-6 rounded-3xl border border-gray-700 h-[500px]">
        <h3 className="text-gray-400 mb-4">Top 5 Assets Share</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={100}
              outerRadius={140}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analysis;