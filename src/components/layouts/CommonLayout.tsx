import type { IChildren } from '@/types';
import Footer from './Footer';
import Navbar from './Navbar';

const CommonLayout = ({ children }: IChildren) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="grow-1">{children}</div>
      <Footer />
    </div>
  );
};

export default CommonLayout;
