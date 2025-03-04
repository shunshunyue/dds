import React from 'react';
import styles from './faq.module.less';
import { StartButton } from 'components/startButton';

const FAQPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>DeepSeek R1 FAQ</h1>
          <p>Everything you need to know about DeepSeek R1</p>
          <div className={styles.tryCard}>
            <h2>Try it Now</h2>
            <p>Want to see how DeepSeek R1 can transform your business?</p>
            <div className={styles.ctaWrapper}>
              <StartButton />
              {/* <div className={styles.ctaBadge}>Free Trial</div> */}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.introCard}>
          <h2>Introduction</h2>
          <p>
            Have questions about DeepSeek R1? Below you'll find answers to some of the most commonly asked questions. If you need further assistance, feel free to reach out to our team.
          </p>
        </div>

        <div className={styles.faqList}>
          <div className={styles.faqItem}>
            <div className={styles.question}>
              <span className={styles.icon}>Q</span>
              <h3>What is DeepSeek R1?</h3>
            </div>
            <div className={styles.answer}>
              <span className={styles.icon}>A</span>
              <p>
                DeepSeek R1 is an AI-powered chatbot designed to automate customer support interactions. It uses advanced natural language processing (NLP) and machine learning to understand and respond to customer inquiries instantly, 24/7.
              </p>
            </div>
          </div>

          <div className={styles.faqItem}>
            <div className={styles.question}>
              <span className={styles.icon}>Q</span>
              <h3>How does DeepSeek R1 work?</h3>
            </div>
            <div className={styles.answer}>
              <span className={styles.icon}>A</span>
              <p>
                DeepSeek R1 works by analyzing incoming customer queries, understanding the intent behind the message, and providing accurate, relevant responses in real-time. It integrates seamlessly into your website, app, or other customer service platforms.
              </p>
            </div>
          </div>

          <div className={styles.faqItem}>
            <div className={styles.question}>
              <span className={styles.icon}>Q</span>
              <h3>How much does DeepSeek R1 cost?</h3>
            </div>
            <div className={styles.answer}>
              <span className={styles.icon}>A</span>
              <p>
                DeepSeek R1 is priced at $19.99/month, offering great value for businesses looking to enhance their customer service operations without incurring high costs.
              </p>
            </div>
          </div>

          <div className={styles.faqItem}>
            <div className={styles.question}>
              <span className={styles.icon}>Q</span>
              <h3>Can I integrate DeepSeek R1 with my website?</h3>
            </div>
            <div className={styles.answer}>
              <span className={styles.icon}>A</span>
              <p>
                Yes! DeepSeek R1 can be easily integrated into your website by pasting a simple code snippet into your site's HTML. If you need help with the integration, our support team is available to assist you.
              </p>
            </div>
          </div>

          <div className={styles.faqItem}>
            <div className={styles.question}>
              <span className={styles.icon}>Q</span>
              <h3>Is DeepSeek R1 customizable?</h3>
            </div>
            <div className={styles.answer}>
              <span className={styles.icon}>A</span>
              <p>
                Absolutely! DeepSeek R1 allows you to customize the chatbot's appearance, responses, and behavior to match your brand's tone and meet your business needs.
              </p>
            </div>
          </div>

          <div className={styles.faqItem}>
            <div className={styles.question}>
              <span className={styles.icon}>Q</span>
              <h3>What types of businesses can benefit from DeepSeek R1?</h3>
            </div>
            <div className={styles.answer}>
              <span className={styles.icon}>A</span>
              <p>
                DeepSeek R1 is suitable for any business that needs to automate customer support, including retail, e-commerce, tech support, and service-oriented businesses.
              </p>
            </div>
          </div>

          <div className={styles.faqItem}>
            <div className={styles.question}>
              <span className={styles.icon}>Q</span>
              <h3>Can DeepSeek R1 handle multiple languages?</h3>
            </div>
            <div className={styles.answer}>
              <span className={styles.icon}>A</span>
              <p>
                Yes, DeepSeek R1 is capable of understanding and responding in multiple languages, making it a versatile solution for global businesses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage; 