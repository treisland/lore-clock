(() => {
  "use strict";

  const library = window.LORE_SHOWS = Object.create(null);
  const index = window.LORE_ARCHIVE_INDEX;
  const pending = new Map();

  function fetchShow(id) {
    if (!Object.hasOwn(index, id)) return Promise.reject(new Error("Unknown archive"));
    if (library[id]) return Promise.resolve(library[id]);
    if (pending.has(id)) return pending.get(id);

    const request = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "shows/" + encodeURIComponent(id) + ".js?v=" + index[id].version;
      script.onload = () => {
        script.remove();
        if (library[id]?.id === id) resolve(library[id]);
        else reject(new Error("Archive did not register"));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("Archive could not be loaded"));
      };
      document.head.append(script);
    }).finally(() => pending.delete(id));

    pending.set(id, request);
    return request;
  }

  window.LORE_ARCHIVE_SOURCE = { fetchShow };
})();
