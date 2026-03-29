import { motion } from 'framer-motion';
import {
  FiInstagram, FiLinkedin, FiFacebook, FiTwitter, FiMail, FiPhone,
} from 'react-icons/fi';
import siteConfig from '../config/site.config';
import './Contact.css';

const ICON_MAP = {
  Instagram: FiInstagram,
  LinkedIn:  FiLinkedin,
  Facebook:  FiFacebook,
  Twitter:   FiTwitter,
};

const fadeUp = {
  hidden:   { opacity: 0, y: 32 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container contact__inner">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="contact__content"
        >
          <p className="section-label">Get in Touch</p>
          <h2 className="section-title">Let's Connect</h2>
          <div className="divider" />
          <p className="contact__sub">
            I'm always open to new conversations, opportunities, and collaborations.
            Reach out through any of the channels below.
          </p>

          <div className="contact__links">
            {/* Email */}
            <a href={`mailto:${siteConfig.contact.email}`} className="contact__link">
              <FiMail className="contact__icon" />
              <span>{siteConfig.contact.email}</span>
            </a>


            {/* Socials */}
            {siteConfig.socials.map((s) => {
              const Icon = ICON_MAP[s.platform] || FiMail;
              return (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__link"
                >
                  <Icon className="contact__icon" />
                  <span>
                    <span className="contact__platform">{s.platform}</span>
                    <span className="contact__handle">{s.handle}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
