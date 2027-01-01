document.addEventListener("DOMContentLoaded", function() {
  const button = document.getElementById("toggleButton");
  const status = document.getElementById("status");

  function finish(message) {
    button.removeAttribute("aria-disabled");
    status.textContent = message;
  }

  button.addEventListener("click", function() {
    if (button.getAttribute("aria-disabled") === "true") return;
    button.setAttribute("aria-disabled", "true");
    status.textContent = "";

    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (chrome.runtime.lastError) {
        finish("Could not find the active tab. Try again.");
        return;
      }
      const tabId = tabs?.[0]?.id;
      if (!Number.isInteger(tabId) || tabId < 0) {
        finish("No active tab. Open a webpage and try again.");
        return;
      }

      chrome.tabs.sendMessage(tabId, {action: "toggleBold"}, function(response) {
        if (chrome.runtime.lastError) {
          finish("Bold text is unavailable on this page. Try another page.");
          return;
        }
        if (typeof response?.bold !== "boolean") {
          finish("Could not confirm the text change.");
          return;
        }
        finish(response.bold ? "Bold text is on." : "Bold text is off.");
      });
    });
  });
});
