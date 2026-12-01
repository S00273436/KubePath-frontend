import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { sampleLessons } from '../lessons/sample-lessons';

@Component({
  imports: [RouterLink],
  templateUrl: './lesson-detail.html',
  styleUrl: '../lessons/lessons.scss',
})
export class LessonDetail {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });

  protected readonly lesson = computed(() =>
    sampleLessons.find(({ id }) => id === this.params().get('id')),
  );
}
