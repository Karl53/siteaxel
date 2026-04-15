import Head from 'next/head';
import { useEffect, useState } from 'react';

const workItems = [
  {
    title: 'White Knit Cap',
    category: 'Frontend Design',
    image: '/images/folio/white_turban.jpg',
    href: '/images/folio/gallery/g-turban.jpg',
  },
  {
    title: 'WoodCraft',
    category: 'Branding',
    image: '/images/folio/woodcraft.jpg',
    href: '/images/folio/gallery/g-woodcraft.jpg',
  },
  {
    title: 'Caffeine & Tulips',
    category: 'Photography',
    image: '/images/folio/caffeine_and_tulips.jpg',
    href: '/images/folio/gallery/g-tulips.jpg',
  },
  {
    title: 'Grayscale',
    category: 'Web Design',
    image: '/images/folio/grayscale.jpg',
    href: '/images/folio/gallery/g-grayscale.jpg',
  },
  {
    title: 'The Lamp',
    category: 'Product Design',
    image: '/images/folio/lamp.jpg',
    href: '/images/folio/gallery/g-lamp.jpg',
  },
  {
    title: 'Tropical',
    category: 'UI/UX',
    image: '/images/folio/tropical.jpg',
    href: '/images/folio/gallery/g-tropical.jpg',
  },
];

const testimonials = [
  {
    name: 'John Rockefeller',
    title: 'Standard Oil Co.',
    avatar: '/images/avatars/user-02.jpg',
    desc: 'entry__desc-01',
    text: 'Molestiae incidunt consequatur quis ipsa autem nam sit enim magni. Voluptas tempore rem. Explicabo a quaerat sint autem dolore ducimus ut consequatur neque. Nisi dolores quaerat fuga rem nihil nostrum. Laudantium quia consequatur molestias.',
  },
  {
    name: 'Andrew Carnegie',
    title: 'Carnegie Steel Co.',
    avatar: '/images/avatars/user-03.jpg',
    desc: 'entry__desc-02',
    text: 'Excepturi nam cupiditate culpa doloremque deleniti repellat. Veniam quos repellat voluptas animi adipisci. Nisi eaque consequatur. Voluptatem dignissimos ut ducimus accusantium perspiciatis. Quasi voluptas eius distinctio. Atque eos maxime.',
  },
  {
    name: 'John Morgan',
    title: 'JP Morgan & Co.',
    avatar: '/images/avatars/user-01.jpg',
    desc: 'entry__desc-03',
    text: 'Repellat dignissimos libero. Qui sed at corrupti expedita voluptas odit. Nihil ea quia nesciunt. Ducimus aut sed ipsam. Autem eaque officia cum exercitationem sunt voluptatum accusamus. Quasi voluptas eius distinctio. Voluptatem dignissimos ut.',
  },
  {
    name: 'Henry Ford',
    title: 'Ford Motor Co.',
    avatar: '/images/avatars/user-06.jpg',
    desc: 'entry__desc-04',
    text: 'Nunc interdum lacus sit amet orci. Vestibulum dapibus nunc ac augue. Fusce vel dui. In ac felis quis tortor malesuada pretium. Curabitur vestibulum aliquam leo. Qui sed at corrupti expedita voluptas odit. Nihil ea quia nesciunt. Ducimus aut sed ipsam.',
  },
];

