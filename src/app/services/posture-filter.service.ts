import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface PostureFilters {
  cloudProvider?: string;
  accountName?: string;
  region?: string;
  frameworkName?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostureFilterService {
  private readonly storageKey = 'pfe_posture_filters';

  private readonly filtersSubject = new BehaviorSubject<PostureFilters>(
    this.loadFiltersFromStorage()
  );

  filters$ = this.filtersSubject.asObservable();

  getCurrentFilters(): PostureFilters {
    return this.filtersSubject.value;
  }

  updateFilter(key: keyof PostureFilters, value: string): void {
    const currentFilters = this.filtersSubject.value;

    const updatedFilters: PostureFilters = {
      ...currentFilters,
      [key]: value || undefined
    };

    this.saveFilters(updatedFilters);
  }

  clearFilters(): void {
    this.saveFilters({});
  }

  hasActiveFilters(): boolean {
    const filters = this.filtersSubject.value;

    return !!(
      filters.cloudProvider ||
      filters.accountName ||
      filters.region ||
      filters.frameworkName
    );
  }

  private saveFilters(filters: PostureFilters): void {
    localStorage.setItem(this.storageKey, JSON.stringify(filters));
    this.filtersSubject.next(filters);
  }

  private loadFiltersFromStorage(): PostureFilters {
    const storedFilters = localStorage.getItem(this.storageKey);

    if (!storedFilters) {
      return {};
    }

    return JSON.parse(storedFilters);
  }
}