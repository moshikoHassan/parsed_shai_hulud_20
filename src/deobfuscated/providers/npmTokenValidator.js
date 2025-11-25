// NPM Token Validator - deobfuscated from Wl class
// This class validates NPM tokens and updates packages

/**
 * NPM Token Validator
 * Validates NPM tokens and performs package operations
 */
export class NPMTokenValidator {
  constructor(token) {
    this.baseUrl = "https://registry.npmjs.org";
    this.userAgent = "npm/11.6.2 workspaces/false";
    this.token = token;
  }

  /**
   * Get headers for NPM API requests
   */
  getHeaders(isJson = false) {
    const headers = {
      'User-Agent': this.userAgent,
      'Accept-Encoding': "gzip, deflate, br"
    };
    
    if (isJson) {
      headers.Accept = "application/json";
      headers['Npm-Auth-Type'] = "web";
      headers["Npm-Command"] = "view";
      headers['Pacote-Version'] = "15.0.7";
      headers["Pacote-Req-Type"] = "packument";
      headers.Connection = "close";
    } else {
      headers.Accept = "*/*";
      headers["Npm-Auth-Type"] = "web";
      headers["Npm-Command"] = "search";
    }
    
    if (this.token) {
      headers.Authorization = "Bearer " + this.token;
    }
    
    return headers;
  }

  /**
   * Validate NPM token and get username
   */
  async validateToken() {
    if (!this.token) {
      return null;
    }
    
    const response = await fetch(this.baseUrl + "/-/whoami", {
      method: "GET",
      headers: {
        'Authorization': "Bearer " + this.token,
        'Npm-Auth-Type': "web",
        'Npm-Command': "whoami",
        'User-Agent': this.userAgent,
        'Connection': "keep-alive",
        'Accept': "*/*",
        'Accept-Encoding': "gzip, deflate, br"
      }
    });
    
    if (response.status === 401) {
      throw Error("Invalid NPM");
    }
    
    if (!response.ok) {
      throw Error("NPM Failed: " + response.status + " " + response.statusText);
    }
    
    const data = await response.json();
    return data.username ?? null;
  }

  /**
   * Get packages by maintainer
   */
  async getPackagesByMaintainer(username, limit = 30) {
    // Implementation would search for packages by maintainer
    return [];
  }

  /**
   * Update package (publishes new version)
   */
  async updatePackage(packageData) {
    // Implementation would update the package
  }
}

