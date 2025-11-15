import Head from 'next/head';
import Layout from '../components/Layout';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Capabilities from '../components/Capabilities';
import Highlights from '../components/Highlights';
import { Contact, Footer } from '../components/Contact';

const HomePage = () => {
  return (
    <Layout>
      <Head>
        <title>VyomGarud - Advanced UAV Systems</title>
        <meta name="description" content="VyomGarud: Precision Engineering for Unmatched Aerial Autonomy." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Montserrat:wght@400;500;600&family=Poppins:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <Navbar />
      <Hero />
      <About />
      <Capabilities />
      <Highlights />
      <Contact />
      <Footer />
    </Layout>
  );
};

export default HomePage;
