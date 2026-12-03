import { useState } from "react";
import Head from "next/head";
import SignCard, { MissingSign } from "@/components/signCard/SignCard";
import { CATEGORIES } from "@/lib/signs";
import { matchSigns } from "@/lib/matchSigns";
import style from "./dictionary.module.css";

const TOTAL = CATEGORIES.reduce((n, c) => n + c.items.length, 0);

export default function Dictionary() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [category, setCategory] = useState(CATEGORIES[0].key);

  const current = CATEGORIES.find((c) => c.key === category);

  const search = (e) => {
    e.preventDefault();
    setResults(query.trim() ? matchSigns(query) : null);
  };

  const clearSearch = () => {
    setQuery("");
    setResults(null);
  };

  return (
    <>
      <Head>
        <title>Dictionary · Tinig</title>
      </Head>
      <div className="page">
        <div className={style.head}>
          <div className={style.intro}>
            <h1>Dictionary</h1>
            <p className="lede">
              How to sign {TOTAL} Filipino words and phrases, each written in Baybayin too.
            </p>
          </div>
          <form className={style.search} onSubmit={search} role="search">
            <label htmlFor="dict-search" className={style.searchLabel}>
              Look up a word or phrase
            </label>
            <div className={style.searchRow}>
              <input
                id="dict-search"
                className="input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. magandang umaga"
                autoComplete="off"
              />
              <button className="btn btn-primary" type="submit">
                Search
              </button>
            </div>
          </form>
        </div>

        {results && (
          <section className={style.section} aria-label="Search results">
            <div className={style.sectionHead}>
              <h2>Results for “{query.trim()}”</h2>
              <button className="btn btn-quiet" onClick={clearSearch}>
                Clear search
              </button>
            </div>
            <ul className={style.grid}>
              {results.map((r, i) => (
                <li key={i}>{r.sign ? <SignCard sign={r.sign} /> : <MissingSign text={r.text} />}</li>
              ))}
            </ul>
          </section>
        )}

        <section className={style.section} aria-label="Browse by category">
          <div className={style.tabs} role="tablist" aria-label="Categories">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                role="tab"
                aria-selected={c.key === category}
                className={style.tab}
                onClick={() => setCategory(c.key)}
              >
                {c.name}
                <span className={style.count}>{c.items.length}</span>
              </button>
            ))}
          </div>
          <div role="tabpanel" aria-label={current.name}>
            <h2 className={style.categoryTitle}>{current.name}</h2>
            <ul className={style.grid}>
              {current.items.map((sign, i) => (
                <li key={`${category}-${i}`}>
                  <SignCard sign={sign} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
