import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

// Sample books data (replace covers with your own uploaded images)
const books = [
  {
    id: 1,
    title: "Revolutionary Democracy in Ethiopia",
    author: "Habtamu Girma Demissie",
    cover: "/book-covers/revolutionary-democracy.jpg", // ← Upload your image here
    review: "A deep dive into Ethiopia’s political evolution, exploring the origins, development, and future of revolutionary democracy in one of Africa’s most complex states.",
  },
  {
    id: 2,
    title: "The Clash of Civilizations",
    author: "Samuel P. Huntington",
    cover: "/book-covers/clash-of-civilizations.jpg",
    review: "The seminal work that redefined how we understand global conflict in the post-Cold War era. Still essential reading for anyone studying systems, culture, and power.",
  },
  {
    id: 3,
    title: "The Explanation of Ideology",
    author: "Emmanuel Todd",
    cover: "/book-covers/explanation-of-ideology.jpg",
    review: "Todd’s groundbreaking analysis of family structures and their impact on political systems. A must-read for understanding why certain societies develop the institutions they do.",
  },
  {
    id: 4,
    title: "Iran: Between Two Revolutions",
    author: "Ervand Abrahamian",
    cover: "/book-covers/iran-between-two-revolutions.jpg",
    review: "The definitive history of modern Iran. Abrahamian masterfully traces the structural forces that shaped one of the most consequential revolutions of the 20th century.",
  },
  {
    id: 5,
    title: "King of Kings",
    author: "Scott Anderson",
    cover: "/book-covers/king-of-kings.jpg",
    review: "A gripping narrative of the Iranian Revolution and the hubris that followed. Anderson shows how power, ideology, and miscalculation collide in real time.",
  },
  {
    id: 6,
    title: "History of Modern China",
    author: "Jonathan Fenby",
    cover: "/book-covers/history-of-modern-china.jpg",
    review: "A sweeping yet concise account of China’s transformation from imperial decline to global superpower. Perfect for understanding state capacity and historical path dependence.",
  },
  {
    id: 7,
    title: "The Iron Wall",
    author: "Avi Shlaim",
    cover: "/book-covers/the-iron-wall.jpg",
    review: "The most authoritative account of Israel’s relationship with the Arab world. Essential for anyone studying institutional design and long-term conflict dynamics.",
  },
  {
    id: 8,
    title: "The Impossible State",
    author: "Victor Cha",
    cover: "/book-covers/the-impossible-state.jpg",
    review: "North Koreas past, present, and future. Cha delivers a clear-eyed structural analysis of one of the world’s most opaque and resilient systems.",
  },
];

const BookModal = ({ book, onClose }: { book: any; onClose: () => void }) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="max-w-2xl w-full bg-dark-900 rounded-3xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopImmediatePropagation()}
        >
          {/* Close button (exactly like the flag popups) */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors z-10"
          >
            ✕
          </button>

          <div className="p-8 md:p-12">
            {/* Large book cover - centered and zoomed */}
            <div className="flex justify-center mb-10">
              <motion.img
                src={book.cover}
                alt={book.title}
                className="w-72 md:w-96 shadow-2xl rounded-2xl"
                initial={{ y: 30 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2 }}
              />
            </div>

            {/* Book info */}
            <h2 className="text-3xl font-bold text-white text-center mb-2">
              {book.title}
            </h2>
            <p className="text-yellow-primary text-center mb-8">by {book.author}</p>

            {/* Review - exactly where you wanted it: underneath the image */}
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 leading-relaxed text-lg">{book.review}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const BookClub = () => {
  const [selectedBook, setSelectedBook] = useState<any>(null);

  return (
    <>
      {/* Hero / Header */}
      <section className="pt-32 pb-16 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Book Club
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Curated reads that sharpen our understanding of systems, power, history, and institutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Book Grid - Apple Books style */}
      <section className="py-12 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
            {books.map((book) => (
              <motion.div
                key={book.id}
                whileHover={{ scale: 1.04, y: -8 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="group cursor-pointer"
                onClick={() => setSelectedBook(book)}
              >
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl bg-dark-900">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="mt-4 text-center">
                  <p className="font-semibold text-white line-clamp-2 group-hover:text-yellow-primary transition-colors">
                    {book.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{book.author}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}

      {/* Footer note (matches your existing site style) */}
      <div className="py-12 text-center text-gray-500 text-sm border-t border-yellow-primary/10 bg-dark-900">
        © 2026 EarntheYellow • Independent political analysis &amp; book club
      </div>
    </>
  );
};

export default BookClub;