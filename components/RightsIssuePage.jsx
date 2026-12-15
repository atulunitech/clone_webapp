"use client";

export default function RightsIssuePage() {
  return (
    <div className="page">
      {/* Banner */}
      <section className="banner">
        <div className="container banner-inner">
          <h1>Rights Issue 2025</h1>
          <p className="crumbs">
            <a href="#">Home</a><span>›</span><a href="#">Investor Relations</a><span>›</span>Rights Issue 2025
          </p>
        </div>
      </section>

      {/* Main content (same as before) */}
      <div className="container body">

        <main className="main">
          <h2 className="section-title">Documents &amp; Reports</h2>
          <ul className="docs">
            {[
              "Standalone Financial Statement 2024-25",
              "Consolidated Financial Statement 2024-25",
              "Annual Report 2023-2024",
              "Annual Report 2022-2023",
              "Annual Report 2024-2025",
              "Tripartite Agreement between Company CDSL and RTA",
              "Consent from Independent Chartered Accountant",
              "Tripartite Agreement between Company NSDL and RTA",
              "Memorandum of Association",
              "Certificate of Incorporation",
              "Certificate of Commencement of Business",
              "Articles of Association",
              "Agreement Monitoring Agency",
              "Agreement Banker to the Issue",
              "Agreement RTA",
              "Monitoring Agency Report_Q2FY2026",
              "SE Intimation - Monitoring Agency Report for the quarter ended 31 December 2025",
              "Monitoring Agency Report_Q1FY2027",
              "Monitoring Agency Report Q2FY27",
            ].map((doc) => (
              <li key={doc}>
                <span className="doc-title">
                  <svg className="doc-icon" width="14" height="18" viewBox="0 0 14 18" aria-hidden="true">
                    <path d="M1 1h8l4 4v12H1z" fill="#e6e6e6" stroke="#bdbdbd" />
                    <path d="M9 1v4h4" fill="none" stroke="#bdbdbd" />
                  </svg>
                  {doc}
                </span>
                <a href="#" className="view">View</a>
              </li>
            ))}
          </ul>
        </main>
      </div>

      <style jsx>{`
        .page {
          font-family: Arial, Helvetica, sans-serif;
          color: #333;
          font-size: 0.9375rem;
          line-height: 1.5;
          background: #fff;
        }
        .container,
        .banner-inner,
        .body {
          box-sizing: border-box;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding-left: 20px;
          padding-right: 20px;
        }
        a { color: inherit; text-decoration: none; }
        a:hover { text-decoration: underline; }
        ul { list-style: none; margin: 0; padding: 0; }

        /* ---------- Banner ---------- */
        .banner {
          position: relative;
          min-height: 22rem;
          display: flex;
          align-items: center;
          color: #fff;
          background-image:
            linear-gradient(rgba(20, 20, 20, 0.45), rgba(20, 20, 20, 0.45)),
            url("https://mahindralogistics.com/wp-content/uploads/2025/07/right-issue.jpg");
          background-size: cover;
          background-position: center;
          padding: 3rem 0;
        }
        .banner-inner {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
          flex-wrap: nowrap;
          padding-top: 4rem;
        }
        .banner h1,
        .crumbs { text-align: left; }
        .crumbs { margin-left: auto; text-align: right; justify-content: flex-end; white-space: nowrap; }
        .banner h1 {
          margin: 0;
          font-family: "Georama", Arial, Helvetica, sans-serif;
          font-stretch: semi-expanded;
          font-size: 2rem;
          font-weight: 600;
          letter-spacing: -0.5px;
        }
        .crumbs {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0;
          font-family: "Georama", Arial, Helvetica, sans-serif;
          font-stretch: semi-expanded;
          font-size: 0.875rem;
          font-weight: 400;
        }
        .crumbs span { font-size: 1rem; opacity: 0.9; }

        /* ---------- Body ---------- */
        .body {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          padding-top: 40px;
          padding-bottom: 60px;
        }
        .section-title {
          margin: 0 0 2rem;
          text-align: center;
          font-family: "Georama", Arial, Helvetica, sans-serif;
          font-stretch: semi-expanded;
          font-size: 2rem;
          font-weight: 600;
          color: #111;
        }
        .docs { display: flex; flex-direction: column; gap: 0.5rem; }
        .docs li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          background: #f7f7f7;
          border-radius: 4px;
        }
        .doc-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.75rem;
          color: #333;
        }
        .doc-icon { flex-shrink: 0; }
        .view {
          flex-shrink: 0;
          padding: 0.4rem 1rem;
          font-size: 0.75rem;
          font-weight: 500;
          color: #fff;
          background: #d7262e;
          border-radius: 3px;
        }
        .view:hover {
          background: #b81e25;
          text-decoration: none;
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 800px) {
          .body { grid-template-columns: 1fr; }
          .banner h1 { font-size: 1.5rem; }
          .banner-inner { flex-wrap: wrap; }
          .crumbs { white-space: normal; }
        }
      `}</style>
    </div>
  );
}
