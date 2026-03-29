import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Gallery.css';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function Gallery({ categories }) {
  const [activeId, setActiveId] = useState(categories[0]?.id);
  const [lightbox, setLightbox] = useState(null);

  const active = categories.find((c) => c.id === activeId);

  return (
    <div className="gallery">
      {/* Tab switcher */}
      <div className="gallery__tabs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`gallery__tab${activeId === cat.id ? ' gallery__tab--active' : ''}`}
            onClick={() => setActiveId(cat.id)}
          >
            <span className="gallery__tab-emoji">{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Description */}
      <AnimatePresence mode="wait">
        <motion.p
          key={active?.id + '-desc'}
          className="gallery__desc"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {active?.description}
        </motion.p>
      </AnimatePresence>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active?.id}
          className="gallery__grid"
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0 }}
        >
          {active?.images.map((src, i) => (
            <motion.div
              key={src}
              className="gallery__item"
              custom={i}
              variants={fadeIn}
              onClick={() => setLightbox(src)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <img src={src} alt={`${active.label} ${i + 1}`} loading="lazy" />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="gallery__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.img
              src={lightbox}
              alt="Preview"
              initial={{ scale: 0.88 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.88 }}
              transition={{ duration: 0.25 }}
            />
            <button className="gallery__lightbox-close" onClick={() => setLightbox(null)}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
