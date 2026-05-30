import "../styles/blog.css";
import "../styles/global.css"


import blog1 from "../assets/images/blog1.jpg";
import blog2 from "../assets/images/blog2.jpg";
import blog3 from "../assets/images/blog3.jpg";

function BlogSection() {
  return (
    <section className="section blog-section">

      <div className="container">

        {/* HEADING */}

        <div className="section-head">

          <h2>
            Latest blog
          </h2>

        </div>

        {/* BLOG GRID */}

        <div className="blog-grid">

          {/* BLOG CARD 1 */}

          <article className="blog-card">

            <div className="blog-thumb">

              <img
                src={blog1}
                alt="Blog"
              />

            </div>

            <div className="blog-body">

              <h3>
                Humans are much more smarter than AI
              </h3>

              <p>
                Lorem ipsum dolor sit amet consectetur.
                Lorem ipsum dolor sit amet consectetur.
              </p>

              <a href="#" className="learn-more">
                Learn more
              </a>

            </div>

          </article>

          {/* BLOG CARD 2 */}

          <article className="blog-card">

            <div className="blog-thumb">

              <img
                src={blog2}
                alt="Blog"
              />

            </div>

            <div className="blog-body">

              <h3>
                Humans are much more smarter than AI
              </h3>

              <p>
                Lorem ipsum dolor sit amet consectetur.
                Lorem ipsum dolor sit amet consectetur.
              </p>

              <a href="#" className="learn-more">
                Learn more
              </a>

            </div>

          </article>

          {/* BLOG CARD 3 */}

          <article className="blog-card">

            <div className="blog-thumb">

              <img
                src={blog3}
                alt="Blog"
              />

            </div>

            <div className="blog-body">

              <h3>
                Humans are much more smarter than AI
              </h3>

              <p>
                Lorem ipsum dolor sit amet consectetur.
                Lorem ipsum dolor sit amet consectetur.
              </p>

              <a href="#" className="learn-more">
                Learn more
              </a>

            </div>

          </article>

        </div>

        {/* BUTTON */}

        <div className="blog-cta">

          <a href="#" className="btn">
            Button
          </a>

        </div>

      </div>

    </section>
  );
}

export default BlogSection;