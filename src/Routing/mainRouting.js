import { createBrowserRouter } from "react-router-dom";
import MyImagesComp from "../component/MyImagesComp";
import HooksComp from "../ReactHooks/HooksComp";
import UseStateComp from "../ReactHooks/UseStateComp";
import UseEffectComp from "../ReactHooks/UseEffectComp";
import Page404Notfound from "../layout/Page404Notfound";
import DashboardComp from "../layout/DashboardComp";
import AddProductComp from "../CRUD/AddProductComp";
import ProductDetailComp from "../CRUD/ProductDetailComp";
import UpdateProductComp from "../CRUD/UpdateProductComp";
import DataListComp from "../layout/DataListComp";
import FormValComp from "../component/FormValComp";
import VirtualDOMComp from "../component/VirtualDOMComp";
import LalithComp from "../task/LalithComp";
import FriendComp from "../task/FriendComp";
import CounterComp from "../task/CounterComp";
import ToggleImage from "../task/ToggleImage";
import ChangeImageComp from "../task/ChangeImageComp";
import StartingPage from "../component/StartingPage";

const router = createBrowserRouter([
  // Dashboard route with child routes
  {
    path: "dashboard",
    element: <DashboardComp />,
    children: [
      { path: "myimages", element: <MyImagesComp /> },
      { path: "datalist", element: <DataListComp /> },
      { path: "addproduct", element: <AddProductComp /> },
      { path: "updateproduct/:id", element: <UpdateProductComp /> },
      { path: "productdetail", element: <ProductDetailComp /> },
      { path: "formval", element: <FormValComp /> },
      { path: "virtualDOM", element: <VirtualDOMComp /> },
    ],
  },
  // Default route
  { path: "/", element: <StartingPage /> },

  {
    path: "tasks",
    children: [
      { path: "task1", element: <LalithComp /> },
      { path: "task2", element: <FriendComp /> },
      { path: "task3", element: <CounterComp /> },
      { path: "task4", element: <ToggleImage /> },
      { path: "task5", element: <ChangeImageComp /> },
    ],
  },
  

  // Child routing example
  {
    path: "hooks",
    element: <HooksComp />,
    children: [
      { path: "usestate", element: <UseStateComp /> },
      { path: "useeffect", element: <UseEffectComp /> },
    ],
  },

  // Wildcard route for 404 page
  { path: "*", element: <Page404Notfound /> },
]);

export default router;