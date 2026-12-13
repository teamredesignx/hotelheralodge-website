/* Privacy, website terms and guest policies. Wording is in English; the Nepali and Hindi pages show the same text
 * with a short note that the English version applies. Only facts the hotel has confirmed are stated as facts.
 * Items marked REVIEW should be checked by the hotel before launch (cancellation, deposits, house rules). */
import type { Lang } from './content';
import { EMAIL, PHONES } from './hotel';

export const LEGAL_UPDATED = '13 December 2026';
export const LEGAL_ADDRESS = 'Hotel Hera Lodge, Sambhu Marg, Road No. 5, Tilganga, Kathmandu 44600, Nepal';
const phone = PHONES[0].label;

export type LegalSection = { h: string; p?: string[]; ul?: string[] };
export type LegalDoc = {
  slug: string;
  label: Record<Lang, string>;
  title: string;
  lead: string;
  sections: LegalSection[];
};

const contact: LegalSection = {
  h: 'Contact us',
  p: [
    `If you have a question about this page, please contact the front desk at ${LEGAL_ADDRESS}, by telephone on ${phone}, or by email at ${EMAIL}.`,
  ],
};

export const LEGAL: LegalDoc[] = [
  {
    slug: 'privacy-policy',
    label: { en: 'Privacy Policy', ne: 'गोपनीयता नीति', hi: 'गोपनीयता नीति' },
    title: 'Privacy Policy',
    lead: 'How Hotel Hera Lodge collects, uses and protects the personal information of its guests and website visitors.',
    sections: [
      {
        h: '1. About this policy',
        p: [
          'Hotel Hera Lodge ("the Hotel", "we", "us") is a guest house located at Sambhu Marg, Road No. 5, Tilganga, Kathmandu, Nepal. We respect your privacy and handle personal information with care.',
          'This policy explains what information we collect when you visit our website, contact us, make a reservation or stay with us, how we use it, and the choices available to you.',
        ],
      },
      {
        h: '2. Information we collect',
        p: ['Depending on how you deal with us, we may collect the following information:'],
        ul: [
          'Contact details: your name, telephone number, email address and, where relevant, your WhatsApp number.',
          'Reservation details: the dates of your stay, the type of room requested, the number of guests and any special requests.',
          'Guest registration details: the information required at check-in under applicable Nepali regulations, which may include your full name, nationality, address, date of birth, and the details of a valid identity document, passport or visa.',
          'Airport pickup details: your airline, flight number, arrival or departure time and the name of the traveller, where you request transfer services.',
          'Messages: the content of enquiries and correspondence you send us by telephone, email, WhatsApp, social media or through our booking system.',
          'Technical information: basic information that your browser sends to our website host when you visit, such as your IP address, device and browser type, and the pages requested.',
        ],
      },
      {
        h: '3. How we use your information',
        ul: [
          'To respond to your enquiries and to confirm, manage and provide your reservation and stay.',
          'To arrange services you request, such as airport pickup, meals, laundry, luggage storage, and tour or travel arrangements.',
          'To complete guest registration and meet our legal and regulatory obligations.',
          'To keep our premises, guests and staff safe and secure.',
          'To maintain, secure and improve our website and services.',
          'To contact you about your stay, including changes, confirmations and follow-up on lost property.',
        ],
        p: ['We do not sell your personal information, and we do not use it for third-party advertising.'],
      },
      {
        h: '4. Sharing your information',
        p: ['We share personal information only where it is necessary and appropriate to do so:'],
        ul: [
          'With government and law enforcement authorities where we are required by law, regulation or valid legal process to do so.',
          'With trusted service providers who help us operate, such as our online reservation system, website hosting, and messaging and map services, strictly for the purpose of providing those services to us.',
          'With transport or tour partners, only to the extent needed to carry out an arrangement you have asked us to make.',
          'To protect the rights, safety or property of our guests, our staff or the Hotel.',
        ],
      },
      {
        h: '5. Cookies and third-party content',
        p: [
          'This website does not use advertising cookies. Some pages include content supplied by other companies, such as an embedded Google Map, and links to services such as WhatsApp and Facebook. Those providers may collect information, including through cookies, in line with their own privacy policies. We encourage you to review those policies, as we do not control how they handle information.',
          'Our online reservation system is a separate website. Information you enter there is handled as described on that site and in this policy.',
        ],
      },
      {
        h: '6. Retention and security',
        p: [
          'We keep personal information only for as long as it is needed for the purposes described above, including to meet legal, accounting and regulatory requirements, and we then delete or anonymise it.',
          'We take reasonable administrative, technical and physical measures to protect personal information from loss, misuse and unauthorised access. No method of transmission over the internet or of electronic storage is completely secure, so we cannot guarantee absolute security.',
        ],
      },
      {
        h: '7. Your choices and rights',
        p: [
          'Subject to applicable law, you may ask us to confirm what personal information we hold about you, to correct information that is inaccurate, or to delete information we no longer need to keep. You may also ask us to stop contacting you at any time. Please contact us using the details below. We may need to verify your identity before acting on a request.',
        ],
      },
      {
        h: '8. Children',
        p: ['Our website is not directed at children. Information about children is collected only as part of a reservation made by a parent or guardian.'],
      },
      {
        h: '9. Changes to this policy',
        p: [`We may update this policy from time to time. The date of the latest revision appears at the top of this page, and the updated policy applies from the date it is published.`],
      },
      contact,
    ],
  },
  {
    slug: 'terms-of-use',
    label: { en: 'Terms of Use', ne: 'प्रयोगका सर्तहरू', hi: 'उपयोग की शर्तें' },
    title: 'Website Terms of Use',
    lead: 'The terms that apply when you visit and use the Hotel Hera Lodge website.',
    sections: [
      {
        h: '1. Acceptance of these terms',
        p: [
          'By accessing or using this website you agree to these Terms of Use and to our Privacy Policy. If you do not agree, please do not use the website.',
        ],
      },
      {
        h: '2. Purpose of the website',
        p: [
          'This website provides information about Hotel Hera Lodge, its rooms and services, and how to contact and reach us. It is provided for general information and to help you plan and request a stay.',
        ],
      },
      {
        h: '3. Information, rates and availability',
        p: [
          'We take care to keep the information on this website accurate and up to date. However, room availability, rates, services, opening arrangements and photographs may change without notice, and some images are illustrations that may differ from the room you are allocated.',
          'Room rates are confirmed with the front desk at the time of booking or on arrival, and final room availability is confirmed in person. Nothing on this website is a binding offer until a reservation has been confirmed by the Hotel.',
        ],
      },
      {
        h: '4. Reservations',
        p: [
          'Reservation requests made through this website, by telephone, WhatsApp or email are subject to availability and to the Guest Policies published by the Hotel. A reservation is confirmed only when the Hotel has acknowledged it.',
        ],
      },
      {
        h: '5. Acceptable use',
        p: ['When using this website you agree not to:'],
        ul: [
          'use it for any unlawful, fraudulent or harmful purpose;',
          'attempt to gain unauthorised access to the website, its servers or any connected system;',
          'introduce viruses or other malicious code, or interfere with the website’s operation or security;',
          'copy the website’s content by automated means at a scale that burdens the service, or misrepresent your identity or affiliation.',
        ],
      },
      {
        h: '6. Intellectual property',
        p: [
          'Unless otherwise stated, the content of this website, including the name and logo of Hotel Hera Lodge, text, photographs, video and design, belongs to the Hotel or its licensors and is protected by applicable intellectual property laws. You may view the website and print or share individual pages for personal, non-commercial use. Any other use requires our prior written permission.',
        ],
      },
      {
        h: '7. Third-party websites and services',
        p: [
          'The website may link to or embed third-party services, such as maps, messaging and social media. These are provided for your convenience. We do not control them and are not responsible for their content, availability or privacy practices.',
        ],
      },
      {
        h: '8. Disclaimer and limitation of liability',
        p: [
          'The website is provided "as is" and "as available". To the fullest extent permitted by law, the Hotel makes no warranty that the website will be uninterrupted or error free, and is not liable for any loss arising from your use of, or inability to use, the website or from reliance on its content. Nothing in these terms excludes any liability that cannot lawfully be excluded.',
        ],
      },
      {
        h: '9. Changes to these terms',
        p: ['We may revise these terms from time to time. The revised terms apply from the date they are published on this page, so please review them periodically.'],
      },
      {
        h: '10. Governing law',
        p: ['These terms are governed by the laws of Nepal, and the courts of Nepal have jurisdiction over any dispute arising from them.'],
      },
      contact,
    ],
  },
  {
    slug: 'guest-policies',
    label: { en: 'Guest Policies', ne: 'अतिथि नीति', hi: 'अतिथि नीति' },
    title: 'Guest Policies',
    lead: 'What to expect when you stay at Hotel Hera Lodge, and how we ask guests to help us keep it comfortable for everyone.',
    sections: [
      {
        h: '1. Welcome',
        p: [
          'Hotel Hera Lodge has welcomed guests to Tilganga, Kathmandu, since 2010. Our aim is to offer clean, comfortable rooms and warm, reliable hospitality. The policies below apply to all guests and help us do that. Our team is always glad to explain anything in more detail.',
        ],
      },
      {
        h: '2. Reservations and room rates',
        ul: [
          'Reservations can be requested through our website, by telephone, WhatsApp or email, and are subject to availability.',
          'Room rates are confirmed at the front desk. Please confirm the rate for your room before you settle in.',
          'Final room availability is confirmed in person on arrival. If your reserved room type is unavailable, we will do our best to offer a suitable alternative.',
          'Please tell us about any special requirements when you book so that we can prepare for your arrival.',
        ],
      },
      {
        h: '3. Check-in and check-out',
        ul: [
          'Check-in begins from 7:00 AM.',
          'Check-out is until midnight.',
          'If you expect to arrive late or need to leave outside these times, please let the front desk know in advance, and we will do our best to help.',
          'Our front desk is open 24 hours a day.',
        ],
      },
      {
        h: '4. Identification and guest registration',
        p: [
          'In line with the regulations that apply to accommodation providers in Nepal, every guest must be registered on arrival. Please present a valid passport and visa (for international guests) or a valid government-issued identity document (for guests from Nepal). Children travelling with an adult are registered with the accompanying guardian.',
          'We use this information only as described in our Privacy Policy. We may be unable to offer accommodation to a guest who cannot provide the required identification.',
        ],
      },
      {
        h: '5. Payment',
        ul: [
          'Payment arrangements, accepted payment methods and any advance payment are confirmed with the front desk at the time of booking or on arrival.',
          'Please settle your account at or before check-out. A receipt is available on request.',
        ],
      },
      {
        h: '6. Cancellations and changes',
        p: [
          'If your plans change, please contact us as early as you can by telephone, WhatsApp or email so that we can adjust your booking. Cancellation and change arrangements are confirmed when the reservation is made. Early notice always allows us to release the room to another traveller, and we appreciate it.',
        ],
      },
      {
        h: '7. Services at the lodge',
        ul: [
          'Airport pickup and drop-off: please provide your airline, flight number and landing time when you book so that we can meet you on time.',
          'Meals: breakfast, lunch and dinner are prepared on request, so that every meal is freshly made. Please let us know ahead of time.',
          'Laundry service and luggage storage are available. Please ask the front desk for details.',
          'Tour, trek and sightseeing arrangements and travel suggestions are available at the front desk.',
          'Free Wi-Fi and 24-hour hot water are provided for guests. Wi-Fi speed may vary with the number of users and conditions beyond our control.',
        ],
      },
      {
        h: '8. Courtesy to other guests',
        ul: [
          'We ask all guests to be considerate of their neighbours, particularly in the evening and at night. Please keep noise to a reasonable level in rooms and shared areas.',
          'Rooms are provided for the registered guests only. Please inform the front desk if you would like to receive visitors, who must also be registered where required.',
          'Illegal activity of any kind is not permitted on the premises.',
          'Please follow any smoking and safety notices displayed at the lodge, and use the rooms and facilities with care.',
        ],
      },
      {
        h: '9. Safety and security',
        ul: [
          'Please lock your room whenever you leave it and keep your key safe. A lost key should be reported to the front desk immediately.',
          'Please do not leave valuables unattended. The Hotel is not responsible for the loss of, or damage to, cash, documents, electronics and other valuables left in rooms or in shared areas.',
          'Luggage stored with us is kept at the owner’s risk. Please remove valuables and fragile items before storing a bag.',
          'In an emergency, please contact the front desk at once. Our team is available around the clock.',
        ],
      },
      {
        h: '10. Care of the premises',
        p: [
          'Guests are responsible for loss of, or damage to, hotel property caused by themselves or their party beyond normal wear and tear. The Hotel may charge a reasonable amount to repair or replace such items.',
        ],
      },
      {
        h: '11. Lost property',
        p: ['Items found at the lodge are kept at the front desk. Please contact us if you believe you have left something behind, and we will help to return it wherever possible.'],
      },
      {
        h: '12. Right to refuse service',
        p: [
          'The Hotel reserves the right to decline or end a stay where a guest or visitor behaves in a manner that is unlawful, unsafe, abusive, or disruptive to others, or where these policies are not respected. In that case, a refund for the unused portion of the stay is not guaranteed.',
        ],
      },
      {
        h: '13. Feedback',
        p: [
          'We value your comments. If anything about your stay falls short of what you expect, please tell the front desk so that we can put it right promptly. You may also reach us by telephone or email.',
        ],
      },
      contact,
    ],
  },
];

export const LEGAL_SLUGS = LEGAL.map(d => d.slug);
export const findLegal = (slug: string) => LEGAL.find(d => d.slug === slug);

export const LEGAL_PATH = (slug: string) => `legal/${slug}`;

export const LEGAL_TEXT: Record<Lang, { updated: string; note: string; home: string }> = {
  en: { updated: 'Last updated', note: '', home: 'Home' },
  ne: {
    updated: 'पछिल्लो अद्यावधिक',
    note: 'यो पृष्ठ अङ्ग्रेजी भाषामा उपलब्ध छ। कुनै भिन्नता भएमा अङ्ग्रेजी संस्करण मान्य हुनेछ।',
    home: 'गृहपृष्ठ',
  },
  hi: {
    updated: 'अंतिम अद्यतन',
    note: 'यह पृष्ठ अंग्रेज़ी भाषा में उपलब्ध है। किसी अंतर की स्थिति में अंग्रेज़ी संस्करण मान्य होगा।',
    home: 'मुख्य पृष्ठ',
  },
};
