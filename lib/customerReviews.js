// Customer reviews data
export const allReviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    slug: "sarah-johnson",
    rating: 5,
    review:
      "Absolutely love the quality of clothes from Shop.co! The casual collection is perfect for everyday wear. Fast delivery and excellent customer service.",
    avatar: "👩‍💼",
  },
  {
    id: 2,
    name: "Michael Chen",
    slug: "michael-chen",
    rating: 5,
    review:
      "The formal wear collection exceeded my expectations. Perfect fit and premium quality fabric. Will definitely shop here again for my business attire.",
    avatar: "👨‍💼",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    slug: "emma-rodriguez",
    rating: 5,
    review:
      "Found the most stunning party dress! The design is unique and the fit is perfect. Received so many compliments at the event. Highly recommended!",
    avatar: "👩‍🎨",
  },
  {
    id: 4,
    name: "David Thompson",
    slug: "david-thompson",
    rating: 5,
    review:
      "The gym wear is incredibly comfortable and durable. Perfect for my daily workouts. The moisture-wicking fabric keeps me dry and comfortable.",
    avatar: "🏃‍♂️",
  },
  {
    id: 5,
    name: "Lisa Park",
    slug: "lisa-park",
    rating: 5,
    review:
      "Amazing selection of styles and sizes. The customer service team helped me find the perfect outfit for a special occasion. Truly exceptional experience!",
    avatar: "👩‍🎤",
  },
];

export const getReviewBySlug = (slug) => {
  return allReviews.find(review => review.slug === slug);
}; 