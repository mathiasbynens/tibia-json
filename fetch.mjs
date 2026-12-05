import puppeteer from 'puppeteer';

import { urlsToSlugs, writeJsonFile } from './utils.mjs';

const channel = process.env.CHROME_CHANNEL || 'chrome';

let browser;
try {
	browser = await puppeteer.connect({
		channel,
		defaultViewport: null,
	});
} catch (error) {
	throw new Error(
		`Could not connect to Chrome (${channel}). Ensure Chrome is running and remote debugging is enabled at chrome://inspect/#remote-debugging.`,
		{ cause: error },
	);
}

const extractJson = async (page, url) => {
	await page.goto(url);
	const element = await page.waitForSelector('.mw-parser-output');
	const json = await element?.evaluate((element) => element.textContent);
	const data = JSON.parse(json);
	return data;
};

let page;
try {
	page = await browser.newPage();

	for (const [url, slug] of urlsToSlugs) {
		console.log(url);
		const data = await extractJson(page, url);
		await writeJsonFile(`./data/${slug}-raw.json`, data);
	}
} finally {
	if (page && !page.isClosed()) {
		await page.close();
	}
	await browser.disconnect();
}
