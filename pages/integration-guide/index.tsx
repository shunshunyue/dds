import React from 'react';
import styles from './integration-guide.module.less';
import { StartButton } from 'components/startButton';

const IntegrationGuide = () => {
  return (
    <div className={styles.container}>
      <h1>How to Integrate DeepSeek R1 with Your Website in 5 Easy Steps</h1>
      <section>
        <h2>Introduction</h2>
        <p>
          Integrating AI-powered chat support on your website can significantly improve the way you engage with customers. DeepSeek R1 offers an easy-to-use solution that automates responses, improves customer experience, and boosts satisfaction. Follow these simple steps to integrate DeepSeek R1 into your website today.
        </p>
      </section>
      <section>
        <h2>Step 1: Create an Account on DeepSeek R1</h2>
        <p>
          {" First, sign up for an account on the DeepSeek R1 website. Once you're signed in, you'll be able to access the dashboard where you can manage your settings."}
        </p>
      </section>
      <section>
        <h2>Step 2: Access the Integration Settings</h2>
        <p>
          In your DeepSeek R1 dashboard, navigate to the Settings section. Here, you will find the integration settings where you can configure your chatbot.
        </p>
      </section>
      <section>
        <h2>Step 3: Copy the Integration Code</h2>
        <p>
          {"Once you've configured your preferences (such as the chatbot's appearance and behavior), copy the integration code provided in the dashboard. This code will allow you to embed the chatbot on your site."}
        </p>
      </section>
      <section>
        <h2>Step 4: Paste the Code on Your Website</h2>
        <p>
          {" To integrate the chatbot, simply paste the code into the &lt;head&gt; section of your website's HTML code. If you're using a website builder (like WordPress, Wix, etc.), there are often specific instructions for inserting code into your site's settings."}
        </p>
      </section>
      <section>
        <h2>Step 5: Customize Your Chatbot Settings</h2>
        <p>
          Return to the DeepSeek R1 dashboard to customize how the chatbot behaves on your site. You can adjust response times, set up automatic replies, and choose predefined FAQs to be displayed.
        </p>
      </section>
      <section>
        <h2>Conclusion</h2>
        <p>
          Integrating DeepSeek R1 into your website is quick and straightforward. By automating customer support with an AI chatbot, you can offer 24/7 assistance, improve response times, and free up your human agents to focus on more complex tasks.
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

export default IntegrationGuide; 