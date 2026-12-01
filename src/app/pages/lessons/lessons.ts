import { Component } from '@angular/core';
import { LessonCard } from '../../common-ui/lesson-card/lesson-card';
import { sampleLessons } from './sample-lessons';

@Component({
  imports: [LessonCard],
  templateUrl: './lessons.html',
  styleUrl: './lessons.scss',
})
export class Lessons {
  protected readonly lessons = sampleLessons;
}
