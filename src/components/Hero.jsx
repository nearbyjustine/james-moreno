import { motion } from 'framer-motion';
import siteConfig from '../config/site.config';
import './Hero.css';

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero__inner container">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="hero__greeting">Hello, I'm</span>
          <h1 className="hero__name">{siteConfig.name}</h1>
          <p className="hero__tagline">{siteConfig.tagline}</p>
          <p className="hero__sub">{siteConfig.subTagline}</p>
          <div className="hero__actions">
            <button className="btn btn--primary" onClick={scrollToAbout}>
              Discover More
            </button>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="btn btn--ghost"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__photo-wrap"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
        >
          <div className="hero__photo-frame">
            <img
              src={siteConfig.profileImage}
              alt={siteConfig.name}
              className="hero__photo"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </motion.div>
    </section>
  );
}
