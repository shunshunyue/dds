import React from 'react';
import styles from './faq.module.less';
import { StartButton } from 'components/startButton';

const FAQPage = () => {
  return (
    <div className={styles.container}>
      <h1>DeepSeek R1 FAQ: Everything You Need to Know</h1>
      <section>
        <h2>Introduction</h2>
        <p>
          Have questions about DeepSeek R1? Below you'll find answers to some of the most commonly asked questions. If you need further assistance, feel free to reach out to our team.
        </p>
      </section>
      <section>
        <h2>What is DeepSeek R1?</h2>
        <p>
          DeepSeek R1 is an AI-powered chatbot designed to automate customer support interactions. It uses advanced natural language processing (NLP) and machine learning to understand and respond to customer inquiries instantly, 24/7.
        </p>
      </section>
      <section>
        <h2>How does DeepSeek R1 work?</h2>
        <p>
          DeepSeek R1 works by analyzing incoming customer queries, understanding the intent behind the message, and providing accurate, relevant responses in real-time. It integrates seamlessly into your website, app, or other customer service platforms.
        </p>
      </section>
      <section>
        <h2>How much does DeepSeek R1 cost?</h2>
        <p>
          DeepSeek R1 is priced at $19.99/month, offering great value for businesses looking to enhance their customer service operations without incurring high costs.
        </p>
      </section>
      <section>
        <h2>Can I integrate DeepSeek R1 with my website?</h2>
        <p>
          Yes! DeepSeek R1 can be easily integrated into your website by pasting a simple code snippet into your site's HTML. If you need help with the integration, our support team is available to assist you.
        </p>
      </section>
      <section>
        <h2>Is DeepSeek R1 customizable?</h2>
        <p>
          Absolutely! DeepSeek R1 allows you to customize the chatbot's appearance, responses, and behavior to match your brand's tone and meet your business needs.
        </p>
      </section>
      <section>
        <h2>What kind of businesses can benefit from DeepSeek R1?</h2>
        <p>
          DeepSeek R1 is suitable for any business that needs to automate customer support, including retail, e-commerce, tech support, and service-oriented businesses.
        </p>
      </section>
      <section>
        <h2>Can DeepSeek R1 handle multiple languages?</h2>
        <p>
          Yes, DeepSeek R1 is capable of understanding and responding in multiple languages, making it a versatile solution for global businesses.
        </p>
      </section>
      <section>
        <h2>Conclusion</h2>
        <p>
          If you have more questions or need personalized support, feel free to contact us. We're here to help you get the most out of DeepSeek R1.
        </p>
      </section>
      <section>
        <h2>Call to Action (CTA)</h2>
        <p>

          Want to see how DeepSeek R1 can work for your business? Start your free trial today!<StartButton />
        </p>
      </section>
    </div>
  );
};

export default FAQPage; 