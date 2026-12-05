import { RouterProvider } from 'react-router-dom';
import { EstateProvider } from './context';
import { router } from './router';

export function App() {
  return (
    <EstateProvider>
      <RouterProvider router={router} />
    </EstateProvider>
  );
}
