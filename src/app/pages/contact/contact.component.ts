import { Component } from '@angular/core';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';

import { contacts } from 'src/app/shared/constants/contacts.constant';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  public faPaperPlane = faPaperPlane;
  public contacts = contacts;

  public openLink(link: string): void {
    window.open(link, '_blank');
  }
}
