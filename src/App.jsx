import Mainroutes from "./routes/Mainroutes";
import Navbar from "./components/Navbar";
const App = () => {
  return (
    <div className="w-full min-h-screen bg-gray-800 text-white ">
      <div className="w-full h-20 sticky top-0 z-50 flex justify-center align-center mb-10">
        <Navbar />
      </div>
      <div className="px-10 pb-5">
        <Mainroutes />
      </div>
    </div>
  );
};

export default App;
