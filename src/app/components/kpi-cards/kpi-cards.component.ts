import { Component, Input } from '@angular/core';
import { PostureKpis } from '../../models/posture.models';

@Component({
  selector: 'app-kpi-cards',
  standalone: true,
  imports: [],
  templateUrl: './kpi-cards.component.html',
  styleUrl: './kpi-cards.component.scss'
})
export class KpiCardsComponent {
  @Input() kpis?: PostureKpis;
}