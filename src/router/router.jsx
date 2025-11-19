import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Ganjil from "../pages/uuk/ganjil/Ganjil";
import Genap from "../pages/uuk/genap/Genap";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/uuk/ganjil",
    element: <Ganjil />,
  },
  {
    path: "/uuk/genap",
    element: <Genap />,
  },
]);

export default router;