import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaBars, FaTimes } from 'react-icons/fa';

import logo from './assets/logo.webp';
import heroPanda from './assets/hero-panda.webp';
import superPanda from './assets/super.webp';
import herd from './assets/herd.webp';
import u1 from './assets/u1.webp';
import u2 from './assets/u2.webp';
import u3 from './assets/u3.webp';
import u4 from './assets/u4.webp';
import u5 from './assets/u5.webp';
import u6 from './assets/u6.webp';
import blossom from './assets/team-blossom.webp';
import buttercup from './assets/team-buttercup.webp';
import bubbles from './assets/team-bubbles.webp';
import mojo from './assets/mojo.webp';
import discord from './assets/discord.webp';
import twitter from './assets/twitter.webp';
import opensea from './assets/opensea.webp';
import instagram from './assets/instagram.webp';

const nav = [
  { id: 'about', label: 'About' },
  { id: 'utilities', label: 'Utilities' },
  { id: 'team', label: 'Team' },
  { id: 'join', label: 'Join' },
];

const stats = [
  { value: '10,000', label: 'Pandas in the collection' },
  { value: '1,000', label: 'Drawn by hand' },
  { value: 'ERC-721', label: 'On Ethereum' },
];

const utilities = [
  { img: u1, title: 'Pirates world', text: 'A metaverse island where holders hunt for treasure together.', status: 'Live' },
  { img: u2, title: 'Barbies world', text: 'A pastel social space for meetups, drops and parties.', status: 'Live' },
  { img: u3, title: 'Research lab', text: 'Mix traits in the lab to unlock rare accessories.', status: 'In progress' },
  { img: u4, title: 'Detective case', text: 'Weekly mystery puzzles with NFT rewards for solvers.', status: 'In progress' },
  { img: u5, title: 'Dance club', text: 'Members-only virtual club nights with guest DJs.', status: 'Planned' },
  { img: u6, title: 'Racing challenge', text: 'Seasonal races with a leaderboard and prizes.', status: 'Planned' },
];

const team = [
  { img: blossom, name: 'Panda Blossom', role: 'Founder', text: 'Built a design agency before Web3 and now runs strategy and the weekly community calls.' },
  { img: buttercup, name: 'Buttercup Panda', role: 'Lead artist', text: 'Sketches every panda on paper first, then brings it to life digitally. Ten years of illustration.' },
  { img: bubbles, name: 'Bubbles Panda', role: 'Partnerships', text: 'Former banker who brings in brands, events and the perks that holders actually use.' },
];

const socials = [
  { img: discord, label: 'Discord' },
  { img: twitter, label: 'Twitter' },
  { img: opensea, label: 'OpenSea' },
  { img: instagram, label: 'Instagram' },
];

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const Reveal = ({ children, delay = 0, className, as = 'div' }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </M>
  );
};

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width="44" height="44" />
          <span>The Pandas<br />Society</span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a href="#join" className="btn btn--small" onClick={() => setOpen(false)}>Get whitelisted</a>
        </nav>
        <button className="nav__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div>
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            10,000 pandas · minting soon
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            Pandas<span>Power of all time</span>
          </motion.h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
            A collectible club for panda lovers. Every panda is a membership pass to events, games and drops
            run by the Bamboo Collective.
          </motion.p>
          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
            <a href="#join" className="btn">Mint now <FaArrowRight aria-hidden="true" /></a>
            <a href="#utilities" className="btn btn--ghost">See utilities</a>
          </motion.div>
          <dl className="stats">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1 }}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
        <div className="hero__art">
          <div className="hero__ring" aria-hidden="true" />
          <motion.img
            src={heroPanda}
            alt="Blue panda waving"
            width="500"
            height="500"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
            transition={{ opacity: { duration: 0.6 }, scale: { duration: 0.6 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 } }}
          />
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>Bamboo Collective ✦ 9,000 generative ✦ 1,000 hand-drawn ✦ Real-world events ✦ Metaverse worlds ✦&nbsp;</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about__grid">
        <Reveal className="about__art">
          <img src={herd} alt="A group of pandas celebrating together" width="900" height="900" loading="lazy" />
          <motion.img
            className="about__super"
            src={superPanda}
            alt=""
            aria-hidden="true"
            width="420"
            height="280"
            loading="lazy"
            animate={{ y: [0, -14, 0], rotate: [-3, 2, -3] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </Reveal>
        <div>
          <Reveal as="p" className="eyebrow">About us</Reveal>
          <Reveal as="h2">One panda, one membership</Reveal>
          <Reveal as="p" className="body" delay={0.1}>
            The Pandas Society is a collection of 10,000 NFTs: 9,000 generative pandas and 1,000 drawn by hand.
            Each one is an ERC-721 token on Ethereum.
          </Reveal>
          <Reveal as="p" className="body" delay={0.15}>
            Holding a panda makes you part of the Bamboo Collective, a community of collectors from all walks of
            life, with access to sports games, film awards, music festivals, conferences and concerts.
          </Reveal>
          <Reveal as="ul" className="ticks" delay={0.2}>
            <li>Members-only events, online and in person</li>
            <li>Holder votes on what we build next</li>
            <li>Free airdrops for early holders</li>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Utilities() {
  return (
    <section className="section utilities" id="utilities">
      <div className="wrap">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">Utilities</Reveal>
          <Reveal as="h2">Worlds to explore</Reveal>
          <Reveal as="p" className="body" delay={0.1}>Each world unlocks for holders as it goes live. Here is where every one stands.</Reveal>
        </div>
        <div className="cards">
          {utilities.map((u, i) => (
            <Reveal key={u.title} className="card" delay={(i % 3) * 0.08}>
              <div className="card__img">
                <img src={u.img} alt={u.title} width="600" height="600" loading="lazy" />
              </div>
              <div className="card__body">
                <span className={`badge badge--${u.status.replace(' ', '-').toLowerCase()}`}>{u.status}</span>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="section team" id="team">
      <div className="wrap">
        <div className="section__head">
          <Reveal as="p" className="eyebrow">Team</Reveal>
          <Reveal as="h2">The pandas behind the pandas</Reveal>
        </div>
        <div className="team__grid">
          {team.map((t, i) => (
            <Reveal key={t.name} className="member" delay={i * 0.1}>
              <img src={t.img} alt={t.name} width="600" height="600" loading="lazy" />
              <div className="member__body">
                <h3>{t.name}</h3>
                <p className="member__role">{t.role}</p>
                <p>{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Join() {
  return (
    <section className="section join" id="join">
      <div className="wrap">
        <div className="join__box">
          <div>
            <Reveal as="p" className="eyebrow">Join the herd</Reveal>
            <Reveal as="h2">It's the year of the pandas. Hop in.</Reveal>
            <Reveal as="p" className="body" delay={0.1}>
              Get on the whitelist to mint early, meet other holders and hear about drops first.
            </Reveal>
            <Reveal className="socials" delay={0.15}>
              {socials.map((s) => (
                <a key={s.label} href="#join" aria-label={s.label} title={s.label}>
                  <img src={s.img} alt="" width="48" height="48" />
                </a>
              ))}
            </Reveal>
          </div>
          <motion.img
            className="join__art"
            src={mojo}
            alt="Panda reading a book"
            width="500"
            height="500"
            loading="lazy"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <a href="#top" className="brand">
          <img src={logo} alt="" width="36" height="36" />
          <span>The Pandas Society™</span>
        </a>
        <p>Concept site · design and build by Zaryab Khan</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Utilities />
        <Team />
        <Join />
      </main>
      <Footer />
    </>
  );
}
