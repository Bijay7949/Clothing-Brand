import "./App.css";
import { Route,Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";

function App() {
  return (
  <>
<Routes>
  <Route path="/" element={<Home/>}></Route>
  <Route path="/about" element={<About/>} ></Route>
  <Route path="/shop" element={<Shop/>}></Route>
</Routes>
  </>
  );
}

export default App;
