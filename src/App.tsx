import CommonLayout from './components/layouts/CommonLayout';
import { Outlet } from 'react-router';

const App = () => {
  return (
    <>
      <CommonLayout>
        <Outlet />
      </CommonLayout>
    </>
  );
};

export default App;
