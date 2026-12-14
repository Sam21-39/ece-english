import grammar from './chapters/grammar';
import vocabulary from './chapters/vocabulary';
import reading from './chapters/reading';
import technicalWriting from './chapters/technical-writing';
import speakingCareer from './chapters/speaking-career';
import papers from './papers';

export const chapters = [grammar, vocabulary, reading, technicalWriting, speakingCareer];
export const chapterById = (id: string) => chapters.find((c) => c.id === id);
export { papers };
