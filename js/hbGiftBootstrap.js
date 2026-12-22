/**
 * Map bản ghi từ localStorage (preview=1) hoặc GET /api/gifts/:id -> shape __HB_PREVIEW_DATA (viewer).
 */
(function (global) {
  function normBookImages(images) {
    if (!Array.isArray(images)) return [];
    return images
      .map(function (item, i) {
        if (typeof item === "string") {
          var u = item.trim();
          return u ? { url: u, alt: "Ảnh kỷ niệm " + (i + 1) } : null;
        }
        if (item && typeof item === "object" && typeof item.url === "string") {
          return {
            url: item.url.trim(),
            alt: item.alt ? String(item.alt) : "Ảnh kỷ niệm " + (i + 1),
          };
        }
        return null;
      })
      .filter(Boolean);
  }

  function musicFromRecord(content, record) {
    if (content && content.music && typeof content.music === "object") {
      return {
        tracks: Array.isArray(content.music.tracks) ? content.music.tracks : [],
        selectedTrackUrl: content.music.selectedTrackUrl || "",
      };
    }
    var bg = content.bgMusic || (record && record.music) || "";
    if (typeof bg === "string" && bg.trim()) {
      return { tracks: [bg.trim()], selectedTrackUrl: bg.trim() };
    }
    var intro = (content && content.intro) || (record && record.intro) || {};
    var bm = intro.backgroundMusic;
    if (bm && typeof bm === "object") {
      var u = bm.path || bm.url || bm.fileUrl || bm.src || bm.musicUrl || "";
      if (typeof u === "string" && u.trim()) {
        return { tracks: [u.trim()], selectedTrackUrl: u.trim() };
      }
    }
    return { tracks: [], selectedTrackUrl: "" };
  }

  global.__HB_mapRecordToViewerPayload = function (record) {
    if (!record || typeof record !== "object") return null;
    var content = record.content && typeof record.content === "object" ? record.content : record;
    var defaults = typeof global.__HB_getDefaultDemoData === "function" ? global.__HB_getDefaultDemoData() : {};

    var intro = content.intro || {};
    var letter = content.letter || {};
    var finalGift = content.finalGift || {};

    var rawImages =
      (content.book && Array.isArray(content.book.images) && content.book.images) ||
      (Array.isArray(content.sphereImages) && content.sphereImages) ||
      (Array.isArray(content.photos) && content.photos) ||
      [];
    var bookImages = normBookImages(rawImages);
    if (!bookImages.length && defaults.book && defaults.book.images) {
      bookImages = defaults.book.images;
    }

    var recipient =
      intro.recipientName != null
        ? String(intro.recipientName).trim()
        : content.recipientName != null
          ? String(content.recipientName).trim()
          : (defaults.intro && defaults.intro.recipientName) || "My Love";

    var letterBody =
      letter.body != null
        ? String(letter.body)
        : letter.text != null
          ? String(letter.text)
          : (defaults.letter && defaults.letter.body) || "";

    var wishes =
      Array.isArray(finalGift.wishes) && finalGift.wishes.length
        ? finalGift.wishes
        : Array.isArray(content.morphTexts) && content.morphTexts.length
          ? content.morphTexts
          : (defaults.finalGift && defaults.finalGift.wishes) || [];

    var music = musicFromRecord(content, record);
    if (!music.selectedTrackUrl && defaults.music) {
      music = defaults.music;
    }

    return {
      intro: { recipientName: recipient },
      music: music,
      book: { images: bookImages },
      letter: {
        title: letter.title != null ? String(letter.title) : (defaults.letter && defaults.letter.title) || "",
        body: letterBody,
        signature:
          letter.signature != null
            ? String(letter.signature)
            : letter.caption != null
              ? String(letter.caption)
              : (defaults.letter && defaults.letter.signature) || "",
      },
      finalGift: {
        enabled: finalGift.enabled !== undefined ? !!finalGift.enabled : true,
        wishes: wishes,
      },
    };
  };

  function applyLoadedPayload(mapped) {
    if (!mapped) return;
    global.__HB_PREVIEW_DATA = mapped;
    if (typeof global.setBirthdayMusicData === "function" && mapped.music) {
      global.setBirthdayMusicData(mapped.music);
    }
  }

  try {
    var params = new URLSearchParams(global.location.search);
    if (params.get("preview") === "1" || params.get("mode") === "preview") {
      try {
        var ls = global.localStorage.getItem("WOMENDAY_CONFIG");
        if (ls) {
          applyLoadedPayload(global.__HB_mapRecordToViewerPayload(JSON.parse(ls)));
        }
      } catch (e) {}
      global.__HB_GIFT_LOAD_PROMISE = Promise.resolve();
      return;
    }

    var id = params.get("id");
    if (id) id = String(id).trim();
    if (!id || global.__HB_PREVIEW_DATA) {
      global.__HB_GIFT_LOAD_PROMISE = Promise.resolve();
      return;
    }

    global.__HB_GIFT_LOAD_PROMISE = fetch("/api/gifts/" + encodeURIComponent(id), {
      method: "GET",
      headers: { Accept: "application/json" },
    })
      .then(function (r) {
        return r.json().catch(function () {
          return {};
        });
      })
      .then(function (j) {
        if (!j || !j.success || !j.data) return;
        applyLoadedPayload(global.__HB_mapRecordToViewerPayload(j.data));
      })
      .catch(function (e) {
        console.warn("[HB] Không tải được quà theo id:", e);
      });
  } catch (e) {
    global.__HB_GIFT_LOAD_PROMISE = Promise.resolve();
    console.warn("[HB] gift bootstrap:", e);
  }
})(typeof window !== "undefined" ? window : globalThis);
