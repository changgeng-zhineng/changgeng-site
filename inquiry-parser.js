(function (root, factory) {
  var extractDestination = factory();
  if (typeof module === "object" && module.exports) module.exports = extractDestination;
  if (root) root.extractInquiryDestination = extractDestination;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  return function extractDestination(input) {
    var match = String(input || "").match(
      /\b(?:delivery\s+to|ship\s+to|to)\s+([A-Za-z][A-Za-z .'-]{0,39}?)(?=[,.;!?，。；！？\r\n]|$)/i
    );
    return match ? match[1].trim() : "未识别";
  };
});
