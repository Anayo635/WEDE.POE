// Form validation
document.addEventListener('DOMContentLoaded', function() {
    const enquiryForm = document.getElementById('enquiry-form');
    
    if (enquiryForm) {
        enquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Show success message
                const responseElement = document.getElementById('form-response');
                responseElement.innerHTML = '<div class="success">Thank you! We will contact you soon with a quote.</div>';
                this.reset();
            }
        });
    }
});

function validateForm(form) {
    let isValid = true;
    const name = form.querySelector('#enquiry-name');
    const email = form.querySelector('#enquiry-email');
    const message = form.querySelector('#enquiry-message');
    
    // Clear previous errors
    clearErrors();
    
    // Name validation
    if (!name.value.trim()) {
        showError('name-error', 'Name is required');
        isValid = false;
    }
    
    // Email validation
    if (!email.value.trim()) {
        showError('email-error', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError('email-error', 'Please enter a valid email');
        isValid = false;
    }
    
    // Message validation
    if (!message.value.trim()) {
        showError('message-error', 'Message is required');
        isValid = false;
    }
    
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
}