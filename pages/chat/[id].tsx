import { Chat } from 'components/chat';
import { Historical } from 'components/historical';
import React from 'react';
import styles from './index.module.less';
import { Header } from 'components/h2-header';


const HomePage = () => {



  return (
    <div className={styles['root']}>
      <div className={styles['header']}>
        <Header />
      </div>
      <div className={styles['historical']}>
        <Historical />
      </div>
      <div className={styles['Chat']}>
        <Chat />
      </div>
    </div>
  );
};

export default HomePage;
