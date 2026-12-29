const boldTextSheet = new CSSStyleSheet();
boldTextSheet.replaceSync(`
  body :is(p, li, blockquote, dt, dd, figcaption, h1, h2, h3, h4, h5, h6):not(
    [contenteditable],
    :has(nav, form, [contenteditable]),
    :is(nav, form, button, label, [contenteditable]) *
  ) {
    font-weight: bold !important;
  }
`);

chrome.runtime.onMessage.addListener(function(request) {
  if (request.action === "toggleBold") {
    const sheets = document.adoptedStyleSheets;
    document.adoptedStyleSheets = sheets.includes(boldTextSheet)
      ? sheets.filter(sheet => sheet !== boldTextSheet)
      : [...sheets, boldTextSheet];
  }
});
