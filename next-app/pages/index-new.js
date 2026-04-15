import Head from 'next/head';
import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';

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
    text: 'Molestiae incidunt consequatur quis ipsa autem nam sit enim magni. Voluptas tempore rem. Explicabo a quaerat sint autem dolore ducimus ut consequatur neque. Nisi dolores quaerat fuga rem nihil nostrum. Laudantium quia consequatur molestias.',
  },
  {
    name: 'Andrew Carnegie',
    title: 'Carnegie Steel Co.',
    avatar: '/images/avatars/user-03.jpg',
    text: 'Excepturi nam cupiditate culpa doloremque deleniti repellat. Veniam quos repellat voluptas animi adipisci. Nisi eaque consequatur. Voluptatem dignissimos ut ducimus accusantium perspiciatis. Quasi voluptas eius distinctio. Atque eos maxime.',
  },
  {
    name: 'John Morgan',
    title: 'JP Morgan & Co.',
    avatar: '/images/avatars/user-01.jpg',
    text: 'Repellat dignissimos libero. Qui sed at corrupti expedita voluptas odit. Nihil ea quia nesciunt. Ducimus aut sed ipsam. Autem eaque officia cum exercitationem sunt voluptatum accusamus. Quasi voluptas eius distinctio. Voluptatem dignissimos ut.',
  },
  {
    name: 'Henry Ford',
    title: 'Ford Motor Co.',
    avatar: '/images/avatars/user-06.jpg',
    text: 'Nunc interdum lacus sit amet orci. Vestibulum dapibus nunc ac augue. Fusce vel dui. In ac felis quis tortor malesuada pretium. Curabitur vestibulum aliquam leo. Qui sed at corrupti expedita voluptas odit. Nihil ea quia nesciunt. Ducimus aut sed ipsam.',
  },
];

const stats = [
  { number: 80, label: 'Happy Customers', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel harum magni quae voluptate error quo repellendus inventore laborum ex veniam.' },
  { number: 120, label: 'Projects Completed', text: 'Nunc interdum lacus sit amet orci. Vestibulum dapibus nunc ac augue. Fusce vel dui. In ac felis quis tortor malesuada pretium' },
  { number: 23, label: 'Lines of Code', suffix: 'k+', text: 'Excepturi nam cupiditate culpa doloremque deleniti repellat. Veniam quos repellat voluptas animi adipisci. Nisi eaque consequatur. Voluptatem dignissimos ut ducimus' },
  { number: 85, label: 'Positive Feedback', text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel harum magni quae voluptate error quo repellendus inventore laborum ex veniam.' },
];

const socialLinks = [
  { label: 'Facebook', href: '#0' },
  { label: 'Twitter', href: '#0' },
  { label: 'Instagram', href: '#0' },
  { label: 'Dribbble', href: '#0' },
];

export default function Home() {
  const [isSticky, setIsSticky] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    // Preloader
    const timer = setTimeout(() => {
      setShowPreloader(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Header sticky on scroll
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

  return (
    <>
      <Head>
        <title>Hudson | Portfolio</title>
        <meta name="description" content="Hudson portfolio template" />
        <link rel="stylesheet" href="/css/vendor.css" />
        <link rel="stylesheet" href="/css/styles.css" />
      </Head>

      {showPreloader && (
        <div className="preloader" id="preloader">
          <div className="loader dots-fade">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      )}

      <main className={`s-pagewrap ${!showPreloader ? 'ss-show' : ''}`}>
        {/* Header */}
        <header className={`s-header ${isSticky ? 'sticky' : ''}`}>
          <div className="s-header__inner">
            <div className="s-header__block">
              <div className="s-header__logo">
                <a className="logo" href="#intro">
                  <img src="/images/logo.svg" alt="Hudson" />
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

        {/* Intro Section */}
        <section id="intro" className="s-intro target-section">
          <div className="intro-bg">
            <img src="/images/intro-bg.jpg" alt="Intro background" />
          </div>
          <div className="row s-intro__content width-sixteen-col">
            <div className="column lg-12 s-intro__content-inner">
              <div className="s-intro__content-text">
                <div className="s-intro__content-pretitle">Hello</div>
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
        </section>

        {/* About Section */}
        <section id="about" className="s-about target-section">
          <div className="row">
            <div className="column lg-12">
              <h2>About Me.</h2>
            </div>
          </div>
        </section>

        {/* Works Section */}
        <section id="works" className="s-works target-section">
          <div className="row folio-entries">
            {workItems.map((item) => (
              <div key={item.title} className="column entry">
                <a href={item.href} className="entry__link glightbox" data-glightbox={`title: ${item.title}`}>
                  <div className="entry__thumb">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="entry__info">
                    <h4 className="entry__title">{item.title}</h4>
                    <div className="entry__cat">{item.category}</div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Testimonials Section */}
          <div className="row s-testimonials">
            <div className="column xl-12">
              <h3 className="s-testimonials__header">Hear it from My Happy Clients</h3>
              
              <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                spaceBetween={48}
                slidesPerView={1}
                breakpoints={{
                  401: { slidesPerView: 1, spaceBetween: 20 },
                  801: { slidesPerView: 2, spaceBetween: 50 },
                  1181: { slidesPerView: 3, spaceBetween: 48 },
                }}
                className="s-testimonials__slider swiper-container"
              >
                {testimonials.map((testimonial) => (
                  <SwiperSlide key={testimonial.name} className="s-testimonials__slide swiper-slide">
                    <div className="s-testimonials__author">
                      <img src={testimonial.avatar} alt={testimonial.name} className="s-testimonials__avatar" />
                      <cite className="s-testimonials__cite">
                        <strong>{testimonial.name}</strong>
                        <span>{testimonial.title}</span>
                      </cite>
                    </div>
                    <p>{testimonial.text}</p>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>

        {/* Numbers Section */}
        <section id="numbers" className="s-numbers">
          <div className="row counter-items">
            {stats.map((stat, idx) => (
              <div key={idx} className="column counter-items__item">
                <div className="num">
                  {stat.number}
                  <span>+{stat.suffix ? '' : ''}</span>
                </div>
                <h5>{stat.label}</h5>
                <p>{stat.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer/Contact Section */}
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
      </main>

      <style jsx global>{`
        html.ss-preload { opacity: 0; }
        html.ss-loaded { opacity: 1; }
        
        #preloader {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #0f1419;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          opacity: 1;
          transition: opacity 0.6s ease-in-out;
        }

        #preloader.hidden {
          opacity: 0;
          pointer-events: none;
        }

        .preloader .loader {
          display: flex;
          gap: 12px;
        }

        .preloader .loader div {
          width: 12px;
          height: 12px;
          background: #ff6a00;
          border-radius: 50%;
          animation: dots-fade 1.5s infinite;
        }

        .preloader .loader div:nth-child(2) {
          animation-delay: 0.2s;
        }

        .preloader .loader div:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes dots-fade {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        .s-pagewrap {
          opacity: 0;
          transition: opacity 0.6s ease-in-out;
        }

        .s-pagewrap.ss-show {
          opacity: 1;
        }

        .intro-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #0f1419;
          z-index: -2;
          overflow: hidden;
        }

        .intro-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.7;
        }

        .intro-bg::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(15, 20, 25, 0.8);
          z-index: 1;
        }
      `}</style>
    </>
  );
}
