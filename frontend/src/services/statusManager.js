// Local storage utility to replace backend functionality
class LocalStatusManager {
  constructor() {
    this.storageKey = 'portfolio_status_checks';
  }

  // Get all status checks from localStorage
  getStatusChecks() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading status checks:', error);
      return [];
    }
  }

  // Add a new status check
  createStatusCheck(clientName) {
    const statusCheck = {
      id: this.generateUUID(),
      client_name: clientName,
      timestamp: new Date().toISOString()
    };

    const statusChecks = this.getStatusChecks();
    statusChecks.push(statusCheck);
    
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(statusChecks));
      return statusCheck;
    } catch (error) {
      console.error('Error saving status check:', error);
      throw error;
    }
  }

  // Generate a simple UUID
  generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  // Clear all status checks (for development/testing)
  clearStatusChecks() {
    localStorage.removeItem(this.storageKey);
  }
}

export default LocalStatusManager;