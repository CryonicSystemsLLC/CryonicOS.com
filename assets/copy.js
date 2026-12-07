/* cryonicos.com: "Copy" buttons for the checksum and the commands.
   Progressive enhancement only: without this file every page reads and downloads the same, and the text stays
   selectable. It sends nothing, stores nothing and loads nothing. Each element with class "copyable" holds one
   element with a data-copy attribute (what to copy; the attribute's value names it for screen readers) and one
   empty element with class "copy-slot", where the button goes. */
(function () {
  "use strict";

  var groups = document.querySelectorAll(".copyable");
  if (!groups.length) {
    return;
  }

  var status = document.createElement("p");
  status.className = "visually-hidden";
  status.setAttribute("role", "status");
  document.body.appendChild(status);

  function announce(text) {
    status.textContent = "";
    window.setTimeout(function () {
      status.textContent = text;
    }, 60);
  }

  function selectContents(el) {
    var range = document.createRange();
    var selection = window.getSelection();
    range.selectNodeContents(el);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function copyBySelection(el) {
    selectContents(el);
    try {
      return document.execCommand("copy");
    } catch (e) {
      return false;
    }
  }

  function copy(el, button, name) {
    var text = el.textContent.replace(/\s+$/, "");

    function finish(copied) {
      button.textContent = copied ? "Copied" : "Press Ctrl+C or Cmd+C";
      button.setAttribute("data-state", copied ? "done" : "selected");
      announce(copied ? name + " copied." : name + " selected. Press Ctrl+C, or Cmd+C on a Mac, to copy it.");
      window.setTimeout(function () {
        button.textContent = "Copy";
        button.removeAttribute("data-state");
      }, 2500);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        function () {
          finish(true);
        },
        function () {
          finish(copyBySelection(el));
        }
      );
    } else {
      finish(copyBySelection(el));
    }
  }

  Array.prototype.forEach.call(groups, function (group) {
    var target = group.querySelector("[data-copy]");
    var slot = group.querySelector(".copy-slot");
    if (!target || !slot) {
      return;
    }
    var name = target.getAttribute("data-copy") || "The text";
    var button = document.createElement("button");
    button.type = "button";
    button.className = "copy";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy " + name.charAt(0).toLowerCase() + name.slice(1));
    button.addEventListener("click", function () {
      copy(target, button, name);
    });
    slot.appendChild(button);
  });
})();
