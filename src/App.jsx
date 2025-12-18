import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header/Header";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Content from "./components/Content/Content";


function App() {
  return (
    <>
      <Header />  
      <Content />
      <Routes>
        <Route path="/" element={<Home />}>
          Home
        </Route>
        <Route path="/Profile" element={<Profile />}>
          Profile
        </Route>
        <Route path="/Settings" element={<Settings />}>
          Settings
        </Route>
      </Routes>
    </>
  );
}

export default App;