const stats = [
  { number: 80, label: 'Happy Customers', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel harum magni quae voluptate error quo repellendus inventore laborum ex veniam.' },
  { number: 120, label: 'Projects Completed', text: 'Nunc interdum lacus sit amet orci. Vestibulum dapibus nunc ac augue. Fusce vel dui. In ac felis quis tortor malesuada pretium' },
  { number: 23, label: 'Lines of Code', suffix: 'k+', text: 'Excepturi nam cupiditate culpa doloremque deleniti repellat. Veniam quos repellat voluptas animi adipisci. Nisi eaque consequatur. Voluptatem dignissimos ut ducimus' },
  { number: 85, label: 'Positive Feedback', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel harum magni quae voluptate error quo repellendus inventore laborum ex veniam.' },
];

export default function Home() {
  const [isSticky, setIsSticky] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    document.documentElement.classList.remove('no-js');
    document.documentElement.classList.add('js');
    document.documentElement.classList.add('ss-preload');

    const timer = setTimeout(() => {
      document.documentElement.classList.remove('ss-preload');
      document.documentElement.classList.add('ss-loaded');
      document.body.classList.add('ss-show');
      setShowPreloader(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const intro = document.getElementById('intro');
      if (intro) {
        const triggerHeight = intro.offsetHeight - 170;
        setIsSticky(window.scrollY > triggerHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <Head>
        <title>Hudson</title>
        <meta name="description" content="Hudson Portfolio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/css/vendor.css" />
        <link rel="stylesheet" href="/css/styles.css" />
        <script dangerouslySetInnerHTML={{
          __html: `
            document.documentElement.classList.remove('no-js');
            document.documentElement.classList.add('js');
          `
        }} />
      </Head>

      {showPreloader && (
        <div id="preloader">
          <div id="loader" className="dots-fade">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      )}

      <div id="page" className="s-pagewrap">
        <header className={`s-header ${isSticky ? 'sticky' : ''}`}>
          <div className="row s-header__inner">
            <div className="s-header__block">
              <div className="s-header__logo">
                <a className="logo" href="#intro">
                  <img src="/images/logo.svg" alt="Homepage" />
                </a>
              </div>
              <a className="s-header__menu-toggle" href="#0"><span>Menu</span></a>
            </div>
            <nav className="s-header__nav">
              <ul className="s-header__menu-links">
                <li className="current"><a className="smoothscroll" href="#intro">Intro</a></li>
                <li><a className="smoothscroll" href="#about">About</a></li>
                <li><a className="smoothscroll" href="#works">Works</a></li>
                <li><a className="smoothscroll" href="#footer">Contact</a></li>
              </ul>
            </nav>
          </div>
        </header>

        {/* INTRO SECTION */}
        <section id="intro" className="s-intro target-section">
          <div className="row s-intro__content width-sixteen-col">
            <div className="column lg-12 s-intro__content-inner grid-block grid-16">
              <div className="s-intro__content-text">
                <div className="s-intro__content-pretitle text-pretitle">Hello</div>
                <h1 className="s-intro__content-title">
                  I'm Jonathan Doe <br />
                  a product designer <br />
                  base in Somewhere.
                </h1>
                <div className="s-intro__content-btns">
                  <a className="smoothscroll btn" href="#about">More About Me</a>
                  <a className="smoothscroll btn btn--stroke" href="#footer">Get In Touch</a>
                </div>
              </div>
            </div>
          </div>

          <div className="s-intro__content-media">
            <img src="/images/intro-bg.jpg" alt="" srcSet="/images/intro-bg.jpg 1x, /images/intro-bg.jpg 2x" />
          </div>

          <ul className="s-intro__social">
            <li><a href="#0">Facebook</a></li>
            <li><a href="#0">Twitter</a></li>
            <li><a href="#0">Instagram</a></li>
            <li><a href="#0">Dribbble</a></li>
          </ul>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="s-about target-section">
          <div className="row s-about__content">
            <div className="column">
              <h3>About</h3>
            </div>
          </div>
        </section>

        {/* WORKS SECTION */}
        <section id="works" className="s-works target-section">
          <div className="row folio-entries">
            {workItems.map((item) => (
              <div key={item.title} className="column entry">
                <a href={item.href} className="entry__link glightbox" data-glightbox={`title: ${item.title}`}>
                  <div className="entry__thumb">
                    <img src={item.image} alt={item.title} srcSet={`${item.image} 1x, ${item.image.replace('.jpg', '@2x.jpg')} 2x`} />
                  </div>
                  <div className="entry__info">
                    <h4 className="entry__title">{item.title}</h4>
                    <div className="entry__cat">{item.category}</div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* TESTIMONIALS */}
          <div className="row s-testimonials">
            <div className="column xl-12">
              <h3 className="s-testimonials__header">Hear it from My Happy Clients</h3>

              <div className="swiper-container s-testimonials__slider">
                <div className="swiper-wrapper">
                  {testimonials.map((testimonial, idx) => (
                    <div key={idx} className={`s-testimonials__slide swiper-slide ${idx === activeSlide ? 'active' : ''}`}>
                      <div className="s-testimonials__author">
                        <img src={testimonial.avatar} alt="Author" className="s-testimonials__avatar" />
                        <cite className="s-testimonials__cite">
                          <strong>{testimonial.name}</strong>
                          <span>{testimonial.title}</span>
                        </cite>
                      </div>
                      <p>{testimonial.text}</p>
                    </div>
                  ))}
                </div>
                <div className="swiper-pagination"></div>
              </div>
            </div>
          </div>
        </section>

        {/* NUMBERS SECTION */}
        <section id="numbers" className="s-numbers">
          <div className="row counter-items">
            {stats.map((stat, idx) => (
              <div key={idx} className="column counter-items__item">
                <div className="num">
                  {stat.number}
                  <span>{stat.suffix || '+'}</span>
                </div>
                <h5>{stat.label}</h5>
                <p>{stat.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer id="footer" className="s-footer target-section">
          <div className="row">
            <div className="column lg-12">
              <div className="section-header light-on-dark" data-num="03">
                <h2 className="text-display-title">Get In Touch.</h2>
              </div>
            </div>
          </div>

          <div className="row s-footer__content">
            <div className="column xl-6 md-12 s-footer__block s-footer__about">
              <p className="attention-getter">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas illum quasi facere libero,
                fugiat laboriosam possimus amet consectetur adipisicing elit reprehenderit eveniet tempore quisquam ipsa id esse.
              </p>
            </div>

            <div className="column xl-6 md-12 s-footer__block s-footer__site-links">
              <div className="row">
                <div className="column xl-4 lg-5 md-6 tab-12">
                  <h5>Follow Me</h5>
                  <ul className="link-list">
                    <li><a href="#0">Facebook</a></li>
                    <li><a href="#0">Twitter</a></li>
                    <li><a href="#0">Instagram</a></li>
                    <li><a href="#0">Dribbble</a></li>
                  </ul>
                </div>
                <div className="column xl-6 md-6 tab-12">
                  <h5>Contact Me</h5>
                  <ul className="link-list">
                    <li><a href="mailto:sayhello@hudson.com">sayhello@hudson.com</a></li>
                    <li><a href="tel:+1975432345">+197 543 2345</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="row s-footer__bottom">
            <p>© Copyright Hudson 2026</p>
          </div>
        </footer>
      </div>
    </>
  );
}
