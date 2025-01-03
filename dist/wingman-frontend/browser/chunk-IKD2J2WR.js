import {
  NgZorroAntdModule,
  NzButtonComponent,
  NzCardComponent,
  NzDropDownADirective,
  NzDropDownDirective,
  NzDropdownMenuComponent,
  NzInputDirective,
  NzInputGroupComponent,
  NzInputGroupWhitSuffixOrPrefixDirective,
  NzMenuDirective,
  NzMenuItemComponent,
  NzModalComponent,
  NzModalContentDirective,
  NzOptionComponent,
  NzPaginationComponent,
  NzSelectComponent,
  NzSwitchComponent,
  NzTableCellDirective,
  NzTableComponent,
  NzTbodyComponent,
  NzThMeasureDirective,
  NzTheadComponent,
  NzTrDirective,
  NzTransitionPatchDirective,
  NzWaveDirective,
  RoutePaths
} from "./chunk-KDZULCDE.js";
import "./chunk-XS6PHJBR.js";
import {
  GlobalService,
  MastersApiPaths
} from "./chunk-UWCDSP4M.js";
import {
  ApiPaths,
  DefaultValueAccessor,
  FormsModule,
  HttpClient,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NzIconDirective,
  NzMessageService,
  RouterModule,
  ɵNgNoValidate
} from "./chunk-R5GALBJI.js";
import {
  CommonModule,
  NgForOf,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OXEMPSW3.js";
import "./chunk-4MWRP73S.js";

// src/app/masters/shared/services/masters.service.ts
var MastersService = class _MastersService {
  http = inject(HttpClient);
  api = new ApiPaths();
  r_api = new MastersApiPaths();
  getApi(path, params = {}) {
    return this.http.get(`${this.api.base_url}${path}`, { params });
  }
  postApi(path, data = {}, params = {}) {
    return this.http.post(`${this.api.base_url}${path}`, data, { params });
  }
  putApi(path, data = {}, params = {}) {
    return this.http.put(`${this.api.base_url}${path}`, data, { params });
  }
  patchApi(path, data = {}, params = {}) {
    return this.http.patch(`${this.api.base_url}${path}`, data, { params });
  }
  deleteApi(path, params = {}) {
    return this.http.delete(`${this.api.base_url}${path}`, { params });
  }
  static \u0275fac = function MastersService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MastersService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MastersService, factory: _MastersService.\u0275fac, providedIn: "root" });
};

