import { HeaderBlack } from '@/components/HeaderBlack'
import ProductHero from '@/components/Products/ProductHero'
import TrustBadges from '@/components/Products/TrustBadges';
import React from 'react'
import vial from "../../assets/vial.png"
import ProductDescription from '@/components/Products/ProductDescription';
import ProductFAQ from '@/components/Products/ProductFAQ';
import zepbound1 from "../../assets/therapy images/zepbound (1).jpg"
import zepbound2 from "../../assets/therapy images/zepbound (2).jpg"
import zepbound3 from "../../assets/therapy images/zepbound (3).jpg"

const Zepbound = () => {
     const medicationVariants = [
    {
      name: "Zepbound",
      price: 99.00,
      description: ""
    },
    {
      name: "COMPOUNDED GLP-1",
      price: 249.00,
      description: ""
    }
  ];
    const faqItems = [
    {
      question: "What is Zepbound?",
      answer: (
        <div className="space-y-3">
          <p>Zepbound uses the same active ingredient (tirzepatide) as Mounjaro®. It's a dual-action GLP-1/GIP-receptor agonist that is approved by the FDA for people with obesity, or overweight plus a weight-related condition, along with diet and exercise changes.</p>
        </div>
      )
    },
    {
      question: "How is Zepbound different from Ozempic® or Wegovy®?",
      answer: (
        <div className="space-y-3">
          <p>Zepbound and Wegovy are approved by the FDA for weight loss, while Ozempic is approved for the treatment of type 2 diabetes, but can be prescribed off-label for weight loss, if appropriate.</p>
          <p>The main difference between these medications is the active ingredient. Ozempic and Wegovy use semaglutide, while Zepbound uses tirzepatide. Tirzepatide is a dual-action GLP-1 and GIP, meaning it works by activating two receptors to curb nausea and regulate your metabolism, helping you feel full faster and longer. In comparison, semaglutide only activates the GLP-1 receptor.</p>
        </div>
      )
    }
  ];
  return (
    <div>
        <HeaderBlack/>
        <ProductHero
            protocol="ZEPBOUND"
            productName="Zepbound"
            tagline="Zepbound® (tirzepatide injection) is the newest FDA-approved GLP-1 medication, targeting both GLP-1 and GIP to help you achieve your weight loss and health goals."
            price="99.00"
            image={vial}
            // onAddToCart={handleAddToCart}
            medicationVariants={medicationVariants}
        />
        <TrustBadges/>
        <ProductDescription
        title="Start Your Zepbound® Prescription Online"
        subtitle="Your Fortifyhp membership covers the doctor visit and pharmacy prescription. Medication ships directly from and is billed by LillyDirect."
        benefits={[]}
        image={zepbound1}
        imageAspectRatio="aspect-[3/3.2]"
        //  onGetStarted={handleAddToCart}
        additionalContent={
          <div className="space-y-6">
            <h3 className="text-xl text-foreground mb-4">
              The 5 Easy Steps to get Zepbound from Fortifyhp
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 ">
                <span className=" font-bold text-muted-foreground/70 min-w-[2rem]">1.</span>
                <p className="text-muted-foreground/90">Click "Add To Cart" below and complete the checkout.</p>
              </div>
              <div className="flex items-start gap-3 ">
                <span className=" font-bold text-muted-foreground/70 min-w-[2rem]">2.</span>
                <p className="text-muted-foreground/90">Join the Fortifyhp Membership for Weight Loss— pay $99 per month for ongoing care.</p>
              </div>
              <div className="flex items-start gap-3 ">
                <span className=" font-bold text-muted-foreground/70 min-w-[2rem]">3.</span>
                <p className="text-muted-foreground/90">The Fortifyhp medical team reviews your info within 24 hours and, if approved, e-prescribes Zepbound from LillyDirect.</p>
              </div>
              <div className="flex items-start gap-3 ">
                <span className=" font-bold text-muted-foreground/70 min-w-[2rem]">4.</span>
                <p className="text-muted-foreground/90">LillyDirect contacts you for payment ($349 per month for 2.5 mg; $499 for higher doses) and ships your medication.</p>
              </div>
              <div className="flex items-start gap-3 ">
                <span className=" font-bold text-muted-foreground/70 min-w-[2rem]">5.</span>
                <p className="text-muted-foreground/90">All Zepbound is sold, billed, and shipped exclusively by LillyDirect.</p>
              </div>
            </div>
          </div>
        }
      />
        <ProductDescription
            title="Get Lean, Stay Mean"
            subtitle="Tired of fighting a losing battle? Zepbound® has your back—helping you take charge of your body and goals."
            benefits={[
                "Shreds stubborn fat",
                "Helps lower BMI",
                "Regulates insulin levels",
                "Supports lower blood pressure",
                "Trims waistline"

            ]}
            image={zepbound2}
                // onGetStarted={handleAddToCart}
            imagePosition="left"
            imageAspectRatio="aspect-[3/2.4]"
        />
        <ProductFAQ items={faqItems}  />
    </div>
  )
}

export default Zepbound