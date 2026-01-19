import { Dumbbell, Users, Clock, Zap, MapPin, Trophy, Target, HeartPulse } from 'lucide-react';
import { NavItem, Service, PricingPlan, Testimonial, Feature } from './types';

export const COMPANY_NAME = "YABAA Gym";
export const COMPANY_PHONE = "(+252) 90 4515006";
export const COMPANY_ADDRESS = "123 Fitness Bakaro, Downtown District, City 90210";
export const COMPANY_EMAIL = "info@yabaagym.local";

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Membership', href: '#membership' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    title: "Personal Training",
    description: "One-on-one coaching tailored to your specific body type and goals. Get faster results with expert guidance.",
    icon: Target
  },
  {
    title: "Group Fitness",
    description: "High-energy classes including HIIT, Yoga, and Spin. Stay motivated with our community.",
    icon: Users
  },
  {
    title: "Strength & Conditioning",
    description: "Access to top-tier equipment 24/7. Free weights, cardio machines, and functional training zones.",
    icon: Dumbbell
  },
  {
    title: "Fat Loss Programs",
    description: "Specialized programs designed to burn fat and build lean muscle efficiently.",
    icon: HeartPulse
  }
];

export const FEATURES: Feature[] = [
  {
    title: "Expert Trainers",
    description: "Our team is certified, experienced, and dedicated to your success.",
    icon: Trophy
  },
  {
    title: "Modern Equipment",
    description: "State-of-the-art machines and free weights kept in pristine condition.",
    icon: Zap
  },
  {
    title: "Convenient Location",
    description: "Located in the Downtown District with ample free parking for members.",
    icon: MapPin
  },
  {
    title: "Extended Hours",
    description: "Open Mon-Fri 5am-11pm and Sat-Sun 7am-9pm to fit your busy schedule.",
    icon: Clock
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Day Pass",
    price: "$3",
    period: "/ day",
    features: [
      "Full gym access",
      "Locker room access",
      "No commitment",
      "Valid for 24 hours"
    ]
  },
  {
    name: "Monthly",
    price: "$30",
    period: "/ month",
    features: [
      "Unlimited gym access",
      "1 Free PT Session",
      "Locker room & Showers",
      "Free WiFi",
      "Month-to-month"
    ],
    isPopular: true
  },
  {
    name: "Personal Training",
    price: "$100",
    period: "/ session",
    features: [
      "Dedicated Coach",
      "Custom Meal Plan",
      "Progress Tracking",
      "Body Composition Analysis",
      "Priority Support"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Jenkins",
    role: "Member since 2025",
    content: "YABAA Gym isn't just a gym, it's a family. The trainers actually care about your progress. I've lost 20lbs and feel stronger than ever!",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    name: "Mike Ross",
    role: "Professional Athlete",
    content: "The equipment here is top notch. I need a place where I can focus and train hard without distractions. This is it.",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    name: "Emily Chen",
    role: "Yoga Enthusiast",
    content: "I love the variety of classes. The morning yoga sessions set the tone for my whole day. Highly recommend trying the free session!",
    image: "https://picsum.photos/100/100?random=3"
  }
];