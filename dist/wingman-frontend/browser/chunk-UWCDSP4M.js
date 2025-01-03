import {
  ApiPaths,
  FormArray,
  FormGroup,
  HttpClient,
  NzMessageService
} from "./chunk-R5GALBJI.js";
import {
  inject,
  ɵɵdefineInjectable
} from "./chunk-OXEMPSW3.js";

// src/app/shared/services/http.service.ts
var HttpService = class _HttpService {
  http = inject(HttpClient);
  api = new ApiPaths();
  constructor() {
  }
  getApi(path, params = {}, responseType = "json") {
    return this.http.get(`${this.api.base_url}${path}`, {
      params,
      responseType
    });
  }
  postApi(path, formData = {}, params = {}) {
    return this.http.post(`${this.api.base_url}${path}`, formData, {
      params
    });
  }
  putApi(path, formData = {}, params = {}) {
    return this.http.put(`${this.api.base_url}${path}`, formData, {
      params
    });
  }
  patchApi(path, formData = {}, params = {}) {
    return this.http.patch(`${this.api.base_url}${path}`, formData, {
      params
    });
  }
  deleteApi(path, params = {}) {
    return this.http.delete(`${this.api.base_url}${path}`, { params });
  }
  static \u0275fac = function HttpService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HttpService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _HttpService, factory: _HttpService.\u0275fac, providedIn: "root" });
};

// src/app/masters/shared/MastersAPIPaths.ts
var MastersApiPaths = class {
  //industry module
  get_industry = `industries/`;
  //product module
  get_products = `products/`;
  //focus geography
  get_focus_geography = `geographies/`;
  //input assumptions
  get_input_assumptions = `input-assumptions/`;
  search_input_assumptions = `input-assumption/search/`;
  // Value Driver Category
  valueDriverCategory = "value-driver-categories";
  valueDriverCategoryComponent = "value-driver-category-components";
};

// src/app/shared/global.variables.ts
var websitePattern = /(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z0-9]{2,}(\.[a-zA-Z0-9]{2,})(\.[a-zA-Z0-9]{2,})?/;
var phonePattern = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/;
var importDataApiPath = "import-data/";
var exportDataApiPath = "export-data/";

// src/app/shared/services/global.service.ts
var GlobalService = class _GlobalService {
  http = inject(HttpService);
  message = inject(NzMessageService);
  masterApiPaths = new MastersApiPaths();
  constructor() {
  }
  isAuthPage = true;
  breadcrumbs = [];
  g_options = [];
  industryList = [];
  productList = [];
  geographyList = [];
  units = [];
  getUnits() {
    this.http.getApi(`units/`).subscribe({
      next: (res) => {
        this.units = res;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong while fetching units");
      }
    });
  }
  getIndustryList() {
    this.http.getApi(`${this.masterApiPaths.get_industry}`).subscribe({
      next: (res) => {
        this.industryList = res;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong while fetching industry list");
      }
    });
  }
  getProductList() {
    this.http.getApi(`${this.masterApiPaths.get_products}`).subscribe({
      next: (res) => {
        this.productList = res;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong while fetching product list");
      }
    });
  }
  getGeographyList() {
    this.http.getApi(`${this.masterApiPaths.get_focus_geography}`).subscribe({
      next: (res) => {
        this.geographyList = res;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong while fetching geography list");
      }
    });
  }
  userDetails;
  verifyUser() {
    this.http.getApi(`verify-user/`).subscribe({
      next: (res) => {
        this.userDetails = res;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Could not verify user");
      }
    });
  }
  postImportData(file, table_name) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("table_name", table_name);
    this.http.postApi(importDataApiPath, formData).subscribe({
      next: (res) => {
        this.message.success("Imported successfully");
        this.getIndustryList();
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  getExportData(table_name) {
    this.http.getApi(exportDataApiPath, { model: table_name }, "blob").subscribe({
      next: (res) => {
        const url = window.URL.createObjectURL(res);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${table_name}_export.xlsx`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  createTemplateCSV(modelName, headers) {
    const csvContent = headers.join(",") + "\n";
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${modelName}_template.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  markAllFieldsAsDirtyAndTouched(control, parentKey = "") {
    if (control instanceof FormGroup) {
      Object.entries(control.controls).forEach(([key, childControl]) => {
        this.markAllFieldsAsDirtyAndTouched(childControl, key);
      });
    } else if (control instanceof FormArray) {
      control.controls.forEach((childControl, index) => {
        this.markAllFieldsAsDirtyAndTouched(childControl, `${parentKey}[${index}]`);
      });
    } else {
      if (control.invalid) {
        console.log("Invalid Control:", parentKey || "Unnamed Control");
      }
      control.markAsDirty();
      control.markAsTouched();
      control.updateValueAndValidity();
    }
  }
  static \u0275fac = function GlobalService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GlobalService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _GlobalService, factory: _GlobalService.\u0275fac, providedIn: "root" });
};

export {
  HttpService,
  MastersApiPaths,
  websitePattern,
  phonePattern,
  GlobalService
};
//# sourceMappingURL=chunk-UWCDSP4M.js.map
