import { useEffect, useState } from "react";
import { AGENCY_CONFIG as studio } from "./data/config";
import { PROJECTS_DATA } from "./data/projectsData";
import { PRICING_TIERS } from "./data/pricingData";

const views = [
  ["Front", "hero-front"],
  ["Back", "back-view"],
  ["Fleece", "texture-macro"],
  ["Street", "campaign-full"],
];
const projects = [1, 0, 2, 3].map((index, i) => ({
  ...PROJECTS_DATA[index],
  name: ["Blue Gradient Hoodie", "Graphic tee", "Kinetic sneaker", "Botanical serum"][
    i
  ],
}));

export default function App() {
  const [view, setView] = useState(0);
  const [project, setProject] = useState("");
  const [tier, setTier] = useState("");
  const [active, setActive] = useState(location.hash.slice(1));
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll("main h2").forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    function sync() {
      const id = location.hash.slice(1);
      setActive(id);
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView(),
      );
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <>
      <nav>
        <img src="/name.png" alt="Modepixel" />
        <a href="#portfolio">Work</a>
        <a href="#enquiry">Start a project</a>
      </nav>
      <main>
        <header>
          <img
            src="/images/projects/project-02/reference-raw.webp"
            alt="Blue gradient hoodie product reference"
          />
          <article>
            <h1 className="ts-title">
              <span>From</span>{" "}<span>product</span>{" "}
              <span>photos to</span>{" "}<span>campaigns</span>
            </h1>
            <p>
              MODEPIXEL creates AI imagery for fashion, footwear and beauty
              brands.
            </p>
            <a href="#hoodie">Explore the hoodie shoot</a>
          </article>
          <img
            src="/images/projects/project-02/urban-portrait.webp"
            alt="The blue hoodie styled on a city street"
          />
        </header>
        <section className="dark pair" id="hoodie">
          <div>
            <h2>Ice blue, up close</h2>
            <p>
              Follow the blue fade from the hood to the pocket. Switch views to
              see how the fleece catches the light.
            </p>
            <div>
              {views.map(([name], i) => (
                <button
                  key={name}
                  aria-pressed={view === i}
                  onClick={() => setView(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <small>Studio concept by MODEPIXEL</small>
          </div>
          <figure>
            <img
              id="frame"
              src={"/images/projects/project-02/" + views[view][1] + ".webp"}
              alt={"Blue gradient hoodie, " + views[view][0]}
            />
            <figcaption aria-live="polite">{views[view][0]}</figcaption>
          </figure>
        </section>
        <section>
          <h2>The print on the back</h2>
          <p>
            For this streetwear concept, the strongest angle was over the
            shoulder. We followed the graphic from the flat lay to a sunlit
            street.
          </p>
          <div className="strip">
            <figure>
              <img
                src="/images/projects/project-01/reference-raw.webp"
                style={{ objectFit: "contain", background: "white" }}
                alt="Two views of the tee"
              />
              <figcaption>Product reference</figcaption>
            </figure>
            <figure>
              <img
                src="/images/projects/project-01/back-view.webp"
                alt="Back graphic in studio"
              />
              <figcaption>Studio fit</figcaption>
            </figure>
            <figure>
              <img
                src="/images/projects/project-01/street-sunglasses.webp"
                alt="Model looking back on the street"
              />
              <figcaption>Street editorial</figcaption>
            </figure>
          </div>
        </section>
        <section className="dark pair">
          <img
            src="/images/projects/project-03/sole-detail.webp"
            alt="Outsole close-up"
          />
          <div>
            <h2>Kinetic sneaker</h2>
            <p>
              See how the tread looks up close and on wet pavement.
            </p>
            <img
              src="/images/projects/project-03/onfoot-lifestyle.webp"
              alt="Shoes crossing wet pavement"
            />
          </div>
        </section>
        <section className="pair">
          <div>
            <h2>Botanical serum</h2>
            <p>
              The warm amber of a single drop carries through to the bottle,
              flowers and portrait.
            </p>
            <img
              src="/images/projects/project-04/macro-dropper.webp"
              alt="Amber droplet"
            />
          </div>
          <img
            src="/images/projects/project-04/editorial-model.webp"
            alt="Beauty portrait with bottle"
          />
        </section>

        <section id="portfolio">
          <h2>All projects</h2>
          <p>
            Four independent AI campaign concepts by MODEPIXEL. Select a title
            to view the full set.
          </p>
          {projects.map((p) => (
            <div key={p.id} id={p.id}>
              <h3>
                <a
                  className="toggle"
                  aria-expanded={active === p.id}
                  href={"#" + p.id}
                  onClick={(e) => {
                    if (active === p.id) {
                      e.preventDefault();
                      history.replaceState(null, "", "#portfolio");
                      setActive("");
                    }
                  }}
                >
                  <span>{p.name}</span>
                  <span aria-hidden className="project-mark" />
                </a>
              </h3>
              {active === p.id && (
                <div className="gallery">
                  <div className="pair">
                    {p.beforeAfterComparison && (
                      <figure>
                        <img
                          loading="lazy"
                          src={p.beforeAfterComparison.beforeUrl}
                          alt={p.name + " product reference"}
                        />
                        <figcaption>Product reference</figcaption>
                      </figure>
                    )}
                    {[...p.gallery, ...p.detailShots].map((img) => (
                      <figure key={img.id}>
                        <img loading="lazy" src={img.url} alt={img.title} />
                        <figcaption>{img.title}</figcaption>
                      </figure>
                    ))}
                  </div>
                  <a href="#enquiry" onClick={() => setProject(p.name)}>
                    Request a similar campaign
                  </a>
                </div>
              )}
            </div>
          ))}
        </section>
        <section id="about" className="blue pair">
          <h2>Behind MODEPIXEL</h2>
          <div>
            <p>
              Syam Sundhar leads the studio from India, working remotely with
              brands on model imagery, product stills, lifestyle scenes,
              advertising and catalogues.
            </p>
            <p>
              Send front and back photos, artwork and a close-up of any detail
              we should preserve. We agree on styling and lighting, share
              previews for review, then retouch and deliver the selected images.
            </p>
          </div>
        </section>

        <section id="pricing">
          <h2>Plan your shoot</h2>
          {PRICING_TIERS.map((t, i) => (
            <div className="row" key={t.id} data-selected={tier === t.name}>
              <strong>
                <a href="#enquiry" onClick={() => setTier(t.name)}>
                  {t.name} · {t.price}
                </a>
              </strong>
              <div>
                {t.imagesCount} ·{" "}
                {["1 product", "Up to 2 products", "Up to 3 products"][i]} ·{" "}
                {t.turnaround}
                <small>{t.revisions}</small>
              </div>
            </div>
          ))}
        </section>
        <section className="dark" id="enquiry">
          <h2>What are you launching?</h2>
          <p>
            Tell us about your product, where the images will appear and when
            you need them.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              const message = encodeURIComponent(
                Array.from(form)
                  .filter(([, v]) => String(v).trim())
                  .map(([k, v]) => k + ": " + v)
                  .join("\n"),
              );
              const button = (event.nativeEvent as SubmitEvent).submitter;
              location.href =
                button?.id === "whatsapp"
                  ? "https://wa.me/" +
                    studio.whatsappNumber +
                    "?text=" +
                    message
                  : "mailto:" +
                    studio.email +
                    "?subject=MODEPIXEL%20project%20enquiry&body=" +
                    message;
            }}
          >
            <div className="pair">
              <label>
                Your name
                <input
                  name="Name"
                  autoComplete="name"
                  required
                  maxLength={70}
                />
              </label>
              <label>
                Brand (optional)
                <input
                  name="Brand"
                  autoComplete="organization"
                  maxLength={80}
                />
              </label>
              <label>
                Campaign inspiration
                <select
                  name="Style"
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                >
                  <option value="">Something new</option>
                  {projects.map((p) => (
                    <option key={p.id}>{p.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Package
                <select
                  name="Package"
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                >
                  <option value="">Help me choose</option>
                  {PRICING_TIERS.map((t) => (
                    <option key={t.id}>{t.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Email (optional)
                <input type="email" name="Email" autoComplete="email" />
              </label>
              <label>
                Reference link (optional)
                <input
                  name="References"
                  type="url"
                  placeholder="https://"
                  maxLength={350}
                />
              </label>
            </div>
            <label>
              Project brief
              <textarea required name="Brief" rows={4} maxLength={600} />
            </label>
            <p>Review the draft and send it in your chosen app.</p>
            <button>Email the studio</button>{" "}
            <button id="whatsapp">Open WhatsApp</button>
          </form>
          <footer>
            <a href={"mailto:" + studio.email}>{studio.email}</a> ·{" "}
            <a href={studio.instagramUrl}>Instagram</a> ·{" "}
            <a href="#top">Back to top</a>
          </footer>
        </section>
      </main>
    </>
  );
}
