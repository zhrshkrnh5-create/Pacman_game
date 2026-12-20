// ---------------------------------------------------------------------------
// TERRA & THREAD — editorial content, navigation and brand copy
// ---------------------------------------------------------------------------

export const brand = {
  name: 'TERRA & THREAD',
  tagline: 'Kitchen Textiles',
  instagramUrl: 'https://instagram.com/',
  email: 'hello@terraandthread.example',
  phone: '+351 210 000 000',
  address: 'Rua das Flores 24, 1200-195 Lisbon, Portugal',
  freeShippingThreshold: 75,
  standardShipping: 5.9,
  expressShipping: 9.5,
}

export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop', dropdown: 'shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Kitchen Essentials', to: '/kitchen-essentials' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const collections = [
  {
    slug: 'everyday',
    title: 'The Everyday Collection',
    subtitle: 'Woven for daily rituals',
    description:
      'Beautiful textures, timeless colors, and thoughtful details for the heart of your home.',
    image: '/images/collection-wide.jpg',
    span: 'wide',
  },
  {
    slug: 'waffle-atelier',
    title: 'The Waffle Atelier',
    subtitle: 'Airy honeycomb weaves',
    description: 'Lightweight, quick-drying waffle towels in our signature terracotta and ivory.',
    image: '/images/cat-waffle.jpg',
    span: 'tall',
  },
  {
    slug: 'terracotta-table',
    title: 'Terracotta Table',
    subtitle: 'Sun-baked tones',
    description: 'Warm rust, clay and ochre pieces for a kitchen that feels lived in.',
    image: '/images/cat-striped.jpg',
    span: 'tall',
  },
  {
    slug: 'gift-sets',
    title: 'Gift Sets & Bundles',
    subtitle: 'Wrapped with care',
    description: 'Thoughtfully gathered sets for housewarmings, weddings and slow mornings.',
    image: '/images/product-bundle.jpg',
    span: 'tall',
  },
]

export const brandValues = [
  {
    icon: 'leaf',
    title: 'Thoughtful Materials',
    text: 'Carefully selected fabrics for everyday comfort.',
  },
  {
    icon: 'layers',
    title: 'Timeless Design',
    text: 'Simple patterns and colors that never go out of style.',
  },
  {
    icon: 'pot',
    title: 'Everyday Functionality',
    text: 'Beautiful textiles made for real kitchens and everyday use.',
  },
]

export const instagramPosts = [
  { image: '/images/life-hanging.jpg', caption: 'Morning light on the kitchen rail' },
  { image: '/images/product-terracotta-waffle.jpg', caption: 'The waffle weave, up close' },
  { image: '/images/life-table.jpg', caption: 'Slow breakfasts, soft linen' },
  { image: '/images/cat-accessories.jpg', caption: 'A corner for the wooden spoons' },
  { image: '/images/hero-detail-waffle.jpg', caption: 'Texture you can almost feel' },
  { image: '/images/life-chair.jpg', caption: 'Folded and ready for the day' },
]

export const shopFooter = [
  { label: 'All Products', to: '/shop' },
  { label: 'Kitchen Towels', to: '/shop?category=waffle-towels' },
  { label: 'New Arrivals', to: '/shop?sort=newest' },
  { label: 'Bestsellers', to: '/shop?sort=best-selling' },
]

export const careFooter = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Shipping & Returns', to: '/info/shipping-returns' },
  { label: 'FAQs', to: '/info/faqs' },
  { label: 'Care Guide', to: '/info/care-guide' },
]

export const aboutFooter = [
  { label: 'Our Story', to: '/about' },
  { label: 'Our Philosophy', to: '/info/philosophy' },
  { label: 'Privacy Policy', to: '/info/privacy' },
  { label: 'Terms & Conditions', to: '/info/terms' },
]

