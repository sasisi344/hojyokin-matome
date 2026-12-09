#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const workspace = fileURLToPath(new URL("../.workspace/", import.meta.url));
const dataset = path.join(workspace, "data-set");
const indexPath = path.join(dataset, "municipalities.json");
const geoPath = ".workspace/.dataset/geo/japan-city-N03-21.geojson";
const defaultNamagomi = fileURLToPath(new URL("../../namagomi-techo/", import.meta.url));
const northernTerritoryCodes = new Set(["01695", "01696", "01697", "01698", "01699", "01700"]);

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const jsonText = (value) => `${JSON.stringify(value, null, 2)}\n`;

function init(namagomiRoot) {
	const { prefTagLabel } = readJson(path.join(workspace, "refs", "pref-slugs.json"));
	const { features } = readJson(path.join(namagomiRoot, geoPath));
	const prefectures = Object.entries(prefTagLabel)
		.filter(([, name]) => !name.endsWith("（北海道）"))
		.map(([slug, name]) => ({ slug, name, names: new Set() }));
	const byName = new Map(prefectures.map((prefecture) => [prefecture.name, prefecture]));

	for (const { properties } of features) {
		const { N03_001: prefName, N03_003: parent, N03_004: name, N03_007: code } = properties;
		if (!code || northernTerritoryCodes.has(code)) continue;
		const prefecture = byName.get(prefName);
		if (!prefecture || !name || /[\\/:*?"<>|]/.test(name) || !/[市区町村]$/.test(name)) {
			throw new Error(`自治体データを確認してください: ${prefName} ${name} (${code})`);
		}
		const city = parent?.endsWith("市") && name.endsWith("区") ? parent : name;
		prefecture.names.add(city);
	}

	if (prefectures.length !== 47 || prefectures.some(({ names }) => names.size === 0)) {
		throw new Error("生ごみ手帖の地図データから47都道府県の自治体を取得できませんでした。");
	}
	const entries = prefectures.map(({ slug, name, names }) => ({
		slug,
		name,
		count: names.size,
		municipalities: [...names].sort((a, b) => a.localeCompare(b, "ja")),
	}));
	const count = entries.reduce((total, prefecture) => total + prefecture.count, 0);
	for (const { slug, municipalities } of entries) {
		for (const name of municipalities) fs.mkdirSync(path.join(dataset, slug, name), { recursive: true });
	}
	const index = jsonText({ source: `namagomi-techo/${geoPath}`, count, prefectures: entries });
	if (!fs.existsSync(indexPath) || fs.readFileSync(indexPath, "utf8") !== index) {
		const temporary = fs.mkdtempSync(path.join(dataset, ".index-"));
		const pending = path.join(temporary, "municipalities.json");
		try {
			fs.writeFileSync(pending, index);
			fs.renameSync(pending, indexPath);
		} finally {
			if (fs.existsSync(pending)) fs.unlinkSync(pending);
			fs.rmdirSync(temporary);
		}
	}
	console.log(`${entries.length}都道府県・${count}自治体: ${path.relative(workspace, indexPath)}`);
}

function save(prefSlug, municipality, topic, input) {
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(topic) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(topic)) {
		throw new Error("テーマIDは英小文字・数字・ハイフンで指定してください。");
	}
	const { prefectures } = readJson(indexPath);
	const prefecture = prefectures.find(({ slug }) => slug === prefSlug);
	if (!prefecture?.municipalities.includes(municipality)) {
		throw new Error(`対象の自治体が索引にありません: ${prefSlug}/${municipality}`);
	}
	const record = readJson(input);
	const { checkedOn, status, sourceUrls, notes } = record ?? {};
	const date = new Date(checkedOn);
	if (typeof checkedOn !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(checkedOn) ||
		Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== checkedOn) {
		throw new Error("checkedOn は実在する日付を YYYY-MM-DD で指定してください。");
	}
	if (!["confirmed", "no-program", "unconfirmed"].includes(status) ||
		!Array.isArray(sourceUrls) || !sourceUrls.every((url) =>
			typeof url === "string" && URL.canParse(url) && ["https:", "http:"].includes(new URL(url).protocol)) ||
		(status !== "unconfirmed" && sourceUrls.length === 0) || typeof notes !== "string" || !notes.trim()) {
		throw new Error("status・sourceUrls・notes を README の形式で指定してください。");
	}
	const folder = path.join(dataset, prefSlug, municipality, topic);
	const output = path.join(folder, `${checkedOn}.json`);
	const content = jsonText({ ...record, prefSlug, municipality, topic });
	fs.mkdirSync(folder, { recursive: true });
	try {
		fs.writeFileSync(output, content, { flag: "wx" });
	} catch (error) {
		if (error?.code !== "EEXIST") throw error;
		if (fs.readFileSync(output, "utf8") !== content) {
			throw new Error(`同じ自治体・テーマ・確認日の記録がすでにあります: ${output}`);
		}
	}
	console.log(path.relative(workspace, output));
}

const [command, ...args] = process.argv.slice(2);
try {
	if (command === "init" && args.length <= 1) {
		init(args[0] ?? process.env.NAMAGOMI_TECHO_PATH ?? defaultNamagomi);
	} else if (command === "save" && args.length === 4) {
		save(...args);
	} else {
		throw new Error("使用法: research-dataset.mjs init [namagomi-techoのパス] または save <都道府県ID> <自治体名> <テーマID> <入力JSON>");
	}
} catch (error) {
	console.error(error.message);
	process.exitCode = 1;
}
