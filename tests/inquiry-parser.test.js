"use strict";

var test = require("node:test");
var assert = require("node:assert/strict");
var extractDestination = require("../inquiry-parser.js");

test("destination stops at sentence punctuation", function () {
  assert.equal(
    extractDestination("Hello, please quote 20 units of Model A, delivery to Hamburg. Could you confirm the lead time?"),
    "Hamburg"
  );
});

test("destination stops at commas and common sentence punctuation", function () {
  assert.equal(extractDestination("Ship to New York, USA; quote separately."), "New York");
  assert.equal(extractDestination("Delivery to London! Please advise."), "London");
});

test("destination stops at line breaks", function () {
  assert.equal(extractDestination("Please ship to San Francisco\nQuantity: 20 units"), "San Francisco");
});

test("destination supports different city names and multiword names", function () {
  assert.equal(extractDestination("Send to Paris."), "Paris");
  assert.equal(extractDestination("Delivery to Rio de Janeiro."), "Rio de Janeiro");
});

test("destination must contain only the city up to a recognized boundary", function () {
  assert.equal(extractDestination("Ship to Tokyo"), "Tokyo");
  assert.equal(extractDestination("Please quote Model A."), "未识别");
});
