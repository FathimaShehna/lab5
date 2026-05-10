import { createBrowserRouter } from "react-router-dom";
import User from "./User";
import App from "../App";

const router = createBrowserRouter([
     {
        path: "/",
        element: <App />
    },
    {
        path: "/student/:name",
        element: <User />
    }
]);

export default router;