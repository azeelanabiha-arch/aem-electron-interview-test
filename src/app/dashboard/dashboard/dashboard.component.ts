import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChartConfiguration, ChartData } from 'chart.js';

import { AuthService } from '../../core/services/auth.service';
import {
  DashboardService,
  TableUser
} from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  users: TableUser[] = [];
  isLoading = true;
  errorMessage = '';
  isOfflineSession = false;

  donutChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: [
      {
        data: [],
        backgroundColor: ['#9e9e9e', '#b5b5b5', '#cccccc', '#dddddd']
      }
    ]
  };

  donutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Value',
        backgroundColor: '#9e9e9e'
      }
    ]
  };

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  constructor(
    private dashboardService: DashboardService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.isOfflineSession = this.authService.isOfflineSession();
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.dashboardService.getDashboard().subscribe({
      next: response => {
        this.users = response.tableUsers;

        this.donutChartData = {
          labels: response.chartDonut.map(item => item.name),
          datasets: [
            {
              data: response.chartDonut.map(item => item.value),
              backgroundColor: [
                '#9e9e9e',
                '#b5b5b5',
                '#cccccc',
                '#dddddd'
              ]
            }
          ]
        };

        this.barChartData = {
          labels: response.chartBar.map(item => item.name),
          datasets: [
            {
              data: response.chartBar.map(item => item.value),
              label: 'Value',
              backgroundColor: '#9e9e9e'
            }
          ]
        };

        this.isLoading = false;
      },
      error: error => {
        console.error('Dashboard error:', error);
        this.isLoading = false;

        if (error.status === 401 && !this.isOfflineSession) {
          this.authService.logout();
          this.router.navigate(['/sign-in']);
          return;
        }

        this.errorMessage = this.isOfflineSession
          ? 'You are signed in using locally stored credentials. Dashboard data requires an internet connection.'
          : 'Unable to load dashboard data.';
      }
    });
  }

  signOut(): void {
    this.authService.logout();
    this.router.navigate(['/sign-in']);
  }
}
