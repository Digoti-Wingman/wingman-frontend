import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
})
export class SettingsComponent {
  currentMode: string | undefined;

  // Financial Settings
  financialHorizon: any = undefined;
  benefitRange: number | undefined;
  implementationSpeed: number | undefined;
  capitalCost: number | undefined;

  // Collaborators
  collaborators: any[] = [
    {
      name: 'Vipul Singh',
      role: 'editor',
      is_deleted: false,
      email: 'singhvipul96@gmail.com',
    },
    {
      name: 'Shyam Kunal',
      role: 'viewer',
      is_deleted: false,
      email: 'singhvipul96@gmail.com',
    },
    {
      name: 'Dheeraj Kumar',
      role: 'editor',
      is_deleted: false,
      email: 'singhvipul96@gmail.com',
    },
  ];

  settings: any[] = [
    {
      icon: 'financial-settings.svg',
      title: 'Financial Settings',
      description:
        'Adjust financial parameters and settings for your documents.',
    },
    {
      icon: 'copy.svg',
      title: 'Create a Copy',
      description: 'Duplicate this document to create a new version.',
    },
    {
      icon: 'document-properties.svg',
      title: 'Document Properties',
      description:
        "View and update details related to the document's metadata.",
    },
    {
      icon: 'advance-settings.svg',
      title: 'Advanced Settings',
      description:
        'Access and modify advanced configurations for this document.',
    },
    {
      icon: 'collaborators.svg',
      title: 'Manage Collaborators',
      description: 'Add, edit, or remove collaborators and assign their roles.',
    },
    {
      icon: 'document-sharing.svg',
      title: 'Document Sharing',
      description: 'Set sharing options and permissions for this document.',
    },
    {
      icon: 'transfer.svg',
      title: 'Transfer Ownership',
      description: 'Transfer the ownership of this document to another user.',
    },
  ];
}
