import { 
  HeroSection,
  Channels, 
  HowItWorks, 
  Testimonials, 
  TrustBar, 
  Features,
  CTASection
} from "../components/index"
import {
  trustedPartners,
  features,
  channels,
  steps,
  testimonials
} from "../content"

export default function LandingPage() {
  return (
    <div>
      <HeroSection />
      <TrustBar data={trustedPartners} />
      <Features featureContent={features} />
      <HowItWorks steps={steps} />
      <Channels channels={channels} />
      <Testimonials testimonials={testimonials} />
      <CTASection />
    </div>
  )
}
