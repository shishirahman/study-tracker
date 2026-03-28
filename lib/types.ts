export interface StudyClass {
  id: string;
  name: string;
  url: string;
  done: boolean;
  due: string;
}

export interface Chapter {
  id: string;
  name: string;
  classes: StudyClass[];
}

export interface Paper {
  id: string;
  name: string;
  chapters: Chapter[];
}

export interface Subject {
  id: string;
  name: string;
  papers: Paper[];
}
