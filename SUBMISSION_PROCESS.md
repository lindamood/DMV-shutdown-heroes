# Discount Submission Process

This document explains how the discount submission system works and how to process new submissions.

## Overview

The DMV Shutdown Heroes website now includes a community-driven submission form at `submit.html` that allows business owners to submit their discount information. This is the first step in implementing **Approach 1: Community-Driven Crowdsourcing Platform** as outlined in the project plan.

## How It Works

### For Business Owners

1. Business owners visit `submit.html` and fill out a comprehensive form with:
   - Business information (name, category, description)
   - Location details (address, city, state, ZIP)
   - Contact information (phone, website, email)
   - Discount details (offer, requirements, valid until)
   - Verification checkboxes

2. When they submit the form:
   - Client-side validation ensures all required fields are complete
   - JavaScript generates a properly formatted JSON object
   - A success modal displays the JSON output
   - The data is logged to the browser console
   - The submitter's email is captured for follow-up

### For Site Administrators

Currently, this is a **manual review process**. In a production environment, submissions would be stored in a database and reviewed through an admin panel. For now:

1. **Receive Submissions**: Business owners will need to send their JSON output via email, or you can set up a simple form backend (see [Future Enhancements](#future-enhancements) below)

2. **Review Submissions**: Verify the information by:
   - Calling the business to confirm the offer
   - Checking that the business is legitimate (Google Maps, website, etc.)
   - Ensuring the discount is reasonable and properly described
   - Verifying the business owner's identity if needed

3. **Add to Data File**: Once verified, add the discount to `js/discounts-data.js`:

   ```javascript
   {
       id: 21, // Increment from the last ID
       name: "Business Name from Submission",
       category: "category from submission",
       location: "City, State from submission",
       address: "Street address from submission",
       discount: "Discount description from submission",
       description: "Business description from submission",
       requirements: "Requirements from submission",
       validUntil: "Valid until from submission",
       phone: "Phone from submission",
       website: "Website from submission"
   },
   ```

4. **Update Last Updated Date**: Update the date at the top of `js/discounts-data.js`:
   ```javascript
   // Last updated: 2025-11-06  <- Change this to current date
   ```

5. **Test**: Open the website locally or on staging to ensure the new discount displays correctly

6. **Deploy**: Commit and push changes to deploy the updated discount list

## JSON Output Format

When a business submits through the form, the JSON output includes two sections:

```json
{
  "discount": {
    "id": 1234567890,
    "name": "Business Name",
    "category": "restaurants",
    "location": "City, ST",
    "address": "123 Street Address",
    "discount": "20% off",
    "description": "Business description",
    "requirements": "Valid federal ID",
    "validUntil": "Duration of shutdown",
    "phone": "(202) 555-0100",
    "website": "https://example.com"
  },
  "submissionInfo": {
    "contactEmail": "owner@business.com",
    "submittedDate": "2025-11-06T12:00:00.000Z",
    "status": "pending_review"
  }
}
```

The `discount` object is what you'll add to `discounts-data.js` (just update the `id` to the next sequential number).

## Future Enhancements

To make this a fully automated crowdsourcing platform, consider:

### Phase 1: Basic Backend (Recommended)
- Set up a simple backend to receive form submissions (e.g., Netlify Forms, Formspree, or Google Forms)
- Store submissions in a spreadsheet or database
- Email notifications when new submissions arrive

### Phase 2: Admin Dashboard
- Build an admin panel to review submissions
- Add approve/reject buttons
- Track submission status (pending, approved, rejected)
- Allow editing submissions before publishing

### Phase 3: Community Moderation
- Allow users to report expired or invalid discounts
- Add upvote/downvote system for discount quality
- Automatic expiration handling
- Business owner verification system (email confirmation, business license upload)

### Phase 4: API Integration
- Provide an API for submissions
- Allow businesses to update their own listings
- Integrate with Google Places API for business verification
- Add maps integration for location visualization

## Alternative Approaches

As outlined in the project plan, there are other approaches to sourcing real discount data:

1. **Web Scraping**: Automated scraping of discount aggregator sites
2. **Partnerships**: Partner with ID.me, GovX, or local chambers of commerce
3. **Social Media Monitoring**: Track hashtags and social media posts
4. **Hybrid Approach**: Combine manual curation with crowdsourcing

See the main project documentation for details on each approach.

## Technical Details

### Files Added
- `submit.html` - The submission form page
- `js/submit-form.js` - Form validation and submission handling
- `SUBMISSION_PROCESS.md` - This documentation file

### Files Modified
- `index.html` - Updated navigation and submit section to link to the new form

### Key Features
- Bootstrap 5 form validation
- Client-side data validation
- Phone number formatting
- Character counter for description field
- Responsive design
- JSON output display
- Contact email capture for follow-up

## Contact & Support

For questions about the submission process or to report issues, contact the site administrator.
