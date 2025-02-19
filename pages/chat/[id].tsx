import { Chat } from 'components/chat';
import { Historical } from 'components/historical';
import React from 'react';


const HomePage: React.FC = () => {

  return (
    <div className='flex h-[100vh] w-[100vw]'>
      <Historical />
      <Chat />
    </div>
  );
};

export default HomePage;
