import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup
} from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-tagging-input-page',
  templateUrl: './tagging-input-page.component.html',
  styleUrls: ['./tagging-input-page.component.scss']
})
export class TaggingInputPageComponent implements OnInit {
  sampleForm!: FormGroup;

  modelSkills: string[] = [
    'HTML',
    'CSS'
  ];

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.sampleForm = this.formBuilder.group({
      firstName: ['Firdaus'],
      lastName: ['Faauzi'],
      email: ['firdaus.fauzi@aemenersol.com'],
      phone: ['123456789'],
      skills: [['skill 1', 'skill 2']]
    });
  }

  signOut(): void {
    this.authService.logout();
    this.router.navigate(['/sign-in']);
  }
}
