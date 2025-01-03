import {
  DeleteConfirmationComponent,
  valueDriverCategoryRoute
} from "./chunk-GWROIYBX.js";
import {
  NgZorroAntdModule,
  NzButtonComponent,
  NzCardComponent,
  NzCheckboxComponent,
  NzColDirective,
  NzCollapseComponent,
  NzCollapsePanelComponent,
  NzDropDownADirective,
  NzDropDownDirective,
  NzDropdownMenuComponent,
  NzFormControlComponent,
  NzFormItemComponent,
  NzFormLabelComponent,
  NzInputDirective,
  NzInputGroupComponent,
  NzInputGroupWhitSuffixOrPrefixDirective,
  NzMenuDirective,
  NzMenuItemComponent,
  NzModalComponent,
  NzModalContentDirective,
  NzModalService,
  NzOptionComponent,
  NzPaginationComponent,
  NzRowDirective,
  NzSelectComponent,
  NzSwitchComponent,
  NzTabComponent,
  NzTabSetComponent,
  NzTableCellDirective,
  NzTableComponent,
  NzTbodyComponent,
  NzTdAddOnComponent,
  NzThMeasureDirective,
  NzThSelectionComponent,
  NzTheadComponent,
  NzTrDirective,
  NzTransitionPatchDirective,
  NzWaveDirective,
  RoutePaths
} from "./chunk-KDZULCDE.js";
import "./chunk-XS6PHJBR.js";
import {
  GlobalService,
  HttpService,
  phonePattern,
  websitePattern
} from "./chunk-UWCDSP4M.js";
import {
  ActivatedRoute,
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NzIconDirective,
  NzMessageService,
  ReactiveFormsModule,
  Router,
  RouterLink,
  RouterModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-R5GALBJI.js";
import {
  CommonModule,
  DatePipe,
  NgForOf,
  NgIf,
  TitleCasePipe,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction3,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OXEMPSW3.js";
import "./chunk-4MWRP73S.js";

// src/app/clients/shared/ClientRoutePaths.ts
var ClientRoutePaths = class {
  addClient = "add-client";
  editClient = "edit-client";
  viewClient = "view-client";
};

// src/app/clients/shared/ClientApiPaths.ts
var clients = "clients";
var clientUser = "client-user-details";
var clientInputAssumptions = "client-input-assumptions";

// src/app/clients/client-list/client-list.component.ts
var _c0 = () => ({ x: "auto" });
var _c1 = (a0, a1, a2) => ["/", a0, a1, a2];
function ClientListComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 20);
  }
}
function ClientListComponent_tr_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "td")(14, "nz-switch", 21);
    \u0275\u0275listener("ngModelChange", function ClientListComponent_tr_34_Template_nz_switch_ngModelChange_14_listener($event) {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onStatusChange(data_r3, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "p");
    \u0275\u0275text(17);
    \u0275\u0275pipe(18, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td")(22, "span", 22)(23, "a", 23);
    \u0275\u0275element(24, "span", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "nz-dropdown-menu", null, 3)(27, "ul", 25)(28, "li", 26);
    \u0275\u0275text(29, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "li", 26);
    \u0275\u0275text(31, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "li", 27);
    \u0275\u0275listener("click", function ClientListComponent_tr_34_Template_li_click_32_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onClickDelete(data_r3));
    });
    \u0275\u0275text(33, "Delete");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_12_0;
    let tmp_13_0;
    let tmp_15_0;
    let tmp_16_0;
    const data_r3 = ctx.$implicit;
    const i_r5 = ctx.index;
    const menu_r6 = \u0275\u0275reference(26);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", i_r5 % 2 == 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (ctx_r3.pageIndex - 1) * ctx_r3.pageSize + i_r5 + 1, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_9_0 = data_r3 == null ? null : data_r3.company_id) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_10_0 = data_r3 == null ? null : data_r3.company_name) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_11_0 = data_r3 == null ? null : data_r3.contact_no) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_12_0 = data_r3 == null ? null : data_r3.email_id) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_13_0 = data_r3 == null ? null : data_r3.users_count) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(data_r3 == null ? null : data_r3.is_deleted));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_15_0 = \u0275\u0275pipeBind2(18, 14, data_r3 == null ? null : data_r3.created_at, "dd/MM/yyyy")) !== null && tmp_15_0 !== void 0 ? tmp_15_0 : "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_16_0 = data_r3 == null ? null : data_r3.created_by == null ? null : data_r3.created_by.username) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "-");
    \u0275\u0275advance(3);
    \u0275\u0275property("nzDropdownMenu", menu_r6);
    \u0275\u0275advance(5);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction3(17, _c1, ctx_r3.globalRoutePaths.clients, ctx_r3.routePaths.viewClient, data_r3 == null ? null : data_r3.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction3(21, _c1, ctx_r3.globalRoutePaths.clients, ctx_r3.routePaths.editClient, data_r3 == null ? null : data_r3.id));
  }
}
function ClientListComponent_ng_template_36_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r7 = \u0275\u0275nextContext().page;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r7);
  }
}
function ClientListComponent_ng_template_36_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275element(1, "span", 29);
    \u0275\u0275text(2, " Previous");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_ng_template_36_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275text(1, "Next ");
    \u0275\u0275element(2, "span", 30);
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_ng_template_36_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275text(1, "<<");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_ng_template_36_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275text(1, ">>");
    \u0275\u0275elementEnd();
  }
}
function ClientListComponent_ng_template_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ClientListComponent_ng_template_36_Case_0_Template, 2, 1, "a", 28)(1, ClientListComponent_ng_template_36_Case_1_Template, 3, 0, "a", 28)(2, ClientListComponent_ng_template_36_Case_2_Template, 3, 0, "a", 28)(3, ClientListComponent_ng_template_36_Case_3_Template, 2, 0, "a", 28)(4, ClientListComponent_ng_template_36_Case_4_Template, 2, 0, "a", 28);
  }
  if (rf & 2) {
    let tmp_6_0;
    const type_r8 = ctx.$implicit;
    \u0275\u0275conditional((tmp_6_0 = type_r8) === "page" ? 0 : tmp_6_0 === "prev" ? 1 : tmp_6_0 === "next" ? 2 : tmp_6_0 === "prev_5" ? 3 : tmp_6_0 === "next_5" ? 4 : -1);
  }
}
var ClientListComponent = class _ClientListComponent {
  gs = inject(GlobalService);
  http = inject(HttpService);
  modal = inject(NzModalService);
  message = inject(NzMessageService);
  routePaths = new ClientRoutePaths();
  globalRoutePaths = new RoutePaths();
  pageIndex = 1;
  pageSize = 10;
  totalCount = 0;
  isLoading = false;
  clients = [];
  displayedClients = [];
  filterSearch = "";
  filterStatus;
  constructor() {
  }
  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: "Clients",
        routerLink: this.globalRoutePaths.clients
      }
    ];
    this.gs.g_options = [
      {
        type: "link",
        title: "Import/Export",
        icon: "upload",
        function: () => null,
        routerLink: this.routePaths.addClient
      },
      {
        type: "button",
        title: "+ Add New Client ",
        routerLink: this.globalRoutePaths.clients + "/" + this.routePaths.addClient
      }
    ];
    this.getClients();
  }
  getClients() {
    this.isLoading = true;
    this.http.getApi(`${clients}/`).subscribe({
      next: (data) => {
        this.clients = data;
        this.isLoading = false;
        this.onFilter();
      },
      error: (error) => {
        this.isLoading = false;
      }
    });
  }
  onStatusChange(client, status) {
    this.http.postApi(`${clients}/${client?.id}/${status ? "active" : "inactive"}/`, {}).subscribe({
      next: (res) => {
        this.message.success("Status updated");
        this.getClients();
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onFilterSearch() {
    this.onFilter();
  }
  onFilter() {
    let filterClients = this.clients;
    if (this.filterStatus) {
      filterClients = filterClients.filter((industry) => industry.is_deleted === (this.filterStatus !== "active"));
    }
    if (this.filterSearch) {
      filterClients = filterClients.filter((client) => client.company_name.toLowerCase().includes(this.filterSearch.toLowerCase()));
    }
    this.totalCount = filterClients.length;
    this.displayedClients = filterClients.slice((this.pageIndex - 1) * this.pageSize, this.pageIndex * this.pageSize);
  }
  onClickDelete(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "Client",
        onConfirm: () => this.onDelete(data),
        onCancel: () => modal.destroy()
      },
      nzClosable: true,
      nzCentered: true,
      nzClassName: "",
      nzTitle: "Confirmation",
      nzWidth: 450,
      nzMaskClosable: true
    });
  }
  onDelete(data) {
    this.http.deleteApi(`${clients}/${data.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully");
        this.getClients();
        this.modal.closeAll();
      },
      error: (error) => {
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  static \u0275fac = function ClientListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ClientListComponent, selectors: [["app-client-list"]], decls: 38, vars: 20, consts: [["suffixIconSearch", ""], ["clientsTable", ""], ["renderItemTemplate", ""], ["menu", "nzDropdownMenu"], ["nzBorderless", "", "nzHoverable", ""], [1, "row", "align-items-center", "mb-3"], [1, "col-md-4"], [1, "filter-input-group", 3, "nzPrefix"], ["type", "text", "nz-input", "", "placeholder", "Search by Industry", 3, "ngModelChange", "ngModel"], [1, "col-md-3"], ["nzPlaceHolder", "Filter by Status", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "ngModel"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "table-container"], [3, "nzData", "nzFrontPagination", "nzPageIndex", "nzPageSize", "nzTotal", "nzShowSizeChanger", "nzLoading", "nzShowPagination", "nzScroll"], ["nzWidth", "92px"], ["nzWidth", "160px"], ["nzWidth", "240px"], [3, "colored-tr", 4, "ngFor", "ngForOf"], [3, "nzPageIndex", "nzPageSize", "nzTotal", "nzItemRender"], ["nz-icon", "", "nzType", "search"], [3, "ngModelChange", "ngModel"], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", "", 3, "routerLink"], ["nz-menu-item", "", 3, "click"], [1, "font-12", "font-400"], ["nz-icon", "", "nzType", "left", 1, "font-14"], ["nz-icon", "", "nzType", "right", 1, "font-14"]], template: function ClientListComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 4)(1, "div", 5)(2, "div", 6)(3, "nz-input-group", 7)(4, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function ClientListComponent_Template_input_ngModelChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function ClientListComponent_Template_input_ngModelChange_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilterSearch());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, ClientListComponent_ng_template_5_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 9)(8, "nz-select", 10);
      \u0275\u0275twoWayListener("ngModelChange", function ClientListComponent_Template_nz_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function ClientListComponent_Template_nz_select_ngModelChange_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275element(9, "nz-option", 11)(10, "nz-option", 12);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 13)(12, "nz-table", 14, 1)(14, "thead")(15, "tr")(16, "th", 15);
      \u0275\u0275text(17, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th", 16);
      \u0275\u0275text(19, "Company ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th", 17);
      \u0275\u0275text(21, "Company Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th", 16);
      \u0275\u0275text(23, "Contact No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, "Email ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "th");
      \u0275\u0275text(27, "Users");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "th");
      \u0275\u0275text(29, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "th", 16);
      \u0275\u0275text(31, "Created At/By");
      \u0275\u0275elementEnd();
      \u0275\u0275element(32, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "tbody");
      \u0275\u0275template(34, ClientListComponent_tr_34_Template, 34, 25, "tr", 18);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(35, "nz-pagination", 19);
      \u0275\u0275template(36, ClientListComponent_ng_template_36_Template, 5, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const suffixIconSearch_r9 = \u0275\u0275reference(6);
      const clientsTable_r10 = \u0275\u0275reference(13);
      const renderItemTemplate_r11 = \u0275\u0275reference(37);
      \u0275\u0275advance(3);
      \u0275\u0275property("nzPrefix", suffixIconSearch_r9);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "active");
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "inactive");
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.displayedClients)("nzFrontPagination", false)("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzShowSizeChanger", false)("nzLoading", ctx.isLoading)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(19, _c0));
      \u0275\u0275advance(22);
      \u0275\u0275property("ngForOf", clientsTable_r10.data);
      \u0275\u0275advance();
      \u0275\u0275property("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzItemRender", renderItemTemplate_r11);
    }
  }, dependencies: [NgForOf, RouterLink, NzTransitionPatchDirective, NzCardComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, NzPaginationComponent, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, DefaultValueAccessor, NgControlStatus, NgModel, DatePipe] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ClientListComponent, { className: "ClientListComponent", filePath: "src\\app\\clients\\client-list\\client-list.component.ts", lineNumber: 16 });
})();

// src/app/clients/add-edit-client/add-edit-client.component.ts
var _c02 = () => ({ x: "auto" });
function AddEditClientComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 108);
    \u0275\u0275text(1);
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", "General Information", " ");
  }
}
function AddEditClientComponent_ng_template_19_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Name is required. ");
  }
}
function AddEditClientComponent_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_19_Conditional_0_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r2 = ctx.$implicit;
    \u0275\u0275conditional(control_r2.hasError("required") ? 0 : -1);
  }
}
function AddEditClientComponent_ng_template_29_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Contact No. is required. ");
  }
}
function AddEditClientComponent_ng_template_29_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Please enter valid contact no. ");
  }
}
function AddEditClientComponent_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_29_Conditional_0_Template, 1, 0)(1, AddEditClientComponent_ng_template_29_Conditional_1_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r3 = ctx.$implicit;
    \u0275\u0275conditional(control_r3.hasError("required") ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(control_r3.hasError("pattern") ? 1 : -1);
  }
}
function AddEditClientComponent_ng_template_37_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Email is required. ");
  }
}
function AddEditClientComponent_ng_template_37_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Enter valid email. ");
  }
}
function AddEditClientComponent_ng_template_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_37_Conditional_0_Template, 1, 0)(1, AddEditClientComponent_ng_template_37_Conditional_1_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r4 = ctx.$implicit;
    \u0275\u0275conditional(control_r4.hasError("required") ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(control_r4.hasError("email") ? 1 : -1);
  }
}
function AddEditClientComponent_ng_template_45_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Website is required. ");
  }
}
function AddEditClientComponent_ng_template_45_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Please enter valid website link. ");
  }
}
function AddEditClientComponent_ng_template_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_45_Conditional_0_Template, 1, 0)(1, AddEditClientComponent_ng_template_45_Conditional_1_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r5 = ctx.$implicit;
    \u0275\u0275conditional(control_r5.hasError("required") ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(control_r5.hasError("pattern") ? 1 : -1);
  }
}
function AddEditClientComponent_ng_template_59_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Company Size is required. ");
  }
}
function AddEditClientComponent_ng_template_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_59_Conditional_0_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r6 = ctx.$implicit;
    \u0275\u0275conditional(control_r6.hasError("required") ? 0 : -1);
  }
}
function AddEditClientComponent_ng_template_67_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Address is required. ");
  }
}
function AddEditClientComponent_ng_template_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_67_Conditional_0_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r7 = ctx.$implicit;
    \u0275\u0275conditional(control_r7.hasError("required") ? 0 : -1);
  }
}
function AddEditClientComponent_ng_template_75_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Country is required. ");
  }
}
function AddEditClientComponent_ng_template_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_75_Conditional_0_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r8 = ctx.$implicit;
    \u0275\u0275conditional(control_r8.hasError("required") ? 0 : -1);
  }
}
function AddEditClientComponent_For_90_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 51);
  }
  if (rf & 2) {
    const product_r9 = ctx.$implicit;
    \u0275\u0275property("nzLabel", product_r9 == null ? null : product_r9.name)("nzValue", product_r9 == null ? null : product_r9.id);
  }
}
function AddEditClientComponent_ng_template_91_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Product is required. ");
  }
}
function AddEditClientComponent_ng_template_91_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_template_91_Conditional_0_Template, 1, 0);
  }
  if (rf & 2) {
    const control_r10 = ctx.$implicit;
    \u0275\u0275conditional(control_r10.hasError("required") ? 0 : -1);
  }
}
function AddEditClientComponent_ng_template_99_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 109);
    \u0275\u0275element(2, "path", 110);
    \u0275\u0275elementEnd()();
    \u0275\u0275text(3);
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", "User Details", " ");
  }
}
function AddEditClientComponent_For_135_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 104);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 104);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 104);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td", 104)(12, "nz-switch", 111);
    \u0275\u0275listener("ngModelChange", function AddEditClientComponent_For_135_Template_nz_switch_ngModelChange_12_listener($event) {
      const data_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r12 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r12.onUserStatusChange(data_r12, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td", 104)(14, "span", 112);
    \u0275\u0275listener("click", function AddEditClientComponent_For_135_Template_span_click_14_listener() {
      const data_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r12 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r12.onOpenAddEditUserModal(data_r12));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(15, "svg", 113);
    \u0275\u0275element(16, "path", 114)(17, "path", 115);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(18, "span", 116);
    \u0275\u0275listener("click", function AddEditClientComponent_For_135_Template_span_click_18_listener() {
      const data_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r12 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r12.onClickDeleteUser(data_r12));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(19, "svg", 117);
    \u0275\u0275element(20, "path", 118)(21, "path", 119)(22, "path", 120)(23, "path", 121)(24, "path", 122);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_31_0;
    let tmp_32_0;
    let tmp_33_0;
    const data_r12 = ctx.$implicit;
    const \u0275$index_254_r14 = ctx.$index;
    const ctx_r12 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", \u0275$index_254_r14 % 2 !== 0)("last-tr", \u0275$index_254_r14 === ctx_r12.usersList.length - 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_254_r14 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", data_r12 == null ? null : data_r12.client_username, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_31_0 = data_r12 == null ? null : data_r12.client_user_role) !== null && tmp_31_0 !== void 0 ? tmp_31_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_32_0 = data_r12 == null ? null : data_r12.client_email_id) !== null && tmp_32_0 !== void 0 ? tmp_32_0 : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_33_0 = data_r12 == null ? null : data_r12.client_mobile_no) !== null && tmp_33_0 !== void 0 ? tmp_33_0 : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(data_r12 == null ? null : data_r12.is_deleted));
  }
}
function AddEditClientComponent_ng_template_140_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 109);
    \u0275\u0275element(2, "path", 123);
    \u0275\u0275elementEnd()();
    \u0275\u0275text(3);
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", "Assumptions", " ");
  }
}
function AddEditClientComponent_For_146_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 82);
    \u0275\u0275listener("click", function AddEditClientComponent_For_146_Template_button_click_0_listener() {
      const \u0275$index_321_r16 = \u0275\u0275restoreView(_r15).$index;
      const ctx_r12 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r12.assumptionTabIndex = \u0275$index_321_r16);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r17 = ctx.$implicit;
    const \u0275$index_321_r16 = ctx.$index;
    const ctx_r12 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", ctx_r12.assumptionTabIndex === \u0275$index_321_r16);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", data_r17 == null ? null : data_r17.product == null ? null : data_r17.product.name, " ");
  }
}
function AddEditClientComponent_For_149_Conditional_0_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 51);
  }
  if (rf & 2) {
    const industry_r19 = ctx.$implicit;
    \u0275\u0275property("nzLabel", industry_r19 == null ? null : industry_r19.name)("nzValue", industry_r19 == null ? null : industry_r19.id);
  }
}
function AddEditClientComponent_For_149_Conditional_0_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 130);
    \u0275\u0275listener("nzCheckedChange", function AddEditClientComponent_For_149_Conditional_0_For_28_Template_td_nzCheckedChange_1_listener($event) {
      const item_r22 = \u0275\u0275restoreView(_r21).$implicit;
      const \u0275$index_327_r20 = \u0275\u0275nextContext(2).$index;
      const ctx_r12 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r12.onItemChecked(\u0275$index_327_r20, item_r22.id, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "td");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "titlecase");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_47_0;
    let tmp_48_0;
    let tmp_49_0;
    const item_r22 = ctx.$implicit;
    const \u0275$index_374_r23 = ctx.$index;
    const \u0275$index_327_r20 = \u0275\u0275nextContext(2).$index;
    const ctx_r12 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", \u0275$index_374_r23 % 2 != 0);
    \u0275\u0275advance();
    \u0275\u0275property("nzChecked", ctx_r12.setOfCheckedId[\u0275$index_327_r20].has(item_r22.id))("nzLabel", item_r22.name)("nzDisabled", ctx_r12.isView);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", \u0275$index_374_r23 + 1, ".");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((item_r22 == null ? null : item_r22.industryNames == null ? null : item_r22.industryNames.length) > 0 ? item_r22 == null ? null : item_r22.industryNames == null ? null : item_r22.industryNames.join(", ") : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((item_r22 == null ? null : item_r22.geographyNames == null ? null : item_r22.geographyNames.length) > 0 ? item_r22 == null ? null : item_r22.geographyNames == null ? null : item_r22.geographyNames.join(", ") : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_47_0 = item_r22 == null ? null : item_r22.name) !== null && tmp_47_0 !== void 0 ? tmp_47_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_48_0 = item_r22 == null ? null : item_r22.value) !== null && tmp_48_0 !== void 0 ? tmp_48_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_49_0 = \u0275\u0275pipeBind1(14, 11, item_r22 == null ? null : item_r22.uom == null ? null : item_r22.uom.name)) !== null && tmp_49_0 !== void 0 ? tmp_49_0 : "-");
  }
}
function AddEditClientComponent_For_149_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 84)(2, "nz-input-group", 124)(3, "input", 125);
    \u0275\u0275twoWayListener("ngModelChange", function AddEditClientComponent_For_149_Conditional_0_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r12 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r12.filterAssumptionSearch, $event) || (ctx_r12.filterAssumptionSearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function AddEditClientComponent_For_149_Conditional_0_Template_input_ngModelChange_3_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r12 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r12.filterAssumptions());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(4, "div", 84)(5, "nz-select", 126);
    \u0275\u0275twoWayListener("ngModelChange", function AddEditClientComponent_For_149_Conditional_0_Template_nz_select_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r18);
      const ctx_r12 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r12.filterAssumptionIndustry, $event) || (ctx_r12.filterAssumptionIndustry = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("ngModelChange", function AddEditClientComponent_For_149_Conditional_0_Template_nz_select_ngModelChange_5_listener() {
      \u0275\u0275restoreView(_r18);
      const ctx_r12 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r12.filterAssumptions());
    });
    \u0275\u0275repeaterCreate(6, AddEditClientComponent_For_149_Conditional_0_For_7_Template, 1, 2, "nz-option", 51, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(8, "div", 127);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "nz-table", 128, 16)(11, "thead")(12, "tr")(13, "th", 129);
    \u0275\u0275listener("nzCheckedChange", function AddEditClientComponent_For_149_Conditional_0_Template_th_nzCheckedChange_13_listener($event) {
      \u0275\u0275restoreView(_r18);
      const \u0275$index_327_r20 = \u0275\u0275nextContext().$index;
      const ctx_r12 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r12.onAllAssumptionChecked(\u0275$index_327_r20, $event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "th");
    \u0275\u0275text(15, "Sr. No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "th");
    \u0275\u0275text(17, "Industry");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "th");
    \u0275\u0275text(19, "Geography");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "th");
    \u0275\u0275text(21, "Assumptions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "th");
    \u0275\u0275text(23, "Value");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "th");
    \u0275\u0275text(25, "Unit");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "tbody");
    \u0275\u0275repeaterCreate(27, AddEditClientComponent_For_149_Conditional_0_For_28_Template, 15, 13, "tr", 105, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r23 = \u0275\u0275nextContext();
    const data_r25 = ctx_r23.$implicit;
    const \u0275$index_327_r20 = ctx_r23.$index;
    const ctx_r12 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r12.filterAssumptionSearch);
    \u0275\u0275advance(2);
    \u0275\u0275property("nzMaxTagCount", 1);
    \u0275\u0275twoWayProperty("ngModel", ctx_r12.filterAssumptionIndustry);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r12.gs.industryList);
    \u0275\u0275advance(3);
    \u0275\u0275property("nzData", ctx_r12.displayAssumptionData[\u0275$index_327_r20] == null ? null : ctx_r12.displayAssumptionData[\u0275$index_327_r20].input_assumptions)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(9, _c02));
    \u0275\u0275advance(4);
    \u0275\u0275property("nzChecked", data_r25.checked)("nzIndeterminate", data_r25.indeterminate)("nzDisabled", ctx_r12.isView);
    \u0275\u0275advance(14);
    \u0275\u0275repeater(ctx_r12.displayAssumptionData[\u0275$index_327_r20] == null ? null : ctx_r12.displayAssumptionData[\u0275$index_327_r20].input_assumptions);
  }
}
function AddEditClientComponent_For_149_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_For_149_Conditional_0_Template, 29, 10);
  }
  if (rf & 2) {
    const \u0275$index_327_r20 = ctx.$index;
    const ctx_r12 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r12.assumptionTabIndex === \u0275$index_327_r20 ? 0 : -1);
  }
}
function AddEditClientComponent_ng_template_154_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 109)(2, "g", 131);
    \u0275\u0275element(3, "path", 132);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "defs")(5, "clipPath", 133);
    \u0275\u0275element(6, "rect", 134);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275text(7);
  }
  if (rf & 2) {
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", "Value Drivers", " ");
  }
}
function AddEditClientComponent_Conditional_170_For_17_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 144);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("nzChecked", data_r26 == null ? null : data_r26.checked);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", data_r26 == null ? null : data_r26.name, " ");
  }
}
function AddEditClientComponent_Conditional_170_For_17_For_20_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 146);
    \u0275\u0275text(1, " View ");
    \u0275\u0275elementEnd();
  }
}
function AddEditClientComponent_Conditional_170_For_17_For_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 147);
    \u0275\u0275text(1, " Toggle for View ");
    \u0275\u0275elementEnd();
  }
}
function AddEditClientComponent_Conditional_170_For_17_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 104);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 104);
    \u0275\u0275element(6, "nz-switch", 145);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 104);
    \u0275\u0275template(8, AddEditClientComponent_Conditional_170_For_17_For_20_Conditional_8_Template, 2, 0, "span", 146)(9, AddEditClientComponent_Conditional_170_For_17_For_20_Conditional_9_Template, 2, 0, "span", 147);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_44_0;
    const item_r27 = ctx.$implicit;
    const \u0275$index_506_r28 = ctx.$index;
    const data_r26 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("colored-tr", \u0275$index_506_r28 % 2 != 0)("last-tr", \u0275$index_506_r28 === (data_r26 == null ? null : data_r26.components == null ? null : data_r26.components.length) - 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_506_r28 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_44_0 = item_r27 == null ? null : item_r27.name) !== null && tmp_44_0 !== void 0 ? tmp_44_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(item_r27 == null ? null : item_r27.is_deleted));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!(item_r27 == null ? null : item_r27.is_deleted) ? 8 : 9);
  }
}
function AddEditClientComponent_Conditional_170_For_17_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "hr", 143);
  }
}
function AddEditClientComponent_Conditional_170_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_Conditional_170_For_17_ng_template_0_Template, 2, 2, "ng-template", null, 17, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(2, "nz-collapse-panel", 139)(3, "div", 140)(4, "div", 58)(5, "div", 84);
    \u0275\u0275element(6, "input", 141);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "nz-table", 142, 18)(9, "thead")(10, "tr")(11, "th", 104);
    \u0275\u0275text(12, "Sr. No.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Value Drivers Components");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th", 104);
    \u0275\u0275text(16, "Select");
    \u0275\u0275elementEnd();
    \u0275\u0275element(17, "th", 104);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "tbody");
    \u0275\u0275repeaterCreate(19, AddEditClientComponent_Conditional_170_For_17_For_20_Template, 10, 8, "tr", 74, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, AddEditClientComponent_Conditional_170_For_17_Conditional_21_Template, 1, 0, "hr", 143);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const data_r26 = ctx.$implicit;
    const \u0275$index_471_r29 = ctx.$index;
    const collapseHeader_r30 = \u0275\u0275reference(1);
    const valueDriverComponentTable_r31 = \u0275\u0275reference(8);
    const ctx_r12 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("nzHeader", collapseHeader_r30)("nzActive", true)("nzDisabled", data_r26.disabled);
    \u0275\u0275advance(5);
    \u0275\u0275property("nzData", data_r26 == null ? null : data_r26.components)("nzShowPagination", false);
    \u0275\u0275advance(12);
    \u0275\u0275repeater(valueDriverComponentTable_r31.data);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r12.valueDrivers.length - 1 !== \u0275$index_471_r29 ? 21 : -1);
  }
}
function AddEditClientComponent_Conditional_170_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 135)(2, "p", 136);
    \u0275\u0275text(3, " Industry ");
    \u0275\u0275elementStart(4, "span", 31);
    \u0275\u0275text(5, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 137);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 135)(9, "p", 136);
    \u0275\u0275text(10, " Geography ");
    \u0275\u0275elementStart(11, "span", 31);
    \u0275\u0275text(12, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 137);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "nz-collapse", 138);
    \u0275\u0275repeaterCreate(16, AddEditClientComponent_Conditional_170_For_17_Template, 22, 6, null, null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r12 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate("Fintech");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate("Pune");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r12.valueDrivers);
  }
}
function AddEditClientComponent_ng_template_172_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 89);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 148);
    \u0275\u0275element(2, "path", 149);
    \u0275\u0275elementEnd()();
    \u0275\u0275text(3);
  }
  if (rf & 2) {
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", "Documents", " ");
  }
}
function AddEditClientComponent_For_213_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 150);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 151);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td", 104);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 104)(13, "span", 152)(14, "a", 153);
    \u0275\u0275element(15, "span", 154);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "nz-dropdown-menu", null, 19)(18, "ul", 155)(19, "li", 156);
    \u0275\u0275text(20, "View");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_30_0;
    let tmp_31_0;
    let tmp_32_0;
    let tmp_33_0;
    const data_r32 = ctx.$implicit;
    const \u0275$index_611_r33 = ctx.$index;
    const menu_r34 = \u0275\u0275reference(17);
    \u0275\u0275classProp("colored-tr", \u0275$index_611_r33 % 2 === 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_611_r33 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_30_0 = data_r32 == null ? null : data_r32.name) !== null && tmp_30_0 !== void 0 ? tmp_30_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_31_0 = data_r32 == null ? null : data_r32.products == null ? null : data_r32.products.length) !== null && tmp_31_0 !== void 0 ? tmp_31_0 : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_32_0 = data_r32 == null ? null : data_r32.collaborators == null ? null : data_r32.collaborators.length) !== null && tmp_32_0 !== void 0 ? tmp_32_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_33_0 = \u0275\u0275pipeBind2(11, 8, data_r32 == null ? null : data_r32.created_at, "dd/MM/yyyy")) !== null && tmp_33_0 !== void 0 ? tmp_33_0 : "-", " ");
    \u0275\u0275advance(4);
    \u0275\u0275property("nzDropdownMenu", menu_r34);
  }
}
function AddEditClientComponent_ng_container_216_ng_template_11_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Name is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditClientComponent_ng_container_216_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_container_216_ng_template_11_ng_container_0_Template, 2, 0, "ng-container", 162);
  }
  if (rf & 2) {
    const control_r36 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r36 == null ? null : control_r36.hasError("required"));
  }
}
function AddEditClientComponent_ng_container_216_ng_template_21_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Role is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditClientComponent_ng_container_216_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_container_216_ng_template_21_ng_container_0_Template, 2, 0, "ng-container", 162);
  }
  if (rf & 2) {
    const control_r37 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r37 == null ? null : control_r37.hasError("required"));
  }
}
function AddEditClientComponent_ng_container_216_ng_template_29_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Mobile No. is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditClientComponent_ng_container_216_ng_template_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_container_216_ng_template_29_ng_container_0_Template, 2, 0, "ng-container", 162);
  }
  if (rf & 2) {
    const control_r38 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r38 == null ? null : control_r38.hasError("required"));
  }
}
function AddEditClientComponent_ng_container_216_ng_template_39_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Email is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditClientComponent_ng_container_216_ng_template_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditClientComponent_ng_container_216_ng_template_39_ng_container_0_Template, 2, 0, "ng-container", 162);
  }
  if (rf & 2) {
    const control_r39 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r39 == null ? null : control_r39.hasError("required"));
  }
}
function AddEditClientComponent_ng_container_216_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 27);
    \u0275\u0275listener("ngSubmit", function AddEditClientComponent_ng_container_216_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r35);
      const ctx_r12 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r12.onSubmitUserForm());
    });
    \u0275\u0275elementStart(2, "div", 58)(3, "div", 47)(4, "nz-form-label", 30);
    \u0275\u0275text(5, " User Name");
    \u0275\u0275elementStart(6, "span", 31);
    \u0275\u0275text(7, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "nz-form-item")(9, "nz-form-control", 32);
    \u0275\u0275element(10, "input", 33);
    \u0275\u0275template(11, AddEditClientComponent_ng_container_216_ng_template_11_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(13, "div", 47)(14, "nz-form-label", 30);
    \u0275\u0275text(15, " Role");
    \u0275\u0275elementStart(16, "span", 31);
    \u0275\u0275text(17, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "nz-form-item")(19, "nz-form-control", 32);
    \u0275\u0275element(20, "input", 157);
    \u0275\u0275template(21, AddEditClientComponent_ng_container_216_ng_template_21_Template, 1, 1, "ng-template", null, 20, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 47)(24, "nz-form-label", 30);
    \u0275\u0275text(25, " Mobile No. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "nz-form-item")(27, "nz-form-control", 32);
    \u0275\u0275element(28, "input", 158);
    \u0275\u0275template(29, AddEditClientComponent_ng_container_216_ng_template_29_Template, 1, 1, "ng-template", null, 21, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(31, "div", 47)(32, "nz-form-label", 30);
    \u0275\u0275text(33, " Email ID");
    \u0275\u0275elementStart(34, "span", 31);
    \u0275\u0275text(35, "*");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "nz-form-item")(37, "nz-form-control", 32);
    \u0275\u0275element(38, "input", 159);
    \u0275\u0275template(39, AddEditClientComponent_ng_container_216_ng_template_39_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(41, "div", 160)(42, "button", 161);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const nameError_r40 = \u0275\u0275reference(12);
    const roleError_r41 = \u0275\u0275reference(22);
    const mobileNoError_r42 = \u0275\u0275reference(30);
    const emailError_r43 = \u0275\u0275reference(40);
    const ctx_r12 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r12.addEditUserForm);
    \u0275\u0275advance(8);
    \u0275\u0275property("nzErrorTip", nameError_r40);
    \u0275\u0275advance(10);
    \u0275\u0275property("nzErrorTip", roleError_r41);
    \u0275\u0275advance(8);
    \u0275\u0275property("nzErrorTip", mobileNoError_r42);
    \u0275\u0275advance(10);
    \u0275\u0275property("nzErrorTip", emailError_r43);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r12.isEditUser ? "Save" : "Add", " User ");
  }
}
var AddEditClientComponent = class _AddEditClientComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  fb = inject(FormBuilder);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  gs = inject(GlobalService);
  http = inject(HttpService);
  clientRoutes = new ClientRoutePaths();
  globalRoutes = new RoutePaths();
  isEdit = false;
  isView = false;
  editViewId;
  tabIndex = 0;
  usersList = [
    {
      user_name: "User 1",
      user_role: "Admin",
      email: "user1@example.com",
      contact_no: "8999889999",
      is_deleted: false
    }
  ];
  isAddEditUserModalVisible = false;
  generalInformationForm;
  addEditUserForm;
  ngOnInit() {
    this.createForms();
    this.gs.getIndustryList();
    this.gs.getProductList();
    this.gs.breadcrumbs = [
      {
        title: "Clients",
        routerLink: this.globalRoutes.clients
      }
    ];
    this.gs.g_options = [];
    if (this.router.url?.includes(this.clientRoutes.editClient) || this.router.url?.includes(this.clientRoutes.viewClient)) {
      this.gs.breadcrumbs.push({
        title: "-"
      });
      this.route.params.subscribe((route) => {
        const id = +route["id"];
        if (isNaN(id)) {
          this.router.navigateByUrl(`/${this.globalRoutes.clients}`);
          this.message.error("Invalid id");
          return;
        }
        if (this.router.url?.includes(this.clientRoutes.editClient)) {
          this.isEdit = true;
          this.gs.breadcrumbs.push({
            title: "Edit"
          });
        } else {
          this.isView = true;
          this.gs.breadcrumbs.push({
            title: "View"
          });
          this.disableForms();
        }
        this.editViewId = id;
        this.getClientDetails();
        this.getClientUsers();
        this.getClientInputAssumptions();
      });
    } else {
      this.gs.breadcrumbs.push({
        title: "Add New Client"
      });
    }
    this.route.queryParams.subscribe((params) => {
      const tabIndex = params["tab"] || 0;
      this.tabIndex = tabIndex !== -1 ? tabIndex : 0;
    });
  }
  createForms() {
    this.createGeneralForm();
  }
  disableForms() {
    this.generalInformationForm.disable();
  }
  createGeneralForm(data) {
    this.generalInformationForm = this.fb.group({
      name: [void 0, [Validators.required]],
      contactNo: [
        void 0,
        [Validators.required, Validators.pattern(phonePattern)]
      ],
      email: [void 0, [Validators.email]],
      website: [void 0, [Validators.pattern(websitePattern)]],
      companySize: [void 0, []],
      address: [void 0, []],
      country: [void 0, []],
      product: [void 0, [Validators.required]]
    });
  }
  getClientDetails() {
    this.http.getApi(`${clients}/${this.editViewId}`).subscribe({
      next: (res) => {
        this.generalInformationForm.patchValue({
          name: res?.company_name,
          contactNo: res?.contact_no,
          email: res?.email_id,
          website: res?.website_link,
          companySize: res?.company_size,
          address: res?.address,
          country: res?.country,
          product: res?.product?.map((product) => product.id)
        });
        this.gs.breadcrumbs[1].title = res?.company_name;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong.");
      }
    });
  }
  onSubmitGeneralForm() {
    if (this.generalInformationForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.generalInformationForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const formValue = this.generalInformationForm.value;
    const data = {
      company_name: formValue.name,
      contact_no: formValue.contactNo,
      email_id: formValue.email,
      website_link: formValue.website,
      company_size: formValue.companySize,
      address: formValue.address,
      country: formValue.country,
      product: formValue.product
    };
    if (this.isEdit) {
      this.http.putApi(`${clients}/${this.editViewId}/update/`, data).subscribe({
        next: (res) => {
          this.message.success("Saved successfully");
          this.tabIndex += 1;
        },
        error: (err) => {
          console.log(err);
          this.message.error(err?.error?.message ?? "Something went wrong.");
        }
      });
    } else {
      this.http.postApi(`${clients}/`, data).subscribe({
        next: (res) => {
          this.message.success("Client created successfully");
          this.router.navigate([
            "/",
            this.globalRoutes.clients,
            this.clientRoutes.editClient,
            res?.id
          ], { queryParams: { tab: 0 } });
        },
        error: (err) => {
          console.log(err);
          this.message.error(err?.error?.message ?? "Something went wrong.");
        }
      });
    }
  }
  getClientUsers() {
    this.http.getApi(`${clientUser}/list/`).subscribe({
      next: (res) => {
        this.usersList = res;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong");
      }
    });
  }
  currentUser;
  isEditUser = false;
  onOpenAddEditUserModal(data) {
    this.currentUser = data ? data : null;
    this.isEditUser = !!data;
    this.addEditUserForm = this.fb.group({
      name: [data?.client_username ?? void 0, [Validators.required]],
      role: [data?.client_user_role ?? void 0, [Validators.required]],
      mobileNo: [
        data?.client_mobile_no ?? void 0,
        [Validators.pattern(phonePattern)]
      ],
      email: [
        data?.client_email_id ?? void 0,
        [Validators.required, Validators.email]
      ]
    });
    this.isAddEditUserModalVisible = true;
  }
  onUserStatusChange(user, status) {
    this.http.postApi(`${clientUser}/${user?.id}/${status ? "active" : "inactive"}/`, {}).subscribe({
      next: (res) => {
        this.message.success("Status updated");
        this.getClientUsers();
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onSubmitUserForm() {
    if (this.addEditUserForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditUserForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const formValue = this.addEditUserForm.value;
    const data = {
      client: this.editViewId,
      client_username: formValue.name,
      client_user_role: formValue.role,
      client_mobile_no: formValue.mobileNo,
      client_email_id: formValue.email,
      is_deleted: false
    };
    if (this.isEditUser) {
      this.http.putApi(`${clientUser}/${this.currentUser?.id}/update/`, data).subscribe({
        next: (res) => {
          this.message.success("User updated successfully");
          this.getClientUsers();
          this.onModalClose();
        },
        error: (error) => {
          console.log(error);
          this.message.error(error?.error?.message ?? "Something went wrong");
        }
      });
    } else {
      this.http.postApi(`${clientUser}/`, data).subscribe({
        next: (res) => {
          this.message.success("User created successfully");
          this.getClientUsers();
          this.onModalClose();
        },
        error: (error) => {
          console.log(error);
          this.message.error(error?.error?.message ?? "Something went wrong");
        }
      });
    }
  }
  onClickDeleteUser(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "User",
        onConfirm: () => this.onDeleteUser(data),
        onCancel: () => modal.destroy()
      },
      nzClosable: true,
      nzCentered: true,
      nzClassName: "",
      nzTitle: "Confirmation",
      nzWidth: 450,
      nzMaskClosable: true
    });
    const a = {
      product: 1,
      input_assumption: []
    };
  }
  onDeleteUser(data) {
    this.http.deleteApi(`${clientUser}/${data.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully");
        this.getClientUsers();
        this.modal.closeAll();
      },
      error: (error) => {
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onSaveUserTab() {
    if (!this.isView) {
      this.message.success("Saved successfully");
    }
    this.router.navigate([], {
      queryParams: { tab: +this.route.snapshot.queryParams["tab"] + 1 }
    });
  }
  assumptionTabIndex = 0;
  assumptionData = [];
  displayAssumptionData = [];
  viewAssumptionData = [];
  setOfCheckedId = [];
  filterAssumptionSearch = "";
  filterAssumptionIndustry = [];
  filterAssumptionGeography = [];
  getClientInputAssumptions() {
    this.http.getApi(`${clientInputAssumptions}/${this.editViewId}/`).subscribe({
      next: (res) => {
        this.assumptionData = res;
        this.viewAssumptionData = res;
        this.formatAssumptions();
        this.filterAssumptions();
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong.");
      }
    });
  }
  formatAssumptions() {
    this.assumptionData?.forEach((data, index) => {
      data.checked = false;
      data.indeterminate = false;
      this.setOfCheckedId.push(/* @__PURE__ */ new Set());
      data?.input_assumptions?.forEach((item) => {
        if (item?.input_assumption_id?.startsWith("CIA")) {
          item.checked = true;
          this.onItemChecked(index, item?.id, true);
        }
        item.industryNames = item?.industry?.map((industry) => industry?.name);
        item.geographyNames = item?.geography?.map((geography) => geography?.name);
      });
    });
  }
  updateCheckedSet(index, id, checked) {
    if (checked) {
      this.setOfCheckedId[index]?.add(id);
    } else {
      this.setOfCheckedId[index]?.delete(id);
    }
  }
  refreshCheckedStatus() {
    this.assumptionData?.forEach((data, index) => {
      data.checked = data?.input_assumptions?.every((item) => this.setOfCheckedId[index]?.has(item?.id));
    });
    this.assumptionData?.forEach((data, index) => {
      data.indeterminate = data?.input_assumptions?.some((item) => this.setOfCheckedId[index]?.has(item?.id) && !data.checked);
    });
  }
  onItemChecked(index, id, checked) {
    this.updateCheckedSet(index, id, checked);
    this.refreshCheckedStatus();
  }
  onAllAssumptionChecked(index, checked) {
    this.assumptionData[index]?.input_assumptions?.forEach((item) => {
      this.updateCheckedSet(index, item?.id, checked);
    });
    this.refreshCheckedStatus();
  }
  filterAssumptions() {
    const filterData = JSON.parse(JSON.stringify(this.assumptionData));
    for (let i = 0; i < filterData.length; i++) {
      const data = filterData[i];
      data.input_assumptions = data?.input_assumptions?.filter((item) => item?.name?.toLowerCase()?.includes(this.filterAssumptionSearch?.toLowerCase()))?.filter((item) => {
        if (this.filterAssumptionIndustry.length === 0)
          return true;
        const itemIndustry = item.industry?.map((industry) => industry?.id);
        return this.filterAssumptionIndustry?.every((industry) => itemIndustry.includes(industry));
      })?.filter((item) => {
        if (this.filterAssumptionGeography.length === 0)
          return true;
        return item.geography?.every((geography) => this.filterAssumptionGeography.includes(geography?.id));
      });
    }
    this.displayAssumptionData = filterData;
  }
  saveAssumptions() {
    if (this.isView) {
      this.router.navigate([], {
        queryParams: { tab: +this.route.snapshot.queryParams["tab"] + 1 }
      });
      return;
    }
    const ids = [];
    this.setOfCheckedId.forEach((data) => {
      for (let item of data.values()) {
        ids.push({ id: item });
      }
    });
    this.http.putApi(`${clientInputAssumptions}/${this.editViewId}/update/`, ids).subscribe({
      next: (res) => {
        this.message.success("Saved successfully");
        this.router.navigate([], {
          queryParams: { tab: +this.route.snapshot.queryParams["tab"] + 1 }
        });
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong");
      }
    });
  }
  valueDriverTabIndex = 0;
  valueDrivers = [
    {
      id: 1,
      name: "Cost Takeout",
      checked: true,
      components: [
        {
          id: 1,
          name: "Components 1",
          is_deleted: false
        },
        {
          id: 2,
          name: "Components 2",
          is_deleted: false
        },
        {
          id: 3,
          name: "Components 3",
          is_deleted: true
        }
      ]
    },
    {
      id: 2,
      name: "Business Growth ",
      checked: true,
      components: [
        {
          id: 1,
          name: "Components 4",
          is_deleted: true
        },
        {
          id: 2,
          name: "Components 5",
          is_deleted: false
        },
        {
          id: 3,
          name: "Components 6",
          is_deleted: false
        }
      ]
    }
  ];
  documents = [
    {
      name: "Doc 1",
      products: [1, 3, 4],
      collaborators: [1, 3, 4],
      created_at: /* @__PURE__ */ new Date()
    },
    {
      name: "Doc 2",
      products: [1, 3, 4],
      collaborators: [1, 3, 4],
      created_at: /* @__PURE__ */ new Date()
    }
  ];
  documentSearch = "";
  getDocuments() {
  }
  onModalClose() {
    this.isAddEditUserModalVisible = false;
  }
  onTabChange(index) {
    console.log(index);
    const tabKey = index;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: tabKey },
      queryParamsHandling: "merge"
      // Preserve other query params
    });
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  valueDriverCategoryRoute = valueDriverCategoryRoute;
  static \u0275fac = function AddEditClientComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddEditClientComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEditClientComponent, selectors: [["app-add-edit-client"]], decls: 217, vars: 49, consts: [["tabset", ""], ["generalTabTemplate", ""], ["nameError", ""], ["contactError", ""], ["emailError", ""], ["websiteError", ""], ["companySizeError", ""], ["addressError", ""], ["countryError", ""], ["productError", ""], ["userTabTemplate", ""], ["usersTable", ""], ["assumptionsTabTemplate", ""], ["valueDriversTabTemplate", ""], ["documentsTabTemplate", ""], ["documentsTable", ""], ["assumptionTable", ""], ["collapseHeader", ""], ["valueDriverComponentTable", ""], ["menu", "nzDropdownMenu"], ["roleError", ""], ["mobileNoError", ""], ["id", "add-edit-client"], ["nzHoverable", "", "nzBorderless", ""], [1, "mt-n2", 3, "nzSelectedIndexChange", "nzSelectedIndex"], [3, "nzTitle"], [1, "text-primary", "font-20", "font-500"], [3, "ngSubmit", "formGroup"], [1, "row", "mt-1"], [1, "col-md-6", "col-xl-5"], ["nzNoColon", ""], [1, "text-danger"], [3, "nzErrorTip"], ["nz-input", "", "type", "text", "placeholder", "Enter Name", "formControlName", "name", 1, "form-input"], [1, "col-md-6", "col-xl-5", "offset-xl-1"], ["nz-input", "", "type", "text", "placeholder", "Enter Contact No.", "formControlName", "contactNo", 1, "form-input"], ["nz-input", "", "type", "text", "placeholder", "Enter email", "formControlName", "email", 1, "form-input"], ["nz-input", "", "type", "text", "placeholder", "Enter Website Link", "formControlName", "website", 1, "form-input"], ["nzPlaceHolder", "Select Company Size", "formControlName", "companySize", 1, "form-select"], ["nzLabel", "1-50", "nzValue", "1-50"], ["nzLabel", "51-100", "nzValue", "51-100"], ["nzLabel", "101-150", "nzValue", "101-150"], ["nzLabel", "151-200", "nzValue", "151-200"], ["nzLabel", "201-300", "nzValue", "201-300"], ["nzLabel", "301-400", "nzValue", "301-400"], ["nz-input", "", "type", "text", "placeholder", "Enter Address", "formControlName", "address", 1, "form-input"], ["nz-input", "", "type", "text", "placeholder", "Enter Country", "formControlName", "country", 1, "form-input"], [1, "col-12"], [1, "solid-hr"], [1, "font-20", "font-500", "text-primary", "mb-1"], ["nzMode", "multiple", "formControlName", "product", "nzPlaceHolder", "Select Product", 1, "form-select", 3, "nzMaxTagCount"], [3, "nzLabel", "nzValue"], [1, "col-12", "d-flex", "flex-wrap", "justify-content-end"], ["nz-button", "", "nzType", "primary", 1, "form-primary-btn"], [3, "nzTitle", "nzDisabled"], [1, "bordered-table-container", "mt-4"], [1, "row", "justify-content-between", "align-items-center"], [1, "col-md-7", "col-xl-6"], [1, "row"], [1, "col-md-7"], ["nz-input", "", "type", "text", "placeholder", "Search By Name", 1, "form-input", "font-14", "flex-grow-1"], [1, "col-md-5"], ["nzPlaceHolder", "Status", "nzShowArrow", "", 1, "form-select"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "col-md-5", "d-flex", "justify-content-end", "mt-md-0", "mt-2"], ["nz-button", "", "type", "button", "nzType", "primary", 3, "click", "disabled"], [1, "view-table", 3, "nzData", "nzShowPagination", "nzScroll"], ["nzWidth", "96px"], ["nzWidth", "auto"], ["nzWidth", "auto", 1, "text-center"], ["nzWidth", "136px", 1, "text-center"], ["nzWidth", "112px", 1, "text-center"], ["nzWidth", "108px", 1, "text-center"], [3, "colored-tr", "last-tr"], [1, "d-flex", "justify-content-end", "mt-3"], ["nz-button", "", "nzType", "primary", 3, "click"], [1, "blue-note"], [1, "green-tabs", "mt-4"], ["nz-button", "", 3, "active"], [1, "tab", "mt-4"], [1, "d-flex", "justify-content-end", "mt-4"], ["nz-button", "", 3, "click"], [1, "mt-4"], [1, "col-md-4", "col-xl-3"], [1, "filter-input-group", 3, "nzPrefixIcon"], ["nz-input", "", "type", "text", "placeholder", "Search By Document Name, Product"], [1, "col-md-3", "col-xl-2"], ["nz-button", "", 1, "filter-btn"], ["nz-icon", "", 1, "font-20"], ["viewBox", "0 0 22 22", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["clip-path", "url(#clip0_549_1885)"], ["d", "M19.25 6.1875H7.5625C7.38016 6.1875 7.2053 6.11507 7.07636 5.98614C6.94743 5.8572 6.875 5.68234 6.875 5.5C6.875 5.31766 6.94743 5.1428 7.07636 5.01386C7.2053 4.88493 7.38016 4.8125 7.5625 4.8125H19.25C19.4323 4.8125 19.6072 4.88493 19.7361 5.01386C19.8651 5.1428 19.9375 5.31766 19.9375 5.5C19.9375 5.68234 19.8651 5.8572 19.7361 5.98614C19.6072 6.11507 19.4323 6.1875 19.25 6.1875Z", "fill", "currentColor"], ["d", "M4.8125 6.1875H2.75C2.56766 6.1875 2.3928 6.11507 2.26386 5.98614C2.13493 5.8572 2.0625 5.68234 2.0625 5.5C2.0625 5.31766 2.13493 5.1428 2.26386 5.01386C2.3928 4.88493 2.56766 4.8125 2.75 4.8125H4.8125C4.99484 4.8125 5.1697 4.88493 5.29864 5.01386C5.42757 5.1428 5.5 5.31766 5.5 5.5C5.5 5.68234 5.42757 5.8572 5.29864 5.98614C5.1697 6.11507 4.99484 6.1875 4.8125 6.1875Z", "fill", "currentColor"], ["d", "M14.4375 11.6875H2.75C2.56766 11.6875 2.3928 11.6151 2.26386 11.4861C2.13493 11.3572 2.0625 11.1823 2.0625 11C2.0625 10.8177 2.13493 10.6428 2.26386 10.5139C2.3928 10.3849 2.56766 10.3125 2.75 10.3125H14.4375C14.6198 10.3125 14.7947 10.3849 14.9236 10.5139C15.0526 10.6428 15.125 10.8177 15.125 11C15.125 11.1823 15.0526 11.3572 14.9236 11.4861C14.7947 11.6151 14.6198 11.6875 14.4375 11.6875Z", "fill", "currentColor"], ["d", "M7.5625 17.1875H2.75C2.56766 17.1875 2.3928 17.1151 2.26386 16.9861C2.13493 16.8572 2.0625 16.6823 2.0625 16.5C2.0625 16.3177 2.13493 16.1428 2.26386 16.0139C2.3928 15.8849 2.56766 15.8125 2.75 15.8125H7.5625C7.74484 15.8125 7.9197 15.8849 8.04864 16.0139C8.17757 16.1428 8.25 16.3177 8.25 16.5C8.25 16.6823 8.17757 16.8572 8.04864 16.9861C7.9197 17.1151 7.74484 17.1875 7.5625 17.1875Z", "fill", "currentColor"], ["d", "M6.1875 7.5625C5.77958 7.5625 5.38081 7.44154 5.04164 7.21491C4.70246 6.98828 4.43811 6.66616 4.282 6.28929C4.12589 5.91241 4.08505 5.49771 4.16463 5.09763C4.24421 4.69754 4.44065 4.33004 4.72909 4.04159C5.01754 3.75315 5.38504 3.55671 5.78513 3.47713C6.18521 3.39755 6.59991 3.43839 6.97679 3.5945C7.35366 3.75061 7.67578 4.01496 7.90241 4.35414C8.12904 4.69331 8.25 5.09208 8.25 5.5C8.25 6.04701 8.0327 6.57162 7.64591 6.95841C7.25912 7.3452 6.73451 7.5625 6.1875 7.5625ZM6.1875 4.8125C6.05153 4.8125 5.9186 4.85282 5.80555 4.92837C5.69249 5.00391 5.60437 5.11128 5.55233 5.23691C5.5003 5.36253 5.48668 5.50076 5.51321 5.63413C5.53974 5.76749 5.60522 5.88999 5.70137 5.98614C5.79751 6.08229 5.92001 6.14776 6.05338 6.17429C6.18674 6.20082 6.32497 6.1872 6.4506 6.13517C6.57622 6.08313 6.68359 5.99501 6.75914 5.88196C6.83468 5.7689 6.875 5.63598 6.875 5.5C6.875 5.31766 6.80257 5.1428 6.67364 5.01387C6.54471 4.88493 6.36984 4.8125 6.1875 4.8125Z", "fill", "currentColor"], ["d", "M15.8125 13.0625C15.4046 13.0625 15.0058 12.9415 14.6666 12.7149C14.3275 12.4883 14.0631 12.1662 13.907 11.7893C13.7509 11.4124 13.71 10.9977 13.7896 10.5976C13.8692 10.1975 14.0656 9.83004 14.3541 9.54159C14.6425 9.25315 15.01 9.05671 15.4101 8.97713C15.8102 8.89755 16.2249 8.93839 16.6018 9.0945C16.9787 9.25061 17.3008 9.51496 17.5274 9.85414C17.754 10.1933 17.875 10.5921 17.875 11C17.875 11.547 17.6577 12.0716 17.2709 12.4584C16.8841 12.8452 16.3595 13.0625 15.8125 13.0625ZM15.8125 10.3125C15.6765 10.3125 15.5436 10.3528 15.4305 10.4284C15.3175 10.5039 15.2294 10.6113 15.1773 10.7369C15.1253 10.8625 15.1117 11.0008 15.1382 11.1341C15.1647 11.2675 15.2302 11.39 15.3264 11.4861C15.4225 11.5823 15.545 11.6478 15.6784 11.6743C15.8117 11.7008 15.95 11.6872 16.0756 11.6352C16.2012 11.5831 16.3086 11.495 16.3841 11.382C16.4597 11.2689 16.5 11.136 16.5 11C16.5 10.8177 16.4276 10.6428 16.2986 10.5139C16.1697 10.3849 15.9948 10.3125 15.8125 10.3125Z", "fill", "currentColor"], ["d", "M8.9375 18.5625C8.52958 18.5625 8.13081 18.4415 7.79164 18.2149C7.45246 17.9883 7.18811 17.6662 7.032 17.2893C6.87589 16.9124 6.83505 16.4977 6.91463 16.0976C6.99421 15.6975 7.19065 15.33 7.47909 15.0416C7.76754 14.7531 8.13504 14.5567 8.53513 14.4771C8.93521 14.3975 9.34991 14.4384 9.72679 14.5945C10.1037 14.7506 10.4258 15.015 10.6524 15.3541C10.879 15.6933 11 16.0921 11 16.5C11 17.047 10.7827 17.5716 10.3959 17.9584C10.0091 18.3452 9.48451 18.5625 8.9375 18.5625ZM8.9375 15.8125C8.80153 15.8125 8.66861 15.8528 8.55555 15.9284C8.44249 16.0039 8.35437 16.1113 8.30233 16.2369C8.2503 16.3625 8.23668 16.5008 8.26321 16.6341C8.28974 16.7675 8.35522 16.89 8.45137 16.9861C8.54751 17.0823 8.67001 17.1478 8.80338 17.1743C8.93674 17.2008 9.07497 17.1872 9.2006 17.1352C9.32622 17.0831 9.43359 16.995 9.50914 16.882C9.58468 16.7689 9.625 16.636 9.625 16.5C9.625 16.3177 9.55257 16.1428 9.42364 16.0139C9.29471 15.8849 9.11984 15.8125 8.9375 15.8125Z", "fill", "currentColor"], ["d", "M19.25 11.6875H17.1875C17.0052 11.6875 16.8303 11.6151 16.7014 11.4861C16.5724 11.3572 16.5 11.1823 16.5 11C16.5 10.8177 16.5724 10.6428 16.7014 10.5139C16.8303 10.3849 17.0052 10.3125 17.1875 10.3125H19.25C19.4323 10.3125 19.6072 10.3849 19.7361 10.5139C19.8651 10.6428 19.9375 10.8177 19.9375 11C19.9375 11.1823 19.8651 11.3572 19.7361 11.4861C19.6072 11.6151 19.4323 11.6875 19.25 11.6875Z", "fill", "currentColor"], ["d", "M19.25 17.1875H10.3125C10.1302 17.1875 9.9553 17.1151 9.82636 16.9861C9.69743 16.8572 9.625 16.6823 9.625 16.5C9.625 16.3177 9.69743 16.1428 9.82636 16.0139C9.9553 15.8849 10.1302 15.8125 10.3125 15.8125H19.25C19.4323 15.8125 19.6072 15.8849 19.7361 16.0139C19.8651 16.1428 19.9375 16.3177 19.9375 16.5C19.9375 16.6823 19.8651 16.8572 19.7361 16.9861C19.6072 17.1151 19.4323 17.1875 19.25 17.1875Z", "fill", "currentColor"], ["id", "clip0_549_1885"], ["width", "22", "height", "22", "fill", "white"], [1, "mt-4", "inline-border-table", 3, "nzData", "nzShowPagination"], [1, "text-center"], [3, "colored-tr"], ["nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzTitle", "nzFooter", "nzMaskClosable", "nzWidth"], [4, "nzModalContent"], ["nz-icon", "", "nzType", "info-circle", "nzTheme", "outline", 1, "font-20"], ["viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M12.0004 3.60039C11.523 3.60039 11.0652 3.79003 10.7276 4.1276C10.39 4.46516 10.2004 4.923 10.2004 5.40039C10.2004 5.87778 10.39 6.33562 10.7276 6.67318C11.0652 7.01075 11.523 7.20039 12.0004 7.20039C12.4778 7.20039 12.9356 7.01075 13.2732 6.67318C13.6107 6.33562 13.8004 5.87778 13.8004 5.40039C13.8004 4.923 13.6107 4.46516 13.2732 4.1276C12.9356 3.79003 12.4778 3.60039 12.0004 3.60039ZM9.00039 5.40039C9.00039 4.60474 9.31646 3.84168 9.87907 3.27907C10.4417 2.71646 11.2047 2.40039 12.0004 2.40039C12.796 2.40039 13.5591 2.71646 14.1217 3.27907C14.6843 3.84168 15.0004 4.60474 15.0004 5.40039C15.0004 6.19604 14.6843 6.9591 14.1217 7.52171C13.5591 8.08432 12.796 8.40039 12.0004 8.40039C11.2047 8.40039 10.4417 8.08432 9.87907 7.52171C9.31646 6.9591 9.00039 6.19604 9.00039 5.40039ZM18.6004 4.80039C18.2821 4.80039 17.9769 4.92682 17.7519 5.15186C17.5268 5.37691 17.4004 5.68213 17.4004 6.00039C17.4004 6.31865 17.5268 6.62387 17.7519 6.84892C17.9769 7.07396 18.2821 7.20039 18.6004 7.20039C18.9186 7.20039 19.2239 7.07396 19.4489 6.84892C19.674 6.62387 19.8004 6.31865 19.8004 6.00039C19.8004 5.68213 19.674 5.37691 19.4489 5.15186C19.2239 4.92682 18.9186 4.80039 18.6004 4.80039ZM16.2004 6.00039C16.2004 5.36387 16.4532 4.75342 16.9033 4.30333C17.3534 3.85325 17.9639 3.60039 18.6004 3.60039C19.2369 3.60039 19.8474 3.85325 20.2974 4.30333C20.7475 4.75342 21.0004 5.36387 21.0004 6.00039C21.0004 6.63691 20.7475 7.24736 20.2974 7.69745C19.8474 8.14753 19.2369 8.40039 18.6004 8.40039C17.9639 8.40039 17.3534 8.14753 16.9033 7.69745C16.4532 7.24736 16.2004 6.63691 16.2004 6.00039ZM4.20039 6.00039C4.20039 5.68213 4.32682 5.37691 4.55186 5.15186C4.77691 4.92682 5.08213 4.80039 5.40039 4.80039C5.71865 4.80039 6.02387 4.92682 6.24892 5.15186C6.47396 5.37691 6.60039 5.68213 6.60039 6.00039C6.60039 6.31865 6.47396 6.62387 6.24892 6.84892C6.02387 7.07396 5.71865 7.20039 5.40039 7.20039C5.08213 7.20039 4.77691 7.07396 4.55186 6.84892C4.32682 6.62387 4.20039 6.31865 4.20039 6.00039ZM5.40039 3.60039C4.76387 3.60039 4.15342 3.85325 3.70333 4.30333C3.25325 4.75342 3.00039 5.36387 3.00039 6.00039C3.00039 6.63691 3.25325 7.24736 3.70333 7.69745C4.15342 8.14753 4.76387 8.40039 5.40039 8.40039C6.03691 8.40039 6.64736 8.14753 7.09745 7.69745C7.54753 7.24736 7.80039 6.63691 7.80039 6.00039C7.80039 5.36387 7.54753 4.75342 7.09745 4.30333C6.64736 3.85325 6.03691 3.60039 5.40039 3.60039ZM6.12039 17.998L6.00039 18.0004C5.36387 18.0004 4.75342 17.7475 4.30333 17.2974C3.85325 16.8474 3.60039 16.2369 3.60039 15.6004V11.1004C3.60039 11.0208 3.632 10.9445 3.68826 10.8883C3.74452 10.832 3.82083 10.8004 3.90039 10.8004H6.01719C6.06519 10.36 6.22119 9.95079 6.45519 9.60039H3.90039C3.07239 9.60039 2.40039 10.2724 2.40039 11.1004V15.6004C2.40033 16.1141 2.51024 16.6219 2.72271 17.0897C2.93519 17.5574 3.24532 17.9743 3.63226 18.3122C4.0192 18.6502 4.47399 18.9014 4.96607 19.049C5.45815 19.1966 5.97613 19.2372 6.48519 19.168C6.32397 18.7915 6.20174 18.3994 6.12039 17.998ZM17.5156 19.168C17.674 19.1896 17.8356 19.2004 18.0004 19.2004C18.9552 19.2004 19.8708 18.8211 20.546 18.146C21.2211 17.4708 21.6004 16.5552 21.6004 15.6004V11.1004C21.6004 10.2724 20.9284 9.60039 20.1004 9.60039H17.5456C17.7808 9.95079 17.9356 10.36 17.9836 10.8004H20.1004C20.18 10.8004 20.2563 10.832 20.3125 10.8883C20.3688 10.9445 20.4004 11.0208 20.4004 11.1004V15.6004C20.4005 15.9257 20.3344 16.2477 20.2062 16.5467C20.078 16.8457 19.8904 17.1155 19.6547 17.3397C19.419 17.564 19.1402 17.738 18.8352 17.8511C18.5301 17.9643 18.2053 18.0143 17.8804 17.998C17.799 18.3994 17.6768 18.7915 17.5156 19.168ZM8.70039 9.60039C7.87239 9.60039 7.20039 10.2724 7.20039 11.1004V16.8004C7.20039 18.0734 7.7061 19.2943 8.60628 20.1945C9.50645 21.0947 10.7274 21.6004 12.0004 21.6004C13.2734 21.6004 14.4943 21.0947 15.3945 20.1945C16.2947 19.2943 16.8004 18.0734 16.8004 16.8004V11.1004C16.8004 10.2724 16.1284 9.60039 15.3004 9.60039H8.70039ZM8.40039 11.1004C8.40039 11.0208 8.432 10.9445 8.48826 10.8883C8.54452 10.832 8.62083 10.8004 8.70039 10.8004H15.3004C15.38 10.8004 15.4563 10.832 15.5125 10.8883C15.5688 10.9445 15.6004 11.0208 15.6004 11.1004V16.8004C15.6004 17.7552 15.2211 18.6708 14.546 19.346C13.8708 20.0211 12.9552 20.4004 12.0004 20.4004C11.0456 20.4004 10.1299 20.0211 9.45481 19.346C8.77968 18.6708 8.40039 17.7552 8.40039 16.8004V11.1004Z", "fill", "currentColor"], [3, "ngModelChange", "ngModel"], ["nz-icon", "", 1, "mr-1", "cursor-pointer", 3, "click"], ["width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M9.32634 18.5764L8.98145 17.9672L9.32634 18.5764C9.53028 18.4609 9.69283 18.2978 9.84955 18.1405C9.86196 18.128 9.87433 18.1156 9.88669 18.1033L17.0808 10.9092L17.1109 10.8791C17.4183 10.5717 17.6968 10.2933 17.8923 10.037C18.1065 9.75633 18.2858 9.4217 18.2858 9C18.2858 8.5783 18.1065 8.24367 17.8923 7.96296C17.6968 7.70673 17.4183 7.42829 17.1109 7.1209L17.0808 7.09081L16.9092 6.91924L16.4142 7.41421L16.9092 6.91924L16.8791 6.88914C16.5717 6.58169 16.2933 6.30319 16.037 6.1077C15.7563 5.89352 15.4217 5.71421 15 5.71421C14.5783 5.71421 14.2437 5.89352 13.963 6.1077C13.7067 6.30319 13.4283 6.58168 13.1209 6.88913C13.1109 6.89914 13.1009 6.90917 13.0908 6.91924L13.5858 7.41421L13.0908 6.91924L5.89674 14.1133C5.88438 14.1257 5.87197 14.138 5.85951 14.1505C5.70223 14.3072 5.53909 14.4697 5.42362 14.6737C5.30816 14.8776 5.2527 15.1011 5.19924 15.3166C5.195 15.3337 5.19078 15.3507 5.18654 15.3677L4.52301 18.0218C4.52046 18.032 4.51785 18.0424 4.51521 18.0529C4.47714 18.2047 4.43167 18.386 4.41641 18.5421C4.39924 18.7176 4.39868 19.055 4.67184 19.3282C4.945 19.6013 5.28242 19.6008 5.45793 19.5836C5.61398 19.5683 5.79527 19.5229 5.94709 19.4848C5.95762 19.4821 5.968 19.4795 5.97823 19.477L8.63235 18.8135C8.6493 18.8092 8.66632 18.805 8.68338 18.8008C8.89888 18.7473 9.1224 18.6918 9.32634 18.5764Z", "stroke", "#448A6D", "stroke-width", "1.4"], ["d", "M12.5 7.5L15.5 5.5L18.5 8.5L16.5 11.5L12.5 7.5Z", "fill", "#448A6D"], ["nz-icon", "", 1, "cursor-pointer", 3, "click"], ["width", "25", "height", "24", "viewBox", "0 0 25 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M4.66211 7.00317H20.6621", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M10.6602 10.9967V16.9967", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M14.6523 10.9967V16.9967", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M5.65137 7.00317L6.65137 19.0032C6.65137 19.5336 6.86208 20.0423 7.23715 20.4174C7.61223 20.7925 8.12093 21.0032 8.65137 21.0032H16.6514C17.1818 21.0032 17.6905 20.7925 18.0656 20.4174C18.4407 20.0423 18.6514 19.5336 18.6514 19.0032L19.6514 7.00317", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M9.65723 7V4C9.65723 3.73478 9.76258 3.48043 9.95012 3.29289C10.1377 3.10536 10.392 3 10.6572 3H14.6572C14.9224 3 15.1768 3.10536 15.3643 3.29289C15.5519 3.48043 15.6572 3.73478 15.6572 4V7", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M9.879 7.519C11.05 6.494 12.95 6.494 14.121 7.519C15.293 8.544 15.293 10.206 14.121 11.231C13.918 11.41 13.691 11.557 13.451 11.673C12.706 12.034 12.001 12.672 12.001 13.5V14.25M21 12C21 13.1819 20.7672 14.3522 20.3149 15.4442C19.8626 16.5361 19.1997 17.5282 18.364 18.364C17.5282 19.1997 16.5361 19.8626 15.4442 20.3149C14.3522 20.7672 13.1819 21 12 21C10.8181 21 9.64778 20.7672 8.55585 20.3149C7.46392 19.8626 6.47177 19.1997 5.63604 18.364C4.80031 17.5282 4.13738 16.5361 3.68508 15.4442C3.23279 14.3522 3 13.1819 3 12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.3869 3 16.6761 3.94821 18.364 5.63604C20.0518 7.32387 21 9.61305 21 12ZM12 17.25H12.008V17.258H12V17.25Z", "stroke", "currentColor", "stroke-linejoin", "round"], ["nzPrefixIcon", "search", 1, "filter-input-group"], ["nz-input", "", "type", "text", "placeholder", "Search By Name", 3, "ngModelChange", "ngModel"], ["nzMode", "multiple", "nzPlaceHolder", "Search By Industry", "nzAllowClear", "", "nzShowSearch", "", "nzShowArrow", "", 1, "filter-select", 3, "ngModelChange", "nzMaxTagCount", "ngModel"], [1, "d-none", "col-md-3", "col-xl-2"], [1, "mt-3", "view-table", "no-left-right-borders", 3, "nzData", "nzShowPagination", "nzScroll"], ["nzLabel", "Select all", 3, "nzCheckedChange", "nzChecked", "nzIndeterminate", "nzDisabled"], [3, "nzCheckedChange", "nzChecked", "nzLabel", "nzDisabled"], ["clip-path", "url(#clip0_1204_6152)"], ["d", "M14 5.53557V4.5V4H13.5H12H11.5V4.5V5.5H10.5C8.56936 5.5 7 7.06936 7 9V10.5C7 12.4306 8.56936 14 10.5 14H13.5C14.0515 14 14.5 14.4493 14.5 15V16.5C14.5 17.0507 14.0515 17.5 13.5 17.5H12H10.5C9.94847 17.5 9.5 17.0507 9.5 16.5V16H9H7.5H7V16.5C7 18.4306 8.56936 20 10.5 20H11.5V21V21.5H12H13.5H14V21V19.9644C15.6945 19.7213 17 18.2609 17 16.5V15C17 13.0694 15.4306 11.5 13.5 11.5H10.5C9.94847 11.5 9.5 11.0507 9.5 10.5V9C9.5 8.44932 9.94847 8 10.5 8H13.5C14.0515 8 14.5 8.44932 14.5 9V9.5H15H16.5H17V9C17 7.23909 15.6945 5.77873 14 5.53557ZM0.5 12C0.5 5.64914 5.64914 0.5 12 0.5C18.3509 0.5 23.5 5.64914 23.5 12C23.5 18.3509 18.3509 23.5 12 23.5C5.64914 23.5 0.5 18.3509 0.5 12Z", "stroke", "currentColor"], ["id", "clip0_1204_6152"], ["width", "24", "height", "24", "fill", "white"], [1, "col-md-6"], [1, "font-16", "font-400"], [1, "font-14", "font-400"], ["nzGhost", "", "id", "collapsible-value-drivers", 1, "mt-4"], [3, "nzHeader", "nzActive", "nzDisabled"], [1, "bordered-table-container"], ["nz-input", "", "type", "text", "placeholder", "Search by Value Drivers", 1, "form-input"], [1, "view-table", 3, "nzData", "nzShowPagination"], [1, "value-driver-separator"], ["nz-checkbox", "", 3, "nzChecked"], [3, "ngModel"], [1, "text-underline", "text-primary"], [1, "text-be"], ["viewBox", "0 0 22 26", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["fill-rule", "evenodd", "clip-rule", "evenodd", "d", "M19.4118 26H2.58824C1.15888 26 0 24.9877 0 23.7391V2.26087C0 1.0123 1.15888 0 2.58824 0H14.8649C14.8662 0 14.8681 0 14.8694 0H14.8824C15.0894 0 15.2661 0.091 15.3845 0.223261L21.7444 5.77878C21.8965 5.88222 22 6.03652 22 6.21739V6.22926C22 6.23039 22 6.23096 22 6.23209V23.7391C22 24.9877 20.8411 26 19.4118 26ZM15.5294 1.911V5.65217H19.8123L15.5294 1.911ZM20.7059 6.78261H14.8824C14.5245 6.78261 14.2353 6.52939 14.2353 6.21739V1.13043H2.58824C1.87388 1.13043 1.29412 1.63687 1.29412 2.26087V23.7391C1.29412 24.3631 1.87388 24.8696 2.58824 24.8696H19.4118C20.1261 24.8696 20.7059 24.3631 20.7059 23.7391V6.78261ZM16.8235 21.4783H5.17647C4.81865 21.4783 4.52941 21.2256 4.52941 20.913C4.52941 20.601 4.81865 20.3478 5.17647 20.3478H16.8235C17.1814 20.3478 17.4706 20.601 17.4706 20.913C17.4706 21.2256 17.1814 21.4783 16.8235 21.4783ZM16.8235 16.9565H5.17647C4.81865 16.9565 4.52941 16.7039 4.52941 16.3913C4.52941 16.0793 4.81865 15.8261 5.17647 15.8261H16.8235C17.1814 15.8261 17.4706 16.0793 17.4706 16.3913C17.4706 16.7039 17.1814 16.9565 16.8235 16.9565ZM16.8235 12.4348H5.17647C4.81865 12.4348 4.52941 12.1821 4.52941 11.8696C4.52941 11.5576 4.81865 11.3043 5.17647 11.3043H16.8235C17.1814 11.3043 17.4706 11.5576 17.4706 11.8696C17.4706 12.1821 17.1814 12.4348 16.8235 12.4348Z", "fill", "currentColor"], [1, "text-underline"], [1, ""], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", ""], ["nz-input", "", "type", "text", "placeholder", "Enter Role", "formControlName", "role", 1, "form-input"], ["nz-input", "", "type", "text", "placeholder", "Enter Mobile No.", "formControlName", "mobileNo", 1, "form-input"], ["nz-input", "", "type", "text", "placeholder", "Enter Email ID", "formControlName", "email", 1, "form-input"], [1, "col-12", "d-flex", "justify-content-end"], ["nz-button", "", "nzType", "default", "type", "submit", 1, "form-primary-btn"], [4, "ngIf"]], template: function AddEditClientComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "section", 22)(1, "nz-card", 23)(2, "nz-tabset", 24, 0);
      \u0275\u0275twoWayListener("nzSelectedIndexChange", function AddEditClientComponent_Template_nz_tabset_nzSelectedIndexChange_2_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.tabIndex, $event) || (ctx.tabIndex = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzSelectedIndexChange", function AddEditClientComponent_Template_nz_tabset_nzSelectedIndexChange_2_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onTabChange($event));
      });
      \u0275\u0275elementStart(4, "nz-tab", 25);
      \u0275\u0275template(5, AddEditClientComponent_ng_template_5_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(7, "p", 26);
      \u0275\u0275text(8, "Company Details");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "form", 27);
      \u0275\u0275listener("ngSubmit", function AddEditClientComponent_Template_form_ngSubmit_9_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmitGeneralForm());
      });
      \u0275\u0275elementStart(10, "div", 28)(11, "div", 29)(12, "nz-form-label", 30);
      \u0275\u0275text(13, " Company Name");
      \u0275\u0275elementStart(14, "span", 31);
      \u0275\u0275text(15, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "nz-form-item")(17, "nz-form-control", 32);
      \u0275\u0275element(18, "input", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275template(19, AddEditClientComponent_ng_template_19_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 34)(22, "nz-form-label", 30);
      \u0275\u0275text(23, " Contact No");
      \u0275\u0275elementStart(24, "span", 31);
      \u0275\u0275text(25, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "nz-form-item")(27, "nz-form-control", 32);
      \u0275\u0275element(28, "input", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275template(29, AddEditClientComponent_ng_template_29_Template, 2, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "div", 29)(32, "nz-form-label", 30);
      \u0275\u0275text(33, " Email ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "nz-form-item")(35, "nz-form-control", 32);
      \u0275\u0275element(36, "input", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275template(37, AddEditClientComponent_ng_template_37_Template, 2, 2, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "div", 34)(40, "nz-form-label", 30);
      \u0275\u0275text(41, " Website ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "nz-form-item")(43, "nz-form-control", 32);
      \u0275\u0275element(44, "input", 37);
      \u0275\u0275elementEnd();
      \u0275\u0275template(45, AddEditClientComponent_ng_template_45_Template, 2, 2, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(47, "div", 29)(48, "nz-form-label", 30);
      \u0275\u0275text(49, " Company Size ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "nz-form-item")(51, "nz-form-control", 32)(52, "nz-select", 38);
      \u0275\u0275element(53, "nz-option", 39)(54, "nz-option", 40)(55, "nz-option", 41)(56, "nz-option", 42)(57, "nz-option", 43)(58, "nz-option", 44);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(59, AddEditClientComponent_ng_template_59_Template, 1, 1, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(61, "div", 34)(62, "nz-form-label", 30);
      \u0275\u0275text(63, " Address ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "nz-form-item")(65, "nz-form-control", 32);
      \u0275\u0275element(66, "input", 45);
      \u0275\u0275elementEnd();
      \u0275\u0275template(67, AddEditClientComponent_ng_template_67_Template, 1, 1, "ng-template", null, 7, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(69, "div", 29)(70, "nz-form-label", 30);
      \u0275\u0275text(71, " Country ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "nz-form-item")(73, "nz-form-control", 32);
      \u0275\u0275element(74, "input", 46);
      \u0275\u0275elementEnd();
      \u0275\u0275template(75, AddEditClientComponent_ng_template_75_Template, 1, 1, "ng-template", null, 8, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(77, "div", 47);
      \u0275\u0275element(78, "hr", 48);
      \u0275\u0275elementStart(79, "p", 49);
      \u0275\u0275text(80, " Service Details ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(81, "div", 29)(82, "nz-form-label", 30);
      \u0275\u0275text(83, " Choose Product");
      \u0275\u0275elementStart(84, "span", 31);
      \u0275\u0275text(85, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(86, "nz-form-item")(87, "nz-form-control", 32)(88, "nz-select", 50);
      \u0275\u0275repeaterCreate(89, AddEditClientComponent_For_90_Template, 1, 2, "nz-option", 51, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(91, AddEditClientComponent_ng_template_91_Template, 1, 1, "ng-template", null, 9, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(93, "div", 47);
      \u0275\u0275element(94, "hr", 48);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(95, "div", 52)(96, "button", 53);
      \u0275\u0275text(97);
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(98, "nz-tab", 54);
      \u0275\u0275template(99, AddEditClientComponent_ng_template_99_Template, 4, 1, "ng-template", null, 10, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(101, "p", 26);
      \u0275\u0275text(102, "User List");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(103, "div", 55)(104, "div", 56)(105, "div", 57)(106, "div", 58)(107, "div", 59);
      \u0275\u0275element(108, "input", 60);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "div", 61)(110, "nz-select", 62);
      \u0275\u0275element(111, "nz-option", 63)(112, "nz-option", 64);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(113, "div", 65)(114, "button", 66);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_114_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onOpenAddEditUserModal());
      });
      \u0275\u0275text(115, " + Add User ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(116, "nz-table", 67, 11)(118, "thead")(119, "tr")(120, "th", 68);
      \u0275\u0275text(121, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(122, "th", 69);
      \u0275\u0275text(123, "User Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(124, "th", 70);
      \u0275\u0275text(125, "User Role");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(126, "th", 70);
      \u0275\u0275text(127, "Email ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(128, "th", 71);
      \u0275\u0275text(129, "Contact No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(130, "th", 72);
      \u0275\u0275text(131, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275element(132, "th", 73);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(133, "tbody");
      \u0275\u0275repeaterCreate(134, AddEditClientComponent_For_135_Template, 25, 10, "tr", 74, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(136, "div", 75)(137, "button", 76);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_137_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSaveUserTab());
      });
      \u0275\u0275text(138);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(139, "nz-tab", 54);
      \u0275\u0275template(140, AddEditClientComponent_ng_template_140_Template, 4, 1, "ng-template", null, 12, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(142, "p", 77);
      \u0275\u0275text(143, " Based on the selected products in the general information, Assumptions will be shown. You can select the assumptions that you want the client to view. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(144, "div", 78);
      \u0275\u0275repeaterCreate(145, AddEditClientComponent_For_146_Template, 2, 3, "button", 79, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(147, "section", 80);
      \u0275\u0275repeaterCreate(148, AddEditClientComponent_For_149_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementStart(150, "div", 81)(151, "button", 76);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_151_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.saveAssumptions());
      });
      \u0275\u0275text(152);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(153, "nz-tab", 54);
      \u0275\u0275template(154, AddEditClientComponent_ng_template_154_Template, 8, 1, "ng-template", null, 13, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(156, "p", 77);
      \u0275\u0275text(157, " Based on the selected products in the general information, Value drivers will be shown. You can select the value drivers and the value driver components that you want the client to view. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(158, "div", 78)(159, "button", 82);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_159_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.valueDriverTabIndex = 0);
      });
      \u0275\u0275text(160, " CRM ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(161, "button", 82);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_161_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.valueDriverTabIndex = 1);
      });
      \u0275\u0275text(162, " HRMS ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(163, "button", 82);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_163_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.valueDriverTabIndex = 2);
      });
      \u0275\u0275text(164, " INVENTORY ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(165, "button", 82);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_165_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.valueDriverTabIndex = 3);
      });
      \u0275\u0275text(166, " PAYROLL ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(167, "button", 82);
      \u0275\u0275listener("click", function AddEditClientComponent_Template_button_click_167_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.valueDriverTabIndex = 4);
      });
      \u0275\u0275text(168, " BUSINESS CENTER ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(169, "section", 83);
      \u0275\u0275template(170, AddEditClientComponent_Conditional_170_Template, 18, 2);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(171, "nz-tab", 54);
      \u0275\u0275template(172, AddEditClientComponent_ng_template_172_Template, 4, 1, "ng-template", null, 14, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementStart(174, "div", 58)(175, "div", 84)(176, "nz-input-group", 85);
      \u0275\u0275element(177, "input", 86);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(178, "div", 87)(179, "button", 88)(180, "span", 89);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(181, "svg", 90)(182, "g", 91);
      \u0275\u0275element(183, "path", 92)(184, "path", 93)(185, "path", 94)(186, "path", 95)(187, "path", 96)(188, "path", 97)(189, "path", 98)(190, "path", 99)(191, "path", 100);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(192, "defs")(193, "clipPath", 101);
      \u0275\u0275element(194, "rect", 102);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275text(195, " Filter By ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(196, "nz-table", 103, 15)(198, "thead")(199, "tr")(200, "th");
      \u0275\u0275text(201, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(202, "th");
      \u0275\u0275text(203, "Document Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(204, "th");
      \u0275\u0275text(205, "Products");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(206, "th");
      \u0275\u0275text(207, "Collaborators");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(208, "th", 104);
      \u0275\u0275text(209, "Created At");
      \u0275\u0275elementEnd();
      \u0275\u0275element(210, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(211, "tbody");
      \u0275\u0275repeaterCreate(212, AddEditClientComponent_For_213_Template, 21, 11, "tr", 105, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()()()()();
      \u0275\u0275elementStart(214, "section")(215, "nz-modal", 106);
      \u0275\u0275twoWayListener("nzVisibleChange", function AddEditClientComponent_Template_nz_modal_nzVisibleChange_215_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isAddEditUserModalVisible, $event) || (ctx.isAddEditUserModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function AddEditClientComponent_Template_nz_modal_nzOnCancel_215_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(216, AddEditClientComponent_ng_container_216_Template, 44, 6, "ng-container", 107);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      const generalTabTemplate_r44 = \u0275\u0275reference(6);
      const nameError_r45 = \u0275\u0275reference(20);
      const contactError_r46 = \u0275\u0275reference(30);
      const emailError_r47 = \u0275\u0275reference(38);
      const websiteError_r48 = \u0275\u0275reference(46);
      const companySizeError_r49 = \u0275\u0275reference(60);
      const addressError_r50 = \u0275\u0275reference(68);
      const countryError_r51 = \u0275\u0275reference(76);
      const productError_r52 = \u0275\u0275reference(92);
      const userTabTemplate_r53 = \u0275\u0275reference(100);
      const usersTable_r54 = \u0275\u0275reference(117);
      const assumptionsTabTemplate_r55 = \u0275\u0275reference(141);
      const valueDriversTabTemplate_r56 = \u0275\u0275reference(155);
      const documentsTabTemplate_r57 = \u0275\u0275reference(173);
      const documentsTable_r58 = \u0275\u0275reference(197);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzSelectedIndex", ctx.tabIndex);
      \u0275\u0275advance(2);
      \u0275\u0275property("nzTitle", generalTabTemplate_r44);
      \u0275\u0275advance(5);
      \u0275\u0275property("formGroup", ctx.generalInformationForm);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", nameError_r45);
      \u0275\u0275advance(10);
      \u0275\u0275property("nzErrorTip", contactError_r46);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", emailError_r47);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", websiteError_r48);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", companySizeError_r49);
      \u0275\u0275advance(14);
      \u0275\u0275property("nzErrorTip", addressError_r50);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", countryError_r51);
      \u0275\u0275advance(14);
      \u0275\u0275property("nzErrorTip", productError_r52);
      \u0275\u0275advance();
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.gs.productList);
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate1(" ", ctx.isEdit ? "Save" : "Create", " ");
      \u0275\u0275advance();
      \u0275\u0275property("nzTitle", userTabTemplate_r53)("nzDisabled", !(ctx.isEdit || ctx.isView));
      \u0275\u0275advance(13);
      \u0275\u0275property("nzValue", true);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", false);
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.isView);
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.usersList)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(48, _c02));
      \u0275\u0275advance(18);
      \u0275\u0275repeater(usersTable_r54 == null ? null : usersTable_r54.data);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", !ctx.isView ? "Save" : "Next", " ");
      \u0275\u0275advance();
      \u0275\u0275property("nzTitle", assumptionsTabTemplate_r55)("nzDisabled", !(ctx.isEdit || ctx.isView));
      \u0275\u0275advance(6);
      \u0275\u0275repeater(ctx.assumptionData);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.assumptionData);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", !ctx.isView ? "Save" : "Next", " ");
      \u0275\u0275advance();
      \u0275\u0275property("nzTitle", valueDriversTabTemplate_r56)("nzDisabled", !(ctx.isEdit || ctx.isView));
      \u0275\u0275advance(6);
      \u0275\u0275classProp("active", ctx.valueDriverTabIndex === 0);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.valueDriverTabIndex === 1);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.valueDriverTabIndex === 2);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.valueDriverTabIndex === 3);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.valueDriverTabIndex === 4);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.valueDriverTabIndex === 0 ? 170 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("nzTitle", documentsTabTemplate_r57)("nzDisabled", !(ctx.isEdit || ctx.isView));
      \u0275\u0275advance(5);
      \u0275\u0275property("nzPrefixIcon", "search");
      \u0275\u0275advance(20);
      \u0275\u0275property("nzData", ctx.documents)("nzShowPagination", false);
      \u0275\u0275advance(16);
      \u0275\u0275repeater(documentsTable_r58.data);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isAddEditUserModalVisible);
      \u0275\u0275property("nzTitle", ctx.isEditUser ? "Edit User" : "Add User")("nzFooter", null)("nzMaskClosable", false)("nzWidth", 450);
    }
  }, dependencies: [NgIf, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzCheckboxComponent, NzCollapsePanelComponent, NzCollapseComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzModalComponent, NzModalContentDirective, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTdAddOnComponent, NzTheadComponent, NzTbodyComponent, NzTrDirective, NzThSelectionComponent, NzTabSetComponent, NzTabComponent, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, FormGroupDirective, FormControlName, TitleCasePipe, DatePipe], styles: ["\n\n  #add-edit-client .ant-tabs-tab-btn {\n  display: flex;\n  align-items: center;\n  font-size: 16px;\n  transition: font-weight 0.4s;\n}\n  #add-edit-client .ant-tabs-tab:not(.ant-tabs-tab-active) .ant-tabs-tab-btn {\n  font-weight: 300;\n}\n  #add-edit-client .ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {\n  color: #0b70bf;\n}\n  #add-edit-client .ant-tabs-tab.ant-tabs-tab-disabled .ant-tabs-tab-btn {\n  cursor: not-allowed;\n  color: #c8c6c6;\n}\n  #add-edit-client .bordered-table-container {\n  padding: 1rem;\n  border-radius: 10px 10px 0 0;\n  border: 1px solid #c1c1c1;\n  border-bottom: none !important;\n}\n  #add-edit-client .bordered-table-container input.search-input {\n  padding: 6px 12px;\n}\n  #add-edit-client .green-tabs {\n  display: flex;\n  flex-wrap: nowrap;\n  flex-direction: row;\n  column-gap: 1rem;\n  overflow-x: scroll;\n  overflow-y: hidden;\n  padding-top: 8px;\n  padding-inline: 8px;\n  background-color: #f3f3f3;\n  border-radius: 10rem;\n}\n  #add-edit-client .green-tabs button {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  flex-shrink: 0;\n  min-width: 200px;\n  min-height: min-content;\n  padding: 0.75rem 1.5rem;\n  border-radius: 2rem;\n  background-color: transparent;\n  color: #327e5f;\n  border: none !important;\n  outline: none !important;\n  transition: all ease-in-out 0.4s;\n}\n  #add-edit-client .green-tabs button.active {\n  background-color: #327e5f;\n  color: #fff;\n}\n  #add-edit-client .green-tabs::-webkit-scrollbar {\n  height: 8px;\n  position: absolute;\n}\n  #add-edit-client .green-tabs::-webkit-scrollbar-track {\n  background-color: transparent;\n  position: absolute;\n}\n  #add-edit-client .green-tabs::-webkit-scrollbar-thumb {\n  background-color: rgba(34, 34, 34, 0.1411764706);\n  border-radius: 10rem;\n  opacity: 0;\n  visibility: hidden;\n  transition: opacity ease-in-out 0.4s, visibility ease-in-out 0.4s;\n}\n  #add-edit-client .green-tabs:hover::-webkit-scrollbar-thumb {\n  opacity: 1;\n  visibility: visible;\n}\n  #collapsible-value-drivers .ant-collapse-header, \n  #collapsible-value-drivers .ant-collapse-content-box {\n  padding-inline: 0 !important;\n}\n  #collapsible-value-drivers .ant-collapse-header {\n  align-items: center;\n}\n  #collapsible-value-drivers .ant-collapse-header div:has(.ant-collapse-arrow) {\n  order: 1;\n  display: grid;\n  place-content: center;\n}\n  #collapsible-value-drivers .ant-collapse-header .ant-collapse-header-text {\n  flex: none;\n}\n  #collapsible-value-drivers .value-driver-separator {\n  border-top: 2px dashed #D8D8D8;\n  margin-top: 1.5rem;\n}\n/*# sourceMappingURL=add-edit-client.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEditClientComponent, { className: "AddEditClientComponent", filePath: "src\\app\\clients\\add-edit-client\\add-edit-client.component.ts", lineNumber: 27 });
})();

// src/app/clients/clients-routing.module.ts
var routePaths = new ClientRoutePaths();
var routes = [
  {
    path: "",
    pathMatch: "full",
    component: ClientListComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    }
  },
  // first child
  {
    path: "",
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    },
    children: [
      {
        path: routePaths.addClient,
        component: AddEditClientComponent
      },
      {
        path: routePaths.editClient + "/:id",
        component: AddEditClientComponent
      },
      {
        path: routePaths.viewClient + "/:id",
        component: AddEditClientComponent
      }
    ]
  }
];
var ClientsRoutingModule = class _ClientsRoutingModule {
  static \u0275fac = function ClientsRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientsRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ClientsRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/clients/clients.module.ts
var ClientsModule = class _ClientsModule {
  static \u0275fac = function ClientsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ClientsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ClientsModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [
    CommonModule,
    ClientsRoutingModule,
    NgZorroAntdModule,
    FormsModule,
    ReactiveFormsModule
  ] });
};
export {
  ClientsModule
};
//# sourceMappingURL=chunk-AMKGUHPE.js.map
