import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export interface IChildren {
  children: ReactNode;
}

const CommonLayout = ({ children }: IChildren) => {
  return (
    <>
      <Navbar />
      <div>{children}</div>
      <Footer />
    </>
  );
};

export default CommonLayout;
