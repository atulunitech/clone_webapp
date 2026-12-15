"use client";

const CARDS = [
  {
    title: "Employees",
    text: "The success of a company lies in the success of its employees. We focus on driving success by helping our employees to develop their skills better, which in turn improves customer experience and also provides a platform for the employee to succeed.",
  },
  {
    title: "Customers",
    text: "Success is subjective and especially when it comes to our customers, success simply means the happiness of a customer. To drive that, we ensure that our customer has complete control over the supply chains and a seamless experience with us.",
  },
  {
    title: "Business Associates",
    text: "'Cheerleading' and 'collective growth' - these two words aptly define our approach towards our business associates. We always keep a window open on how we can grow with our business associates.",
  },
  {
    title: "Investors",
    text: "Igniting success begins with initiating conversations with our investors, sharing regular updates and discussing how to deliver continuous financial growth for them.",
  },
];

function ArrowIcon({ size = 80 }) {
  return (
    <svg width={size * 1.6} height={size} viewBox="0 0 160 100" aria-hidden="true">
      <polygon points="0,0 40,0 75,50 40,100 0,100 35,50" fill="#4a4a4a" />
      <polygon points="60,0 100,0 135,50 100,100 60,100 95,50" fill="#e30613" />
      <polygon points="95,0 130,0 160,50 130,100 95,100 125,50" fill="#e30613" opacity="0.85" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#fff" stroke="#e30613" strokeWidth="1" />
      <circle cx="20" cy="15" r="4" fill="none" stroke="#e30613" strokeWidth="1.2" />
      <path d="M12 29c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="#e30613" strokeWidth="1.2" />
    </svg>
  );
}

export default function OurBrandStory() {
  return (
    <div className="brand-page">
      {/* Banner */}
      <section className="banner">
        <div className="banner-inner">
          <h1>Our Brand Story</h1>
          <p className="crumbs">
            <a href="#">Home</a><span>›</span><a href="#">About Us</a><span>›</span>Our Brand Story
          </p>
        </div>
      </section>

      <div className="content">
        <h2 className="title">Our Brand Story</h2>

        <div className="logo-wrap">
          <img src="/mahindra-favicon.png" alt="Mahindra Logistics icon" height="80" />
        </div>

        <p className="para">
          Our new icon modernizes our visual identity, reflecting the dynamic and innovative spirit of being driven forward. It serves as a powerful representation of our leadership in a competitive landscape, symbolizing growth and the collective strength that defines us. This icon embodies the unity and collaboration at the heart of our organization, demonstrating how our shared vision fuels continuous development and propels us toward even greater achievements.
        </p>
        <p className="para">
          The forward-moving arrow integrated into our logo reinforces our vision of progressive growth and transformative journeys. It symbolizes the ongoing value we create for our customers, partners, and stakeholders, driving us toward new heights. Inspired by our &lsquo;Igniting Success&rsquo; philosophy, the new brand identity reflects our dedication to accelerating progress for customers and the broader ecosystem, with a promise to exceed expectations and make a lasting impact. It is a visual story of our values, ambitions and a purposeful narrative that constantly reminds us of our purpose and drives us towards the impact we are here to make.
        </p>

        <h2 className="subtitle">
          Igniting Success <span className="mini-arrow"><ArrowIcon size={20} /></span>
        </h2>

        <p className="para">
          In a way, that is what we essentially do. We do the heavy lifting of delivering excellence and promises, something that is equivalent to a tightrope walk. Now add customisation, analytics, transparency, and automation into the mix, along with timelines, and a simple walk can look complicated.
        </p>
        <p className="para">
          But that is where we make things look simple. We have seamlessly integrated tech-enabled logistics solutions for complex requirements. Our &lsquo;Customer First&rsquo; approach has helped us weave the strands of trust, transparency, safety, customisation, and optimisation that ensures efficiency in all our operations. Our reach and scalability enable our customers to stay ahead of the competition. With these integrated offerings, we ensure that our customers achieve what they truly deserve &ndash; <strong>Success</strong>.
        </p>

        <h3 className="community-title">We believe in growing along with the communities we work with:</h3>

        <div className="cards">
          {CARDS.map((c) => (
            <div key={c.title} className="card">
              <div className="card-head">
                <CardIcon />
                <h4>{c.title}</h4>
              </div>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .brand-page {
          font-family: "Georama", Arial, Helvetica, sans-serif;
          font-stretch: semi-expanded;
          color: #333;
          font-size: 1rem;
          line-height: 1.6;
          background: #fff;
        }
        h1, h2, h3, h4 { font-weight: 600; color: #111; margin: 0; }

        /* Banner */
        .banner {
          min-height: 22rem;
          display: flex;
          align-items: center;
          color: #fff;
          background-image:
            linear-gradient(rgba(20, 20, 20, 0.45), rgba(20, 20, 20, 0.45)),
            url("https://mahindralogistics.com//wp-content/uploads/2023/02/brand-story-banner.jpg");
          background-size: cover;
          background-position: center;
          padding: 3rem 0;
        }
        .banner-inner {
          box-sizing: border-box;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 20px 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
          flex-wrap: wrap;
        }
        .banner h1 { color: #fff; font-size: 2rem; letter-spacing: -0.5px; }
        .crumbs {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0;
          font-size: 0.875rem;
          white-space: nowrap;
        }
        .crumbs span { font-size: 1rem; opacity: 0.9; }
        .crumbs a { color: #fff; }

        /* Content */
        .content {
          box-sizing: border-box;
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 20px 4rem;
          text-align: center;
        }
        .title { font-size: 2rem; margin-bottom: 2.5rem; }
        .logo-wrap { margin: 0 0 3rem; }
        .para {
          text-align: justify;
          margin: 0 0 1.25rem;
          font-weight: 400;
        }
        .subtitle {
          font-size: 2rem;
          margin: 5rem 0 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          color: #444;
        }
        .mini-arrow { display: inline-flex; }
        .community-title {
          font-size: 1.75rem;
          margin: 4rem 0 2rem;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
          text-align: left;
        }
        .card {
          border: 1px solid #999;
          padding: 1.5rem;
          min-height: 18rem;
        }
        .card-head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        .card h4 { font-size: 1.125rem; }
        .card p { margin: 0; font-size: 0.9375rem; line-height: 1.55; }

        @media (max-width: 900px) {
          .cards { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .cards { grid-template-columns: 1fr; }
          .title, .subtitle { font-size: 1.5rem; }
          .banner h1 { font-size: 1.5rem; }
        }
      `}</style>
    </div>
  );
}
