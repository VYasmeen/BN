export const featuredOrganisations = [
  {
    id: 'icall',
    name: 'iCALL',
    type: 'helpline',
    region: 'asia',
    country: 'India',
    city: 'Mumbai',
    short_desc: 'Psychosocial counselling and emotional support by phone and email.',
    support_label: 'Counselling support',
    availability: { notes: 'Monday-Saturday, 8:00am-9:00pm IST' },
    website_url: 'https://icallhelpline.org/',
    contact_source_url: 'https://icallhelpline.org/',
    logo_text: 'iC',
    contacts: [{ type: 'phone', value: '9152987821' }],
    contact_verified: true
  },
  {
    id: 'mind-uk',
    name: 'Mind',
    type: 'ngo',
    region: 'europe',
    country: 'England and Wales',
    short_desc: 'Mental health information and support, including an official Infoline.',
    support_label: 'Information and support',
    website_url: 'https://www.mind.org.uk/about-us/contact-us/',
    contact_source_url: 'https://www.mind.org.uk/about-us/contact-us/',
    logo_text: 'mind',
    contacts: [{ type: 'phone', value: '0300 123 3393' }],
    contact_verified: true
  },
  {
    id: 'samaritans',
    name: 'Samaritans',
    type: 'helpline',
    region: 'europe',
    country: 'United Kingdom and Ireland',
    short_desc: 'A free, confidential listening service, available any time, day or night.',
    support_label: 'Listening support',
    availability: { notes: 'Available any time, day or night' },
    website_url: 'https://www.samaritans.org/how-we-can-help/contact-samaritan/',
    contact_source_url: 'https://www.samaritans.org/how-we-can-help/contact-samaritan/',
    logo_text: 'S',
    crisis_support: true,
    contacts: [{ type: 'phone', value: '116 123' }],
    contact_verified: true
  }
]