// src/app/team/team.component.ts
var _c0 = () => ({ x: "auto" });
function TeamComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 18);
  }
}
function TeamComponent_tr_33_Template(rf, ctx) {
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
    \u0275\u0275elementStart(13, "td");
    \u0275\u0275text(14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "nz-switch", 19);
    \u0275\u0275listener("ngModelChange", function TeamComponent_tr_33_Template_nz_switch_ngModelChange_16_listener($event) {
      const industry_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onChangeStatus(industry_r3, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "td")(18, "span", 20)(19, "a", 21);
    \u0275\u0275element(20, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "nz-dropdown-menu", null, 2)(23, "ul", 23)(24, "li", 24);
    \u0275\u0275text(25, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "li", 24);
    \u0275\u0275text(27, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "li", 24);
    \u0275\u0275text(29, "Delete");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const industry_r3 = ctx.$implicit;
    const i_r5 = ctx.index;
    const menu_r6 = \u0275\u0275reference(22);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", i_r5 % 2 == 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r3.pageIndex - 1) * ctx_r3.pageSize + i_r5 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(industry_r3 == null ? null : industry_r3.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(industry_r3 == null ? null : industry_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(industry_r3 == null ? null : industry_r3.designation);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(industry_r3 == null ? null : industry_r3.usertype);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(industry_r3 == null ? null : industry_r3.contact);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(industry_r3 == null ? null : industry_r3.email);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", industry_r3 == null ? null : industry_r3.status);
    \u0275\u0275advance(3);
    \u0275\u0275property("nzDropdownMenu", menu_r6);
  }
}
function TeamComponent_ng_template_35_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r7 = \u0275\u0275nextContext().page;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r7);
  }
}
function TeamComponent_ng_template_35_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 25);
    \u0275\u0275element(1, "span", 26);
    \u0275\u0275text(2, " Previous");
    \u0275\u0275elementEnd();
  }
}
function TeamComponent_ng_template_35_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 25);
    \u0275\u0275text(1, "Next ");
    \u0275\u0275element(2, "span", 27);
    \u0275\u0275elementEnd();
  }
}
function TeamComponent_ng_template_35_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 25);
    \u0275\u0275text(1, "<<");
    \u0275\u0275elementEnd();
  }
}
function TeamComponent_ng_template_35_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 25);
    \u0275\u0275text(1, ">>");
    \u0275\u0275elementEnd();
  }
}
function TeamComponent_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, TeamComponent_ng_template_35_Case_0_Template, 2, 1, "a", 25)(1, TeamComponent_ng_template_35_Case_1_Template, 3, 0, "a", 25)(2, TeamComponent_ng_template_35_Case_2_Template, 3, 0, "a", 25)(3, TeamComponent_ng_template_35_Case_3_Template, 2, 0, "a", 25)(4, TeamComponent_ng_template_35_Case_4_Template, 2, 0, "a", 25);
  }
  if (rf & 2) {
    let tmp_5_0;
    const type_r8 = ctx.$implicit;
    \u0275\u0275conditional((tmp_5_0 = type_r8) === "page" ? 0 : tmp_5_0 === "prev" ? 1 : tmp_5_0 === "next" ? 2 : tmp_5_0 === "prev_5" ? 3 : tmp_5_0 === "next_5" ? 4 : -1);
  }
}
function TeamComponent_ng_container_38_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 28)(2, "div", 29);
    \u0275\u0275text(3, " Invite to Team ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 30);
    \u0275\u0275listener("click", function TeamComponent_ng_container_38_Template_span_click_4_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.handleCancel());
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 31)(6, "form")(7, "div", 32)(8, "label", 33);
    \u0275\u0275text(9, "User Name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(10, "input", 34);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 31)(12, "label", 33);
    \u0275\u0275text(13, "Designation");
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "input", 35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 31)(16, "label", 33);
    \u0275\u0275text(17, "User Type");
    \u0275\u0275elementEnd();
    \u0275\u0275element(18, "input", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 31)(20, "label", 33);
    \u0275\u0275text(21, "Mobile No.");
    \u0275\u0275elementEnd();
    \u0275\u0275element(22, "input", 37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "div", 31)(24, "label", 33);
    \u0275\u0275text(25, "Email ID");
    \u0275\u0275elementEnd();
    \u0275\u0275element(26, "input", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "div", 39)(28, "button", 40);
    \u0275\u0275text(29, " Invite User");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementContainerEnd();
  }
}
var TeamComponent = class _TeamComponent {
  http;
  message;
  gs;
  constructor(http, message, gs) {
    this.http = http;
    this.message = message;
    this.gs = gs;
  }
  industries;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 2;
  isLoading = false;
  filterSearch = "";
  statusFilter;
  isVisible = false;
  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: "Team",
        routerLink: "/masters/teams"
      }
    ];
    this.gs.g_options = [
      {
        type: "button",
        title: "+ Create ",
        // routerLink: '/masters/focus-geography/add',
        function: () => this.showModal()
      }
    ];
    this.industries = [
      {
        id: `#ggg`,
        name: "Ahaan Pathare",
        designation: `Ass. Manager`,
        usertype: `Superuser`,
        contact: `7984585773`,
        email: `xyz@gmail.com`,
        status: true
      },
      {
        id: `#ggg`,
        name: "Akshat Hasan",
        designation: `Ass. Manager`,
        usertype: `Superuser`,
        contact: `7984585773`,
        email: `xyz@gmail.com`,
        status: true
      },
      {
        id: `#ggg`,
        name: "Ahaan Pathare",
        designation: `Ass. Manager`,
        usertype: `Superuser`,
        contact: `7984585773`,
        email: `xyz@gmail.com`,
        status: true
      },
      {
        id: `#ggg`,
        name: "Ahaan Pathare",
        designation: `Ass. Manager`,
        usertype: `Superuser`,
        contact: `7984585773`,
        email: `xyz@gmail.com`,
        status: true
      }
    ];
    this.totalCount = this.industries.length;
  }
  onFilterSearch() {
  }
  onFilterStatus() {
  }
  editIndustry(industry) {
  }
  onChangeStatus(industry, status) {
  }
  // Show modal
  showModal() {
    this.isVisible = true;
  }
  // Hide modal and reset form
  handleCancel() {
    this.isVisible = false;
  }
  onSubmit() {
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  static \u0275fac = function TeamComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamComponent)(\u0275\u0275directiveInject(MastersService), \u0275\u0275directiveInject(NzMessageService), \u0275\u0275directiveInject(GlobalService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TeamComponent, selectors: [["app-team"]], decls: 39, vars: 24, consts: [["suffixIconSearch", ""], ["renderItemTemplate", ""], ["menu", "nzDropdownMenu"], ["nzBorderless", "", "nzHoverable", ""], [1, "row", "align-items-center", "mb-3"], [1, "col-md-4"], [1, "filter-input-group", 3, "nzPrefix"], ["type", "text", "nz-input", "", "placeholder", "Search by Name", 3, "ngModelChange", "ngModel"], [1, "col-md-3"], ["nzPlaceHolder", "Filter by Status", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "ngModel"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "table-container"], [3, "nzData", "nzFrontPagination", "nzPageIndex", "nzPageSize", "nzTotal", "nzShowSizeChanger", "nzLoading", "nzShowPagination", "nzScroll"], [3, "colored-tr", 4, "ngFor", "ngForOf"], [3, "nzPageIndex", "nzPageSize", "nzTotal", "nzItemRender"], [3, "nzVisibleChange", "nzVisible", "nzWidth", "nzClosable", "nzFooter"], [4, "nzModalContent"], ["nz-icon", "", "nzType", "search"], [3, "ngModelChange", "ngModel"], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", ""], [1, "font-12", "font-400"], ["nz-icon", "", "nzType", "left", 1, "font-14"], ["nz-icon", "", "nzType", "right", 1, "font-14"], [1, "modal-header-Tiber"], [1, "text-white", "w-100"], ["nz-icon", "", "nzType", "close", "nzTheme", "outline", 1, "modal-close-icon", "text-white", 3, "click"], [1, "mt-4"], [1, "mt-5"], [1, "font-16", "font-400", "text-2222", "mb-1"], ["type", "text", "nz-input", "", "placeholder", "Name", 1, "filter-input"], ["type", "text", "nz-input", "", "placeholder", "Select", 1, "filter-input"], ["type", "text", "nz-input", "", "placeholder", "select", 1, "filter-input"], ["type", "text", "nz-input", "", "placeholder", "Mobile Number", 1, "filter-input"], ["type", "text", "nz-input", "", "placeholder", "Email Id", 1, "filter-input"], [1, "d-flex", "justify-content-end", "mt-5"], ["nz-button", "", 1, "invite-btn"]], template: function TeamComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 3)(1, "div", 4)(2, "div", 5)(3, "nz-input-group", 6)(4, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function TeamComponent_Template_input_ngModelChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function TeamComponent_Template_input_ngModelChange_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilterSearch());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, TeamComponent_ng_template_5_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 8)(8, "nz-select", 9);
      \u0275\u0275twoWayListener("ngModelChange", function TeamComponent_Template_nz_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function TeamComponent_Template_nz_select_ngModelChange_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilterStatus());
      });
      \u0275\u0275element(9, "nz-option", 10)(10, "nz-option", 11);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 12)(12, "nz-table", 13)(13, "thead")(14, "tr")(15, "th");
      \u0275\u0275text(16, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "th");
      \u0275\u0275text(18, "ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "th");
      \u0275\u0275text(20, "User Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "th");
      \u0275\u0275text(22, "Designation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "th");
      \u0275\u0275text(24, "User Type");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "th");
      \u0275\u0275text(26, "Mobile No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "th");
      \u0275\u0275text(28, "Email ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "th");
      \u0275\u0275text(30, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275element(31, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "tbody");
      \u0275\u0275template(33, TeamComponent_tr_33_Template, 30, 11, "tr", 14);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(34, "nz-pagination", 15);
      \u0275\u0275template(35, TeamComponent_ng_template_35_Template, 5, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "nz-modal", 16);
      \u0275\u0275twoWayListener("nzVisibleChange", function TeamComponent_Template_nz_modal_nzVisibleChange_37_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isVisible, $event) || (ctx.isVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275template(38, TeamComponent_ng_container_38_Template, 30, 0, "ng-container", 17);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const suffixIconSearch_r10 = \u0275\u0275reference(6);
      const renderItemTemplate_r11 = \u0275\u0275reference(36);
      \u0275\u0275advance(3);
      \u0275\u0275property("nzPrefix", suffixIconSearch_r10);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", true);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", false);
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.industries)("nzFrontPagination", false)("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzShowSizeChanger", false)("nzLoading", ctx.isLoading)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(23, _c0));
      \u0275\u0275advance(21);
      \u0275\u0275property("ngForOf", ctx.industries);
      \u0275\u0275advance();
      \u0275\u0275property("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzItemRender", renderItemTemplate_r11);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isVisible);
      \u0275\u0275property("nzWidth", 500)("nzClosable", false)("nzFooter", null);
    }
  }, dependencies: [NgForOf, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, NzModalComponent, NzModalContentDirective, NzPaginationComponent, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], styles: ["\n\nbutton.breadcrumb-btn[_ngcontent-%COMP%] {\n  background-color: #327E5F;\n}\nth[_ngcontent-%COMP%], \ntd[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\ntable[_ngcontent-%COMP%] {\n  table-layout: auto;\n  width: 100%;\n}\n.modal-header-Tiber[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  padding: 7px 24px;\n  background-color: #266149;\n  border-radius: 0.75rem 0.75rem 0 0;\n  color: #fff;\n}\n  .ant-modal {\n  border-radius: 13px !important;\n  overflow: hidden;\n}\n.modal-close-icon[_ngcontent-%COMP%] {\n  display: flex;\n  position: absolute;\n  top: 10px;\n  right: 10px;\n  font-size: 14px;\n  font-weight: 400;\n  cursor: pointer;\n}\n.filter-input[_ngcontent-%COMP%] {\n  border-radius: 6px;\n  height: 36px;\n}\n.invite-btn[_ngcontent-%COMP%] {\n  background-color: #266149;\n  border-radius: 40px;\n  color: #fff;\n  height: 37px;\n  font-size: 14px;\n  font-weight: 500;\n}\n/*# sourceMappingURL=team.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TeamComponent, { className: "TeamComponent", filePath: "src\\app\\team\\team.component.ts", lineNumber: 12 });
})();

// src/app/team/team.module.ts
var globalRoutes = new RoutePaths();
var routes = [
  {
    path: "",
    pathMatch: "full",
    component: TeamComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    }
  },
  {
    path: "**",
    redirectTo: `/${globalRoutes.teams}`
  }
];
var TeamModule = class _TeamModule {
  static \u0275fac = function TeamModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TeamModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _TeamModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, NgZorroAntdModule, FormsModule, RouterModule.forChild(routes)] });
};
export {
  TeamModule
};
//# sourceMappingURL=chunk-IKD2J2WR.js.map
