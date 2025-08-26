import { getReviewBySlug, allReviews } from '@/lib/customerReviews';

export async function generateStaticParams() {
  return allReviews.map(review => ({ slug: review.slug }));
}

export default async function ReviewDetailPage({ params }) {
  const { slug } = params;
  const review = getReviewBySlug(slug);

  if (!review) {
    return <div className="p-10 text-center text-gray-500">Review not found.</div>;
  }

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <div className="bg-white rounded-2xl p-8 border border-gray-100 flex flex-col items-center gap-4">
        <div className="text-6xl">{review.avatar}</div>
        <h1 className="font-bold text-2xl text-gray-900 mb-1">{review.name}</h1>
        <div className="flex gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}>★</span>
          ))}
        </div>
        <p className="text-gray-700 text-lg text-center">"{review.review}"</p>
      </div>
    </div>
  );
} 