import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ChartItem {
  name: string;
  value: number;
}

export interface TableUser {
  firstName: string;
  lastName: string;
  username: string;
}

export interface DashboardResponse {
  success: boolean;
  chartDonut: ChartItem[];
  chartBar: ChartItem[];
  tableUsers: TableUser[];
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private readonly dashboardUrl =
    'http://test-demo.aemenersol.com/api/dashboard';

  constructor(private http: HttpClient) {}

  getDashboard(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(this.dashboardUrl);
  }
}