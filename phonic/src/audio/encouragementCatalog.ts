export type EncouragementCategory =
  | 'correct'
  | 'activityComplete'
  | 'lessonComplete'
  | 'stageComplete'
  | 'achievements';

export interface EncouragementClip {
  id: string;
  category: EncouragementCategory;
  text: string;
  url: string;
}

export const ENCOURAGEMENT_LIBRARY: Record<EncouragementCategory, EncouragementClip[]> = {
  correct: [
    { id: 'correct_01', category: 'correct', text: 'Great job!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_great_job_01.mp3' },
    { id: 'correct_02', category: 'correct', text: 'Well done!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_well_done_01.mp3' },
    { id: 'correct_03', category: 'correct', text: 'Brilliant!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_brilliant_01.mp3' },
    { id: 'correct_04', category: 'correct', text: 'Fantastic!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_fantastic_01.mp3' },
    { id: 'correct_05', category: 'correct', text: 'Excellent work!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_excellent_work_01.mp3' },
    { id: 'correct_06', category: 'correct', text: 'You got it!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_you_got_it_01.mp3' },
    { id: 'correct_07', category: 'correct', text: 'Amazing!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_amazing_01.mp3' },
    { id: 'correct_08', category: 'correct', text: "That's correct!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_thats_correct_01.mp3' },
    { id: 'correct_09', category: 'correct', text: 'Super!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_super_01.mp3' },
    { id: 'correct_10', category: 'correct', text: "You're doing great!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_youre_doing_great_01.mp3' },
    { id: 'correct_11', category: 'correct', text: 'Wonderful!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_wonderful_01.mp3' },
    { id: 'correct_12', category: 'correct', text: 'Perfect!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/correct/correct_perfect_01.mp3' },
  ],
  activityComplete: [
    { id: 'activity_01', category: 'activityComplete', text: 'You did it!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/activity-complete/activity_completed_01.mp3' },
    { id: 'activity_02', category: 'activityComplete', text: 'Fantastic work! You finished the activity!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/activity-complete/activity_completed_02.mp3' },
    { id: 'activity_03', category: 'activityComplete', text: 'Well done! You completed all the questions!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/activity-complete/activity_completed_03.mp3' },
    { id: 'activity_04', category: 'activityComplete', text: 'Amazing! You did a great job!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/activity-complete/activity_completed_04.mp3' },
    { id: 'activity_05', category: 'activityComplete', text: "You've finished! I'm so proud of you!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/activity-complete/activity_completed_05.mp3' },
    { id: 'activity_06', category: 'activityComplete', text: "Brilliant! Let's move to the next adventure!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/activity-complete/activity_completed_06.mp3' },
    { id: 'activity_07', category: 'activityComplete', text: 'Wonderful work! Keep learning!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/activity-complete/activity_completed_07.mp3' },
  ],
  lessonComplete: [
    { id: 'lesson_01', category: 'lessonComplete', text: 'Amazing! You finished your lesson!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/lesson-complete/lesson_completed_01.mp3' },
    { id: 'lesson_02', category: 'lessonComplete', text: "Well done! You've completed today's lesson!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/lesson-complete/lesson_completed_02.mp3' },
    { id: 'lesson_03', category: 'lessonComplete', text: "Fantastic work! You're becoming a great reader!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/lesson-complete/lesson_completed_03.mp3' },
    { id: 'lesson_04', category: 'lessonComplete', text: 'You did it! Another step towards reading!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/lesson-complete/lesson_completed_04.mp3' },
    { id: 'lesson_05', category: 'lessonComplete', text: "Brilliant! You've completed this learning adventure!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/lesson-complete/lesson_completed_05.mp3' },
    { id: 'lesson_06', category: 'lessonComplete', text: "I'm so proud of you! Keep going!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/lesson-complete/lesson_completed_06.mp3' },
  ],
  stageComplete: [
    { id: 'stage_01', category: 'stageComplete', text: 'Wow! You completed the whole stage!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/stage-complete/stage_completed_01.mp3' },
    { id: 'stage_02', category: 'stageComplete', text: "Fantastic! You've unlocked a new adventure!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/stage-complete/stage_completed_02.mp3' },
    { id: 'stage_03', category: 'stageComplete', text: "Amazing work! You're ready for the next level!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/stage-complete/stage_completed_03.mp3' },
    { id: 'stage_04', category: 'stageComplete', text: 'You are a phonics superstar!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/stage-complete/stage_completed_04.mp3' },
    { id: 'stage_05', category: 'stageComplete', text: "Look at you! You're learning so much!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/stage-complete/stage_completed_05.mp3' },
    { id: 'stage_06', category: 'stageComplete', text: "Well done! Let's explore the next stage!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/stage-complete/stage_completed_06.mp3' },
  ],
  achievements: [
    { id: 'ach_01', category: 'achievements', text: "You're on fire!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/achievements/achievement_01.mp3' },
    { id: 'ach_02', category: 'achievements', text: 'What an amazing streak!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/achievements/achievement_02.mp3' },
    { id: 'ach_03', category: 'achievements', text: "You're a superstar!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/achievements/achievement_03.mp3' },
    { id: 'ach_04', category: 'achievements', text: 'Fantastic! You earned more stars!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/achievements/achievement_04.mp3' },
    { id: 'ach_05', category: 'achievements', text: 'Another achievement unlocked!', url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/achievements/achievement_05.mp3' },
    { id: 'ach_06', category: 'achievements', text: "You're making wonderful progress!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/achievements/achievement_06.mp3' },
    { id: 'ach_07', category: 'achievements', text: "Keep it up! You're doing brilliantly!", url: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/encouragement/achievements/achievement_07.mp3' },
  ],
};
