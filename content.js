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

chrome.runtime.onMessage.addListener(function(request, _sender, sendResponse) {
  if (request?.action !== "toggleBold") return;

  const sheets = document.adoptedStyleSheets;
  const bold = !sheets.includes(boldTextSheet);
  document.adoptedStyleSheets = bold
    ? [...sheets, boldTextSheet]
    : sheets.filter(sheet => sheet !== boldTextSheet);
  sendResponse({bold});
});
