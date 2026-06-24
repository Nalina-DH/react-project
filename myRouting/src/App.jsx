import Navbar from "./Components/NavBar";
import Home from "./Components/Home";
import About from "./Components/About";

function App() {
  return (
    <>
      <h1>Kodnest</h1>
      <Navbar />

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;