export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  iconName: 'shirt' | 'trophy' | 'calendar' | 'headphones';
}

export const faqItems: FAQItem[] = [
  {
    id: 'customise-school-colours',
    question: 'Can uniforms be customised according to our school colours?',
    answer:
      "Yes, we provide customised uniforms that can be designed to match your school's specific colours, logo and identity.",
    iconName: 'shirt',
  },
  {
    id: 'sports-house-uniforms',
    question: 'Do you provide sports and house uniforms?',
    answer:
      'Yes, we provide customised sportswear and house uniforms designed for student activities, sports and team identity.',
    iconName: 'trophy',
  },
  {
    id: 'event-tshirts-separately',
    question: 'Can we order event T-shirts separately?',
    answer:
      'Yes, schools can order customised event T-shirts separately for annual days, celebrations, school events and special occasions.',
    iconName: 'calendar',
  },
  {
    id: 'receive-quotation',
    question: 'How can we receive a quotation?',
    answer:
      'You can submit your requirements using our quotation form. Our team will review your requirements and contact you to discuss the details.',
    iconName: 'headphones',
  },
];
