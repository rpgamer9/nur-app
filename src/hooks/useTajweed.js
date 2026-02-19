import { useState, useEffect } from 'react';
import { TAJWEED_RULES, detectTajweedRules } from '../utils/tajweedUtils';

export function useTajweed() {
  const [currentLesson, setCurrentLesson] = useState(null);
  const [progress, setProgress] = useState({});
  const [completedRules, setCompletedRules] = useState([]);

  useEffect(() => {
    // Load progress from localStorage
    const saved = localStorage.getItem('tajweed-progress');
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  const startLesson = (lessonId) => {
    setCurrentLesson(lessonId);
  };

  const completeRule = (ruleId) => {
    if (!completedRules.includes(ruleId)) {
      const newCompleted = [...completedRules, ruleId];
      setCompletedRules(newCompleted);
      
      // Update progress
      const newProgress = {
        ...progress,
        [ruleId]: {
          completed: true,
          date: new Date().toISOString()
        }
      };
      setProgress(newProgress);
      localStorage.setItem('tajweed-progress', JSON.stringify(newProgress));
    }
  };

  const getRuleProgress = (ruleId) => {
    return progress[ruleId] || { completed: false };
  };

  const getLessonContent = (lessonId) => {
    // Mock lesson content
    const lessons = {
      idgham: {
        title: 'Idgham',
        content: 'Idgham berarti memasukkan...',
        exercises: []
      },
      ikhfa: {
        title: 'Ikhfa',
        content: 'Ikhfa berarti menyamarkan...',
        exercises: []
      }
    };
    return lessons[lessonId];
  };

  const analyzeAyah = (text) => {
    return detectTajweedRules(text);
  };

  return {
    currentLesson,
    progress,
    completedRules,
    startLesson,
    completeRule,
    getRuleProgress,
    getLessonContent,
    analyzeAyah
  };
}