// MultiPage Translato — Figma Plugin
// Duplicates selected pages and translates all text nodes into target languages

figma.showUI(__html__, { width: 420, height: 720 });

let pendingResolve = null;

// Main message handler
figma.ui.onmessage = async (msg) => {
  // Handle translation results coming back from UI
  if (msg.type === "translation-result") {
    if (pendingResolve) {
      const resolve = pendingResolve;
      pendingResolve = null;
      resolve(msg);
    }
    return;
  }

  if (msg.type === "cancel") {
    figma.closePlugin();
    return;
  }

  if (msg.type === "translate") {
    await runTranslation(msg);
  }
};

// Initialize: load all pages and send list to UI
async function init() {
  await figma.loadAllPagesAsync();
  const pages = figma.root.children.map((page) => ({
    id: page.id,
    name: page.name,
  }));
  figma.ui.postMessage({
    type: "pages-loaded",
    pages: pages,
    currentPageId: figma.currentPage.id,
  });
}

// Wait for translation result from UI iframe
function waitForTranslation() {
  return new Promise((resolve) => {
    pendingResolve = resolve;
  });
}

// Main translation workflow
async function runTranslation(msg) {
  const { pageIds, targetLanguages, sourceLang } = msg;
  const totalTasks = pageIds.length * targetLanguages.length;
  let completedTasks = 0;

  for (const pageId of pageIds) {
    const page = await figma.getNodeByIdAsync(pageId);
    if (!page || page.type !== "PAGE") {
      figma.notify(`Sayfa bulunamadı: ${pageId}`, { error: true });
      continue;
    }
    await page.loadAsync();

    for (const lang of targetLanguages) {
      figma.ui.postMessage({
        type: "status",
        message: `"${page.name}" → ${lang.name} kopyalanıyor...`,
      });

      // Clone the page
      const clonedPage = page.clone();
      clonedPage.name = `${page.name} [${lang.code.toUpperCase()}]`;

      // Find all text nodes
      const textNodes = clonedPage.findAll((n) => n.type === "TEXT");

      // Collect non-empty texts
      const textsToTranslate = [];
      const nodeIndices = [];
      for (let i = 0; i < textNodes.length; i++) {
        const text = textNodes[i].characters;
        if (text && text.trim().length > 0) {
          textsToTranslate.push(text);
          nodeIndices.push(i);
        }
      }

      if (textsToTranslate.length > 0) {
        figma.ui.postMessage({
          type: "status",
          message: `${textsToTranslate.length} metin → ${lang.name} çevriliyor...`,
        });

        // Send to UI for translation
        figma.ui.postMessage({
          type: "translate-texts",
          texts: textsToTranslate,
          targetLang: lang.code,
          sourceLang: sourceLang || "en",
        });

        // Wait for results
        const result = await waitForTranslation();

        // Apply translations
        if (result.translations) {
          for (let i = 0; i < result.translations.length; i++) {
            const textNode = textNodes[nodeIndices[i]];
            const translated = result.translations[i];
            if (!translated || !textNode) continue;

            try {
              const len = textNode.characters.length;
              if (len === 0) continue;
              const fonts = textNode.getRangeAllFontNames(0, len);
              for (const font of fonts) {
                await figma.loadFontAsync(font);
              }
              textNode.characters = translated;
            } catch (err) {
              try {
                await figma.loadFontAsync({ family: "Inter", style: "Regular" });
                textNode.characters = translated;
              } catch (e) {
                console.warn(`Metin ayarlanamadı: ${err.message}`);
              }
            }
          }
        }
      }

      completedTasks++;
      figma.ui.postMessage({
        type: "progress",
        completed: completedTasks,
        total: totalTasks,
        currentPage: clonedPage.name,
      });
    }
  }

  figma.notify("✅ Çeviri tamamlandı!", { timeout: 3000 });
  figma.ui.postMessage({ type: "done" });
}

init();
