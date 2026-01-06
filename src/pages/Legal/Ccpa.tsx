import { HeaderBlack } from '@/components/HeaderBlack'
import React from 'react'
import { Link } from 'react-router-dom'

const Ccpa = () => {
  return (
    <div>
        <HeaderBlack/>
        <section className="relative min-h-auto md:min-h-[200px] flex items-center justify-center pt-[84px] md:pt-[64px]">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-normal  text-center mb-4 md:mb-0 tracking-[-0.2px] md:tracking-[-2px]">
              CCPA Opt-Out
            </h1>
           
          </div>
        </div>
      </section>

      <section className="py-2 pb-12 md:pb-12 md:py-4">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-slate dark:prose-invert">
            <div className="space-y-6 text-foreground">
              <p>
                This California Privacy Notice ("Notice") is in addition to, and incorporated into, the Privacy Policy of IgniteRX and its owners and affiliates (collectively, "we," "us," or "our") and applies to personal information that we collect online or offline from California residents ("consumers" or "you" or "your").
              </p>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">Information We Collect</h2>
              <p>We have collected the following categories of personal information from consumers within the last twelve (12) months:</p>

              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border border-border mt-4">
                  <thead>
                    <tr className="bg-secondary/50">
                      <th className="border border-border p-3 text-left">Category</th>
                      <th className="border border-border p-3 text-left">Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-border p-3">A. Identifiers and Contact Information</td>
                      <td className="border border-border p-3">Your name, postal address, telephone number or email address.</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">B. Medical and financial Information</td>
                      <td className="border border-border p-3">Your credit card, debit card or health plan.</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">C. Protected classifications</td>
                      <td className="border border-border p-3">Age, gender, race, medical condition, disability.</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">D. Commercial information</td>
                      <td className="border border-border p-3">Records of products or services you have purchased.</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">E. Internet or other similar network activity</td>
                      <td className="border border-border p-3">Browsing history, search history, or your interaction with the Website.</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">F. Geolocation data</td>
                      <td className="border border-border p-3">Your physical location or movements.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">Use of Personal Information</h2>
              <p>We use this personal information for one or more of the following business purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>To provide our products and services, such as to process drug claims and, for fulfilling orders.</li>
                <li>To provide patient care, customer service, such as to respond to inquiries and requests, verify your identity, and, to maintain your Account.</li>
                <li>To analyze use of our products and services as well as customize and improve them.</li>
                <li>For marketing, such as to provide you with email alerts about products or services offered by us and/or third parties that may be of interest to you.</li>
                <li>To maintain the security of our products, services and systems, such as detecting security breaches or fraudulent activity.</li>
                <li>To keep our website and other functioning properly, such as debugging and fixing errors.</li>
                <li>To comply with our legal obligations.</li>
                <li>To protect our rights, property, and safety or the rights, property, and safety of others.</li>
              </ul>
              <p className=" mt-4">We do not sell your personal information.</p>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">Sharing of Personal Information</h2>
              <p>We may share personal information we collect with third parties for a business purpose, such as to pharmacies to fill your prescription, marketing partners, advertising networks, clients that sponsor discount cards, and service providers that helps us operate or provide our services, including but not limited to data storage companies and internet service providers. When we share personal information with our service providers, we require that they agree to protect the personal information and use and disclose it only to provide their services to us and for limited business purposes, such as to detect security breaches and comply with their legal obligations. <br />

              In the past twelve (12) months, we have shared the following categories of personal information for a business purpose with the following categories of third parties:</p>

              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border border-border mt-4">
                  <thead>
                    <tr className="bg-secondary/50">
                      <th className="border border-border p-3 text-left">Category</th>
                      <th className="border border-border p-3 text-left">	
                      Third Parties</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-border p-3">A. Identifiers and Contact Information</td>
                      <td className="border border-border p-3">Service providers; Pharmacies and other health care providers; Product providers and distributors; Operating systems and platforms; Social networks; Marketing partners; Clients</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">B. Medical and financial Information</td>
                      <td className="border border-border p-3">Service providers; Pharmacies and other health care providers; Product providers and distributors; Operating systems and platforms; Social networks; Marketing partners; Clients</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">C. Protected classifications</td>
                      <td className="border border-border p-3">Service providers; Pharmacies and other health care providers; Product providers and distributors; Operating systems and platforms; Social networks; Marketing partners; Clients</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">D. Commercial information</td>
                      <td className="border border-border p-3">Records of products or services you have purchased.</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">E. Internet or other similar network activity</td>
                      <td className="border border-border p-3">Service providers</td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3">F. Geolocation data</td>
                      <td className="border border-border p-3">Service providers</td>
                    </tr>
                  </tbody>
                </table>
              </div>


              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">Your Rights and Choices</h2>
              <p>This section describes your privacy rights and explains how to exercise them.</p>
              <h3 className="text-base italic mt-6 mb-3">Right to Know</h3>
              <p>You have the right to know, subject to certain exceptions, the following about the personal information we collected about you over the past 12 months:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The categories of the personal information;</li>
                <li>The categories of sources of the personal information;</li>
                <li>The business or commercial purpose for collecting that personal information;</li>
                <li>The categories of personal information shared for a business purpose; and</li>
                <li>The categories of third parties with whom the personal information is shared.</li>
              </ul>

              <h3 className="text-base italic mt-6 mb-3">Right to Delete</h3>
              <p>You have the right to request that we delete the personal information that we collected from you, subject to certain exceptions.</p>

              <h3 className="text-base italic mt-6 mb-3">Right to Opt-Out of the Sale of Personal Information</h3>
              <p>You have the right to opt-out of the sale of your personal information. We do not sell personal information.</p>

              <h3 className="text-base italic mt-6 mb-3">The Right to Non-Discrimination</h3>
              <p>You have the right not to be discriminated against for exercising these rights.</p>

              <h2 className="text-base italic mt-6 mb-3">Submitting Requests to Know and Delete Personal Information</h2>
              <p>You may submit a request to know or delete by submitting a request to us by either:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Emailing us{" "}
                  <a href="mailto:info@igniterx.com" className="underline text-blue-500">
                    info@igniterx.com
                  </a>
                </li>
                <li>Visiting our website at the and contacting us at link on <Link to={"/contact"} className="underline text-blue-500">igniterx.com/contact-us</Link></li>
              </ul>

              <p>To process your request, we must be able to verify your identity i.e., confirm that the person making the request is the person about whom we collected the personal information, or is someone authorized to act as the authorized agent on that person’s behalf. We will verify your identity by asking that you provide certain information to us that will allow us to confirm you are who you say you are, such as contact information, Account information and/or health information.</p>

              <p>You may designate an authorized agent to make a request on your behalf. When you use an authorized agent to submit a request for access or deletion, you must provide the authorized agent with written permission to do so, and, in certain circumstances, we may ask you to verify your own identity directly with us. We may deny a request from an authorized agent that does not submit proof that they have been authorized by you to act on your behalf.

              </p>

              <p>Only a parent or legal guardian may submit a request to know or delete the personal information of a child under the age of 13. We may ask a requestor on behalf of a child under 13 to sign a consent form under penalty of perjury or to speak by telephone to trained personnel to confirm that the requestor is the parent or legal guardian of the child.</p>
              <p>You may only make a request to know or delete your personal information twice within a 12-month period.</p>

              <h2 className="text-base italic mt-6 mb-3">Response Timing and Format</h2>
              <p>We will confirm receipt of your request to know or delete within 10 business days and will provide information on how we will process your request, including our verification process and when you can expect a response.</p>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">Changes to Our Privacy Notice</h2>
              <p>We may change this Notice at any time, but we will not use personal information that we have already collected for a new purpose that is materially different from those stated in our Notice at the time that personal information was collected without first obtaining your explicit consent to use it for the new purpose.</p>

              <h2 className="text-xl md:text-2xl font-semibold mt-8 mb-4">Contact Information</h2>
              <p>If you have any questions or concerns about this Privacy Notice, our privacy policies and practices, you may contact us at:</p>
              <div className=" mt-4">
                <p>
                  Email:{" "}
                  <a href="mailto:info@igniterx.com" className="underline text-blue-500">
                    info@igniterx.com
                  </a>
                </p>
                <p className="mt-2">IgniteRX</p>
                <p>7901 4th Street North</p>
                <p>Suite 300</p>
                <p>St Petersburg, FL 33702</p>
              </div>

              
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Ccpa