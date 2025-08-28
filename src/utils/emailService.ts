// Email service utility for handling contact form submissions
// This provides multiple backend integration options for production deployment

export interface ContactFormData {
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface EmailServiceResponse {
  success: boolean;
  message: string;
  error?: string;
}

// Option 1: EmailJS Integration (Recommended for quick setup)
export const sendEmailViaEmailJS = async (formData: ContactFormData): Promise<EmailServiceResponse> => {
  try {
    // EmailJS configuration - replace with your actual service details
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_EMAILJS_SERVICE_ID';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_EMAILJS_TEMPLATE_ID';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_EMAILJS_PUBLIC_KEY';

    // Dynamic import to reduce bundle size
    const emailjs = await import('@emailjs/browser');
    
    const templateParams = {
      from_name: formData.fullName,
      from_email: formData.email,
      phone: formData.phone || 'Not provided',
      subject: formData.subject,
      message: formData.message,
      to_email: 'umbrellagmechanical@gmail.com', // Your business email
    };

    const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
    
    if (response.status === 200) {
      return {
        success: true,
        message: 'Email sent successfully via EmailJS'
      };
    } else {
      throw new Error('EmailJS response not successful');
    }
  } catch (error) {
    console.error('EmailJS Error:', error);
    return {
      success: false,
      message: 'Failed to send email via EmailJS',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Option 2: Netlify Forms Integration (Great for Netlify hosting)
export const sendEmailViaNetlify = async (formData: ContactFormData): Promise<EmailServiceResponse> => {
  try {
    const formDataEncoded = new FormData();
    formDataEncoded.append('form-name', 'contact');
    formDataEncoded.append('fullName', formData.fullName);
    formDataEncoded.append('email', formData.email);
    formDataEncoded.append('phone', formData.phone || '');
    formDataEncoded.append('subject', formData.subject);
    formDataEncoded.append('message', formData.message);

    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formDataEncoded as any).toString()
    });

    if (response.ok) {
      return {
        success: true,
        message: 'Form submitted successfully via Netlify'
      };
    } else {
      throw new Error(`Netlify form submission failed: ${response.statusText}`);
    }
  } catch (error) {
    console.error('Netlify Forms Error:', error);
    return {
      success: false,
      message: 'Failed to submit form via Netlify',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Option 3: Custom API Endpoint (For custom backend)
export const sendEmailViaAPI = async (formData: ContactFormData): Promise<EmailServiceResponse> => {
  try {
    const apiEndpoint = import.meta.env.VITE_API_ENDPOINT || '/api/contact';
    
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      return {
        success: true,
        message: result.message || 'Email sent successfully via API'
      };
    } else {
      throw new Error(result.error || 'API request failed');
    }
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      message: 'Failed to send email via API',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Option 4: Formspree Integration (Simple third-party service)
export const sendEmailViaFormspree = async (formData: ContactFormData): Promise<EmailServiceResponse> => {
  try {
    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mnnbjnnd';
    
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      }),
    });

    if (response.ok) {
      return {
        success: true,
        message: 'Email sent successfully via Formspree'
      };
    } else {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Formspree submission failed');
    }
  } catch (error) {
    console.error('Formspree Error:', error);
    return {
      success: false,
      message: 'Failed to send email via Formspree',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
};

// Main email service function with fallback options
export const sendContactEmail = async (formData: ContactFormData): Promise<EmailServiceResponse> => {
  // Try different services in order of preference
  const services = [
    { name: 'Formspree', handler: sendEmailViaFormspree },
    { name: 'Netlify', handler: sendEmailViaNetlify },
    { name: 'EmailJS', handler: sendEmailViaEmailJS },
    { name: 'API', handler: sendEmailViaAPI },
  ];

  for (const service of services) {
    try {
      console.log(`Attempting to send email via ${service.name}...`);
      const result = await service.handler(formData);
      
      if (result.success) {
        console.log(`Email sent successfully via ${service.name}`);
        return result;
      } else {
        console.warn(`${service.name} failed:`, result.message);
      }
    } catch (error) {
      console.error(`${service.name} error:`, error);
    }
  }

  // If all services fail, return error
  return {
    success: false,
    message: 'All email services failed. Please try again later or contact us directly.',
    error: 'Multiple service failures'
  };
};