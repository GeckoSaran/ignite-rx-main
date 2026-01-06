import { HeaderBlack } from '@/components/HeaderBlack'
import React from 'react'

const ReturnsRefundPolicy = () => {
  return (
    <div>
        <HeaderBlack/>
        <section className="relative min-h-auto md:min-h-[200px] flex items-center justify-center pt-[84px] md:pt-[64px]">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-normal  text-center mb-4 md:mb-0 tracking-[-0.2px] md:tracking-[-2px]">
              Returns & Refund Policy
            </h1>
           
          </div>
        </div>
      </section>

      <section className="py-2 pb-12 md:pb-12 md:py-4">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-slate dark:prose-invert">
            <div className="space-y-6 text-foreground">
              <p>
                At IgniteRX we strive to provide the highest level of quality healthcare which includes frictionless access to medical providers and medications at prices that are affordable and accessible. We also make every effort to provide the highest level of patient care before and after the sale. If you have an issue with your order or your product, please reach out to our patient care team:{" "}
                <a href="tel:+18448206625" className="text-primary underline">
                  + 18448206625
                </a>{" "}
                or{" "}
                <a href="mailto:info@igniterx.com" className="text-primary underline">
                  info@igniterx.com
                </a>
                .
              </p>
              <p>Below are our categories and how we can help you after the sale:</p>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">PRESCRIPTION MEDICATIONS:</h2>
              <p>
                State and Federal regulations do not allow the return of prescription medications after being dispensed by the pharmacy. Once your method of payment has been charged and your package has been handed over to the carrier (USPS, FedEx, UPS), all sales are final. You can always login to your igniterx.com account before your products ship to change your address, method of payment or to cancel your subscription. If your prescription medication arrives damaged or is lost during transit, please contact our patient care team:{" "}
                <a href="tel:+18448206625" className="text-primary underline">
                  +18448206625
                </a>{" "}
                or email us,{" "}
                <a href="mailto:info@igniterx.com" className="text-primary underline">
                  info@igniterx.com
                </a>
                .
              </p>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">NON-PRESCRIPTION (OVER THE COUNTER) PRODUCTS:</h2>
              <p>
                IgniteRX may accept returns on unopened, non-prescription items up to 30 days after the sale. You will be responsible to pay the return shipping cost and we do not accept COD returns. If you need to return an item, please contact our patient care team:{" "}
                <a href="tel:+18448206625" className="text-primary underline">
                  +18448206625
                </a>{" "}
                or email us,{" "}
                <a href="mailto:info@igniterx.com" className="text-primary underline">
                  info@igniterx.com
                </a>
                . Include your order number, reason for the return along with the product name. IgniteRX reserves the right to deny a return that does not arrive in the original condition it was shipped or if the products appear to be tampered with or opened. After we receive the returned product and it is approved by our IgniteRX team, your purchase price will be refunded to your original method of payment.
              </p>

              <h3 className="text-xl md:text-2xl font-semibold mt-6 mb-3">Address for Returns:</h3>
              <div className="">
                <p>IgniteRx/Manifest Pharmacy</p>
                <p>7901 4th Street North Suite 300</p>
                <p>St Petersburg, FL 33702</p>
              </div>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">LOST PACKAGES:</h2>
              <p>
                In the rare case your package is lost in transit, IgniteRX will reship your prescription or non-prescription order. We will work with your carrier (USPS, FedEx, UPS) to locate your package first and have it redirected if needed. Sometimes weather may delay your package delivery time. Since we currently do not ship refrigerated products, your product will not be affected by increased transit time. If your package is lost in transit or does not arrive at the shipping address you provided, please contact our patient care team:{" "}
                <a href="tel:+18448206625" className="text-primary underline">
                  +18448206625
                </a>{" "}
                or email us,{" "}
                <a href="mailto:info@igniterx.com" className="text-primary underline">
                  info@igniterx.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ReturnsRefundPolicy