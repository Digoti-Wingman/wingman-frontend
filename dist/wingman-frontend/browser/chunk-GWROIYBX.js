import {
  NZ_MODAL_DATA,
  NzButtonComponent,
  NzButtonModule,
  NzTransitionPatchDirective,
  NzWaveDirective
} from "./chunk-KDZULCDE.js";
import {
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-OXEMPSW3.js";

// src/app/masters/shared/MastersRoutePaths.ts
var industryRoute = "industry";
var productRoute = "product";
var focusGeographyRoute = "focus-geography";
var inputAssumptionsRoute = "input-assumptions";
var valueDriverCategoryRoute = "value-driver-category";

// src/app/shared/components/delete-confirmation/delete-confirmation.component.ts
var DeleteConfirmationComponent = class _DeleteConfirmationComponent {
  data;
  constructor(data) {
    this.data = data;
  }
  cancel() {
    this.data?.onCancel();
  }
  confirm() {
    this.data?.onConfirm();
  }
  static \u0275fac = function DeleteConfirmationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeleteConfirmationComponent)(\u0275\u0275directiveInject(NZ_MODAL_DATA));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeleteConfirmationComponent, selectors: [["app-delete-confirmation"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 1, consts: [[1, "delete-confirmation__content__message"], [1, "d-flex", "justify-content-end", "mt-4"], ["nz-button", "", 1, "cancel-btn", "mr-2", 3, "click"], ["nz-button", "", 1, "delete-btn", 3, "click"]], template: function DeleteConfirmationComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "p", 0);
      \u0275\u0275text(1);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "div", 1)(3, "button", 2);
      \u0275\u0275listener("click", function DeleteConfirmationComponent_Template_button_click_3_listener() {
        return ctx.cancel();
      });
      \u0275\u0275text(4, " Cancel ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 3);
      \u0275\u0275listener("click", function DeleteConfirmationComponent_Template_button_click_5_listener() {
        return ctx.confirm();
      });
      \u0275\u0275text(6, "Delete");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" Are you sure you want to delete this ", ctx.data.title, "? ");
    }
  }, dependencies: [NzButtonModule, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective], styles: ["\n\nbutton[nz-button].cancel-btn[_ngcontent-%COMP%], \nbutton[nz-button].delete-btn[_ngcontent-%COMP%] {\n  height: auto;\n  padding: 4px 12px;\n  border-radius: 10rem;\n  box-sizing: border-box;\n  border: 1px solid #327e5f;\n}\nbutton[nz-button].cancel-btn[_ngcontent-%COMP%] {\n  color: #327e5f;\n  background-color: #fff;\n}\nbutton[nz-button].delete-btn[_ngcontent-%COMP%] {\n  color: #fff;\n  background-color: #327e5f;\n}\n/*# sourceMappingURL=delete-confirmation.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeleteConfirmationComponent, { className: "DeleteConfirmationComponent", filePath: "src\\app\\shared\\components\\delete-confirmation\\delete-confirmation.component.ts", lineNumber: 43 });
})();

export {
  industryRoute,
  productRoute,
  focusGeographyRoute,
  inputAssumptionsRoute,
  valueDriverCategoryRoute,
  DeleteConfirmationComponent
};
//# sourceMappingURL=chunk-GWROIYBX.js.map
