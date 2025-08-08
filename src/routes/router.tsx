import { createBrowserRouter } from 'react-router';
import App from '@/App';
import About from '@/pages/About';

import Register from '@/pages/Register';
import Login from '@/pages/Login';

const router = createBrowserRouter([
  {
    path: '',
    Component: App,
    children: [
      {
        path: 'about',
        Component: About,
      },
    ],
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
]);

export default router;
