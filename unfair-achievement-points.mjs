import achievements from './data/achievements.json' with { type: 'json' };

// Since the 2026-08-11 update, His True Face is the only remaining
// achievement where rooking provided an unfair advantage.
// https://www.tibia.com/news/?subtopic=newsarchive&id=8925
let sum = 0;
for (const achievement of achievements) {
	if (achievement.name === 'His True Face') {
		sum = achievement.points;
	}
}

export const UNFAIR_ACHIEVEMENT_POINTS = sum;
