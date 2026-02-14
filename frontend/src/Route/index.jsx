import { createBrowserRouter } from "react-router-dom";
import { Home } from '../Pages/Home';
import { Login } from '../Pages/Login';
import { SignUp } from '../Pages/SignUp';
import { NotFound } from '../Pages/NotFound';
import { Layouts } from '../Pages/Layouts';
import { Tasks } from "../Pages/Tasks";
import { TaskUpdate } from '../Pages/TaskUpdate';
import { Search } from '../Pages/Search';
import { Filter } from '../Pages/Filter';
export const Router = createBrowserRouter([
    {
        element: <Layouts />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: '/Login',
                element: <Login />
            },
            {
                path: '/SignUp',
                element: <SignUp />
            },
            {
                path: '/Tasks',
                element: <Tasks />
            },
            {
                path: '/Tasks/Update/:id',
                element: <TaskUpdate />
            },
            {
                path: '/Search',
                element: <Search />
            },
            {
                path: '/Filter',
                element: <Filter />

            },
            {
                path: '*',
                element: <NotFound />
            }
        ]
    }

]);