declare type FAQItem = {
  id: number;
  category: FAQCategory;
};

declare type FAQCategory =
  | 'General'
  | 'Appointments'
  | 'Treatments'
  | 'Emergency';
