export interface TrustedPartner {
  name: string;
  logo: string;
}

export  interface Features {
    icon: React.ElementType;
    title: string;
    desc: string;
}

export interface HowItWorksStep {
    num: string;
    title: string;
    desc: string;
}

export interface ChannelProps {
    icon: React.ElementType;
    label: string;
    count: string;
    color: string;
}

export interface TestimonialProps {
    quote: string;
    name: string;
    role: string;
    stars: number;
}