import axios from 'axios';
import LocalStatusManager from './statusManager';

// API service that can work with both backend API and local storage fallback
class ApiService {
  constructor() {
    this.statusManager = new LocalStatusManager();
    // Use environment variable or default to backend URL
    this.baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000';
    this.useBackend = process.env.REACT_APP_USE_BACKEND !== 'false';
    
    // Setup axios instance
    this.api = axios.create({
      baseURL: this.baseUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    // Test backend availability on initialization
    this.checkBackendAvailability();
  }

  // Check if backend is available
  async checkBackendAvailability() {
    if (!this.useBackend) {
      console.log('Using local storage mode (backend disabled)');
      return;
    }
    
    try {
      await this.api.get('/api/health', { timeout: 3000 });
      this.backendAvailable = true;
      console.log('Backend is available at:', this.baseUrl);
    } catch (error) {
      this.backendAvailable = false;
      console.warn('Backend not available, falling back to local storage:', error.message);
    }
  }

  // Simulate API delay for realistic UX when using local storage
  async delay(ms = 100) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Get root message
  async getRoot() {
    if (this.useBackend && this.backendAvailable) {
      try {
        const response = await this.api.get('/');
        return response.data;
      } catch (error) {
        console.error('Backend request failed:', error);
        // Fallback to local version
      }
    }
    
    await this.delay();
    return { message: "Portfolio API - Local Version" };
  }

  // Create status check
  async createStatusCheck(clientName) {
    if (this.useBackend && this.backendAvailable) {
      try {
        const response = await this.api.post('/api/status', {
          client_name: clientName
        });
        return response.data;
      } catch (error) {
        console.error('Backend request failed:', error);
        // Fallback to local version
      }
    }
    
    await this.delay();
    return this.statusManager.createStatusCheck(clientName);
  }

  // Get all status checks
  async getStatusChecks() {
    if (this.useBackend && this.backendAvailable) {
      try {
        const response = await this.api.get('/api/status');
        return response.data;
      } catch (error) {
        console.error('Backend request failed:', error);
        // Fallback to local version
      }
    }
    
    await this.delay();
    return this.statusManager.getStatusChecks();
  }
  
  // Submit contact form
  async submitContactForm(formData) {
    if (this.useBackend && this.backendAvailable) {
      try {
        const response = await this.api.post('/api/contact', formData);
        return response.data;
      } catch (error) {
        console.error('Backend request failed:', error);
        // Fallback to local version
      }
    }
    
    // Local storage fallback
    await this.delay();
    const existingMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    const newMessage = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toISOString()
    };
    
    existingMessages.push(newMessage);
    localStorage.setItem('contactMessages', JSON.stringify(existingMessages));
    
    return { message: "Message sent successfully!", id: newMessage.id };
  }

  // Additional utility methods for local development
  async clearAllData() {
    await this.delay();
    this.statusManager.clearStatusChecks();
    return { message: "All data cleared" };
  }

  // Health check
  async healthCheck() {
    if (this.useBackend && this.backendAvailable) {
      try {
        const response = await this.api.get('/api/health');
        return response.data;
      } catch (error) {
        console.error('Backend health check failed:', error);
        // Fallback to local version
      }
    }
    
    return {
      status: "healthy",
      service: "Portfolio Frontend",
      timestamp: new Date().toISOString()
    };
  }
}

export default new ApiService();