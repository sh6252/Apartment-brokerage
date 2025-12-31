import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Provider} from "react-redux"
import {store} from './store/store.jsx'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import {routes} from './pages/appRouter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <Provider store={store}>
     <RouterProvider router={routes} >
    <App />
    </RouterProvider>
    </Provider>
  </StrictMode>,
)
