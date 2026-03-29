import { motion } from 'framer-motion';
import siteConfig from '../config/site.config';
import Gallery from './Gallery';
import './About.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">

        {/* ── Bio block ── */}
        <div className="about__bio-grid">
          <motion.div
            className="about__bio-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <p className="section-label">About Me</p>
            <h2 className="section-title">A Marketer<br />in the Making</h2>
            <div className="divider" />
            <p className="about__bio-body">{siteConfig.bio}</p>

            <div className="about__tags">
              {['Brand Strategy', 'Digital Marketing', 'Content Creation', 'Community', 'Faith', 'Leadership'].map((tag) => (
                <span key={tag} className="about__tag">{tag}</span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about__bio-photo"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="about__photo-stack">
              <img src="/images/james_2.jpeg" alt="James" className="about__photo about__photo--main" />
              <img src="/images/james_3.jpeg" alt="James" className="about__photo about__photo--behind" />
            </div>
          </motion.div>
        </div>

        {/* ── Gallery block ── */}
        <motion.div
          className="about__gallery-block"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
        >
          <p className="section-label">My World</p>
          <h2 className="section-title">The People<br />Behind the Brand</h2>
          <div className="divider" />
          <Gallery categories={siteConfig.gallery} />
        </motion.div>

      </div>
    </section>
  );
}
