import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import MainLayout from "./layouts/MainLayout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SecondaryLayout from "./layouts/SecondaryLayout";
import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <>
      <UserProvider>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />}></Route>
            <Route path="/about" element={<About />}></Route>
          </Route>
        </Routes>
        <Routes>
          <Route path="/" element={<SecondaryLayout />}>
            <Route path="/contact" element={<Contact />}></Route>
          </Route>
        </Routes>
      </UserProvider>
    </>
  );
}

export default App;
