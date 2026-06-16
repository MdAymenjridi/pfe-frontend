import { Component, Input } from '@angular/core';
import { AssetCompliance } from '../../models/posture.models';

@Component({
  selector: 'app-assets-table',
  standalone: true,
  imports: [],
  templateUrl: './assets-table.component.html',
  styleUrl: './assets-table.component.scss'
})
export class AssetsTableComponent {
  @Input() assets: AssetCompliance[] = [];
}