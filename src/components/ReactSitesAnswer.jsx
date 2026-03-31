const sites = [
  {
    name: "Facebook",
    url: "https://facebook.com",
    reusablePart: "Facebook the brand master gogo.",
  },
  {
    name: "Instagram",
    url: "https://instagram.com",
    reusablePart: "Instagram the gen g fav",
  },
  {
    name: "WhatsApp Web",
    url: "https://web.whatsapp.com",
    reusablePart: "Whatsapp the chat master",
  },
];

function ReactSitesAnswer() {
  return (
    <section className="sites-section">
      <h2>React powered websites</h2>
      <ul className="sites-list">
        {sites.map((site) => (
          <li key={site.name} className="site-card">
            <a href={site.url} target="_blank" rel="noreferrer">
              <strong>{site.name}</strong>
            </a>
            <p>
              <span className="label">The Desc... </span>
              {site.reusablePart}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ReactSitesAnswer;
