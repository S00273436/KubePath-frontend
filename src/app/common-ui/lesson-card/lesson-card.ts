import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface LessonSummary {
  id: string;
  icon: 'cluster' | 'pod' | 'deployment' | 'service';
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate';
  durationMinutes: number;
}

@Component({
  selector: 'app-lesson-card',
  imports: [RouterLink],
  templateUrl: './lesson-card.html',
  styleUrl: './lesson-card.scss',
})
export class LessonCard {
  readonly lesson = input.required<LessonSummary>();
}
