import LocalStatusManager from './statusManager';

// API service that mimics the backend functionality using local storage
class ApiService {
  constructor() {
    this.statusManager = new LocalStatusManager();
    this.baseUrl = ''; // No backend URL needed
  }

  // Simulate API delay for realistic UX
  async delay(ms = 100) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Get root message (replaces GET /api/)
  async getRoot() {
    await this.delay();
    return { message: "Portfolio API - Local Version" };
  }

  // Create status check (replaces POST /api/status)
  async createStatusCheck(clientName) {
    await this.delay();
    return this.statusManager.createStatusCheck(clientName);
  }

  // Get all status checks (replaces GET /api/status)
  async getStatusChecks() {
    await this.delay();
    return this.statusManager.getStatusChecks();
  }

  // Additional utility methods for local development
  async clearAllData() {
    await this.delay();
    this.statusManager.clearStatusChecks();
    return { message: "All data cleared" };
  }

  // Health check (replaces backend health check)
  async healthCheck() {
    return {
      status: "healthy",
      service: "Portfolio Frontend",
      timestamp: new Date().toISOString()
    };
  }
}

export default new ApiService();