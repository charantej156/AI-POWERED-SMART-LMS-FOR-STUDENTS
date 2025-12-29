import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CourseListComponent } from './courses/course-list/course-list.component';
import { CourseDetailComponent } from './courses/course-detail/course-detail.component';
import { AssessmentListComponent } from './assessments/assessment-list/assessment-list.component';
import { AssessmentDetailComponent } from './assessments/assessment-detail/assessment-detail.component';
import { CreateAssessmentComponent } from './assessments/create-assessment/create-assessment.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [authGuard]
    },
    {
        path: 'courses',
        component: CourseListComponent,
        canActivate: [authGuard]
    },
    {
        path: 'courses/:id',
        component: CourseDetailComponent,
        canActivate: [authGuard]
    },
    // Specific route for creating assessment MUST come before the generic :id route
    { path: 'assessments/create', component: CreateAssessmentComponent },
    {
        path: 'assessments',
        children: [
            { path: '', component: AssessmentListComponent },
            { path: ':id', component: AssessmentDetailComponent },
            {
                path: ':id/result',
                loadComponent: () => import('./assessments/assessment-result/assessment-result.component').then(m => m.AssessmentResultComponent)
            }
        ]
    },
    { path: '', redirectTo: '/login', pathMatch: 'full' }
];
