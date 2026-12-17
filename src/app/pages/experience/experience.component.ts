import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import * as moment from 'moment';
import {
  faBriefcase,
  faClock,
  faCodeCommit,
  faTimes,
  faUpRightFromSquare,
} from '@fortawesome/free-solid-svg-icons';
import { trigger, transition, style, animate } from '@angular/animations';

import { JOBS } from 'src/app/shared/constants/jobs.constant';
import { JobInterface } from './interface/job.interface';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-in', style({ opacity: 1 })),
      ]),
    ]),
  ],
})
export class ExperienceComponent implements OnInit, OnDestroy {
  public jobs = JOBS;
  public faCodeCommit = faCodeCommit;
  public faBriefcase = faBriefcase;
  public faClock = faClock;
  public faTimes = faTimes;
  public faUpRightFromSquare = faUpRightFromSquare;

  public selectedJob: JobInterface = this.jobs[0];
  public dialogJob: JobInterface | null = null;

  ngOnInit() {
    this.updateCurrentJobDuration();
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  selectJob(job: JobInterface) {
    this.selectedJob = job;
  }

  openDetails(job: JobInterface): void {
    this.dialogJob = job;
    document.body.style.overflow = 'hidden';
  }

  closeDetails(): void {
    this.dialogJob = null;
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.dialogJob) {
      this.closeDetails();
    }
  }

  updateCurrentJobDuration() {
    const currentJob = this.jobs[0];
    if (currentJob.endDate === 'Atualmente') {
      const startDate = moment(currentJob.startDate, 'MMMM YYYY');
      const currentDate = moment();
      const duration = moment.duration(currentDate.diff(startDate));

      const years = duration.years();
      const months = duration.months();

      if (months === 0 && years > 0) {
        currentJob.duration = `${years} ano${years > 1 ? 's' : ''}`;
      } else if (years > 0) {
        currentJob.duration = `${years} ano${
          years > 1 ? 's' : ''
        } e ${months} mês${months > 1 ? 'es' : ''}`;
      } else {
        currentJob.duration = `${months} mês${months > 1 ? 'es' : ''}`;
      }
    }
  }
}
