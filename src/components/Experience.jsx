export default function Experience({ c }) {
  return (
    <section className="xs" id="experience">
      <div className="si">
        <div className="slbl rv">{c.expLabel}</div>
        <h2 className="sh rv">{c.expTitle[0]}<br />{c.expTitle[1]}</h2>
        <div className="xg">
          <ol className="xl">
            {c.experience.map((e, i) => (
              <li key={i} className="xi rv">
                <div className="xd">{e.d}</div>
                <h3 className="xr">{e.r}</h3>
                <div className="xo">{e.o}{e.p && ` · ${e.p}`}</div>
                {e.t && <p className="xt">{e.t}</p>}
              </li>
            ))}
          </ol>
          <div className="xa rv">
            <h3 className="xat">{c.awardsTitle}</h3>
            {c.awards.map((a, i) => (
              <div key={i} className="xaw">
                <span className="xam" aria-hidden="true">🏆</span>
                <div><div className="xan">{a.t}</div><div className="xad">{a.d} · {a.y}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
