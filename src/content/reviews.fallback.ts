export interface FallbackReview {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
  authorUrl?: string;
}

// All reviews with actual written content from Google reviews CSV
// Skipped: empty reviews, 1-star reviews, non-English only reviews, very short single-word reviews
export const fallbackReviews: FallbackReview[] = [
  {
    author: 'Jeet Shah',
    rating: 5,
    text: 'One of the most elite trading academy in Vasai. Has one of the finest faculty for Share Market enthusiasts to learn in-depth about the Financial Market. Found a variety of certified courses to study for.',
    relativeTime: '7 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/112541870815525820406',
  },
  {
    author: 'Joshua Suggi',
    rating: 5,
    text: 'Best place in vasai to learn about financial markets. It is something which is pushing the boundaries to learn and nurture your views on technical analysis. In this academy they give proper instructions on safe trading. It is a perfect stepping stone for beginners in finance.',
    relativeTime: '7 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/105136450301710323107',
  },
  {
    author: 'Dinesh Jogle',
    rating: 5,
    text: 'Varun sir method of teaching is very simple and easy to understand. After completing the course at Staple Academy, I think anyone can easily and confidently trade in the share market in the next three to four months.',
    relativeTime: '5 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/118214821282539233995',
  },
  {
    author: 'Soniya Rathod',
    rating: 5,
    text: 'Very good learning experience and good teacher also.',
    relativeTime: '5 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/113373431610654674948',
  },
  {
    author: 'Sanjeev Parmar',
    rating: 5,
    text: 'One on one training batches, focusing on building trading psychology, revision sessions...',
    relativeTime: '5 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/104608726266147034566',
  },
  {
    author: 'monika boda',
    rating: 5,
    text: 'Very good learning experience and good teacher, good communication.',
    relativeTime: '5 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/109475319281105405785',
  },
  {
    author: 'R. Srinivasan Iyengar',
    rating: 5,
    text: 'Staple Trading Academy gives a good quality training with personal attention to each student. Only one student in a class so that total focus is given to a particular student for development. It is situated close to Vasai West station. Fees is comparatively very reasonable. Make you understand the market moves technically and fundamentally. On the whole it is a very good academy.',
    relativeTime: '5 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/107620198608513336820',
  },
  {
    author: 'meghna jangid',
    rating: 5,
    text: 'Being a double graduate (Commerce) I was still scared to enter this field. But soon realised that this is the best place to learn. Age no bar. Varun sir teaches with great patience, ready to clear your doubt and teaches the concepts to settle them in your core. Most advisable place to learn stock market skills. Words fall short to explain his great wisdom.',
    relativeTime: '5 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/115326024989642054489',
  },
  {
    author: 'navroz khakhi',
    rating: 5,
    text: 'One-to-One Sessions. Tracking Live Stock Performance, what they call Front Testing. Weekend Doubt clearing session post completion of course.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/112575126790360792957',
  },
  {
    author: 'Yash Barje',
    rating: 5,
    text: 'Best place to get introduced to stock market. Varun sir makes easy to understand the concepts and clears all our doubts. Teaches every student individually which makes it more easy to understand.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/113119271642678421661',
  },
  {
    author: 'Smit Pandya',
    rating: 5,
    text: 'It was a unique experience, the best part being the one-to-one sessions and getting video recordings of all my sessions. This was extremely helpful for my revisions.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/107118153009529221478',
  },
  {
    author: 'Foram Suru',
    rating: 5,
    text: 'Best place to take knowledge about stocks market. Teaches every student individually and after completing your course from Staple Trading, a person can confidently start investing and trading in stocks market.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/101211848904743524937',
  },
  {
    author: 'nitin jain',
    rating: 5,
    text: 'Best academy for learning stock market. Varun sir\'s one to one sessions way of teaching is best. Makes too simple for learning stock market and gives proper direction for trade.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/106244073286153949217',
  },
  {
    author: 'Nilam Pereira',
    rating: 5,
    text: 'Best part of this academy is one-to-one sessions. Varun sir method of teaching is very easy and clear. He\'s patient and always supportive.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/100778012488056895610',
  },
  {
    author: 'Jyotsna Santosh Panchal',
    rating: 5,
    text: 'I learned a lot from Varun sir about share market and trading. And it is helpful for my trading as a beginner. Thank you so much sir.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/109517112298367800141',
  },
  {
    author: 'Parth Ajmera',
    rating: 5,
    text: 'Varun sir is a gem of a person and makes you understand everything in detail with so much patience. The experience he brings on the table is superb. He is always available for his students.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/100678090027853795189',
  },
  {
    author: 'Raj Kishor',
    rating: 5,
    text: 'Great experience. Learned a lot in short frame of time. Thanks Pandya Sir.',
    relativeTime: '3 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/113073686670094702418',
  },
  {
    author: 'sachin acharekar',
    rating: 5,
    text: 'Mr. Varun Sir is one of the best teachers. He is polite, well educated, friendly, and an excellent teacher.',
    relativeTime: '3 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/117271653804217868802',
  },
  {
    author: 'SURAJ SINGH',
    rating: 5,
    text: 'One of the best mentors to teach you. Varun sir is very cooperative.',
    relativeTime: '3 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/102764171979427782425',
  },
  {
    author: 'Drishti Kothari',
    rating: 5,
    text: 'Exceptional trading classes with a phenomenal mentor. Great insights, clear explanations, and practical strategies. Highly recommended.',
    relativeTime: '2 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/105390520607915775599',
  },
  {
    author: 'amit ghughal',
    rating: 5,
    text: 'If you want to make your career in stock market then Varun Sir is the best teacher. If you follow Varun sir step by step then you will understand how each and every thing converts in your favour. Fear and money management is an important part of stock market, and mine got solved after completing the course. Thank you Varun Sir, I wish I would have joined earlier.',
    relativeTime: '1 year ago',
    authorUrl: 'https://www.google.com/maps/contrib/112758146571935722322',
  },
  {
    author: 'Parth Joshi',
    rating: 5,
    text: 'Staple trading academy gives individual training. Under the Varun sir guidance I have learnt a lot of tools and techniques and make us understand the market moves and Guide us after completion of course also.',
    relativeTime: '1 year ago',
    authorUrl: 'https://www.google.com/maps/contrib/109306218061237442496',
  },
  {
    author: 'Jay Kishor',
    rating: 5,
    text: 'Varun sir has got wonderful insight of share bazar. Under his guidance I have learnt great techniques, tools and most importantly the psychology of the market which has helped me to become a good trader.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/106786112989504311044',
  },
  {
    author: 'Manan jadhav',
    rating: 5,
    text: 'Superb and up to the mark.',
    relativeTime: '4 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/102691823451883235651',
  },
  {
    author: 'Vipul Maru',
    rating: 4,
    text: 'Staple Trading Academy\'s teaching is good quality with good communication skills, so we become very good professional traders. Best of luck for future.',
    relativeTime: '5 years ago',
    authorUrl: 'https://www.google.com/maps/contrib/105621600851514331634',
  },
];

export const fallbackRating = 4.9;
export const fallbackTotal = 74;
