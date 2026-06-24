const catalogFilters = document.querySelectorAll(".catalog-filter");
const catalogCards = document.querySelectorAll(".catalog-card");

catalogFilters.forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
        const selectedFilter = filterButton.dataset.filter;

        catalogFilters.forEach((button) => {
            const isActive = button === filterButton;
            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        catalogCards.forEach((card) => {
            const categories = card.dataset.category?.split(" ") || [];
            const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);

            card.classList.toggle("is-hidden", !shouldShow);
        });
    });
});
