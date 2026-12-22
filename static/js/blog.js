(function () {
  "use strict";

  var searchInput = document.getElementById("blog-search");
  var sortSelect = document.getElementById("blog-sort");
  var postList = document.getElementById("blog-post-list");
  var resultCount = document.getElementById("blog-result-count");
  var emptyState = document.getElementById("blog-empty");

  if (!searchInput || !sortSelect || !postList || !resultCount || !emptyState) {
    return;
  }

  var cards = Array.prototype.slice.call(postList.querySelectorAll(".blog-card"));
  var activeTag = "";

  function updateActiveTagButtons() {
    document.querySelectorAll(".blog-tag").forEach(function (button) {
      var selected = button.dataset.tag === activeTag;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  }

  function sortCards() {
    var sortBy = sortSelect.value;

    cards.sort(function (a, b) {
      if (sortBy === "title") {
        return a.dataset.title.localeCompare(b.dataset.title);
      }

      return b.dataset[sortBy].localeCompare(a.dataset[sortBy]);
    });

    cards.forEach(function (card) {
      postList.appendChild(card);
    });
  }

  function filterCards() {
    var query = searchInput.value.trim().toLowerCase();
    var visibleCount = 0;

    cards.forEach(function (card) {
      var tags = card.dataset.tags.split("|");
      var matchesSearch = !query || card.dataset.search.includes(query);
      var matchesTag = !activeTag || tags.includes(activeTag);
      var visible = matchesSearch && matchesTag;

      card.hidden = !visible;
      if (visible) {
        visibleCount += 1;
      }
    });

    resultCount.textContent = visibleCount + (visibleCount === 1 ? " post" : " posts");
    emptyState.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener("input", filterCards);
  sortSelect.addEventListener("change", sortCards);

  document.querySelectorAll(".blog-tag").forEach(function (button) {
    button.addEventListener("click", function () {
      activeTag = button.dataset.tag || "";
      updateActiveTagButtons();
      filterCards();
    });
  });

  updateActiveTagButtons();
  sortCards();
  filterCards();
}());
