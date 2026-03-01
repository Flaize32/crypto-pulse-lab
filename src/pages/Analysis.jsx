import { useCrypto } from '../context/CryptoContext';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Analysis = () => {
  const { coins } = useCrypto();

  // Kinukuha ang top 5 coins para sa visualization
  const data = coins.slice(0, 5).map(coin => ({
    name: coin.name,
    value: coin.market_cap
  }));

  const COLORS = ['#22d3ee', '#818cf8', '#c084fc', '#fb7185', '#fbbf24'];

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white">
      <h2 className="text-3xl font-bold mb-8 text-cyan-400 font-mono tracking-widest uppercase">
        Market Cap Analysis
      </h2>
      
      {/* IMPORTANT: Ang 'style' na may height ay kailangan para sa ResponsiveContainer. 
          Ito ang mag-aayos ng "width/height 0" error mo kanina.
      */}
      <div 
        className="bg-gray-800 p-8 rounded-3xl border border-gray-700 shadow-2xl" 
        style={{ height: "500px", width: "100%" }}
      >
        <h3 className="text-gray-400 mb-6 font-medium">Top 5 Assets Share (Market Cap)</h3>
        
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={80}   // Ginawa nating Donut Chart para mas modern
              outerRadius={140}
              paddingAngle={8}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '10px', color: '#fff' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analysis;