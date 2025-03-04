import React from 'react';
import styles from './comparison.module.less';
import { StartButton } from 'components/startButton';

const ComparisonPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.heroSection}>
        <h1>Why DeepSeek R1 is the Superior AI Chatbot for Your Business</h1>
      </div>

      <div className={styles.grid}>
        <div className={styles.comparisonCard}>
          <h2>Integration & Setup</h2>
          <div className={styles.productComparison}>
            <div className={styles.product}>
              <h3>DeepSeek R1</h3>
              <p>Seamless integration with websites, apps, and customer service platforms. Simple code embedding with clear documentation and ongoing support.</p>
            </div>
            <div className={styles.product}>
              <h3>Monica</h3>
              <p>Integration available but requires complex configuration. Additional setup needed for certain platforms.</p>
            </div>
            <div className={styles.product}>
              <h3>ChatGPT</h3>
              <p>Requires developer expertise for integration. Best suited for technically advanced teams.</p>
            </div>
          </div>
        </div>

        <div className={styles.comparisonCard}>
          <h2>Customization & Flexibility</h2>
          <div className={styles.productComparison}>
            <div className={styles.product}>
              <h3>DeepSeek R1</h3>
              <p>Highly customizable response patterns, behavior, and appearance. Tailored to match your brand voice and specific customer needs.</p>
            </div>
            <div className={styles.product}>
              <h3>Monica</h3>
              <p>Limited customization options. Focused on predefined workflows rather than adaptability.</p>
            </div>
            <div className={styles.product}>
              <h3>ChatGPT</h3>
              <p>Flexible but lacks business-specific customization without extensive development.</p>
            </div>
          </div>
        </div>

        <div className={styles.comparisonCard}>
          <h2>Pricing & Value</h2>
          <div className={styles.productComparison}>
            <div className={styles.product}>
              <h3>DeepSeek R1</h3>
              <p>Just $19.99/month with all features included. No hidden costs. Perfect for businesses of all sizes.</p>
            </div>
            <div className={styles.product}>
              <h3>Monica</h3>
              <p>Variable pricing structure. Higher costs for small businesses. Premium features require additional payment.</p>
            </div>
            <div className={styles.product}>
              <h3>ChatGPT</h3>
              <p>Free version available, but business use requires GPT-4 subscription. Costly for high-volume usage.</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.conclusion}>
        <h2>The Clear Choice for Business Success</h2>
        <p>
          DeepSeek R1 delivers the perfect balance of usability, affordability, and powerful features.
          Whether you're a startup or an enterprise, we provide the tools you need for exceptional customer support.
        </p>
      </div>

      <section className={styles.ctaSection}>
        <h2>Ready to Transform Your Customer Support?</h2>
        <p>Start your free trial today and experience the DeepSeek R1 difference!</p>
        <StartButton />
      </section>
    </div>
  );
};

export default ComparisonPage; 