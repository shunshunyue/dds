import React from 'react';
import styles from './SfModal.module.less';
import { useAtom } from 'jotai';
import { upgradeShowAtom } from 'store/upgrade/upgrade';

export const SfModal: React.FC<{
  onStripePayment: () => void;
  onPayPalPayment: () => void;
  loading: boolean;
  loading1: boolean;
}> = ({ onStripePayment, onPayPalPayment, loading, loading1 }) => {
  const [_, setUpgradeShow] = useAtom(upgradeShowAtom);

  return (
    <div className={styles.modal}>
      <button className={styles.closeButton} onClick={() => setUpgradeShow(false)}>×</button>
      <div className={styles.badge}>Limited-Time Offer</div>
      <div className={styles.price}>$19.99/Year</div>
      <div className={styles.originalPrice}>ChatGPT Plus:$240/Year</div>
      <div className={styles.features}>
        <div className={styles.feature}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M16.704 5.296a1 1 0 010 1.408l-8 8a1 1 0 01-1.408 0l-4-4a1 1 0 011.408-1.408L8 12.592l7.296-7.296a1 1 0 011.408 0z" fill="currentColor"/>
          </svg>
          Say goodbye to "Server is Busy"
        </div>
        <div className={styles.feature}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M16.704 5.296a1 1 0 010 1.408l-8 8a1 1 0 01-1.408 0l-4-4a1 1 0 011.408-1.408L8 12.592l7.296-7.296a1 1 0 011.408 0z" fill="currentColor"/>
          </svg>
          No auto-renewal, pay as you go
        </div>
        <div className={styles.feature}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M16.704 5.296a1 1 0 010 1.408l-8 8a1 1 0 01-1.408 0l-4-4a1 1 0 011.408-1.408L8 12.592l7.296-7.296a1 1 0 011.408 0z" fill="currentColor"/>
          </svg>
          Access to future Deepseek model
        </div>
        <div className={styles.feature}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M16.704 5.296a1 1 0 010 1.408l-8 8a1 1 0 01-1.408 0l-4-4a1 1 0 011.408-1.408L8 12.592l7.296-7.296a1 1 0 011.408 0z" fill="currentColor"/>
          </svg>
          Unlimited usage for only $1.67/month
        </div>
      </div>
      <div className={styles.paymentButtons}>
        <button 
          className={`${styles.paymentButton} ${styles.stripeButton} ${loading ? styles.loading : ''}`} 
          onClick={onStripePayment}
          disabled={loading}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 12.5l4.5 4.5 11-11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Pay with Card/Apple Pay/Google Pay/Link
        </button>
        <button 
          className={`${styles.paymentButton} ${styles.paypalButton} ${loading1 ? styles.loading : ''}`} 
          onClick={onPayPalPayment}
          disabled={loading1}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M6.5 4h11c1.5 0 2.5 1 2.5 2.5 0 3-2.5 4.5-5 4.5h-3l-1 5h-3.5l2-10zm1 12l-1 4h3.5l1-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Pay with PayPal
        </button>
      </div>
    </div>
  );
};