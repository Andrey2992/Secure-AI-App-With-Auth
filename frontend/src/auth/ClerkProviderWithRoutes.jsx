import { ClerkProvider } from '@clerk/react';
import { BrowserRouter } from 'react-router-dom'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error("Falta la llave VITE_CLERK_PUBLISHABLE_KEY en tu archivo .env")
}

export default function ClerkProviderWithRoutes({ children }) {
  return (
    <BrowserRouter>
      <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        {children}
      </ClerkProvider>
    </BrowserRouter>
  )
}