import { HeaderBlack } from '@/components/HeaderBlack'
import ProductHero from '@/components/Products/ProductHero'
import TrustBadges from '@/components/Products/TrustBadges'
import React from 'react'
import vial from "../../assets/vial.png"
import ProductDescription from '@/components/Products/ProductDescription'
import ed from "../../assets/therapy images/ed.jpg"
import ProductFAQ from '@/components/Products/ProductFAQ'

const ErectileDysfunction = () => {
  return (
    <div>
        <HeaderBlack/>
        <ProductHero
                protocol="WEIGHT LOSS"
                productName="Generic Viagra / Generic Cialis"
                tagline="Fast-acting ED medication"
                additionalInfo=""
                
                medicationVariants={[{
                name: "Tadalafil Cialis 2.5MG",
                }, 
                {
                name: "Tadalafil Cialis 5MG",
                },
                {
                name: "Tadalafil Cialis 10MG",
                
                },
                {
                name: "Tadalafil Cialis 20MG",
                }, 
                {
                name: "Slidenafil Viagra 50MG",
                },
                {
                name: "Slidenafil Viagra 100MG",
                
                }
                ]} 
        
                pricingPlans={[{
                duration: "1 Month",
                prices: {
                    "Tadalafil Cialis 2.5MG": 90,
                    "Tadalafil Cialis 5MG": 90,
                    "Tadalafil Cialis 10MG": 60,
                    "Tadalafil Cialis 20MG": 60,
                    "Slidenafil Viagra 50MG": 60,
                    "Slidenafil Viagra 100MG": 60,
                }
                }, {
                duration: "3 Months",
                prices: {
                    "Tadalafil Cialis 2.5MG": 262,
                    "Tadalafil Cialis 5MG": 262,
                    "Tadalafil Cialis 10MG": 153,
                    "Tadalafil Cialis 20MG": 153,
                    "Slidenafil Viagra 50MG": 153,
                    "Slidenafil Viagra 100MG": 153,
                }
                }, {
                duration: "6 Months",
                prices: {
                    "Tadalafil Cialis 2.5MG": 432,
                    "Tadalafil Cialis 5MG": 432,
                    "Tadalafil Cialis 10MG": 288,
                    "Tadalafil Cialis 20MG": 288,
                    "Slidenafil Viagra 50MG": 288,
                    "Slidenafil Viagra 100MG": 288,
                }
                }, {
                duration: "12 Months",
                prices: {
                    "Tadalafil Cialis 2.5MG": 648,
                    "Tadalafil Cialis 5MG": 648,
                    "Tadalafil Cialis 10MG": 432,
                    "Tadalafil Cialis 20MG": 432,
                    "Slidenafil Viagra 50MG": 432,
                    "Slidenafil Viagra 100MG": 432,
                }
                }]}
                image={vial}
                // onAddToCart={handleAddToCart}
              />
              <TrustBadges/>
              <ProductDescription
                title="What is erectile dysfunction?"
                subtitle="Erectile dysfunction (ED) is a medical condition characterized by the struggle to attain or sustain an erection suitable for sexual activity.

                This is a prevalent challenge for many men that doesn’t adhere to a specific age group and can impact individuals at different phases of life, but its frequency often increases with age. Seeking professional guidance and exploring the available treatments are important steps toward managing and addressing this common concern, allowing for a more fulfilling and comfortable life."
                benefits={[]}
                image={ed}
                // onGetStarted={handleAddToCart}
                 imageAspectRatio="aspect-[3/2]"
        />
        <ProductFAQ 
        items={[
          {
            question: "What are Sildenafil and Tadalafil?",
            answer: (
              <div className="space-y-4">
                <p>Sildenafil and Tadalafil are both an oral tablet, prescription medicines that are FDA approved to treat erectile dysfunction (ED).</p>
              </div>
            )
          },
          {
            question: "How do Sildenafil and Tadalafil work?",
            answer: (
              <div className="space-y-4">
                <p>Sildenafil and Tadalafil are in a group of medications called phosphodiesterase 5 (PDE5) inhibitors. Sildenafil and Tadalafil treat ED by increasing blood flow to the penis during sexual stimulation, which leads to an erection. Sildenafil is taken one hour before sexual activity and its effects last 4-6 hours. Tadalafil can be taken up to 36 hours before sexual activity and therefore is often known as the “weekender”.</p>
              </div>
            )
          },
          {
            question: "What can I expect with Sildenafil and Tadalafil treatment?",
            answer: (
              <div className="space-y-4">
                <p>ED medications work by relaxing the blood vessels in the penis, allowing for increased blood flow when sexually stimulated. This enhanced blood flow can lead to firmer and longer-lasting erections. The onset of action varies between different ED medications. Sildenafil and Tadalafil ideally are taken 1 hour before expected sexual activity but since Tadalafil gives you the ability to obtain an erection for up to 36 hours, Tadalafil gives you extra convenience. Daily Tadalafil at a lower dose (5mg) is also an option and this gives you the ability to obtain an erection without needing to time a dose to match expected sexual activity. ED medications don’t automatically cause an erection. Sexual stimulation is still required to trigger the response. The medication simply enhances the body’s natural response to sexual arousal.</p>
              </div>
            )
          },
          {
            question: "How to take Sildenafil and Tadalafil?",
            answer: (
              <div className="space-y-4">
                <p>Both medications should be taken with a full glass of water and can be taken on an empty stomach or with a normal-sized meal. It’s important to note that Sildenafil and Tadalafil will not give you an erection for the entire period that they are in your system. They simply allow you to achieve a satisfactory erection when you are sexually stimulated.</p>
              </div>
            )
          },
          {
            question: "What are the possible side effects of Sildenafil and Tadalafil?",
            answer: (
              <div className="space-y-4">
                <p>Sildenafil and Tadalafil are both an oral tablet, prescription medicines that are FDA approved to treat erectile dysfunction (ED).</p>
                <ul className="list-disc pl-5 space-y-2">
                <li>
                    <strong>Headache:</strong> This is one of the most common side effects reported with ED medications. It is usually mild and transient.
                </li>
                <li>
                    <strong>Facial flushing:</strong> Some men may experience redness or warmth in the face and neck.
                </li>
                <li>
                    <strong>Nasal congestion:</strong> Stuffy or runny nose can occur as a side effect.
                </li>
                <li>
                    <strong>Upset stomach:</strong> Some men may experience indigestion or gastrointestinal discomfort.
                </li>
                <li>
                    <strong>Dizziness:</strong> ED medications can cause a temporary drop in blood pressure, leading to dizziness in some individuals.
                </li>
                <li>
                    <strong>Vision changes:</strong> Some men may experience mild and temporary changes in vision, such as a blue tinge or blurred vision.
                </li>
                <li>
                    <strong>Back pain or muscle aches:</strong> These side effects are less common but can occur.
                </li>
                <li>
                    <strong>Priapism:</strong> This is a rare but potentially serious side effect. Priapism is a prolonged and painful erection that lasts for more than four hours. It requires immediate medical attention to prevent tissue damage to the penis.
                </li>
                </ul>
                <p>It’s important to note that not everyone will experience these side effects, and they are usually mild and temporary. If you do experience any of these side effects and find them bothersome or persistent, you should contact your healthcare provider.</p>
                <p>It’s also essential to be aware that ED medications may not be suitable for everyone, especially men with certain medical conditions or those taking specific medications. For example, men who have severe heart disease, uncontrolled hypertension, or are taking nitrates for chest pain should avoid ED medications due to potential interactions and health risks.</p>
              </div>
            )
          },
          {
            question: "What should I do if I miss a dose of Sildenafil or Tadalafil?",
            answer: (
              <div className="space-y-4">
                <p>For Sildenafil (all strengths) or Tadalafil (10mg or 20mg), take 1 tablet as needed for sexual activity. Do not take any more than is directed by your doctor. If you are taking daily Tadalafil (5mg), take your dose around the same time each day. If you miss a dose, take that dose once you remember if it’s still within the same-day. If you completely miss your daily dose, do not double up the next day. You can just get back on your normal dosing schedule as prescribed by your doctor.</p>
              </div>
            )
          },
          {
            question: "How should I store Sildenafil or Tadalafil?",
            answer: (
              <div className="space-y-4">
                <p>Keep this medication in the original container that you received it in, tightly closed, and out of reach of children. Store it at room temperature and away from excess heat and moisture (not in the bathroom).</p>
              </div>
            )
          },
        ]}
      />
    </div>
  )
}

export default ErectileDysfunction