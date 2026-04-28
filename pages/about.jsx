import Head from 'next/head';
import siteData from '../data/data.json';

// Components
import Header from '../components/Header';
import Footer from '../components/Footer';
import CTAButton from '../components/CTAButton';
import ScrollReveal from '../components/ScrollReveal';

export async function getStaticProps() {
  return {
    props: {
      site: siteData.site,
      about: siteData.about
    }
  };
}

export default function About({ site, about }) {
  return (
    <>
      <Head>
        <title>{site.logoText} | {about.pageTitle}</title>
        {/* Uses the first 150 characters of Part 1 as the SEO meta description */}
        <meta name="description" content={about.part1.substring(0, 150)} />
      </Head>

      <Header />

      <main className="about-page">
        
        {/* ================= PAGE HERO ================= */}
        <section className="section about-hero">
          <div className="container">
            <ScrollReveal className="about-hero-layout">
              <h1>{about.pageTitle}</h1>
              <CTAButton />
            </ScrollReveal>
          </div>
        </section>

        {/* ================= PART 1 CONTENT ================= */}
        <section className="section about-content-section pb-0">
          <div className="container reading-container">
            <ScrollReveal>
              <div className="text-block">
                <p>{about.part1}</p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= FEATURED IMAGE ================= */}
        <section className="section about-image-section">
          <div className="container">
            <ScrollReveal>
              <div className="about-image-wrapper">
                <img 
                  src={about.imageUrl} 
                  alt={`${site.logoText} team or office`} 
                  loading="lazy" 
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= PART 2 CONTENT ================= */}
        <section className="section about-content-section pt-0">
          <div className="container reading-container">
            <ScrollReveal>
              <div className="text-block">
                <p>{about.part2}</p>
              </div>
            </ScrollReveal>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}