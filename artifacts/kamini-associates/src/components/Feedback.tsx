import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useListFeedback, useCreateFeedback } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListFeedbackQueryKey } from "@workspace/api-client-react";

const defaultReviews = [
  {
    id: -1,
    name: "Priya Sharma",
    rating: 5,
    comment: "Kamini completely transformed our living room. The attention to detail and the personal touch she brings to every design is extraordinary. We could not be happier.",
    createdAt: "2025-03-01T00:00:00.000Z",
  },
  {
    id: -2,
    name: "Rahul Deshmukh",
    rating: 5,
    comment: "Our office redesign exceeded every expectation. Professional, creative, and always within our budget. Highly recommend Kamini Associates to anyone looking for premium interiors.",
    createdAt: "2025-01-01T00:00:00.000Z",
  },
  {
    id: -3,
    name: "Anita Mehta",
    rating: 5,
    comment: "The bedroom makeover was a dream come true. Kamini understood exactly what we wanted and delivered something even more beautiful than we imagined.",
    createdAt: "2024-11-01T00:00:00.000Z",
  },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

function StarRating({ rating, onChange }: { rating: number; onChange?: (r: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange?.(star)}
          onMouseEnter={() => onChange && setHover(star)}
          onMouseLeave={() => onChange && setHover(0)}
          className={onChange ? "cursor-pointer" : "cursor-default"}
          data-testid={`star-${star}`}
        >
          <Star
            size={onChange ? 22 : 16}
            className={`transition-colors ${
              star <= (hover || rating) ? "fill-primary text-primary" : "text-muted-foreground"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

export default function Feedback() {
  const queryClient = useQueryClient();
  const { data: dbReviews = [] } = useListFeedback();
  const createFeedback = useCreateFeedback({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListFeedbackQueryKey() });
      },
    },
  });

  const allReviews = [...defaultReviews, ...dbReviews];

  const [form, setForm] = useState({ name: "", rating: 5, comment: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.comment.trim()) return;

    await createFeedback.mutateAsync({
      data: {
        name: form.name.trim(),
        rating: form.rating,
        comment: form.comment.trim(),
      },
    });

    setForm({ name: "", rating: 5, comment: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="feedback" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-4">Client Stories</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real experiences from clients whose spaces we have transformed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
          {allReviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-background border border-border rounded-3xl p-7 flex flex-col gap-4 relative"
              data-testid={`review-card-${review.id}`}
            >
              <Quote className="w-8 h-8 text-primary/30 absolute top-6 right-6" />
              <StarRating rating={review.rating} />
              <p className="text-muted-foreground text-sm leading-relaxed italic">{`"${review.comment}"`}</p>
              <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                <p className="text-foreground text-sm font-medium">{review.name}</p>
                <p className="text-muted-foreground text-xs">{formatDate(review.createdAt)}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-xl mx-auto bg-background border border-border rounded-3xl p-8"
        >
          <h3 className="font-serif text-2xl text-foreground mb-2">Share Your Experience</h3>
          <p className="text-muted-foreground text-sm mb-6">We would love to hear from you.</p>

          {submitted && (
            <div className="mb-6 py-3 px-4 bg-primary/10 border border-primary/30 rounded-xl text-primary text-sm text-center">
              Thank you for your review! It has been saved.
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5" data-testid="feedback-form">
            <div>
              <label className="text-sm text-muted-foreground uppercase tracking-wider block mb-2">Your Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                data-testid="input-feedback-name"
                required
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground uppercase tracking-wider block mb-2">Rating</label>
              <StarRating rating={form.rating} onChange={(r) => setForm({ ...form, rating: r })} />
            </div>
            <div>
              <label className="text-sm text-muted-foreground uppercase tracking-wider block mb-2">Your Review</label>
              <textarea
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                placeholder="Tell us about your experience..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                data-testid="textarea-feedback-comment"
                required
              />
            </div>
            <button
              type="submit"
              disabled={createFeedback.isPending}
              className="py-3 bg-primary text-primary-foreground rounded-full text-sm uppercase tracking-widest hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              data-testid="button-submit-feedback"
            >
              {createFeedback.isPending ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
