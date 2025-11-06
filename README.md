# DMV Shutdown Heroes

A community-driven website to help furloughed federal workers find discounts and support from local businesses during the 2025 U.S. Government shutdown.

## About

During government shutdowns, many federal workers face financial uncertainty. Local businesses across Washington, D.C., Maryland, and Virginia have stepped up to offer discounts and services to support these workers. This website serves as a centralized directory to help furloughed employees easily find and access these generous offers.

## Features

- **Categorized Listings**: Discounts organized by business type (Restaurants, Fitness & Wellness, Services, Retail, Entertainment)
- **Search Functionality**: Quickly find businesses by name, location, or keyword
- **Category Filters**: Filter discounts by specific business categories
- **Responsive Design**: Mobile-friendly interface built with Bootstrap 5
- **Daily Updates**: Discount information is regularly updated to ensure accuracy
- **Location Information**: Complete address, phone, and website details for each business
- **Community Submissions**: Business owners can submit their discounts through an online form

## Website Structure

```
DMV-shutdown-heroes/
├── index.html              # Main HTML file
├── submit.html             # Discount submission form
├── css/
│   └── styles.css          # Custom styling
├── js/
│   ├── discounts-data.js   # Discount data structure
│   ├── app.js              # Main application logic
│   └── submit-form.js      # Form submission handling
├── README.md               # Project documentation
└── SUBMISSION_PROCESS.md   # Submission process guide
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom styling with animations
- **Bootstrap 5.3.2**: Responsive front-end framework
- **Bootstrap Icons**: Icon library
- **JavaScript (ES6)**: Dynamic content rendering and interactivity

## How to Use

1. **View the Website**: Open `index.html` in any modern web browser
2. **Browse Discounts**: Scroll through categorized listings or use the category filters
3. **Search**: Use the search bar to find specific businesses or locations
4. **Contact Businesses**: Click on business details to view contact information and visit their websites

## Business Categories

- **Restaurants & Cafes**: Discounted meals, free coffee, and dining offers
- **Fitness & Wellness**: Free gym memberships, yoga classes, and wellness services
- **Services**: Auto care, grooming, pet services, and more
- **Retail**: Books, groceries, electronics, and shopping discounts
- **Entertainment**: Movies, comedy shows, bowling, gaming, and recreational activities

## Updating Discount Data

To add or update discount information, edit the `js/discounts-data.js` file. Each discount entry follows this structure:

```javascript
{
    id: 1,
    name: "Business Name",
    category: "restaurants", // restaurants, fitness, services, retail, entertainment
    location: "City, State",
    address: "Street Address",
    discount: "Discount Description",
    description: "Business description",
    requirements: "ID or proof requirements",
    validUntil: "Duration of shutdown",
    phone: "(XXX) XXX-XXXX",
    website: "https://example.com"
}
```

## For Businesses

If you're a business owner who wants to support furloughed federal workers, we'd love to feature your discount!

### Submitting Your Discount

1. Visit the [Submission Form](submit.html) on the website
2. Fill out the required information about your business and discount offer
3. Submit the form - your information will be reviewed before being published
4. Our team will contact you to verify the details

For more information about the submission process, see [SUBMISSION_PROCESS.md](SUBMISSION_PROCESS.md).

## Requirements for Federal Workers

Most businesses require one or more of the following:
- Valid federal employee ID
- Recent pay stub
- Proof of furlough status

Always verify requirements with businesses before visiting.

## Browser Compatibility

This website works on all modern browsers including:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

This is a community project. To contribute:
1. Fork the repository
2. Make your changes
3. Submit a pull request

## Disclaimer

- Always verify discount details directly with businesses before visiting
- Discounts are subject to change without notice
- This is a community resource and not affiliated with any government agency

## License

This project is open source and available for community use.

## Support

For questions or to report issues, please open an issue on GitHub.

---

**Last Updated**: November 6, 2025

Made with ❤️ for our federal workers by the DMV community
