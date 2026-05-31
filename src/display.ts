import chalk from 'chalk';
import asciichart from 'asciichart';

import type { CurrencyRate, EvolutionEntry } from "./types.js";

export const renderCurrency = (data: CurrencyRate, label: string) => {
    console.log(`${label}:`);
    console.log(`Average: ${data.value_avg}`);
    console.log(`Sell: ${data.value_sell}`);
    console.log(`Buy: ${data.value_buy}`);
}

export const renderTable = ( official: CurrencyRate, blue: CurrencyRate, labelOfficial: string, labelBlue: string) => {
    console.log(`┏${'━'.repeat(16)}┳${'━'.repeat(16)}┓`);
    console.log(`┃    ${chalk.bold.hex("#139907")(labelOfficial)}    ┃      ${chalk.bold.hex("#0073c0")(labelBlue)}      ┃`);
    console.log(`┣${'━'.repeat(16)}╋${'━'.repeat(16)}┫`);
    console.log(`┃ Average: $${chalk.bold.hex("#139907")(official.value_avg)} ┃ Average: $${chalk.bold.hex("#0073c0")(blue.value_avg)} ┃`);
    console.log(`┃ Sell:    $${chalk.bold.hex("#139907")(official.value_sell)} ┃ Sell:    $${chalk.bold.hex("#0073c0")(blue.value_sell)} ┃`);
    console.log(`┃ Buy:     $${chalk.bold.hex("#139907")(official.value_buy)} ┃ Buy:     $${chalk.bold.hex("#0073c0")(blue.value_buy)} ┃`);
    console.log(`┗${'━'.repeat(16)}┻${'━'.repeat(16)}┛`);    
}

export const renderCharts = (entries: EvolutionEntry[]) => {
    const officialData = entries.filter(entry => entry.source === 'Oficial').map(entry => entry.value_sell).reverse();
    const blueData = entries.filter(entry => entry.source === 'Blue').map(entry => entry.value_sell).reverse();

    console.log(asciichart.plot([officialData, blueData], {
        height: 20,
        colors: [asciichart.green, asciichart.blue]
    }))
}