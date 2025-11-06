// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('discountSubmissionForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        // Check form validity
        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
        }

        // Collect form data
        const formData = collectFormData();

        // Generate JSON
        const jsonData = generateJSON(formData);

        // Display success modal with JSON
        displaySuccessModal(jsonData);

        // Reset form
        form.reset();
        form.classList.remove('was-validated');
    });
});

// Collect form data
function collectFormData() {
    return {
        businessName: document.getElementById('businessName').value.trim(),
        category: document.getElementById('category').value,
        description: document.getElementById('description').value.trim(),
        address: document.getElementById('address').value.trim(),
        city: document.getElementById('city').value.trim(),
        state: document.getElementById('state').value,
        zip: document.getElementById('zip').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        website: document.getElementById('website').value.trim() || 'https://example.com',
        email: document.getElementById('email').value.trim(),
        discount: document.getElementById('discount').value.trim(),
        requirements: document.getElementById('requirements').value.trim(),
        validUntil: document.getElementById('validUntil').value.trim(),
        additionalInfo: document.getElementById('additionalInfo').value.trim()
    };
}

// Generate JSON in the format matching discounts-data.js
function generateJSON(data) {
    // Generate a temporary ID (in production, this would be handled by the backend)
    const tempId = Date.now();

    // Determine location string (City, State)
    const location = `${data.city}, ${data.state}`;

    // Create the discount object
    const discountObject = {
        id: tempId,
        name: data.businessName,
        category: data.category,
        location: location,
        address: data.address,
        discount: data.discount,
        description: data.description,
        requirements: data.requirements,
        validUntil: data.validUntil,
        phone: data.phone,
        website: data.website
    };

    // Add additional info if provided
    if (data.additionalInfo) {
        discountObject.additionalInfo = data.additionalInfo;
    }

    // Add submission metadata
    const submissionData = {
        discount: discountObject,
        submissionInfo: {
            contactEmail: data.email,
            submittedDate: new Date().toISOString(),
            status: 'pending_review'
        }
    };

    return submissionData;
}

// Display success modal with JSON output
function displaySuccessModal(jsonData) {
    // Format JSON for display
    const jsonString = JSON.stringify(jsonData, null, 2);

    // Set JSON output in modal
    document.getElementById('jsonOutput').textContent = jsonString;

    // Show modal
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
    successModal.show();

    // Log to console for developer convenience
    console.log('Discount Submission:', jsonData);
    console.log('\nTo add to discounts-data.js, copy this object:');
    console.log(JSON.stringify(jsonData.discount, null, 4));
}

// Format phone number as user types
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.slice(0, 10);
    }

    if (value.length >= 6) {
        e.target.value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
    } else if (value.length >= 3) {
        e.target.value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    } else if (value.length > 0) {
        e.target.value = `(${value}`;
    }
});

// Character counter for description
document.getElementById('description').addEventListener('input', function(e) {
    const maxLength = 200;
    const currentLength = e.target.value.length;

    // Create or update character count display
    let counter = e.target.parentElement.querySelector('.char-counter');
    if (!counter) {
        counter = document.createElement('small');
        counter.className = 'char-counter text-muted float-end';
        e.target.parentElement.querySelector('.form-text').appendChild(counter);
    }

    counter.textContent = ` (${currentLength}/${maxLength} characters)`;

    if (currentLength >= maxLength) {
        counter.classList.add('text-danger');
        counter.classList.remove('text-muted');
    } else {
        counter.classList.add('text-muted');
        counter.classList.remove('text-danger');
    }
});
