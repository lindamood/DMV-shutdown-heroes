// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    displayLastUpdated();
    renderDiscounts(discountsData);
    setupEventListeners();
});

// Display last updated date
function displayLastUpdated() {
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = lastUpdated;
    }
}

// Render discounts to the page
function renderDiscounts(discounts) {
    const container = document.getElementById('discountsContainer');

    if (discounts.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-info text-center" role="alert">
                    <i class="bi bi-info-circle"></i> No discounts found matching your search.
                </div>
            </div>
        `;
        return;
    }

    // Group discounts by category
    const groupedDiscounts = groupByCategory(discounts);

    // Category metadata
    const categoryInfo = {
        restaurants: {
            title: 'Restaurants & Cafes',
            icon: 'bi-cup-straw',
            description: 'Enjoy discounted meals and beverages at local eateries'
        },
        fitness: {
            title: 'Fitness & Wellness',
            icon: 'bi-heart-pulse',
            description: 'Stay healthy with free or discounted gym and wellness services'
        },
        services: {
            title: 'Services',
            icon: 'bi-gear',
            description: 'Essential services at reduced rates'
        },
        retail: {
            title: 'Retail',
            icon: 'bi-bag',
            description: 'Shop for books, groceries, and more with special discounts'
        },
        entertainment: {
            title: 'Entertainment',
            icon: 'bi-film',
            description: 'Enjoy fun activities and entertainment options'
        }
    };

    let html = '';

    for (const [category, items] of Object.entries(groupedDiscounts)) {
        const info = categoryInfo[category];

        html += `
            <div class="category-section mb-5" data-category="${category}">
                <div class="row mb-4">
                    <div class="col-12">
                        <div class="d-flex align-items-center">
                            <i class="bi ${info.icon} fs-2 text-primary me-3"></i>
                            <div>
                                <h3 class="mb-1">${info.title}</h3>
                                <p class="text-muted mb-0">${info.description}</p>
                            </div>
                        </div>
                        <hr class="mt-3">
                    </div>
                </div>
                <div class="row g-4">
        `;

        items.forEach(discount => {
            html += createDiscountCard(discount);
        });

        html += `
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}

// Group discounts by category
function groupByCategory(discounts) {
    const grouped = {};
    const order = ['restaurants', 'fitness', 'services', 'retail', 'entertainment'];

    discounts.forEach(discount => {
        if (!grouped[discount.category]) {
            grouped[discount.category] = [];
        }
        grouped[discount.category].push(discount);
    });

    // Sort by predefined order
    const sortedGrouped = {};
    order.forEach(cat => {
        if (grouped[cat]) {
            sortedGrouped[cat] = grouped[cat];
        }
    });

    return sortedGrouped;
}

// Create individual discount card HTML
function createDiscountCard(discount) {
    return `
        <div class="col-md-6 col-lg-4 discount-card" data-category="${discount.category}" data-name="${discount.name.toLowerCase()}" data-location="${discount.location.toLowerCase()}">
            <div class="card h-100 shadow-sm">
                <div class="card-header bg-primary text-white">
                    <h5 class="card-title mb-0">${discount.name}</h5>
                    <small><i class="bi bi-geo-alt"></i> ${discount.location}</small>
                </div>
                <div class="card-body">
                    <div class="discount-badge mb-3">
                        <span class="badge bg-success fs-6">
                            <i class="bi bi-tag-fill"></i> ${discount.discount}
                        </span>
                    </div>
                    <p class="card-text">${discount.description}</p>
                    <hr>
                    <p class="mb-2">
                        <small class="text-muted">
                            <i class="bi bi-info-circle"></i> <strong>Requirements:</strong><br>
                            ${discount.requirements}
                        </small>
                    </p>
                    <p class="mb-2">
                        <small class="text-muted">
                            <i class="bi bi-calendar-check"></i> <strong>Valid:</strong> ${discount.validUntil}
                        </small>
                    </p>
                </div>
                <div class="card-footer bg-light">
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">
                            <i class="bi bi-telephone"></i> ${discount.phone}
                        </small>
                        <a href="${discount.website}" class="btn btn-sm btn-outline-primary" target="_blank" rel="noopener">
                            Visit <i class="bi bi-box-arrow-up-right"></i>
                        </a>
                    </div>
                    <small class="text-muted d-block mt-2">
                        <i class="bi bi-map"></i> ${discount.address}
                    </small>
                </div>
            </div>
        </div>
    `;
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);

    // Category filter buttons
    const categoryButtons = document.querySelectorAll('#categoryFilters button');
    categoryButtons.forEach(button => {
        button.addEventListener('click', handleCategoryFilter);
    });
}

// Handle search
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    const filteredDiscounts = discountsData.filter(discount => {
        return discount.name.toLowerCase().includes(searchTerm) ||
               discount.location.toLowerCase().includes(searchTerm) ||
               discount.description.toLowerCase().includes(searchTerm) ||
               discount.address.toLowerCase().includes(searchTerm);
    });

    renderDiscounts(filteredDiscounts);

    // Re-setup event listeners after re-rendering
    setupCategoryFilters();
}

// Handle category filter
function handleCategoryFilter(event) {
    const selectedCategory = event.target.dataset.category;

    // Update active button
    document.querySelectorAll('#categoryFilters button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter discounts
    let filteredDiscounts;
    if (selectedCategory === 'all') {
        filteredDiscounts = discountsData;
    } else {
        filteredDiscounts = discountsData.filter(discount => discount.category === selectedCategory);
    }

    renderDiscounts(filteredDiscounts);

    // Clear search input
    document.getElementById('searchInput').value = '';
}

// Setup category filters after re-rendering
function setupCategoryFilters() {
    const categoryButtons = document.querySelectorAll('#categoryFilters button');
    categoryButtons.forEach(button => {
        button.addEventListener('click', handleCategoryFilter);
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
