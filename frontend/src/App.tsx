import Leaderboard from './components/Leaderboard';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-4">
          Real-Time Game Engine
        </h1>
        <p className="text-slate-400 text-lg">
          Powered by Redis Sorted Sets and Server-Sent Events
        </p>
      </div>
      
      <Leaderboard />
    </div>
  );
}

export default App;