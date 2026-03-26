interface RateLimitOptions {
  interval: number; 
  uniqueTokenPerInterval: number;
}

class RateLimit {
  private requests: Map<string, number[]>;
  private interval: number;
  private uniqueTokenPerInterval: number;

  constructor(options: RateLimitOptions) {
    this.requests = new Map();
    this.interval = options.interval;
    this.uniqueTokenPerInterval = options.uniqueTokenPerInterval;
  }

  async check(limit: number, token: string): Promise<void> {
    const now = Date.now();
    const windowStart = now - this.interval;

    let requestTimes = this.requests.get(token) || [];
    requestTimes = requestTimes.filter(time => time > windowStart);
    
    if (requestTimes.length >= limit) {
      throw new Error('Rate limit exceeded. Please try again later.');
    }
    
    requestTimes.push(now);
    
    if (requestTimes.length > this.uniqueTokenPerInterval) {
      requestTimes = requestTimes.slice(-this.uniqueTokenPerInterval);
    }
    
    this.requests.set(token, requestTimes);
  }
}

export default function rateLimit(options: RateLimitOptions) {
  return new RateLimit(options);
}