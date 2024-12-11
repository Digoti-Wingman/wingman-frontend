import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GlobalFunctions } from '../../../shared/GlobalFunctions';
import { GlobalService } from '../../../shared/services/global.service';

@Component({
  selector: 'app-add-edit-assumption',
  templateUrl: './add-edit-assumption.component.html',
  styleUrl: './add-edit-assumption.component.scss'
})
export class AddEditAssumptionComponent implements OnInit {

  inputForm!: FormGroup;
  selectedIndustry: string | null = null;
  showAddIndustryInput: boolean = false;
  newIndustry: string = '';


  uomOptions = ['Kilograms', 'Liters', 'Meters', 'Pieces'];
  products = ['CRM', 'HRMS', 'APP'];
  industries = ['Manufacturing', 'Telecommunication', 'Banking & Investment',`Healthcare`];
  geographies = ['USA', 'Europe', 'Asia'];

  constructor(private fb: FormBuilder,
              private readonly gs: GlobalService
  ) {}

  ngOnInit(): void {
    this.gs.breadcrumbs = [
      {
        title: 'Input Assumptions',
        routerLink: '/masters/input-assumptions',
      },
      {
        title: 'create',
        routerLink: '/masters/input-assumptions/add',
      },
    ];
    this.gs.g_options = [
     
    ];
    this.inputForm = this.fb.group({
      id: [{ value: undefined, disabled: true }, Validators.required],
      name: ['', Validators.required],
      value: ['', Validators.required],
      product: [null, Validators.required],
      industry: [null, Validators.required],
      geography: [null, Validators.required],
    });

    
  }

  onSubmit(): void {
    if (this.inputForm.valid) {
      console.log('Form Submitted', this.inputForm.value);
    } else {
      console.log('Form is invalid');
    }
  }

  toggleAddIndustryInput(): void {
    this.showAddIndustryInput = true;
  }
  onIndustryInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.newIndustry = input.value; // Update the newIndustry variable
  }

  addIndustry(): void {
    if (this.newIndustry.trim()) {
      this.industries.push(this.newIndustry.trim());
      this.newIndustry = '';
      this.showAddIndustryInput = false;
    }
  }

  cancelAddIndustry(): void {
    this.newIndustry = '';
    this.showAddIndustryInput = false;
  }

  handleDropdownOpen(isOpen: boolean): void {
    if (this.showAddIndustryInput) {
      // Prevent the dropdown from automatically closing when the input field is open
      this.showAddIndustryInput = false;
    }
  }

  ngOnDestroy(): void {
    this.gs.breadcrumbs = [];
    this.gs.g_options=[];
  
   }
}
