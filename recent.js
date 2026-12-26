// Show the newest notes from the notes site that the page does not already list. If the list is missing, the page stays as it is.
(async () => {
  const site = "https://dj92.github.io/tech-notes/";
  const list = document.querySelector("#notes ul");
  try {
    const reply = await fetch(new URL("recent.json", site));
    if (!reply.ok) return;
    const listed = new Set([...list.querySelectorAll("a")].map((link) => link.href));
    const notes = (await reply.json())
      .filter((note) => /^notes\/[a-z0-9-]+\/$/.test(note.url) && !listed.has(new URL(note.url, site).href))
      .slice(0, 3);
    for (const note of notes.reverse()) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const text = document.createElement("p");
      link.href = new URL(note.url, site);
      link.textContent = note.title;
      text.textContent = `New on ${note.date}. ${note.summary}`;
      item.append(link, text);
      list.prepend(item);
    }
  } catch {
    // Offline or not published yet
  }
})();
