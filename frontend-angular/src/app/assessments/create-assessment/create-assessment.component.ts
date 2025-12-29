import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssessmentService } from '../../services/assessment.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-create-assessment',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './create-assessment.component.html',
    styleUrls: ['./create-assessment.component.scss']
})
export class CreateAssessmentComponent {
    selectedFile: File | null = null;
    isUploading = false;
    uploadError: string | null = null;
    uploadSuccess = false;

    // AI Generation
    activeTab: 'manual' | 'ai' = 'ai';
    aiFile: File | null = null;
    difficulty: string = 'Medium';
    isGenerating = false;
    aiError: string | null = null;
    aiSuccess = false;

    constructor(
        private assessmentService: AssessmentService,
        private router: Router
    ) { }

    onFileSelected(event: any) {
        // ... (existing manual upload logic) ...
        const file: File = event.target.files[0];
        if (file) {
            if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
                this.uploadError = 'Please upload a valid JSON file.';
                this.selectedFile = null;
                return;
            }
            this.selectedFile = file;
            this.uploadError = null;
        }
    }

    onAiFileSelected(event: any) {
        const file: File = event.target.files[0];
        if (file) {
            if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
                this.aiError = 'Please upload a valid PDF file.';
                this.aiFile = null;
                return;
            }
            this.aiFile = file;
            this.aiError = null;
        }
    }

    uploadAssessment() {
        // ... (existing manual upload) ...
        if (!this.selectedFile) return;

        this.isUploading = true;
        this.uploadError = null;

        this.assessmentService.uploadAssessment(this.selectedFile).subscribe({
            next: (response) => {
                this.isUploading = false;
                this.uploadSuccess = true;
                setTimeout(() => {
                    this.router.navigate(['/assessments']);
                }, 2000);
            },
            error: (error) => {
                console.error('Upload failed', error);
                this.isUploading = false;
                this.uploadError = 'Failed to upload assessment. Please check the file format and try again.';
            }
        });
    }

    generateQuiz() {
        if (!this.aiFile) return;

        this.isGenerating = true;
        this.aiError = null;

        this.assessmentService.generateFromPdf(this.aiFile, this.difficulty).subscribe({
            next: (response) => {
                this.isGenerating = false;
                this.aiSuccess = true;
                setTimeout(() => {
                    this.router.navigate(['/assessments']);
                }, 2000);
            },
            error: (error) => {
                console.error('Generation failed', error);
                this.isGenerating = false;
                this.aiError = 'Failed to generate quiz. Please try again.';
            }
        });
    }
}
