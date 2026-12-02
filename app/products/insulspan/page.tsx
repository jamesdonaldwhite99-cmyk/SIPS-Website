"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import data from "@/content/insulspan.json";
import prices from "@/content/insulspan-prices.json";
import ProductResources from "@/components/ProductResources";
import ProductFaq from "@/components/ProductFaq";
import WhereToBuy from "@/components/WhereToBuy";
import SisterSites from "@/components/SisterSites";

gsap.registerPlugin(ScrollTrigger);

/* Prices come from content/insulspan-prices.json, written by scripts/sync-insulspan-prices.mjs from
   our own price list and the Patio Kits shop. None is typed here. */
const aud = (n: number) =>
  n.toLocaleString("en-AU", { style: "currency", currency: "AUD", minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
const longDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};
const monthYear = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-AU", { month: "long", year: "numeric", timeZone: "UTC" });
};

export default function InsulspanPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", delay: 0.1,
      });

      gsap.from(".spec-item", {
        scrollTrigger: { trigger: ".ts-product-specstrip", start: "top 85%", once: true },
        y: 20, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power2.out",
      });

      gsap.from(".overview-animate", {
        scrollTrigger: { trigger: ".overview-section", start: "top 75%", once: true },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power2.out",
      });

      gsap.from(".profile-card", {
        scrollTrigger: { trigger: ".ts-profiles-grid", start: "top 80%", once: true },
        y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
      });

      gsap.from(".advantage-item", {
        scrollTrigger: { trigger: ".ts-advantages-grid", start: "top 80%", once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power2.out",
      });

      gsap.from(".swatch-item", {
        scrollTrigger: { trigger: ".ts-colourbar", start: "top 85%", once: true },
        y: 16, opacity: 0, duration: 0.5, stagger: 0.03, ease: "power2.out",
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* Product Hero */}
      <section className="ts-product-hero">
        <div className="ts-container">
          <div className="ts-product-hero-grid">
            <div className="ts-product-hero-text">
              <div className="ts-breadcrumbs hero-animate">
                <Link href="/">Home</Link>
                <span className="sep">/</span>
                <Link href="/products">Products</Link>
                <span className="sep">/</span>
                <span>Insulspan</span>
              </div>
              <div className="kicker hero-animate">{data.kicker}</div>
              <h1 className="hero-animate">
                {data.heroTitle}<br />
                <em style={{ color: "var(--ts-accent)" }}>{data.heroTitleAccent}</em>
              </h1>
              <p className="lead hero-animate">{data.heroLead}</p>
              <p className="hero-animate" style={{ fontSize: 13, opacity: 0.75, margin: "0 0 20px" }}>
                <time dateTime={data.updated}>Updated {monthYear(data.updated)}</time>
              </p>
              <div className="actions hero-animate">
                <Link href="/contact" className="ts-btn ts-btn--primary">
                  Enquire Now
                  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
                <a href="#span-tables" className="ts-btn ts-btn--ghost-on-dark">View span tables</a>
              </div>
            </div>
            <div className="ts-product-hero-photo">
              <Image src={data.heroPhoto} alt="Insulspan insulated roof panel patio with a Surfmist ceiling and downlights" fill style={{ objectFit: "cover" }} priority sizes="60vw" />
              <span className="ts-photo-tag">{data.heroPhotoTag}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Spec strip */}
      <div className="ts-product-specstrip">
        <div className="ts-container">
          <div className="ts-product-specstrip-grid qb-specstrip-6">
            {data.specs.map((s, i) => (
              <div key={i} className="ts-product-specstrip-item spec-item">
                <div className="label">{s.label}</div>
                <div className="value">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overview */}
      <section className="ts-section overview-section">
        <div className="ts-container">
          <div className="ts-intro">
            <div className="ts-intro-text">
              <div className="ts-eyebrow overview-animate">{data.overviewEyebrow}</div>
              <h2 className="overview-animate">{data.overviewH2}</h2>
              <p className="overview-animate">{data.overviewPara1}</p>
              <p className="overview-animate">{data.overviewPara2}</p>
              <p className="overview-animate">{data.overviewPara3}</p>
              <div className="ts-cta-row overview-animate">
                <Link href="/contact" className="ts-btn ts-btn--dark">
                  Get a quote
                  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link href="/products/insulspan/projects" className="ts-btn ts-btn--ghost">See Insulspan projects</Link>
              </div>
            </div>
            <div className="ts-intro-photo overview-animate">
              <Image src={data.overviewPhoto} alt="Insulspan overview" fill style={{ objectFit: "cover" }} sizes="50vw" />
              <span className="ts-photo-tag">{data.overviewPhotoTag}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Install video: the Insulspan patio kit animation, served from patiokits.com.au */}
      <section id="video" className="ts-section ts-divider-top">
        <div className="ts-container">
          <div className="ts-section-head">
            <div>
              <div className="ts-eyebrow">{data.video.eyebrow}</div>
              <h2>{data.video.h2}</h2>
            </div>
            <p>{data.video.lead}</p>
          </div>
          <div style={{ position: "relative", aspectRatio: "16 / 9", background: "#1F1F1F", borderRadius: 4, overflow: "hidden" }}>
            <video
              src={data.video.src}
              poster={data.heroPhoto}
              controls
              preload="none"
              playsInline
              aria-label={data.video.h2}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
          <p className="ts-aly-footnote">{data.video.durationLabel}</p>
        </div>
      </section>

      {/* Profiles */}
      <section className="ts-section ts-divider-top" style={{ background: "var(--ts-cream-2)" }}>
        <div className="ts-container">
          <div className="ts-section-head">
            <div>
              <div className="ts-eyebrow">Profiles</div>
              <h2>Three architectural profiles.</h2>
            </div>
            <p>Three Insulspan® roof profiles, each with the same long-span structural core and span table. Choose the look that fits your build.</p>
          </div>
          <div className="ts-profiles-grid">
            {data.profiles.map((p, i) => (
              <div key={i} className="ts-profile-card profile-card">
                <div className="img">
                  <Image src={p.img} alt={p.name} fill style={{ objectFit: "contain", padding: "8%" }} sizes="33vw" />
                </div>
                <div className="body">
                  <div className="num">0{i + 1}</div>
                  <h3>{p.name}</h3>
                  <p>{p.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Span table: the Insulspan brochure span table, every row (James 9 Nov 2026: "hardcode this for all of our designers and future quotes to use the brochure over ross"; replaces Ross Engineers 22-1204-ST Table 3, used 3 to 9 Nov 2026) */}
      <section id="span-tables" className="ts-section ts-divider-top">
        <div className="ts-container">
          <div className="ts-section-head">
            <div>
              <div className="ts-eyebrow">{data.spanTable.eyebrow}</div>
              <h2>{data.spanTable.h2}</h2>
            </div>
            <p>{data.spanTable.lead}</p>
          </div>
          <div className="ts-aly-spantable qb-ins-spantable">
            <div className="ts-aly-spantable-title">
              <h3>{data.spanTable.title}</h3>
              <span>{data.spanTable.subtitle}</span>
            </div>
            <div className="ts-aly-spantable-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col" className="w-col">Wind class</th>
                    <th scope="col" className="w-col">Open sides</th>
                    <th scope="col">Serv. kPa</th>
                    <th scope="col">Str. kPa</th>
                    {data.spanTable.thicknessHeaders.map((h) => (
                      <th scope="col" key={h}>{h}</th>
                    ))}
                  </tr>
                  <tr className="subhead">
                    <th scope="col" className="w-col" colSpan={4}>Roof pressures</th>
                    <th scope="col" colSpan={data.spanTable.thicknessHeaders.length}>Maximum span (mm) by panel thickness</th>
                  </tr>
                </thead>
                <tbody>
                  {data.spanTable.groups.map((g) =>
                    g.rows.map((r, ri) => (
                      <tr key={`${g.wind}-${ri}`} className={ri === 0 ? "group-start" : undefined}>
                        <th scope="row" className="w-col wind">
                          {ri === 0 ? (<>{g.wind}<small>{g.windNote}</small></>) : <span className="sr-only">{g.wind}</span>}
                        </th>
                        <td className="w-col" style={{ textAlign: "left" }}>{r.sides}</td>
                        <td className="press">{r.serv}</td>
                        <td className="press">{r.str}</td>
                        {r.spans.map((v, k) => (
                          <td key={k}>{v}</td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className="ts-aly-footnote">{data.spanTable.footnote}</p>
        </div>
      </section>

      {/* Technical specifications (Insulspan brochure, page 2) */}
      <section className="ts-section ts-divider-top" style={{ background: "var(--ts-cream-2)" }}>
        <div className="ts-container">
          <div className="ts-section-head">
            <div>
              <div className="ts-eyebrow">{data.technicalSpecs.eyebrow}</div>
              <h2>{data.technicalSpecs.h2}</h2>
            </div>
            <p>{data.technicalSpecs.lead}</p>
          </div>
          <div className="qb-tech-grid">
            <div className="ts-aly-eng-card">
              <h3>{data.technicalSpecs.construction.title}</h3>
              <ul className="ts-aly-standards">
                {data.technicalSpecs.construction.items.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="ts-aly-eng-card">
              <h3>By panel thickness</h3>
              <table className="qb-tech-table">
                <thead>
                  <tr>
                    <th scope="col">Thickness</th>
                    <th scope="col">{data.technicalSpecs.weightsTitle} ({data.technicalSpecs.weightsUnit})</th>
                    <th scope="col">R value ({data.technicalSpecs.rValueUnit})</th>
                  </tr>
                </thead>
                <tbody>
                  {data.technicalSpecs.thicknessHeaders.map((t, i) => (
                    <tr key={t}>
                      <td>{t}</td>
                      <td>{data.technicalSpecs.weights[i]}</td>
                      <td>R{data.technicalSpecs.rValues[i]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="ts-aly-eng-card">
              <h3>{data.technicalSpecs.acoustic.title}</h3>
              <p className="qb-tech-big">{data.technicalSpecs.acoustic.value}</p>
              <p className="qb-tech-note">{data.technicalSpecs.acoustic.note}</p>
            </div>
            <div className="ts-aly-eng-card">
              <h3>{data.technicalSpecs.fire.title}</h3>
              <dl className="ts-aly-design">
                {data.technicalSpecs.fire.items.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="qb-tech-note">{data.technicalSpecs.fire.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed banner */}
      <div className="ts-image-banner">
        <Image src={data.bannerPhoto} alt="Insulspan roofing project" fill style={{ objectFit: "cover" }} sizes="100vw" />
      </div>

      {/* Advantages */}
      <section className="ts-section ts-divider-top">
        <div className="ts-container">
          <div className="ts-section-head">
            <div>
              <div className="ts-eyebrow">Advantages</div>
              <h2>Why specifiers choose Insulspan®.</h2>
            </div>
            <p>A single product replaces multiple trades and materials.</p>
          </div>
          <div className="ts-advantages-grid">
            {data.advantages.map((a, i) => (
              <div key={i} className="ts-advantage advantage-item">
                <svg className="ts-icon" viewBox="0 0 24 24" fill="none" stroke="var(--ts-accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <h3>{a.title}</h3>
                <p>{a.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colour palette */}
      <section className="ts-section ts-divider-top" style={{ background: "var(--ts-cream-2)" }}>
        <div className="ts-container">
          <div className="ts-section-head">
            <div>
              <div className="ts-eyebrow">Colours</div>
              <h2>{data.colourSwatches.length} Colorbond® top colours. A Surfmist ceiling.</h2>
            </div>
            <p>{data.coloursNote}</p>
          </div>
          <div className="ts-colourbar">
            {data.colourSwatches.map((s, i) => (
              <div key={i} className="ts-swatch swatch-item">
                <div className="chip" style={{ background: s.hex }} />
                <div className="name">{s.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* From prices (content/insulspan-prices.json) */}
      <section id="prices" className="ts-section ts-divider-top">
        <div className="ts-container">
          <div className="ts-section-head">
            <div>
              <div className="ts-eyebrow">{data.prices.eyebrow}</div>
              <h2>{data.prices.h2}</h2>
            </div>
            <p>{data.prices.lead}</p>
          </div>
          <div className="qb-tech-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <div className="ts-aly-eng-card">
              <h3>{data.prices.panelTitle}</h3>
              <p className="qb-tech-big"><small style={{ fontSize: "0.5em", marginRight: 6 }}>from</small>{aud(prices.panel.fromIncGst)}</p>
              <p className="qb-tech-note">{data.prices.panelUnit}. {data.prices.panelNote}</p>
            </div>
            <div className="ts-aly-eng-card">
              <h3>{data.prices.attachedTitle}</h3>
              <p className="qb-tech-big"><small style={{ fontSize: "0.5em", marginRight: 6 }}>from</small>{aud(prices.kits.attached.fromIncGst)}</p>
              <p className="qb-tech-note">{data.prices.kitUnit}, {prices.kits.attached.kit.replace(/ Insulated.*$/, "")}, {data.prices.kitNote}</p>
            </div>
            <div className="ts-aly-eng-card">
              <h3>{data.prices.flyoverTitle}</h3>
              <p className="qb-tech-big"><small style={{ fontSize: "0.5em", marginRight: 6 }}>from</small>{aud(prices.kits.flyover.fromIncGst)}</p>
              <p className="qb-tech-note">{data.prices.kitUnit}, {prices.kits.flyover.kit.replace(/ Insulated.*$/, "")}, {data.prices.kitNote}</p>
            </div>
          </div>
          <p className="ts-aly-footnote">
            {data.prices.footnote.replace("{date}", longDate(prices.synced))}{" "}
            <a href={data.prices.kitLink.href}>{data.prices.kitLink.label}</a>
          </p>
        </div>
      </section>

      <WhereToBuy data={data.whereToBuy} />

      <ProductResources
        id="downloads"
        eyebrow={data.relatedResources.eyebrow}
        h2={data.relatedResources.h2}
        lead={data.relatedResources.lead}
        files={data.relatedResources.files}
      />

      <ProductFaq eyebrow={data.faqEyebrow} h2={data.faqH2} lead={data.faqLead} faqs={data.faq} />

      <SisterSites />

      {/* CTA */}
      <section className="ts-cta-strip">
        <div className="ts-container">
          <div className="inner">
            <div>
              <h2>Ready to specify Insulspan®?</h2>
              <p>Get a no-obligation quote with the panel, span and lead time for your project.</p>
            </div>
            <div className="ts-cta-card">
              <span className="ts-eyebrow">Speak to our team</span>
              <a href="tel:1300132787" className="phone">1300 132 787</a>
              <p className="hours">Mon–Fri · 7:30am – 4:30pm AEST</p>
              <div className="actions">
                <Link href="/contact" className="ts-btn ts-btn--primary">
                  Enquire Now
                  <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link href="/resources" className="ts-btn ts-btn--ghost-on-dark">Download specs</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
