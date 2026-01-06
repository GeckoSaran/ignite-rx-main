import { HeaderBlack } from '@/components/HeaderBlack'
import ProductHero from '@/components/Products/ProductHero'
import React from 'react'
import vial from "../../assets/vial.png"
import TrustBadges from '@/components/Products/TrustBadges'
import { ArrowRight } from 'lucide-react'
import ProductDescription from '@/components/Products/ProductDescription'
import weightloss1 from "../../assets/therapy images/weightloss (1).jpg"
import weightloss2 from "../../assets/therapy images/weightloss (2).jpg"
import weightloss3 from "../../assets/therapy images/weightloss (3).jpg"
import ProductFAQ from '@/components/Products/ProductFAQ'

const WeightLoss = () => {
    const faqItems = [{
    question: "What Are GLP-1 Medications?",
    answer: <div className="space-y-3">
          <p>GLP-1 medications are a class of prescription drugs that not only improves blood sugar control but may also lead to weight loss. This class of drugs is commonly called glucagon-like peptide 1 (GLP-1) agonists. Weight loss can vary, depending on which GLP-1 drug you use and the dosage.</p>
          <p>Some of the more common side effects include: Nausea, Vomiting, Diarrhea.</p>
          <p>Side effects can often be mitigated by correctly titrating your dosage upward, so you'll want to ensure that you are taking the medication exactly as prescribed by your provider to minimize risk and/or severity of side effects. Anti-nausea medications such as ondansetron (generic Zofran) are also helpful to assist in mitigating nausea.</p>
          <p>Low blood sugar levels (hypoglycemia) are a more serious risk linked to the GLP-1 class of drugs. But the risk of low blood sugar levels often only goes up if you're also taking another drug known to lower blood sugar at the same time, such as sulfonylureas or insulin. The GLP-1 class of drugs isn't recommended if you have a personal or family history of medullary thyroid cancer or multiple endocrine neoplasia. Lab studies have linked these drugs with thyroid tumors in rats. But until more long-term studies are done, the risk to humans isn't known. The GLP-1 class of drugs is also not recommended if you've had pancreatitis.</p>
        </div>
  }, {
    question: "How to take GLP-1 medication?",
    answer: <div className="space-y-3">
          <p>It is important to follow the prescribed doses and directions from your provider accurately in order to minimize risk and/or severity of potential side effects. If you have any questions regarding how to properly take your medication once you receive it, please reach out to us before taking for proper guidance from a licensed medication professional. Taking doses other than what is prescribed by your provider may have unintended and potentially dangerous side effects.</p>
        </div>
  }, {
    question: "What should I do if I miss a dosage?",
    answer: <div className="space-y-3">
          <p>If you miss a dosage on your day of the week, please reach out to us before continuing your dosage. You may need to lessen your dosage for your next dose in order to minimize risk and/or severity of potential side effects.</p>
        </div>
  }, {
    question: "How should I store GLP-1 medications?",
    answer: <div className="space-y-3">
          <p>These medications should be stored in the refrigerator between doses. GLP-1 medications are sensitive to temperature and could degrade if not stored properly.</p>
        </div>
  }, {
    question: "When should I take my dose of GLP-1 medication?",
    answer: <div className="space-y-3">
          <p>You can take GLP-1 medications at any time during the day, without regard to meals. If your dosage is prescribed to take weekly, you should take your dose on the same day each week.</p>
        </div>
  }, {
    question: "Can I take a dosage that I've already been on if I'm switching to you from another doctor?",
    answer: <div className="space-y-3">
          <p>Please discuss your previous prescription and dosage with your provider during your medical intake process when enrolling and if medically appropriate, your provider will coordinate your dosage accordingly.</p>
        </div>
  }];
  return (
    <div>
        <HeaderBlack/>
        <ProductHero
        protocol="WEIGHT LOSS"
        productName="Compounded GLP-1℞M | Advanced GLP-1 + GIP℞"
        tagline=""
        additionalInfo="At Fortifyhp, we offer advanced medical weight loss treatments using GLP-1 (Semaglutide) and GLP-1 + GIP (Tirzepatide)—two clinically studied medications that help support healthy, sustainable weight management."
        
        medicationVariants={[{
        name: "Compounded GLP-1℞M",
        }, {
        name: "Advanced GLP-1 + GIP℞",
        
        }]} 

        pricingPlans={[{
        duration: "1 Month",
        prices: {
            "Compounded GLP-1℞M": 249.97,
            "Advanced GLP-1 + GIP℞": 349.97
        }
        }, {
        duration: "3 Months",
        prices: {
            "Compounded GLP-1℞M": 449.97,
            "Advanced GLP-1 + GIP℞": 749.97
        }
        }, {
        duration: "6 Months",
        prices: {
            "Compounded GLP-1℞M": 809.95,
            "Advanced GLP-1 + GIP℞": 1349.82
        }
        }, {
        duration: "12 Months",
        prices: {
            "Compounded GLP-1℞M": 1349.97,
            "Advanced GLP-1 + GIP℞": 2349.88
        }
        }]}
        image={vial}
        // onAddToCart={handleAddToCart}
      />
      <TrustBadges/>
      <section className="py-16 px-4 bg-bg-[#dbdbdb1a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light leading-tight tracking-tight text-foreground">
                Doctor-Led Weight Loss Plans Starting at $249/Month
              </h2>
              <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                      <p>
                        Provider personalized dosages, one all-in price. It’s that simple.
                      </p>
                      <ul className="list-disc list-insid pl-5">
                        <li>Personalized treatment plan from a licensed provider</li>
                        <li>Includes online consultation, medication, and shipping</li>
                        <li>Transparent monthly pricing – no hidden fees</li>
                      </ul>
                      <p>
                        Prescription products require an online consultation with a healthcare professional who will determine if a prescription is appropriate. This is a compounded medication and is not FDA-approved. Its safety or effectiveness has not been verified by the FDA.
                      </p>
              </div>
              <button  className={`w-full lg:w-auto px-8 md:px-12 lg:px-14 py-3.5 md:py-4 bg-black text-white border border-white flex gap-3 font-medium tracking-wide text-sm md:text-base rounded-full shadow-lg transition-all duration-300 active:scale-95 `}>
                  Get Started <ArrowRight/>
                </button>
            </div>
            <div className='w-full rounded-[10px] overflow-hidden shadow-2xl relative aspect-[3/2.5]'>
              <img 
                src={weightloss1} 
                alt="weightloss" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 "
              />
            </div>
                  
          </div>
        </div>
      </section>
      <ProductDescription
        title="A Healthier You!"
        subtitle="Our physician-led weight loss program can be your key to a healthier future. This isn’t just about the medication, it’s a concierge telehealth experience tailored to your needs."
        benefits={[]}
        image={weightloss2}
        // onGetStarted={handleAddToCart}
        imagePosition="left"
        imageAspectRatio="aspect-[3/1.8]"
      />
      <ProductDescription
        title="Your Dose, One Price"
        subtitle="At IgniteRx, your treatment plan is customized to your needs – but your cost never changes with dosage. We charge a flat monthly rate based on the GLP-1 medication prescribed, so whether your provider adjusts your dose or keeps it the same, you’ll always pay one consistent price. No hidden fees, no surprise charges – just clear, honest pricing you can count on."
        benefits={[]}
        image={weightloss3}
        // onGetStarted={handleAddToCart}
        imageAspectRatio="aspect-[3/2]"
      />
      <ProductFAQ items={faqItems} />
    </div>
  )
}

export default WeightLoss