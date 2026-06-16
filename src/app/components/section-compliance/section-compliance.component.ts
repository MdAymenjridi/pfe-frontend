import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  SimpleChanges,
  ViewChild
} from '@angular/core';

import { Chart } from 'chart.js/auto';
import { SectionCompliance } from '../../models/posture.models';

@Component({
  selector: 'app-section-compliance',
  standalone: true,
  imports: [],
  templateUrl: './section-compliance.component.html',
  styleUrl: './section-compliance.component.scss'
})
export class SectionComplianceComponent implements AfterViewInit, OnChanges {
  @Input() sections: SectionCompliance[] = [];
  @ViewChild('sectionChart') sectionChart?: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  ngAfterViewInit(): void {
    this.renderChart();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['sections']) {
      this.renderChart();
    }
  }

  private renderChart(): void {
    if (!this.sectionChart || this.sections.length === 0) {
      return;
    }

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(this.sectionChart.nativeElement, {
      type: 'bar',
      data: {
        labels: this.sections.map(section => section.sectionName),
        datasets: [
          {
            label: 'Compliance posture',
            data: this.sections.map(section => section.compliancePosture),
            borderWidth: 1,
            borderRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            ticks: {
              color: '#b6c7da'
            },
            grid: {
              color: 'rgba(148, 163, 184, 0.12)'
            }
          },
          y: {
            min: 0,
            max: 100,
            ticks: {
              color: '#b6c7da'
            },
            grid: {
              color: 'rgba(148, 163, 184, 0.12)'
            }
          }
        }
      }
    });
  }
}