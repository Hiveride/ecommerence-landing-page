import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Star, MessageSquare, Plus, CheckCircle, User } from 'lucide-react';
import AddReviewModal from './AddReviewModal';

export default function Reviews() {
  const { reviewsList } = useShop();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-zinc-50 border-t border-zinc-200 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-500 font-bold text-xs uppercase tracking-widest mb-3 border border-orange-500/20">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Real Customer Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 uppercase">
              Customer <span className="text-orange-500">Reviews</span>
            </h2>
            <p className="text-zinc-500 mt-2 text-base max-w-xl">
              See what fellow fashion lovers in Vellore have to say about Freakz quality and customer service.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 active:scale-95 transition-all w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Star Ratings */}
                <div className="flex text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-zinc-600 italic mb-6 leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Profile */}
              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-bold flex items-center justify-center text-sm shadow">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-zinc-900 flex items-center gap-1.5">
                      <span>— {rev.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-orange-500" title="Verified Buyer" />
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-medium">{rev.location || 'Vellore Customer'}</p>
                  </div>
                </div>
                <span className="text-[10px] text-zinc-400 font-semibold">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal for adding review */}
      {isModalOpen && <AddReviewModal onClose={() => setIsModalOpen(false)} />}
    </section>
  );
}
