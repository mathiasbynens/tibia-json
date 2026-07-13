import { writeJsonFile } from './utils.mjs';
import { UNFAIR_ACHIEVEMENT_POINTS } from './unfair-achievement-points.mjs';

import achievements from './data/achievements.json' with { type: 'json' };
import bestiary from './data/bestiary.json' with { type: 'json' };
import bosstiary from './data/bosstiary.json' with { type: 'json' };

const analyzeAchievementData = (data) => {
	let sum = 0;
	for (const achievement of data) {
		if (!achievement.name) continue;
		const points = achievement.points;
		if (Number.isNaN(points)) {
			console.log('Unknown achievement points for', achievement.name);
			continue;
		}
		sum += points;
	}
	const maxAchievementPointsIncludingCoincidingAchievements = sum;
	const maxAchievementPointsExcludingCoincidingAchievements =
		sum - UNFAIR_ACHIEVEMENT_POINTS;
	console.log(
		`Unfair achievement points (obtained by rooking): ${UNFAIR_ACHIEVEMENT_POINTS}`,
	);
	console.log(
		`Max achievement points incl. coinciding achievements: ${maxAchievementPointsIncludingCoincidingAchievements}`,
	);
	console.log(
		`Max achievement points excl. coinciding achievements: ${maxAchievementPointsExcludingCoincidingAchievements}`,
	);
	return {
		unfairAchievementPoints: UNFAIR_ACHIEVEMENT_POINTS,
		maxAchievementPointsIncludingCoincidingAchievements,
		maxAchievementPointsExcludingCoincidingAchievements,
	};
};

const analyzeBestiaryData = (data) => {
	// Echo Warden charm points depend on the creature’s Bestiary difficulty.
	// Only creatures with occurrence “Common” or “Uncommon” can appear in Echo raids.
	// https://discord.com/channels/404607250607636481/404607636248592385/1526093617360277646
	const echoOccurrences = new Set(['Common', 'Uncommon']);
	const difficultyToEchoWardenPoints = new Map([
		['Harmless', 1],
		['Trivial', 2],
		['Easy', 5],
		['Medium', 10],
		['Hard', 15],
		['Challenging', 30],
	]);

	let regularCharmPoints = 0;
	let echoWardenCharmPoints = 0;
	for (const creature of data) {
		const name = creature.name;
		if (!name) continue;
		const points = creature.charmPoints;
		if (Number.isNaN(points)) {
			console.log('Unknown charm points for', name);
			continue;
		}
		regularCharmPoints += points;
		const difficulty = creature.bestiaryLevel;
		if (!echoOccurrences.has(creature.occurrence)) continue;
		if (!difficultyToEchoWardenPoints.has(difficulty)) {
			console.log(
				`Unknown echo warden charm points for ${name} with difficulty=${difficulty}`,
			);
			continue;
		}
		echoWardenCharmPoints += difficultyToEchoWardenPoints.get(difficulty);
	}
	const maxCharmPoints = regularCharmPoints + echoWardenCharmPoints;
	console.log(`Max regular charm points: ${regularCharmPoints}`);
	console.log(`Max echo warden charm points: ${echoWardenCharmPoints}`);
	console.log(`Max total charm points: ${maxCharmPoints}`);
	return {
		regularCharmPoints,
		echoWardenCharmPoints,
		maxCharmPoints,
	};
};

const analyzeBosstiaryData = (data) => {
	const classToPoints = new Map([
		['Nemesis', 100],
		['Archfoe', 100],
		['Bane', 50],
	]);

	let sum = 0;
	for (const boss of data) {
		if (!boss.bosstiaryClass) continue;
		const points = classToPoints.get(boss.bosstiaryClass);
		if (points == null || Number.isNaN(points)) {
			console.log('Unknown boss points for', boss.name);
			continue;
		}
		sum += points;
	}
	console.log(`Max boss points: ${sum}`);
	return sum;
};

const {
	unfairAchievementPoints,
	maxAchievementPointsIncludingCoincidingAchievements,
	maxAchievementPointsExcludingCoincidingAchievements,
} = analyzeAchievementData(achievements);
const { regularCharmPoints, echoWardenCharmPoints, maxCharmPoints } =
	analyzeBestiaryData(bestiary);
const maxBossPoints = analyzeBosstiaryData(bosstiary);

await writeJsonFile('./data/max.json', {
	unfairAchievementPoints,
	maxAchievementPointsIncludingCoincidingAchievements,
	maxAchievementPointsExcludingCoincidingAchievements,
	regularCharmPoints,
	echoWardenCharmPoints,
	maxCharmPoints,
	maxBossPoints,
});

// Update https://github.com/mathiasbynens/tibia-highscores/blob/main/max.mjs accordingly.
