// EmailJS Integration for Partnership Form
// Instructions:
// 1. Go to emailjs.com and create account
// 2. Add Gmail service in Email Services
// 3. Create email template
// 4. Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY below

document.addEventListener('DOMContentLoaded', function() {
    // Initialize EmailJS with your public key
    emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key

    const partnerForm = document.querySelector('.partner-form');
    
    if (partnerForm) {
        partnerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitButton = partnerForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            // Collect form data
            const formData = {
                name: partnerForm.querySelector('#name').value,
                email: partnerForm.querySelector('#email').value,
                country: partnerForm.querySelector('#country').value,
                partnership_type: partnerForm.querySelector('#partnership-type').value,
                message: partnerForm.querySelector('#message').value,
                timestamp: new Date().toLocaleString(),
                subject: 'New Partnership Interest - Katallage Christian Network'
            };
            
            // Send email using EmailJS
            emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
                .then(function(response) {
                    console.log('SUCCESS!', response.status, response.text);
                    
                    // Show success message
                    showMessage('Thank you! Your partnership interest has been submitted. We will contact you within 24 hours.', 'success');
                    
                    // Reset form
                    partnerForm.reset();
                    
                }, function(error) {
                    console.log('FAILED...', error);
                    showMessage('Sorry, there was an error submitting your form. Please try again or contact us directly.', 'error');
                })
                .finally(function() {
                    // Reset button
                    submitButton.textContent = originalText;
                    submitButton.disabled = false;
                });
        });
    }
    
    function showMessage(text, type) {
        // Remove existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message
        const message = document.createElement('div');
        message.className = `form-message ${type}`;
        message.textContent = text;
        
        // Style the message
        message.style.padding = '1rem';
        message.style.borderRadius = '8px';
        message.style.marginTop = '1rem';
        message.style.textAlign = 'center';
        
        if (type === 'success') {
            message.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
            message.style.color = '#28a745';
            message.style.border = '1px solid #28a745';
        } else {
            message.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
            message.style.color = '#dc3545';
            message.style.border = '1px solid #dc3545';
        }
        
        // Insert after form
        partnerForm.parentNode.insertBefore(message, partnerForm.nextSibling);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            message.remove();
        }, 5000);
    }
});

/* EmailJS Setup Instructions:

1. Go to https://www.emailjs.com/ and create an account
2. Go to Email Services and add Gmail service
3. Create an Email Template with these variables:
   - {{name}} - Partner's name
   - {{email}} - Partner's email
   - {{country}} - Partner's country
   - {{partnership_type}} - Type of partnership
   - {{message}} - Optional message
   - {{timestamp}} - Submission time
   - {{subject}} - Email subject

4. Get your:
   - Service ID (from Email Services)
   - Template ID (from Email Templates)  
   - Public Key (from Account settings)

5. Replace the placeholders in this file:
   - YOUR_PUBLIC_KEY
   - YOUR_SERVICE_ID
   - YOUR_TEMPLATE_ID

6. Add EmailJS script to your HTML:
   <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>

*/