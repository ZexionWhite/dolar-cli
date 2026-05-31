type Source = "Oficial" | "Blue";

export interface CurrencyRate {
    value_avg: number,
    value_sell: number,
    value_buy: number
}

export interface LatestResponse {
    oficial: CurrencyRate,
    blue: CurrencyRate,
    last_update: string
}

export interface EvolutionEntry {
    date: string,
    source: Source,
    value_sell: number,
    value_buy: number
}

