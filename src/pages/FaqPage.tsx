import { HeaderBlack } from '@/components/HeaderBlack'
import { ChevronDown } from 'lucide-react';
import React, { useState } from 'react'

const faqData = [
  {
    category: "About",
    items: [
      {
        question: "What is IgniteRx?",
        answer:
          "IgniteRx stands as your all-encompassing health and wellness partner, addressing a wide spectrum of conditions. Our platform facilitates virtual medical consultations and ensures the delivery of high-quality, affordable prescription treatments within the comfort of your home. While specializing in conditions that may cause patient discomfort, IgniteRx extends its services to acute, subacute, and chronic disease care. Our team of US-based doctors conducts comprehensive patient evaluations and prescribes suitable medication therapies. IgniteRx envisions extending accessible, top-tier healthcare solutions to individuals and communities across multiple states. With an expanding range of services, we ensure comprehensive care regardless of insurance coverage, all at a fraction of competitors’ costs. Explore IgniteRx’ offerings and firsthand experience our swift, complimentary shipping and unmatched online convenience."
      },
      {
        question: "What is the IgniteRx process?",
        answer:
          "Choose the therapy required, click on ‘Start My Visit,’ and respond to a brief set of medical questions. Our team of US-based doctors will thoroughly review your provided information and prescribe medications as necessary. Expect to receive feedback from one of our doctors within approximately 24 hours. In certain States, a video consultation or live chat will be necessary. If so, one of our doctors will reach out to you to conduct and finalize your consultation using the required method."
      },
      {
        question: "How much does IgniteRx cost?",
        answer:
          "If medication therapy is appropriate, you will be able to purchase it through the IgniteRx platform at far lower costs than other sites and even cheaper than your local pharmacy."
      }
    ]
  },

  {
    category: "Other",
    items: [
      { question: "Can I use my health insurance?", answer: "We do not accept insurance. We believe an individual’s access to quality care should not depend on a third party’s opinion. IgniteRx has removed the barriers traditional insurers can cause and replaced them with transparency and convenience. Our prices for your doctor consultation and medication are industry-leading and oftentimes cheaper than using insurance." },
      { question: "Is it legal to prescribe medications online?", answer: "Yes. Each doctor you interact with is licensed to prescribe medicine and treat patients in the state you live in. This allows you to get the medications you need, on your schedule, hassle-free." },
      { question: "Can I use my local pharmacy?", answer: "Yes. You can choose to use your local pharmacy and our doctors can send your prescription to them. However, the cheapest pricing and most convenient option will be through IgniteRx network of affiliated pharmacies. We cannot guarantee drug pricing at your local pharmacy." },
     {
        question: "Which pharmacies are you affiliated with?",
        answer: (
            <>
            <p><strong>The following pharmacies may fill your prescription based on the therapy and medication:</strong></p>

            <br />

            <p>
                <strong>Manifest Pharmacy</strong><br />
                1018 S. Batesville Road<br />
                Greer, SC 29650<br />
                Tel: 888-770-4009<br />
                Monday–Friday 8:00am–5:00pm EST
            </p>

            <br />

            <p>
                <strong>RX Compounding Store</strong><br />
                8950 SW 74th Court<br />
                Suite 101, Miami, Florida 33156<br />
                Tel: 801-477-9444<br />
                Monday–Friday 9:00am–5:00pm EST
            </p>
            </>
        )
        },

      { question: "Who is your provider network?", answer: "Our network includes board-certified physicians across the U.S." },
      { question: "What doctor network are you affiliated with?", answer: "We partner with independent practitioners in multiple states." },
      { question: "When will I be charged for my medication?", answer: "You are charged once your prescription is approved." },
      { question: "Is my information safe?", answer: "Yes, your data is protected and HIPAA-compliant." },
      { question: "How old do I have to be to use your services?", answer: "You must be at least 18 years old." },
      { question: "If I’m having an emergency, what should I do?", answer: "Call 911 or visit your nearest emergency room." },
      { question: "Why do you need my ID and a photo?", answer: "To verify identity as required by U.S. telehealth laws." }
    ]
  },

  {
    category: "Ordering",
    items: [
      { question: "How do I place an order?", answer: "Complete the intake form and follow the checkout steps." },
      { question: "What payment methods do you accept?", answer: "We accept major debit and credit cards." }
    ]
  }
];

const FaqPage = () => {
     const [openIndex, setOpenIndex] = useState(null);

  const toggle = (key) => {
    setOpenIndex(openIndex === key ? null : key);
  };
  return (
    <div>
        <HeaderBlack/>
         <div className="max-w-7xl mx-auto px-6 py-12">
            <section className="relative min-h-[200px] flex items-center justify-center ">
                <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center space-y-4">
                    <h1 className="text-3xl md:text-5xl font-normal  text-center mb-10 tracking-[-0.8px] md:tracking-[-2px]">
                        Frequently Asked Questions
                    </h1>
                    </div>
                </div>
            </section>

            {faqData.map((section, categoryIndex) => (
                <div key={section.category} className="mb-8">
                <h2 className="text-2xl md:text-3xl font-normal mb-4 tracking-[-0.8px] md:tracking-[-2px]">{section.category}</h2>

                <div className="border-t border-gray-200">
                    {section.items.map((item, itemIndex) => {
                    const key = `${categoryIndex}-${itemIndex}`;
                    const isOpen = openIndex === key;

                    return (
                        <div key={key} className="border-b border-gray-200">
                        <button
                            onClick={() => toggle(key)}
                            className="w-full flex justify-between items-center py-4 text-left text-gray-800 hover:text-black"
                        >
                            <span className="text-base md:text-xl text-black tracking-0 md:tracking-[-0.8px]">{item.question}</span>

                            <ChevronDown
                            className={`w-5 h-5 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                            }`}
                            />
                        </button>

                        {isOpen && (
                            <div className="pb-4 text-sm md:text-base  leading-relaxed tracking-[1px] md:tracking-[-0.2px]">
                            {item.answer}
                            </div>
                        )}
                        </div>
                    );
                    })}
                </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default FaqPage