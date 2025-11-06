// Discount data structure
// Last updated: 2025-11-06

const discountsData = [
    // Restaurants
    {
        id: 1,
        name: "The District Diner",
        category: "restaurants",
        location: "Washington, D.C.",
        address: "1234 Connecticut Ave NW",
        discount: "20% off total bill",
        description: "Family-style diner offering comfort food and all-day breakfast.",
        requirements: "Valid federal ID or recent pay stub",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0101",
        website: "https://example.com"
    },
    {
        id: 2,
        name: "Potomac Pizza Palace",
        category: "restaurants",
        location: "Alexandria, VA",
        address: "456 King St",
        discount: "Free appetizer with any entree",
        description: "Authentic New York-style pizza and Italian cuisine.",
        requirements: "Must show federal employee ID",
        validUntil: "Duration of shutdown",
        phone: "(703) 555-0102",
        website: "https://example.com"
    },
    {
        id: 3,
        name: "Capitol Coffee House",
        category: "restaurants",
        location: "Washington, D.C.",
        address: "789 Pennsylvania Ave SE",
        discount: "50% off all coffee drinks",
        description: "Local coffee shop with fresh pastries and sandwiches.",
        requirements: "Federal ID required",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0103",
        website: "https://example.com"
    },
    {
        id: 4,
        name: "Bethesda Bistro",
        category: "restaurants",
        location: "Bethesda, MD",
        address: "321 Wisconsin Ave",
        discount: "15% off dine-in meals",
        description: "French-inspired cuisine with seasonal menu.",
        requirements: "Valid government employee ID",
        validUntil: "Duration of shutdown",
        phone: "(301) 555-0104",
        website: "https://example.com"
    },
    {
        id: 5,
        name: "Arlington Eats",
        category: "restaurants",
        location: "Arlington, VA",
        address: "555 Wilson Blvd",
        discount: "Buy one entree, get one 50% off",
        description: "Modern American cuisine with craft cocktails.",
        requirements: "Show federal pay stub or ID",
        validUntil: "Duration of shutdown",
        phone: "(703) 555-0105",
        website: "https://example.com"
    },

    // Fitness & Wellness
    {
        id: 6,
        name: "DMV Fitness Center",
        category: "fitness",
        location: "Washington, D.C.",
        address: "2000 M St NW",
        discount: "Free gym membership during shutdown",
        description: "Full-service gym with pool, classes, and personal training.",
        requirements: "Valid federal employee ID and proof of furlough",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0201",
        website: "https://example.com"
    },
    {
        id: 7,
        name: "Yoga Harmony Studio",
        category: "fitness",
        location: "Silver Spring, MD",
        address: "678 Georgia Ave",
        discount: "Free unlimited yoga classes",
        description: "Yoga studio offering various styles and meditation classes.",
        requirements: "Federal ID required for registration",
        validUntil: "Duration of shutdown",
        phone: "(301) 555-0202",
        website: "https://example.com"
    },
    {
        id: 8,
        name: "Peak Performance Gym",
        category: "fitness",
        location: "Fairfax, VA",
        address: "890 Main St",
        discount: "$1 per day membership",
        description: "24/7 access gym with modern equipment and group classes.",
        requirements: "Government ID and recent pay stub",
        validUntil: "Duration of shutdown",
        phone: "(703) 555-0203",
        website: "https://example.com"
    },

    // Services
    {
        id: 9,
        name: "Georgetown Barber Shop",
        category: "services",
        location: "Washington, D.C.",
        address: "1122 M St NW",
        discount: "50% off haircuts",
        description: "Traditional barbershop with experienced stylists.",
        requirements: "Federal employee ID",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0301",
        website: "https://example.com"
    },
    {
        id: 10,
        name: "Rockville Auto Care",
        category: "services",
        location: "Rockville, MD",
        address: "445 Rockville Pike",
        discount: "Free oil change and vehicle inspection",
        description: "Full-service automotive repair and maintenance.",
        requirements: "Valid federal ID and proof of furlough status",
        validUntil: "Duration of shutdown",
        phone: "(301) 555-0302",
        website: "https://example.com"
    },
    {
        id: 11,
        name: "Paws & Claws Pet Grooming",
        category: "services",
        location: "Alexandria, VA",
        address: "234 Duke St",
        discount: "25% off pet grooming services",
        description: "Professional pet grooming for dogs and cats.",
        requirements: "Show government employee ID",
        validUntil: "Duration of shutdown",
        phone: "(703) 555-0303",
        website: "https://example.com"
    },
    {
        id: 12,
        name: "Clean Sweep Laundry",
        category: "services",
        location: "Washington, D.C.",
        address: "567 14th St NW",
        discount: "Free wash and fold service (up to 20 lbs)",
        description: "Professional laundry and dry cleaning services.",
        requirements: "Federal ID required",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0304",
        website: "https://example.com"
    },

    // Retail
    {
        id: 13,
        name: "Capitol Hill Books",
        category: "retail",
        location: "Washington, D.C.",
        address: "657 C St SE",
        discount: "30% off all purchases",
        description: "Independent bookstore with new and used books.",
        requirements: "Federal employee ID",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0401",
        website: "https://example.com"
    },
    {
        id: 14,
        name: "Green Market Grocers",
        category: "retail",
        location: "Bethesda, MD",
        address: "789 Bethesda Ave",
        discount: "10% off groceries",
        description: "Organic and locally-sourced grocery store.",
        requirements: "Valid government ID at checkout",
        validUntil: "Duration of shutdown",
        phone: "(301) 555-0402",
        website: "https://example.com"
    },
    {
        id: 15,
        name: "Tech Haven",
        category: "retail",
        location: "Arlington, VA",
        address: "890 Clarendon Blvd",
        discount: "15% off electronics and accessories",
        description: "Electronics store with computers, phones, and accessories.",
        requirements: "Show federal pay stub or ID",
        validUntil: "Duration of shutdown",
        phone: "(703) 555-0403",
        website: "https://example.com"
    },

    // Entertainment
    {
        id: 16,
        name: "Starlight Cinema",
        category: "entertainment",
        location: "Silver Spring, MD",
        address: "1010 Colesville Rd",
        discount: "Free movie tickets (2 per visit)",
        description: "Independent movie theater showing new releases and classics.",
        requirements: "Federal ID at box office",
        validUntil: "Duration of shutdown",
        phone: "(301) 555-0501",
        website: "https://example.com"
    },
    {
        id: 17,
        name: "The Comedy Spot",
        category: "entertainment",
        location: "Washington, D.C.",
        address: "1212 U St NW",
        discount: "Free admission to all shows",
        description: "Stand-up comedy club featuring local and national comedians.",
        requirements: "Valid government employee ID, 2-drink minimum still applies",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0502",
        website: "https://example.com"
    },
    {
        id: 18,
        name: "Bowl-O-Rama",
        category: "entertainment",
        location: "Falls Church, VA",
        address: "345 Broad St",
        discount: "Free bowling (shoes included) every Tuesday and Thursday",
        description: "Family bowling alley with arcade and snack bar.",
        requirements: "Federal employee ID required",
        validUntil: "Duration of shutdown",
        phone: "(703) 555-0503",
        website: "https://example.com"
    },
    {
        id: 19,
        name: "National Harbor Gaming Lounge",
        category: "entertainment",
        location: "National Harbor, MD",
        address: "678 American Way",
        discount: "50% off all gaming sessions",
        description: "Video game lounge with PC gaming, consoles, and VR experiences.",
        requirements: "Show government ID at check-in",
        validUntil: "Duration of shutdown",
        phone: "(301) 555-0504",
        website: "https://example.com"
    },
    {
        id: 20,
        name: "Escape Room Adventures",
        category: "entertainment",
        location: "Washington, D.C.",
        address: "432 H St NE",
        discount: "Buy 2 tickets, get 2 free",
        description: "Immersive escape room experiences with multiple themed rooms.",
        requirements: "Federal ID required at booking",
        validUntil: "Duration of shutdown",
        phone: "(202) 555-0505",
        website: "https://example.com"
    }
];

// Get last updated date
const lastUpdated = new Date('2025-11-06').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
});
