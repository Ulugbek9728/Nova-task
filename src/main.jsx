import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider,} from "react-router-dom";
import "./main.css"
import PageNotFound from "./Components/PageNotFound.jsx";
import "./utils/i18n";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css"
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import Login from "./login/Login.jsx";
import SignUp from "./login/SignUp.jsx";
import {Provider} from "react-redux";
import store, {persistor} from "./store/store.jsx";
import {PersistGate} from "redux-persist/integration/react";
import ProdactInfo from "./Pages/ProdactInfo.jsx";
import Karzinka from "./Pages/Karzinka.jsx";


const queryClient = new QueryClient();

const router = createBrowserRouter([
    {
        path: "/",
        element: (<App/>),
        errorElement: <PageNotFound/>,
        children: []
    },
    {
        path: "login",
        element: <Login/>,
    },
    {
        path: "register",
        element: <SignUp/>,
    },
    {
        path: "profile",
        element: <SignUp/>,
    },
    {
        path: "product/:id",
        element: (<ProdactInfo/>),
    },
    {
        path: "store",
        element: <Karzinka/>,
    },
])

ReactDOM.createRoot(document.getElementById('root')).render(
    <QueryClientProvider client={queryClient}>
        <React.StrictMode>
            <div className="dark:bg-darkBlue bg-blue-50 min-h-screen">

                <ToastContainer/>
                <Provider store={store}>
                    <PersistGate loading={null} persistor={persistor}>
                        <RouterProvider router={router}/>

                    </PersistGate>
                </Provider>
            </div>
        </React.StrictMode>
    </QueryClientProvider>
)
