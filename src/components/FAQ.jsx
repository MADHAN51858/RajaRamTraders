import { useState, useCallback } from 'react';

const FAQSection = () => {
  const faqData = [
    {
      id: 'faq-1',
      question: "What are your minimum order quantities?",
      answer: "MOQs vary by product but are flexible based on client needs. We're happy to accommodate startup brands and bulk buyers alike."
    },
    {
      id: 'faq-2',
      question: "Do you offer private labeling and custom packaging?",
      answer: "Yes, we specialize in tailored branding and packaging to suit your market. This includes private labels, customized designs, and specialized packaging formats."
    },
    {
      id: 'faq-3',
      question: "Are your products certified for export?",
      answer: "Absolutely. All products meet international standards and come with the required documentation for export, including certificates of analysis, MSDS, and more."
    },
    {
      id: 'faq-4',
      question: "How long does shipping usually take?",
      answer: "Shipping generally takes 2–4 weeks, depending on destination and order volume. Express options are also available upon request."
    },
    {
      id: 'faq-5',
      question: "Can I request a product sample before ordering?",
      answer: "Yes, we offer sample units on request, with applicable shipping charges. This helps you assess quality before placing a bulk order."
    },
    {
      id: 'faq-6',
      question: "What quality and standards do your products meet?",
      answer: "Our products are manufactured in facilities that adhere to internationally recognized standards such as ISO, GMP (Good Manufacturing Practices), and HACCP. We also ensure compliance with relevant FSSAI and FDA guidelines, depending on the product and target market. Each product goes through rigorous testing to ensure safety, efficacy, and consistency."
    },
    {
      id: 'faq-7',
      question: "How do you ensure consistent product quality and traceability?",
      answer: "We follow a strict quality control process at every stage—from raw material sourcing to final packaging. Each batch is individually tested and documented, ensuring full traceability through a batch tracking system. Our team uses standardized formulations, quality checkpoints, and documentation to maintain high and consistent product standards."
    },
    {
      id: 'faq-8',
      question: "Can you assist with logistical and shipping arrangements?",
      answer: "Yes, we provide comprehensive logistics support, including domestic and international shipping. Whether you need help with custom clearance, freight forwarding, or last-mile delivery, our logistics team ensures smooth and timely dispatch. We work with trusted courier and freight partners to offer cost-effective and reliable shipping solutions."
    },
    {
      id: 'faq-9',
      question: "Do you offer product customization or specialized blends?",
      answer: "Absolutely! We specialize in custom formulations and private labeling. Whether you need a unique supplement blend, flavor modification, or branded packaging, our R&D team can work closely with you to develop tailored solutions that align with your market needs."
    }
  ];

  // Use object-based state instead of array
  const [openStates, setOpenStates] = useState({});

  const toggleFAQ = useCallback((index) => {
    setOpenStates(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl  text-gray-800 mb-4">
            Frequently Asked
          </h2>
          <h3 className="text-4xl md:text-6xl font-medium" style={{color: 'oklch(62.7% 0.194 149.214)'}}>
            Questions
          </h3>
          <div className="w-20 h-1 mx-auto mt-2" style={{backgroundColor: 'oklch(62.7% 0.194 149.214)'}}></div>
          <p className="text-gray-600 md:text-1xl text-lg mt-6">
            Answers to your questions -&gt; clear, quick, helpful, and always reliable.
          </p>
        </div>

        {/* FAQ Container with Left and Right Columns */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Column */}
          <div className="flex-1 flex flex-col gap-4">
            {faqData.slice(0, Math.ceil(faqData.length / 2)).map((faq, index) => (
              <div key={faq.id} className="rounded-lg overflow-hidden">
                {/* Question Button */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-4 text-left text-white font-medium flex items-center justify-between"
                  style={{backgroundColor: 'oklch(62.7% 0.194 149.214)', borderRadius: '8px 8px 0 0'}}
                >
                  <span className="text-sm md:text-base pr-4">{faq.question}</span>
                  <svg 
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                      openStates[index] ? 'rotate-180' : ''
                    }`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Answer Section */}
                {openStates[index] && (
                  <div 
                    className="px-6 py-4 bg-white text-gray-800 text-sm leading-relaxed"
                    style={{ 
                      border: '2px solid oklch(62.7% 0.194 149.214)',
                      borderTop: 'none',
                      borderRadius: '0 0 8px 8px'
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="flex-1 flex flex-col gap-4">
            {faqData.slice(Math.ceil(faqData.length / 2)).map((faq, index) => {
              const actualIndex = index + Math.ceil(faqData.length / 2);
              return (
                <div key={faq.id} className="rounded-lg overflow-hidden">
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFAQ(actualIndex)}
                    className="w-full px-6 py-4 text-left text-white font-medium flex items-center justify-between"
                    style={{backgroundColor: 'oklch(62.7% 0.194 149.214)', borderRadius: '8px 8px 0 0'}}
                  >
                    <span className="text-sm md:text-base pr-4">{faq.question}</span>
                    <svg 
                      className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                        openStates[actualIndex] ? 'rotate-180' : ''
                      }`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Answer Section */}
                  {openStates[actualIndex] && (
                    <div 
                      className="px-6 py-4 bg-white text-gray-800 text-sm leading-relaxed"
                      style={{ 
                        border: '2px solid oklch(62.7% 0.194 149.214)',
                        borderTop: 'none',
                        borderRadius: '0 0 8px 8px'
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;