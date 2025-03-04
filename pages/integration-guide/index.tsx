import React from 'react';
import styles from './integration.module.less';
import { StartButton } from 'components/startButton';

const IntegrationGuide = () => {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Integration Guide</span>
          <h1>5 Steps to Integrate<br />DeepSeek R1</h1>
          <p>Quick and simple process to add AI-powered customer service to your website</p>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepMeta}>
              <div className={styles.stepNumber}>01</div>
              <div className={styles.stepLine}></div>
            </div>
            <div className={styles.stepContent}>
              <h3>Create DeepSeek R1 Account</h3>
              <p>Register an account on DeepSeek R1 website and access the control panel after login.</p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.stepMeta}>
              <div className={styles.stepNumber}>02</div>
              <div className={styles.stepLine}></div>
            </div>
            <div className={styles.stepContent}>
              <h3>Access Integration Settings</h3>
              <p>Find integration settings in the control panel to start configuring your chatbot.</p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.stepMeta}>
              <div className={styles.stepNumber}>03</div>
              <div className={styles.stepLine}></div>
            </div>
            <div className={styles.stepContent}>
              <h3>Copy Integration Code</h3>
              <p>Copy the generated integration code after completing the configuration.</p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.stepMeta}>
              <div className={styles.stepNumber}>04</div>
              <div className={styles.stepLine}></div>
            </div>
            <div className={styles.stepContent}>
              <h3>Paste Code to Website</h3>
              <p>Add the code to your website's &lt;head&gt; section or follow your website builder's instructions.</p>
            </div>
          </div>

          <div className={styles.step}>
            <div className={styles.stepMeta}>
              <div className={styles.stepNumber}>05</div>
            </div>
            <div className={styles.stepContent}>
              <h3>Customize Bot Settings</h3>
              <p>Return to control panel to adjust bot behavior, including response time and auto-replies.</p>
            </div>
          </div>
        </div>

        <div className={styles.features}>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>⚡️</span>
            <h3>Quick Setup</h3>
            <p>Complete in 5 minutes</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>🤖</span>
            <h3>AI-Powered</h3>
            <p>Smart conversation</p>
          </div>
          <div className={styles.featureCard}>
            <span className={styles.featureIcon}>🎯</span>
            <h3>Reliable</h3>
            <p>Stable performance</p>
          </div>
        </div>

        <div className={styles.cta}>
          <div className={styles.ctaContent}>
            <h2>Ready to Start?</h2>
            <p>Experience AI-powered customer service now</p>
            <StartButton />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationGuide; 