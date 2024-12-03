// Mock currency API for evaluation purposes - DO NOT MODIFY
// This simulates a 3rd party API that is unreliable and fails frequently
//
// Public API methods:
// - getRate(to, from) - returns exchange rate
// - convert(to, from, amount) - converts amount directly

export interface ConversionRate {
  from: string;
  to: string;
  rate: number;
  timestamp: number;
}

export class CurrencyApiError extends Error {
  constructor(
    message: string,
    public code: string,
  ) {
    super(message);
    this.name = "CurrencyApiError";
  }
}

export class ExchangeServiceDownError extends Error {
  constructor(message: string = "Exchange Service is offline.") {
    super(message);
    this.name = "ExchangeServiceDownError";
  }
}

interface ApiConfig {
  baseFailureRate: number;
  minDelay: number;
  maxDelay: number;
  timeoutRate: number;
  networkErrorRate: number;
}

class UnreliableCurrencyApi {
  private config: ApiConfig;
  private requestCount = 0;
  private baseRates: Record<string, number> = {
    USD: 1.0,
    EUR: 0.85,
    JPY: 110.0,
  };

  constructor(config: Partial<ApiConfig> = {}) {
    this.config = {
      baseFailureRate: 0.2,
      minDelay: 100,
      maxDelay: 800,
      timeoutRate: 0.4,
      networkErrorRate: 0.2,
      ...config,
    };
  }

  async getRate(to: string, from: string): Promise<Record<string, number>> {
    try {
      const conversionRate = await this.getConversionRate(from, to);
      return { [to]: conversionRate.rate };
    } catch {
      throw new ExchangeServiceDownError("Exchange Service is offline.");
    }
  }

  async convert(to: string, from: string, amount: number): Promise<Record<string, number>> {
    try {
      const conversionRate = await this.getConversionRate(from, to);
      const total = amount * conversionRate.rate;
      return { [to]: total };
    } catch {
      throw new ExchangeServiceDownError("Exchange Service is offline.");
    }
  }

  private async getConversionRate(from: string, to: string): Promise<ConversionRate> {
    this.requestCount++;

    const delay = Math.random() * (this.config.maxDelay - this.config.minDelay) + this.config.minDelay;
    await new Promise((resolve) => setTimeout(resolve, delay));

    if (this.nextFailureType) {
      const errorType = this.nextFailureType;
      this.nextFailureType = undefined;
      throw this.generateSpecificError(errorType);
    }

    const shouldFail = Math.random() < this.getAdjustedFailureRate();

    if (shouldFail) {
      throw this.generateRandomError();
    }

    const baseFromRate = this.baseRates[from] || 1.0;
    const baseToRate = this.baseRates[to] || 1.0;

    const variance = (Math.random() - 0.5) * 0.01;
    const rate = (baseToRate / baseFromRate) * (1 + variance);

    return {
      from,
      to,
      rate: Number(rate.toFixed(6)),
      timestamp: Date.now(),
    };
  }

  private getAdjustedFailureRate(): number {
    const degradationFactor = Math.min(this.requestCount * 0.01, 0.1);
    return Math.min(this.config.baseFailureRate + degradationFactor, 0.5);
  }

  private generateRandomError(): CurrencyApiError {
    const rand = Math.random();

    if (rand < this.config.timeoutRate) {
      return this.generateSpecificError("TIMEOUT");
    } else if (rand < this.config.timeoutRate + this.config.networkErrorRate) {
      return this.generateSpecificError("NETWORK_ERROR");
    } else {
      return this.generateSpecificError("SERVICE_UNAVAILABLE");
    }
  }

  private generateSpecificError(errorType: string): CurrencyApiError {
    switch (errorType) {
      case "TIMEOUT":
        return new CurrencyApiError("Request timeout - currency service is responding slowly", "TIMEOUT");
      case "NETWORK_ERROR":
        return new CurrencyApiError("Network error - unable to reach currency service", "NETWORK_ERROR");
      case "SERVICE_UNAVAILABLE":
      default:
        return new CurrencyApiError("Service temporarily unavailable - please try again later", "SERVICE_UNAVAILABLE");
    }
  }

  private nextFailureType: string | undefined;
}

export const currencyApi = new UnreliableCurrencyApi();