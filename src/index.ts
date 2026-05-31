import { getLatest, getEvolution } from "./api.js";
import { renderTable, renderCharts } from "./display.js";

const main = async () => {
    const data = await getLatest();
    const evolution = await getEvolution(180);

    renderCharts(evolution);
    renderTable(data.oficial, data.blue, "Official", "Blue");
}

main();