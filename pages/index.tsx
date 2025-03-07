import { Chat } from 'components/chat';
import { Historical } from 'components/historical';
import React, { useEffect } from 'react';
import styles from './index.module.less';
import { Header } from 'components/h2-header';
import { useRouter } from 'next/router';
import { upgradeShowAtom } from 'store/upgrade/upgrade';
import { useSetAtom } from 'jotai';
import { NextPageContext } from 'next';
import { getLanguageFromCookies } from 'common/api-lib';

export const getServerSideProps = async (context: NextPageContext) => {
  const lang = getLanguageFromCookies(context);
  return {
    props: {
      lang,
    },
  };
};


const HomePage = () => {
  const setUpgradeShow = useSetAtom(upgradeShowAtom)
  const router = useRouter()
  const { trigger } = router.query
  useEffect(() => {
    if (!trigger) return
    if (trigger === 'ext_chrome_btm_upgrd') {
      setUpgradeShow(true)
    }

  }, [trigger])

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
