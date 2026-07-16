import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Skills from "./pages/Skill";

export const Menus = [
  {
    path: "/",
    title: "Home",
    element: <Home />,
  },
  {
    path: "/About",
    title: "About",
    element: <About />,
  },
  {
    path: "/Skills",
    title: "Skills",
    element: <Skills />,
  },
  {
    path: "/Contact",
    title: "Contact",
    element: <Contact />,
  },
  
];

function App() {
  return (
    <>
      <Routes>
        {Menus.map((ele) => (
          <Route path={ele.path} element={ele.element} />
        ))}
      </Routes>
    </>
  );
}

export default App;