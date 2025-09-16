import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import router from './features/config/routes'
import { RouterProvider } from 'react-router-dom'
import { ApolloProvider } from "@apollo/client/react";
import client from './apollo';
import './main.css'

const element = document.getElementById('root')!;
createRoot(element).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <RouterProvider router={router} />
    </ApolloProvider>
    
  </StrictMode>,
)
