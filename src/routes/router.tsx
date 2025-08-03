import { createBrowserRouter } from 'react-router';
import App from '@/App';
import About from '@/pages/About';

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
]);

export default router;