export const infoPages = {
  'shipping-returns': {
    eyebrow: 'Customer Care',
    title: 'Shipping & Returns',
    intro: 'Everything you need to know about receiving your textiles — and sending them back if they are not quite right.',
    sections: [
      {
        heading: 'Shipping',
        body: 'Orders are dispatched from our Lisbon studio within 1–2 business days. Standard delivery takes 3–5 business days across Europe and is complimentary on orders over €75. Express delivery (1–2 business days) is available at checkout for €9.50.',
      },
      {
        heading: 'Returns',
        body: 'We want you to love every piece. If something is not right, you may return unused items in their original packaging within 30 days of delivery for a full refund. Simply reply to your order confirmation and we will send a prepaid return label.',
      },
      {
        heading: 'Exchanges',
        body: 'Prefer another colour or size? Exchanges are free within 30 days. Once your return arrives at the studio we will dispatch your replacement the same week.',
      },
    ],
  },
  faqs: {
    eyebrow: 'Customer Care',
    title: 'Frequently Asked Questions',
    intro: 'Short answers to the questions we hear most often.',
    sections: [
      {
        heading: 'Are your towels pre-washed?',
        body: 'Yes. Every waffle and cotton towel is pre-washed to minimise shrinkage and give it a soft, lived-in feel from the very first use.',
      },
      {
        heading: 'Will the colours fade?',
        body: 'Our yarn-dyed pieces are colourfast and designed to hold their warmth. Wash with similar colours and avoid bleach to keep them at their best.',
      },
      {
        heading: 'Where are the textiles made?',
        body: 'Our kitchen textiles are woven in small family-run mills in northern Portugal, using long-staple and organic cottons.',
      },
      {
        heading: 'Do you gift wrap?',
        body: 'Gift sets and bundles arrive wrapped in recycled paper and tied with natural twine, with a handwritten note available at checkout.',
      },
    ],
  },
  'care-guide': {
    eyebrow: 'Customer Care',
    title: 'Care Guide',
    intro: 'A little care goes a long way. Follow these simple steps to keep your textiles soft and beautiful for years.',
    sections: [
      {
        heading: 'Washing',
        body: 'Machine wash at 40°C with similar colours. For linen and quilted pieces we recommend a gentle 30°C cycle. Avoid bleach and fabric softener, which can reduce absorbency.',
      },
      {
        heading: 'Drying',
        body: 'Line drying gives the best drape and is kindest to the fibres. Waffle weaves can be tumble dried on low. Quilted accessories should always be line dried.',
      },
      {
        heading: 'Stains',
        body: 'Treat spills quickly with cold water and a little mild soap. For oil marks, a dab of dish soap before washing works wonders.',
      },
      {
        heading: 'Wooden pieces',
        body: 'Hand wash olive wood in warm water and dry immediately. Rub occasionally with food-safe oil to keep the grain rich.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    intro: 'Your trust matters to us. This policy explains what we collect and how we use it.',
    sections: [
      {
        heading: 'Information we collect',
        body: 'When you place a demo order or subscribe to our newsletter, we store the details you provide — such as your name, email and shipping address — only to fulfil your request and improve your experience.',
      },
      {
        heading: 'How we use it',
        body: 'We never sell your personal information. We use it to process orders, send updates you have asked for, and — with your consent — share new collections and inspiration.',
      },
      {
        heading: 'Your rights',
        body: 'You may request access to, correction of, or deletion of your data at any time by writing to hello@terraandthread.example.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    intro: 'The gentle ground rules for shopping with TERRA & THREAD.',
    sections: [
      {
        heading: 'Orders',
        body: 'All orders are subject to availability. This storefront is a design demonstration: placing an order does not create a binding purchase and no payment is collected.',
      },
      {
        heading: 'Pricing',
        body: 'Prices are shown in euros and include applicable taxes. We reserve the right to update prices and promotions at any time.',
      },
      {
        heading: 'Intellectual property',
        body: 'All brand names, imagery and copy on this site belong to TERRA & THREAD and may not be reproduced without permission.',
      },
    ],
  },
  philosophy: {
    eyebrow: 'Our Philosophy',
    title: 'Refined Domesticity',
    intro:
      'We believe the objects we use every day deserve the same care as the ones we save for best.',
    sections: [
      {
        heading: 'Slower, warmer living',
        body: 'A kitchen towel is one of the most-used things in your home. We think it should feel wonderful in the hand, look beautiful on the rail, and quietly do its job for years. That belief guides every weave, colour and finish we choose.',
      },
      {
        heading: 'Honest materials',
        body: 'We work with long-staple cotton, European flax and hand-carved olive wood — natural materials that age gracefully and feel better with use.',
      },
      {
        heading: 'Made in small batches',
        body: 'Our textiles are woven in small runs by family-run mills in northern Portugal, so every piece receives the attention it deserves.',
      },
    ],
  },
}

export const shippingMethods = [
  {
    id: 'standard',
    name: 'Standard Delivery',
    description: '3–5 business days · tracked',
    price: brand.standardShipping,
    freeOver: brand.freeShippingThreshold,
  },
  {
    id: 'express',
    name: 'Express Delivery',
    description: '1–2 business days · tracked & signed',
    price: brand.expressShipping,
    freeOver: null,
  },
]
