import {
  QUILL_CONFIG_TOKEN,
  QuillEditorComponent,
  QuillModule
} from "./chunk-ONB7ZVZ5.js";
import {
  quill_default,
  require_lodash
} from "./chunk-RKJKWIUB.js";
import {
  DeleteConfirmationComponent,
  focusGeographyRoute,
  industryRoute,
  inputAssumptionsRoute,
  productRoute,
  valueDriverCategoryRoute
} from "./chunk-GWROIYBX.js";
import {
  NZ_MODAL_DATA,
  NgZorroAntdModule,
  NzButtonComponent,
  NzButtonModule,
  NzCardComponent,
  NzColDirective,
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
  NzPopoverDirective,
  NzRowDirective,
  NzSelectComponent,
  NzSwitchComponent,
  NzTableCellDirective,
  NzTableComponent,
  NzTbodyComponent,
  NzThMeasureDirective,
  NzTheadComponent,
  NzTrDirective,
  NzTransitionPatchDirective,
  NzUploadComponent,
  NzUploadModule,
  NzWaveDirective,
  RoutePaths
} from "./chunk-KDZULCDE.js";
import "./chunk-XS6PHJBR.js";
import {
  GlobalService,
  HttpService,
  MastersApiPaths
} from "./chunk-UWCDSP4M.js";
import {
  ActivatedRoute,
  DefaultValueAccessor,
  FormArrayName,
  FormBuilder,
  FormControl,
  FormControlName,
  FormGroupDirective,
  FormGroupName,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgModel,
  NumberValueAccessor,
  NzIconDirective,
  NzIconModule,
  NzMessageService,
  ReactiveFormsModule,
  Router,
  RouterLink,
  RouterModule,
  Validators,
  provideHttpClient,
  ɵNgNoValidate
} from "./chunk-R5GALBJI.js";
import {
  BehaviorSubject,
  CommonModule,
  DatePipe,
  DecimalPipe,
  NgClass,
  NgForOf,
  NgIf,
  Subscription,
  TitleCasePipe,
  UpperCasePipe,
  debounceTime,
  inject,
  switchMap,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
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
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵpureFunction3,
  ɵɵpureFunction4,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OXEMPSW3.js";
import {
  __commonJS,
  __spreadValues,
  __toESM
} from "./chunk-4MWRP73S.js";

// node_modules/quill-delta-to-html/dist/commonjs/value-types.js
var require_value_types = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/value-types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var NewLine = "\n";
    exports.NewLine = NewLine;
    var ListType;
    (function(ListType2) {
      ListType2["Ordered"] = "ordered";
      ListType2["Bullet"] = "bullet";
      ListType2["Checked"] = "checked";
      ListType2["Unchecked"] = "unchecked";
    })(ListType || (ListType = {}));
    exports.ListType = ListType;
    var ScriptType;
    (function(ScriptType2) {
      ScriptType2["Sub"] = "sub";
      ScriptType2["Super"] = "super";
    })(ScriptType || (ScriptType = {}));
    exports.ScriptType = ScriptType;
    var DirectionType;
    (function(DirectionType2) {
      DirectionType2["Rtl"] = "rtl";
    })(DirectionType || (DirectionType = {}));
    exports.DirectionType = DirectionType;
    var AlignType;
    (function(AlignType2) {
      AlignType2["Left"] = "left";
      AlignType2["Center"] = "center";
      AlignType2["Right"] = "right";
      AlignType2["Justify"] = "justify";
    })(AlignType || (AlignType = {}));
    exports.AlignType = AlignType;
    var DataType;
    (function(DataType2) {
      DataType2["Image"] = "image";
      DataType2["Video"] = "video";
      DataType2["Formula"] = "formula";
      DataType2["Text"] = "text";
    })(DataType || (DataType = {}));
    exports.DataType = DataType;
    var GroupType;
    (function(GroupType2) {
      GroupType2["Block"] = "block";
      GroupType2["InlineGroup"] = "inline-group";
      GroupType2["List"] = "list";
      GroupType2["Video"] = "video";
      GroupType2["Table"] = "table";
    })(GroupType || (GroupType = {}));
    exports.GroupType = GroupType;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/InsertData.js
var require_InsertData = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/InsertData.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var InsertDataQuill = /* @__PURE__ */ function() {
      function InsertDataQuill2(type, value) {
        this.type = type;
        this.value = value;
      }
      return InsertDataQuill2;
    }();
    exports.InsertDataQuill = InsertDataQuill;
    var InsertDataCustom = /* @__PURE__ */ function() {
      function InsertDataCustom2(type, value) {
        this.type = type;
        this.value = value;
      }
      return InsertDataCustom2;
    }();
    exports.InsertDataCustom = InsertDataCustom;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/DeltaInsertOp.js
var require_DeltaInsertOp = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/DeltaInsertOp.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : {
        "default": mod
      };
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var value_types_1 = require_value_types();
    var InsertData_1 = require_InsertData();
    var lodash_isequal_1 = __importDefault(require_lodash());
    var DeltaInsertOp = function() {
      function DeltaInsertOp2(insertVal, attrs) {
        if (typeof insertVal === "string") {
          insertVal = new InsertData_1.InsertDataQuill(value_types_1.DataType.Text, insertVal + "");
        }
        this.insert = insertVal;
        this.attributes = attrs || {};
      }
      DeltaInsertOp2.createNewLineOp = function() {
        return new DeltaInsertOp2(value_types_1.NewLine);
      };
      DeltaInsertOp2.prototype.isContainerBlock = function() {
        return this.isBlockquote() || this.isList() || this.isTable() || this.isCodeBlock() || this.isHeader() || this.isBlockAttribute() || this.isCustomTextBlock();
      };
      DeltaInsertOp2.prototype.isBlockAttribute = function() {
        var attrs = this.attributes;
        return !!(attrs.align || attrs.direction || attrs.indent);
      };
      DeltaInsertOp2.prototype.isBlockquote = function() {
        return !!this.attributes.blockquote;
      };
      DeltaInsertOp2.prototype.isHeader = function() {
        return !!this.attributes.header;
      };
      DeltaInsertOp2.prototype.isTable = function() {
        return !!this.attributes.table;
      };
      DeltaInsertOp2.prototype.isSameHeaderAs = function(op) {
        return op.attributes.header === this.attributes.header && this.isHeader();
      };
      DeltaInsertOp2.prototype.hasSameAdiAs = function(op) {
        return this.attributes.align === op.attributes.align && this.attributes.direction === op.attributes.direction && this.attributes.indent === op.attributes.indent;
      };
      DeltaInsertOp2.prototype.hasSameIndentationAs = function(op) {
        return this.attributes.indent === op.attributes.indent;
      };
      DeltaInsertOp2.prototype.hasSameAttr = function(op) {
        return lodash_isequal_1.default(this.attributes, op.attributes);
      };
      DeltaInsertOp2.prototype.hasHigherIndentThan = function(op) {
        return (Number(this.attributes.indent) || 0) > (Number(op.attributes.indent) || 0);
      };
      DeltaInsertOp2.prototype.isInline = function() {
        return !(this.isContainerBlock() || this.isVideo() || this.isCustomEmbedBlock());
      };
      DeltaInsertOp2.prototype.isCodeBlock = function() {
        return !!this.attributes["code-block"];
      };
      DeltaInsertOp2.prototype.hasSameLangAs = function(op) {
        return this.attributes["code-block"] === op.attributes["code-block"];
      };
      DeltaInsertOp2.prototype.isJustNewline = function() {
        return this.insert.value === value_types_1.NewLine;
      };
      DeltaInsertOp2.prototype.isList = function() {
        return this.isOrderedList() || this.isBulletList() || this.isCheckedList() || this.isUncheckedList();
      };
      DeltaInsertOp2.prototype.isOrderedList = function() {
        return this.attributes.list === value_types_1.ListType.Ordered;
      };
      DeltaInsertOp2.prototype.isBulletList = function() {
        return this.attributes.list === value_types_1.ListType.Bullet;
      };
      DeltaInsertOp2.prototype.isCheckedList = function() {
        return this.attributes.list === value_types_1.ListType.Checked;
      };
      DeltaInsertOp2.prototype.isUncheckedList = function() {
        return this.attributes.list === value_types_1.ListType.Unchecked;
      };
      DeltaInsertOp2.prototype.isACheckList = function() {
        return this.attributes.list == value_types_1.ListType.Unchecked || this.attributes.list === value_types_1.ListType.Checked;
      };
      DeltaInsertOp2.prototype.isSameListAs = function(op) {
        return !!op.attributes.list && (this.attributes.list === op.attributes.list || op.isACheckList() && this.isACheckList());
      };
      DeltaInsertOp2.prototype.isSameTableRowAs = function(op) {
        return !!op.isTable() && this.isTable() && this.attributes.table === op.attributes.table;
      };
      DeltaInsertOp2.prototype.isText = function() {
        return this.insert.type === value_types_1.DataType.Text;
      };
      DeltaInsertOp2.prototype.isImage = function() {
        return this.insert.type === value_types_1.DataType.Image;
      };
      DeltaInsertOp2.prototype.isFormula = function() {
        return this.insert.type === value_types_1.DataType.Formula;
      };
      DeltaInsertOp2.prototype.isVideo = function() {
        return this.insert.type === value_types_1.DataType.Video;
      };
      DeltaInsertOp2.prototype.isLink = function() {
        return this.isText() && !!this.attributes.link;
      };
      DeltaInsertOp2.prototype.isCustomEmbed = function() {
        return this.insert instanceof InsertData_1.InsertDataCustom;
      };
      DeltaInsertOp2.prototype.isCustomEmbedBlock = function() {
        return this.isCustomEmbed() && !!this.attributes.renderAsBlock;
      };
      DeltaInsertOp2.prototype.isCustomTextBlock = function() {
        return this.isText() && !!this.attributes.renderAsBlock;
      };
      DeltaInsertOp2.prototype.isMentions = function() {
        return this.isText() && !!this.attributes.mentions;
      };
      return DeltaInsertOp2;
    }();
    exports.DeltaInsertOp = DeltaInsertOp;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/helpers/url.js
var require_url = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/helpers/url.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    function sanitize(str) {
      var val = str;
      val = val.replace(/^\s*/gm, "");
      var whiteList = /^((https?|s?ftp|file|blob|mailto|tel):|#|\/|data:image\/)/;
      if (whiteList.test(val)) {
        return val;
      }
      return "unsafe:" + val;
    }
    exports.sanitize = sanitize;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/funcs-html.js
var require_funcs_html = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/funcs-html.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var EncodeTarget;
    (function(EncodeTarget2) {
      EncodeTarget2[EncodeTarget2["Html"] = 0] = "Html";
      EncodeTarget2[EncodeTarget2["Url"] = 1] = "Url";
    })(EncodeTarget || (EncodeTarget = {}));
    function makeStartTag(tag, attrs) {
      if (attrs === void 0) {
        attrs = void 0;
      }
      if (!tag) {
        return "";
      }
      var attrsStr = "";
      if (attrs) {
        var arrAttrs = [].concat(attrs);
        attrsStr = arrAttrs.map(function(attr) {
          return attr.key + (attr.value ? '="' + attr.value + '"' : "");
        }).join(" ");
      }
      var closing = ">";
      if (tag === "img" || tag === "br") {
        closing = "/>";
      }
      return attrsStr ? "<" + tag + " " + attrsStr + closing : "<" + tag + closing;
    }
    exports.makeStartTag = makeStartTag;
    function makeEndTag(tag) {
      if (tag === void 0) {
        tag = "";
      }
      return tag && "</" + tag + ">" || "";
    }
    exports.makeEndTag = makeEndTag;
    function decodeHtml(str) {
      return encodeMappings(EncodeTarget.Html).reduce(decodeMapping, str);
    }
    exports.decodeHtml = decodeHtml;
    function encodeHtml(str, preventDoubleEncoding) {
      if (preventDoubleEncoding === void 0) {
        preventDoubleEncoding = true;
      }
      if (preventDoubleEncoding) {
        str = decodeHtml(str);
      }
      return encodeMappings(EncodeTarget.Html).reduce(encodeMapping, str);
    }
    exports.encodeHtml = encodeHtml;
    function encodeLink(str) {
      var linkMaps = encodeMappings(EncodeTarget.Url);
      var decoded = linkMaps.reduce(decodeMapping, str);
      return linkMaps.reduce(encodeMapping, decoded);
    }
    exports.encodeLink = encodeLink;
    function encodeMappings(mtype) {
      var maps = [["&", "&amp;"], ["<", "&lt;"], [">", "&gt;"], ['"', "&quot;"], ["'", "&#x27;"], ["\\/", "&#x2F;"], ["\\(", "&#40;"], ["\\)", "&#41;"]];
      if (mtype === EncodeTarget.Html) {
        return maps.filter(function(_a) {
          var v = _a[0], _ = _a[1];
          return v.indexOf("(") === -1 && v.indexOf(")") === -1;
        });
      } else {
        return maps.filter(function(_a) {
          var v = _a[0], _ = _a[1];
          return v.indexOf("/") === -1;
        });
      }
    }
    function encodeMapping(str, mapping) {
      return str.replace(new RegExp(mapping[0], "g"), mapping[1]);
    }
    function decodeMapping(str, mapping) {
      return str.replace(new RegExp(mapping[1], "g"), mapping[0].replace("\\", ""));
    }
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/OpLinkSanitizer.js
var require_OpLinkSanitizer = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/OpLinkSanitizer.js"(exports) {
    "use strict";
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
      }
      result["default"] = mod;
      return result;
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var url = __importStar(require_url());
    var funcs_html_1 = require_funcs_html();
    var OpLinkSanitizer = function() {
      function OpLinkSanitizer2() {
      }
      OpLinkSanitizer2.sanitize = function(link, options) {
        var sanitizerFn = function() {
          return void 0;
        };
        if (options && typeof options.urlSanitizer === "function") {
          sanitizerFn = options.urlSanitizer;
        }
        var result = sanitizerFn(link);
        return typeof result === "string" ? result : funcs_html_1.encodeLink(url.sanitize(link));
      };
      return OpLinkSanitizer2;
    }();
    exports.OpLinkSanitizer = OpLinkSanitizer;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/mentions/MentionSanitizer.js
var require_MentionSanitizer = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/mentions/MentionSanitizer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var OpLinkSanitizer_1 = require_OpLinkSanitizer();
    var MentionSanitizer = function() {
      function MentionSanitizer2() {
      }
      MentionSanitizer2.sanitize = function(dirtyObj, sanitizeOptions) {
        var cleanObj = {};
        if (!dirtyObj || typeof dirtyObj !== "object") {
          return cleanObj;
        }
        if (dirtyObj.class && MentionSanitizer2.IsValidClass(dirtyObj.class)) {
          cleanObj.class = dirtyObj.class;
        }
        if (dirtyObj.id && MentionSanitizer2.IsValidId(dirtyObj.id)) {
          cleanObj.id = dirtyObj.id;
        }
        if (MentionSanitizer2.IsValidTarget(dirtyObj.target + "")) {
          cleanObj.target = dirtyObj.target;
        }
        if (dirtyObj.avatar) {
          cleanObj.avatar = OpLinkSanitizer_1.OpLinkSanitizer.sanitize(dirtyObj.avatar + "", sanitizeOptions);
        }
        if (dirtyObj["end-point"]) {
          cleanObj["end-point"] = OpLinkSanitizer_1.OpLinkSanitizer.sanitize(dirtyObj["end-point"] + "", sanitizeOptions);
        }
        if (dirtyObj.slug) {
          cleanObj.slug = dirtyObj.slug + "";
        }
        return cleanObj;
      };
      MentionSanitizer2.IsValidClass = function(classAttr) {
        return !!classAttr.match(/^[a-zA-Z0-9_\-]{1,500}$/i);
      };
      MentionSanitizer2.IsValidId = function(idAttr) {
        return !!idAttr.match(/^[a-zA-Z0-9_\-\:\.]{1,500}$/i);
      };
      MentionSanitizer2.IsValidTarget = function(target) {
        return ["_self", "_blank", "_parent", "_top"].indexOf(target) > -1;
      };
      return MentionSanitizer2;
    }();
    exports.MentionSanitizer = MentionSanitizer;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/helpers/array.js
var require_array = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/helpers/array.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    function preferSecond(arr) {
      if (arr.length === 0) {
        return null;
      }
      return arr.length >= 2 ? arr[1] : arr[0];
    }
    exports.preferSecond = preferSecond;
    function flatten(arr) {
      return arr.reduce(function(pv, v) {
        return pv.concat(Array.isArray(v) ? flatten(v) : v);
      }, []);
    }
    exports.flatten = flatten;
    function find(arr, predicate) {
      if (Array.prototype.find) {
        return Array.prototype.find.call(arr, predicate);
      }
      for (var i = 0; i < arr.length; i++) {
        if (predicate(arr[i])) return arr[i];
      }
      return void 0;
    }
    exports.find = find;
    function groupConsecutiveElementsWhile(arr, predicate) {
      var groups = [];
      var currElm, currGroup;
      for (var i = 0; i < arr.length; i++) {
        currElm = arr[i];
        if (i > 0 && predicate(currElm, arr[i - 1])) {
          currGroup = groups[groups.length - 1];
          currGroup.push(currElm);
        } else {
          groups.push([currElm]);
        }
      }
      return groups.map(function(g) {
        return g.length === 1 ? g[0] : g;
      });
    }
    exports.groupConsecutiveElementsWhile = groupConsecutiveElementsWhile;
    function sliceFromReverseWhile(arr, startIndex, predicate) {
      var result = {
        elements: [],
        sliceStartsAt: -1
      };
      for (var i = startIndex; i >= 0; i--) {
        if (!predicate(arr[i])) {
          break;
        }
        result.sliceStartsAt = i;
        result.elements.unshift(arr[i]);
      }
      return result;
    }
    exports.sliceFromReverseWhile = sliceFromReverseWhile;
    function intersperse(arr, item) {
      return arr.reduce(function(pv, v, index) {
        pv.push(v);
        if (index < arr.length - 1) {
          pv.push(item);
        }
        return pv;
      }, []);
    }
    exports.intersperse = intersperse;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/OpAttributeSanitizer.js
var require_OpAttributeSanitizer = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/OpAttributeSanitizer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var value_types_1 = require_value_types();
    var MentionSanitizer_1 = require_MentionSanitizer();
    var array_1 = require_array();
    var OpLinkSanitizer_1 = require_OpLinkSanitizer();
    var OpAttributeSanitizer = function() {
      function OpAttributeSanitizer2() {
      }
      OpAttributeSanitizer2.sanitize = function(dirtyAttrs, sanitizeOptions) {
        var cleanAttrs = {};
        if (!dirtyAttrs || typeof dirtyAttrs !== "object") {
          return cleanAttrs;
        }
        var booleanAttrs = ["bold", "italic", "underline", "strike", "code", "blockquote", "code-block", "renderAsBlock"];
        var colorAttrs = ["background", "color"];
        var font = dirtyAttrs.font, size = dirtyAttrs.size, link = dirtyAttrs.link, script = dirtyAttrs.script, list = dirtyAttrs.list, header = dirtyAttrs.header, align = dirtyAttrs.align, direction = dirtyAttrs.direction, indent = dirtyAttrs.indent, mentions = dirtyAttrs.mentions, mention = dirtyAttrs.mention, width = dirtyAttrs.width, target = dirtyAttrs.target, rel = dirtyAttrs.rel;
        var codeBlock = dirtyAttrs["code-block"];
        var sanitizedAttrs = booleanAttrs.concat(colorAttrs, ["font", "size", "link", "script", "list", "header", "align", "direction", "indent", "mentions", "mention", "width", "target", "rel", "code-block"]);
        booleanAttrs.forEach(function(prop) {
          var v = dirtyAttrs[prop];
          if (v) {
            cleanAttrs[prop] = !!v;
          }
        });
        colorAttrs.forEach(function(prop) {
          var val = dirtyAttrs[prop];
          if (val && (OpAttributeSanitizer2.IsValidHexColor(val + "") || OpAttributeSanitizer2.IsValidColorLiteral(val + "") || OpAttributeSanitizer2.IsValidRGBColor(val + ""))) {
            cleanAttrs[prop] = val;
          }
        });
        if (font && OpAttributeSanitizer2.IsValidFontName(font + "")) {
          cleanAttrs.font = font;
        }
        if (size && OpAttributeSanitizer2.IsValidSize(size + "")) {
          cleanAttrs.size = size;
        }
        if (width && OpAttributeSanitizer2.IsValidWidth(width + "")) {
          cleanAttrs.width = width;
        }
        if (link) {
          cleanAttrs.link = OpLinkSanitizer_1.OpLinkSanitizer.sanitize(link + "", sanitizeOptions);
        }
        if (target && OpAttributeSanitizer2.isValidTarget(target)) {
          cleanAttrs.target = target;
        }
        if (rel && OpAttributeSanitizer2.IsValidRel(rel)) {
          cleanAttrs.rel = rel;
        }
        if (codeBlock) {
          if (OpAttributeSanitizer2.IsValidLang(codeBlock)) {
            cleanAttrs["code-block"] = codeBlock;
          } else {
            cleanAttrs["code-block"] = !!codeBlock;
          }
        }
        if (script === value_types_1.ScriptType.Sub || value_types_1.ScriptType.Super === script) {
          cleanAttrs.script = script;
        }
        if (list === value_types_1.ListType.Bullet || list === value_types_1.ListType.Ordered || list === value_types_1.ListType.Checked || list === value_types_1.ListType.Unchecked) {
          cleanAttrs.list = list;
        }
        if (Number(header)) {
          cleanAttrs.header = Math.min(Number(header), 6);
        }
        if (array_1.find([value_types_1.AlignType.Center, value_types_1.AlignType.Right, value_types_1.AlignType.Justify, value_types_1.AlignType.Left], function(a) {
          return a === align;
        })) {
          cleanAttrs.align = align;
        }
        if (direction === value_types_1.DirectionType.Rtl) {
          cleanAttrs.direction = direction;
        }
        if (indent && Number(indent)) {
          cleanAttrs.indent = Math.min(Number(indent), 30);
        }
        if (mentions && mention) {
          var sanitizedMention = MentionSanitizer_1.MentionSanitizer.sanitize(mention, sanitizeOptions);
          if (Object.keys(sanitizedMention).length > 0) {
            cleanAttrs.mentions = !!mentions;
            cleanAttrs.mention = mention;
          }
        }
        return Object.keys(dirtyAttrs).reduce(function(cleaned, k) {
          if (sanitizedAttrs.indexOf(k) === -1) {
            cleaned[k] = dirtyAttrs[k];
          }
          return cleaned;
        }, cleanAttrs);
      };
      OpAttributeSanitizer2.IsValidHexColor = function(colorStr) {
        return !!colorStr.match(/^#([0-9A-F]{6}|[0-9A-F]{3})$/i);
      };
      OpAttributeSanitizer2.IsValidColorLiteral = function(colorStr) {
        return !!colorStr.match(/^[a-z]{1,50}$/i);
      };
      OpAttributeSanitizer2.IsValidRGBColor = function(colorStr) {
        var re = /^rgb\(((0|25[0-5]|2[0-4]\d|1\d\d|0?\d?\d),\s*){2}(0|25[0-5]|2[0-4]\d|1\d\d|0?\d?\d)\)$/i;
        return !!colorStr.match(re);
      };
      OpAttributeSanitizer2.IsValidFontName = function(fontName) {
        return !!fontName.match(/^[a-z\s0-9\- ]{1,30}$/i);
      };
      OpAttributeSanitizer2.IsValidSize = function(size) {
        return !!size.match(/^[a-z0-9\-]{1,20}$/i);
      };
      OpAttributeSanitizer2.IsValidWidth = function(width) {
        return !!width.match(/^[0-9]*(px|em|%)?$/);
      };
      OpAttributeSanitizer2.isValidTarget = function(target) {
        return !!target.match(/^[_a-zA-Z0-9\-]{1,50}$/);
      };
      OpAttributeSanitizer2.IsValidRel = function(relStr) {
        return !!relStr.match(/^[a-zA-Z\s\-]{1,250}$/i);
      };
      OpAttributeSanitizer2.IsValidLang = function(lang) {
        if (typeof lang === "boolean") {
          return true;
        }
        return !!lang.match(/^[a-zA-Z\s\-\\\/\+]{1,50}$/i);
      };
      return OpAttributeSanitizer2;
    }();
    exports.OpAttributeSanitizer = OpAttributeSanitizer;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/helpers/string.js
var require_string = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/helpers/string.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    function tokenizeWithNewLines(str) {
      var NewLine = "\n";
      if (str === NewLine) {
        return [str];
      }
      var lines = str.split(NewLine);
      if (lines.length === 1) {
        return lines;
      }
      var lastIndex = lines.length - 1;
      return lines.reduce(function(pv, line, ind) {
        if (ind !== lastIndex) {
          if (line !== "") {
            pv = pv.concat(line, NewLine);
          } else {
            pv.push(NewLine);
          }
        } else if (line !== "") {
          pv.push(line);
        }
        return pv;
      }, []);
    }
    exports.tokenizeWithNewLines = tokenizeWithNewLines;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/helpers/object.js
var require_object = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/helpers/object.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    function assign(target) {
      var sources = [];
      for (var _i = 1; _i < arguments.length; _i++) {
        sources[_i - 1] = arguments[_i];
      }
      if (target == null) {
        throw new TypeError("Cannot convert undefined or null to object");
      }
      var to = Object(target);
      for (var index = 0; index < sources.length; index++) {
        var nextSource = sources[index];
        if (nextSource != null) {
          for (var nextKey in nextSource) {
            if (Object.prototype.hasOwnProperty.call(nextSource, nextKey)) {
              to[nextKey] = nextSource[nextKey];
            }
          }
        }
      }
      return to;
    }
    exports.assign = assign;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/InsertOpDenormalizer.js
var require_InsertOpDenormalizer = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/InsertOpDenormalizer.js"(exports) {
    "use strict";
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
      }
      result["default"] = mod;
      return result;
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var value_types_1 = require_value_types();
    var str = __importStar(require_string());
    var obj = __importStar(require_object());
    var InsertOpDenormalizer = function() {
      function InsertOpDenormalizer2() {
      }
      InsertOpDenormalizer2.denormalize = function(op) {
        if (!op || typeof op !== "object") {
          return [];
        }
        if (typeof op.insert === "object" || op.insert === value_types_1.NewLine) {
          return [op];
        }
        var newlinedArray = str.tokenizeWithNewLines(op.insert + "");
        if (newlinedArray.length === 1) {
          return [op];
        }
        var nlObj = obj.assign({}, op, {
          insert: value_types_1.NewLine
        });
        return newlinedArray.map(function(line) {
          if (line === value_types_1.NewLine) {
            return nlObj;
          }
          return obj.assign({}, op, {
            insert: line
          });
        });
      };
      return InsertOpDenormalizer2;
    }();
    exports.InsertOpDenormalizer = InsertOpDenormalizer;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/InsertOpsConverter.js
var require_InsertOpsConverter = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/InsertOpsConverter.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var DeltaInsertOp_1 = require_DeltaInsertOp();
    var value_types_1 = require_value_types();
    var InsertData_1 = require_InsertData();
    var OpAttributeSanitizer_1 = require_OpAttributeSanitizer();
    var InsertOpDenormalizer_1 = require_InsertOpDenormalizer();
    var OpLinkSanitizer_1 = require_OpLinkSanitizer();
    var InsertOpsConverter = function() {
      function InsertOpsConverter2() {
      }
      InsertOpsConverter2.convert = function(deltaOps, options) {
        if (!Array.isArray(deltaOps)) {
          return [];
        }
        var denormalizedOps = [].concat.apply([], deltaOps.map(InsertOpDenormalizer_1.InsertOpDenormalizer.denormalize));
        var results = [];
        var insertVal, attributes;
        for (var _i = 0, denormalizedOps_1 = denormalizedOps; _i < denormalizedOps_1.length; _i++) {
          var op = denormalizedOps_1[_i];
          if (!op.insert) {
            continue;
          }
          insertVal = InsertOpsConverter2.convertInsertVal(op.insert, options);
          if (!insertVal) {
            continue;
          }
          attributes = OpAttributeSanitizer_1.OpAttributeSanitizer.sanitize(op.attributes, options);
          results.push(new DeltaInsertOp_1.DeltaInsertOp(insertVal, attributes));
        }
        return results;
      };
      InsertOpsConverter2.convertInsertVal = function(insertPropVal, sanitizeOptions) {
        if (typeof insertPropVal === "string") {
          return new InsertData_1.InsertDataQuill(value_types_1.DataType.Text, insertPropVal);
        }
        if (!insertPropVal || typeof insertPropVal !== "object") {
          return null;
        }
        var keys = Object.keys(insertPropVal);
        if (!keys.length) {
          return null;
        }
        return value_types_1.DataType.Image in insertPropVal ? new InsertData_1.InsertDataQuill(value_types_1.DataType.Image, OpLinkSanitizer_1.OpLinkSanitizer.sanitize(insertPropVal[value_types_1.DataType.Image] + "", sanitizeOptions)) : value_types_1.DataType.Video in insertPropVal ? new InsertData_1.InsertDataQuill(value_types_1.DataType.Video, OpLinkSanitizer_1.OpLinkSanitizer.sanitize(insertPropVal[value_types_1.DataType.Video] + "", sanitizeOptions)) : value_types_1.DataType.Formula in insertPropVal ? new InsertData_1.InsertDataQuill(value_types_1.DataType.Formula, insertPropVal[value_types_1.DataType.Formula]) : new InsertData_1.InsertDataCustom(keys[0], insertPropVal[keys[0]]);
      };
      return InsertOpsConverter2;
    }();
    exports.InsertOpsConverter = InsertOpsConverter;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/OpToHtmlConverter.js
var require_OpToHtmlConverter = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/OpToHtmlConverter.js"(exports) {
    "use strict";
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
      }
      result["default"] = mod;
      return result;
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var funcs_html_1 = require_funcs_html();
    var value_types_1 = require_value_types();
    var obj = __importStar(require_object());
    var arr = __importStar(require_array());
    var OpAttributeSanitizer_1 = require_OpAttributeSanitizer();
    var DEFAULT_INLINE_FONTS = {
      serif: "font-family: Georgia, Times New Roman, serif",
      monospace: "font-family: Monaco, Courier New, monospace"
    };
    exports.DEFAULT_INLINE_STYLES = {
      font: function(value) {
        return DEFAULT_INLINE_FONTS[value] || "font-family:" + value;
      },
      size: {
        small: "font-size: 0.75em",
        large: "font-size: 1.5em",
        huge: "font-size: 2.5em"
      },
      indent: function(value, op) {
        var indentSize = parseInt(value, 10) * 3;
        var side = op.attributes["direction"] === "rtl" ? "right" : "left";
        return "padding-" + side + ":" + indentSize + "em";
      },
      direction: function(value, op) {
        if (value === "rtl") {
          return "direction:rtl" + (op.attributes["align"] ? "" : "; text-align:inherit");
        } else {
          return void 0;
        }
      }
    };
    var OpToHtmlConverter = function() {
      function OpToHtmlConverter2(op, options) {
        this.op = op;
        this.options = obj.assign({}, {
          classPrefix: "ql",
          inlineStyles: void 0,
          encodeHtml: true,
          listItemTag: "li",
          paragraphTag: "p"
        }, options);
      }
      OpToHtmlConverter2.prototype.prefixClass = function(className) {
        if (!this.options.classPrefix) {
          return className + "";
        }
        return this.options.classPrefix + "-" + className;
      };
      OpToHtmlConverter2.prototype.getHtml = function() {
        var parts = this.getHtmlParts();
        return parts.openingTag + parts.content + parts.closingTag;
      };
      OpToHtmlConverter2.prototype.getHtmlParts = function() {
        var _this = this;
        if (this.op.isJustNewline() && !this.op.isContainerBlock()) {
          return {
            openingTag: "",
            closingTag: "",
            content: value_types_1.NewLine
          };
        }
        var tags = this.getTags(), attrs = this.getTagAttributes();
        if (!tags.length && attrs.length) {
          tags.push("span");
        }
        var beginTags = [], endTags = [];
        var imgTag = "img";
        var isImageLink = function(tag2) {
          return tag2 === imgTag && !!_this.op.attributes.link;
        };
        for (var _i = 0, tags_1 = tags; _i < tags_1.length; _i++) {
          var tag = tags_1[_i];
          if (isImageLink(tag)) {
            beginTags.push(funcs_html_1.makeStartTag("a", this.getLinkAttrs()));
          }
          beginTags.push(funcs_html_1.makeStartTag(tag, attrs));
          endTags.push(tag === "img" ? "" : funcs_html_1.makeEndTag(tag));
          if (isImageLink(tag)) {
            endTags.push(funcs_html_1.makeEndTag("a"));
          }
          attrs = [];
        }
        endTags.reverse();
        return {
          openingTag: beginTags.join(""),
          content: this.getContent(),
          closingTag: endTags.join("")
        };
      };
      OpToHtmlConverter2.prototype.getContent = function() {
        if (this.op.isContainerBlock()) {
          return "";
        }
        if (this.op.isMentions()) {
          return this.op.insert.value;
        }
        var content = this.op.isFormula() || this.op.isText() ? this.op.insert.value : "";
        return this.options.encodeHtml && funcs_html_1.encodeHtml(content) || content;
      };
      OpToHtmlConverter2.prototype.getCssClasses = function() {
        var attrs = this.op.attributes;
        if (this.options.inlineStyles) {
          return [];
        }
        var propsArr = ["indent", "align", "direction", "font", "size"];
        if (this.options.allowBackgroundClasses) {
          propsArr.push("background");
        }
        return (this.getCustomCssClasses() || []).concat(propsArr.filter(function(prop) {
          return !!attrs[prop];
        }).filter(function(prop) {
          return prop === "background" ? OpAttributeSanitizer_1.OpAttributeSanitizer.IsValidColorLiteral(attrs[prop]) : true;
        }).map(function(prop) {
          return prop + "-" + attrs[prop];
        }).concat(this.op.isFormula() ? "formula" : []).concat(this.op.isVideo() ? "video" : []).concat(this.op.isImage() ? "image" : []).map(this.prefixClass.bind(this)));
      };
      OpToHtmlConverter2.prototype.getCssStyles = function() {
        var _this = this;
        var attrs = this.op.attributes;
        var propsArr = [["color"]];
        if (!!this.options.inlineStyles || !this.options.allowBackgroundClasses) {
          propsArr.push(["background", "background-color"]);
        }
        if (this.options.inlineStyles) {
          propsArr = propsArr.concat([["indent"], ["align", "text-align"], ["direction"], ["font", "font-family"], ["size"]]);
        }
        return (this.getCustomCssStyles() || []).concat(propsArr.filter(function(item) {
          return !!attrs[item[0]];
        }).map(function(item) {
          var attribute = item[0];
          var attrValue = attrs[attribute];
          var attributeConverter = _this.options.inlineStyles && _this.options.inlineStyles[attribute] || exports.DEFAULT_INLINE_STYLES[attribute];
          if (typeof attributeConverter === "object") {
            return attributeConverter[attrValue];
          } else if (typeof attributeConverter === "function") {
            var converterFn = attributeConverter;
            return converterFn(attrValue, _this.op);
          } else {
            return arr.preferSecond(item) + ":" + attrValue;
          }
        })).filter(function(item) {
          return item !== void 0;
        });
      };
      OpToHtmlConverter2.prototype.getTagAttributes = function() {
        if (this.op.attributes.code && !this.op.isLink()) {
          return [];
        }
        var makeAttr = this.makeAttr.bind(this);
        var customTagAttributes = this.getCustomTagAttributes();
        var customAttr = customTagAttributes ? Object.keys(this.getCustomTagAttributes()).map(function(k) {
          return makeAttr(k, customTagAttributes[k]);
        }) : [];
        var classes = this.getCssClasses();
        var tagAttrs = classes.length ? customAttr.concat([makeAttr("class", classes.join(" "))]) : customAttr;
        if (this.op.isImage()) {
          this.op.attributes.width && (tagAttrs = tagAttrs.concat(makeAttr("width", this.op.attributes.width)));
          return tagAttrs.concat(makeAttr("src", this.op.insert.value));
        }
        if (this.op.isACheckList()) {
          return tagAttrs.concat(makeAttr("data-checked", this.op.isCheckedList() ? "true" : "false"));
        }
        if (this.op.isFormula()) {
          return tagAttrs;
        }
        if (this.op.isVideo()) {
          return tagAttrs.concat(makeAttr("frameborder", "0"), makeAttr("allowfullscreen", "true"), makeAttr("src", this.op.insert.value));
        }
        if (this.op.isMentions()) {
          var mention = this.op.attributes.mention;
          if (mention.class) {
            tagAttrs = tagAttrs.concat(makeAttr("class", mention.class));
          }
          if (mention["end-point"] && mention.slug) {
            tagAttrs = tagAttrs.concat(makeAttr("href", mention["end-point"] + "/" + mention.slug));
          } else {
            tagAttrs = tagAttrs.concat(makeAttr("href", "about:blank"));
          }
          if (mention.target) {
            tagAttrs = tagAttrs.concat(makeAttr("target", mention.target));
          }
          return tagAttrs;
        }
        var styles = this.getCssStyles();
        if (styles.length) {
          tagAttrs.push(makeAttr("style", styles.join(";")));
        }
        if (this.op.isCodeBlock() && typeof this.op.attributes["code-block"] === "string") {
          return tagAttrs.concat(makeAttr("data-language", this.op.attributes["code-block"]));
        }
        if (this.op.isContainerBlock()) {
          return tagAttrs;
        }
        if (this.op.isLink()) {
          tagAttrs = tagAttrs.concat(this.getLinkAttrs());
        }
        return tagAttrs;
      };
      OpToHtmlConverter2.prototype.makeAttr = function(k, v) {
        return {
          key: k,
          value: v
        };
      };
      OpToHtmlConverter2.prototype.getLinkAttrs = function() {
        var tagAttrs = [];
        var targetForAll = OpAttributeSanitizer_1.OpAttributeSanitizer.isValidTarget(this.options.linkTarget || "") ? this.options.linkTarget : void 0;
        var relForAll = OpAttributeSanitizer_1.OpAttributeSanitizer.IsValidRel(this.options.linkRel || "") ? this.options.linkRel : void 0;
        var target = this.op.attributes.target || targetForAll;
        var rel = this.op.attributes.rel || relForAll;
        return tagAttrs.concat(this.makeAttr("href", this.op.attributes.link)).concat(target ? this.makeAttr("target", target) : []).concat(rel ? this.makeAttr("rel", rel) : []);
      };
      OpToHtmlConverter2.prototype.getCustomTag = function(format) {
        if (this.options.customTag && typeof this.options.customTag === "function") {
          return this.options.customTag.apply(null, [format, this.op]);
        }
      };
      OpToHtmlConverter2.prototype.getCustomTagAttributes = function() {
        if (this.options.customTagAttributes && typeof this.options.customTagAttributes === "function") {
          return this.options.customTagAttributes.apply(null, [this.op]);
        }
      };
      OpToHtmlConverter2.prototype.getCustomCssClasses = function() {
        if (this.options.customCssClasses && typeof this.options.customCssClasses === "function") {
          var res = this.options.customCssClasses.apply(null, [this.op]);
          if (res) {
            return Array.isArray(res) ? res : [res];
          }
        }
      };
      OpToHtmlConverter2.prototype.getCustomCssStyles = function() {
        if (this.options.customCssStyles && typeof this.options.customCssStyles === "function") {
          var res = this.options.customCssStyles.apply(null, [this.op]);
          if (res) {
            return Array.isArray(res) ? res : [res];
          }
        }
      };
      OpToHtmlConverter2.prototype.getTags = function() {
        var _this = this;
        var attrs = this.op.attributes;
        if (!this.op.isText()) {
          return [this.op.isVideo() ? "iframe" : this.op.isImage() ? "img" : "span"];
        }
        var positionTag = this.options.paragraphTag || "p";
        var blocks = [["blockquote"], ["code-block", "pre"], ["list", this.options.listItemTag], ["header"], ["align", positionTag], ["direction", positionTag], ["indent", positionTag]];
        for (var _i = 0, blocks_1 = blocks; _i < blocks_1.length; _i++) {
          var item = blocks_1[_i];
          var firstItem = item[0];
          if (attrs[firstItem]) {
            var customTag = this.getCustomTag(firstItem);
            return customTag ? [customTag] : firstItem === "header" ? ["h" + attrs[firstItem]] : [arr.preferSecond(item)];
          }
        }
        if (this.op.isCustomTextBlock()) {
          var customTag = this.getCustomTag("renderAsBlock");
          return customTag ? [customTag] : [positionTag];
        }
        var customTagsMap = Object.keys(attrs).reduce(function(res, it) {
          var customTag2 = _this.getCustomTag(it);
          if (customTag2) {
            res[it] = customTag2;
          }
          return res;
        }, {});
        var inlineTags = [["link", "a"], ["mentions", "a"], ["script"], ["bold", "strong"], ["italic", "em"], ["strike", "s"], ["underline", "u"], ["code"]];
        return inlineTags.filter(function(item2) {
          return !!attrs[item2[0]];
        }).concat(Object.keys(customTagsMap).filter(function(t) {
          return !inlineTags.some(function(it) {
            return it[0] == t;
          });
        }).map(function(t) {
          return [t, customTagsMap[t]];
        })).map(function(item2) {
          return customTagsMap[item2[0]] ? customTagsMap[item2[0]] : item2[0] === "script" ? attrs[item2[0]] === value_types_1.ScriptType.Sub ? "sub" : "sup" : arr.preferSecond(item2);
        });
      };
      return OpToHtmlConverter2;
    }();
    exports.OpToHtmlConverter = OpToHtmlConverter;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/grouper/group-types.js
var require_group_types = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/grouper/group-types.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || function() {
      var extendStatics = Object.setPrototypeOf || {
        __proto__: []
      } instanceof Array && function(d, b) {
        d.__proto__ = b;
      } || function(d, b) {
        for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
      };
      return function(d, b) {
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    }();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var InlineGroup = /* @__PURE__ */ function() {
      function InlineGroup2(ops) {
        this.ops = ops;
      }
      return InlineGroup2;
    }();
    exports.InlineGroup = InlineGroup;
    var SingleItem = /* @__PURE__ */ function() {
      function SingleItem2(op) {
        this.op = op;
      }
      return SingleItem2;
    }();
    var VideoItem = function(_super) {
      __extends(VideoItem2, _super);
      function VideoItem2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return VideoItem2;
    }(SingleItem);
    exports.VideoItem = VideoItem;
    var BlotBlock = function(_super) {
      __extends(BlotBlock2, _super);
      function BlotBlock2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return BlotBlock2;
    }(SingleItem);
    exports.BlotBlock = BlotBlock;
    var BlockGroup = /* @__PURE__ */ function() {
      function BlockGroup2(op, ops) {
        this.op = op;
        this.ops = ops;
      }
      return BlockGroup2;
    }();
    exports.BlockGroup = BlockGroup;
    var ListGroup = /* @__PURE__ */ function() {
      function ListGroup2(items) {
        this.items = items;
      }
      return ListGroup2;
    }();
    exports.ListGroup = ListGroup;
    var ListItem = /* @__PURE__ */ function() {
      function ListItem2(item, innerList) {
        if (innerList === void 0) {
          innerList = null;
        }
        this.item = item;
        this.innerList = innerList;
      }
      return ListItem2;
    }();
    exports.ListItem = ListItem;
    var TableGroup = /* @__PURE__ */ function() {
      function TableGroup2(rows) {
        this.rows = rows;
      }
      return TableGroup2;
    }();
    exports.TableGroup = TableGroup;
    var TableRow = /* @__PURE__ */ function() {
      function TableRow2(cells) {
        this.cells = cells;
      }
      return TableRow2;
    }();
    exports.TableRow = TableRow;
    var TableCell = /* @__PURE__ */ function() {
      function TableCell2(item) {
        this.item = item;
      }
      return TableCell2;
    }();
    exports.TableCell = TableCell;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/grouper/Grouper.js
var require_Grouper = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/grouper/Grouper.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var DeltaInsertOp_1 = require_DeltaInsertOp();
    var array_1 = require_array();
    var group_types_1 = require_group_types();
    var Grouper = function() {
      function Grouper2() {
      }
      Grouper2.pairOpsWithTheirBlock = function(ops) {
        var result = [];
        var canBeInBlock = function(op2) {
          return !(op2.isJustNewline() || op2.isCustomEmbedBlock() || op2.isVideo() || op2.isContainerBlock());
        };
        var isInlineData = function(op2) {
          return op2.isInline();
        };
        var lastInd = ops.length - 1;
        var opsSlice;
        for (var i = lastInd; i >= 0; i--) {
          var op = ops[i];
          if (op.isVideo()) {
            result.push(new group_types_1.VideoItem(op));
          } else if (op.isCustomEmbedBlock()) {
            result.push(new group_types_1.BlotBlock(op));
          } else if (op.isContainerBlock()) {
            opsSlice = array_1.sliceFromReverseWhile(ops, i - 1, canBeInBlock);
            result.push(new group_types_1.BlockGroup(op, opsSlice.elements));
            i = opsSlice.sliceStartsAt > -1 ? opsSlice.sliceStartsAt : i;
          } else {
            opsSlice = array_1.sliceFromReverseWhile(ops, i - 1, isInlineData);
            result.push(new group_types_1.InlineGroup(opsSlice.elements.concat(op)));
            i = opsSlice.sliceStartsAt > -1 ? opsSlice.sliceStartsAt : i;
          }
        }
        result.reverse();
        return result;
      };
      Grouper2.groupConsecutiveSameStyleBlocks = function(groups, blocksOf) {
        if (blocksOf === void 0) {
          blocksOf = {
            header: true,
            codeBlocks: true,
            blockquotes: true,
            customBlocks: true
          };
        }
        return array_1.groupConsecutiveElementsWhile(groups, function(g, gPrev) {
          if (!(g instanceof group_types_1.BlockGroup) || !(gPrev instanceof group_types_1.BlockGroup)) {
            return false;
          }
          return blocksOf.codeBlocks && Grouper2.areBothCodeblocksWithSameLang(g, gPrev) || blocksOf.blockquotes && Grouper2.areBothBlockquotesWithSameAdi(g, gPrev) || blocksOf.header && Grouper2.areBothSameHeadersWithSameAdi(g, gPrev) || blocksOf.customBlocks && Grouper2.areBothCustomBlockWithSameAttr(g, gPrev);
        });
      };
      Grouper2.reduceConsecutiveSameStyleBlocksToOne = function(groups) {
        var newLineOp = DeltaInsertOp_1.DeltaInsertOp.createNewLineOp();
        return groups.map(function(elm) {
          if (!Array.isArray(elm)) {
            if (elm instanceof group_types_1.BlockGroup && !elm.ops.length) {
              elm.ops.push(newLineOp);
            }
            return elm;
          }
          var groupsLastInd = elm.length - 1;
          elm[0].ops = array_1.flatten(elm.map(function(g, i) {
            if (!g.ops.length) {
              return [newLineOp];
            }
            return g.ops.concat(i < groupsLastInd ? [newLineOp] : []);
          }));
          return elm[0];
        });
      };
      Grouper2.areBothCodeblocksWithSameLang = function(g1, gOther) {
        return g1.op.isCodeBlock() && gOther.op.isCodeBlock() && g1.op.hasSameLangAs(gOther.op);
      };
      Grouper2.areBothSameHeadersWithSameAdi = function(g1, gOther) {
        return g1.op.isSameHeaderAs(gOther.op) && g1.op.hasSameAdiAs(gOther.op);
      };
      Grouper2.areBothBlockquotesWithSameAdi = function(g, gOther) {
        return g.op.isBlockquote() && gOther.op.isBlockquote() && g.op.hasSameAdiAs(gOther.op);
      };
      Grouper2.areBothCustomBlockWithSameAttr = function(g, gOther) {
        return g.op.isCustomTextBlock() && gOther.op.isCustomTextBlock() && g.op.hasSameAttr(gOther.op);
      };
      return Grouper2;
    }();
    exports.Grouper = Grouper;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/grouper/ListNester.js
var require_ListNester = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/grouper/ListNester.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var group_types_1 = require_group_types();
    var array_1 = require_array();
    var ListNester = function() {
      function ListNester2() {
      }
      ListNester2.prototype.nest = function(groups) {
        var _this = this;
        var listBlocked = this.convertListBlocksToListGroups(groups);
        var groupedByListGroups = this.groupConsecutiveListGroups(listBlocked);
        var nested = array_1.flatten(groupedByListGroups.map(function(group) {
          if (!Array.isArray(group)) {
            return group;
          }
          return _this.nestListSection(group);
        }));
        var groupRootLists = array_1.groupConsecutiveElementsWhile(nested, function(curr, prev) {
          if (!(curr instanceof group_types_1.ListGroup && prev instanceof group_types_1.ListGroup)) {
            return false;
          }
          return curr.items[0].item.op.isSameListAs(prev.items[0].item.op);
        });
        return groupRootLists.map(function(v) {
          if (!Array.isArray(v)) {
            return v;
          }
          var litems = v.map(function(g) {
            return g.items;
          });
          return new group_types_1.ListGroup(array_1.flatten(litems));
        });
      };
      ListNester2.prototype.convertListBlocksToListGroups = function(items) {
        var grouped = array_1.groupConsecutiveElementsWhile(items, function(g, gPrev) {
          return g instanceof group_types_1.BlockGroup && gPrev instanceof group_types_1.BlockGroup && g.op.isList() && gPrev.op.isList() && g.op.isSameListAs(gPrev.op) && g.op.hasSameIndentationAs(gPrev.op);
        });
        return grouped.map(function(item) {
          if (!Array.isArray(item)) {
            if (item instanceof group_types_1.BlockGroup && item.op.isList()) {
              return new group_types_1.ListGroup([new group_types_1.ListItem(item)]);
            }
            return item;
          }
          return new group_types_1.ListGroup(item.map(function(g) {
            return new group_types_1.ListItem(g);
          }));
        });
      };
      ListNester2.prototype.groupConsecutiveListGroups = function(items) {
        return array_1.groupConsecutiveElementsWhile(items, function(curr, prev) {
          return curr instanceof group_types_1.ListGroup && prev instanceof group_types_1.ListGroup;
        });
      };
      ListNester2.prototype.nestListSection = function(sectionItems) {
        var _this = this;
        var indentGroups = this.groupByIndent(sectionItems);
        Object.keys(indentGroups).map(Number).sort().reverse().forEach(function(indent) {
          indentGroups[indent].forEach(function(lg) {
            var idx = sectionItems.indexOf(lg);
            if (_this.placeUnderParent(lg, sectionItems.slice(0, idx))) {
              sectionItems.splice(idx, 1);
            }
          });
        });
        return sectionItems;
      };
      ListNester2.prototype.groupByIndent = function(items) {
        return items.reduce(function(pv, cv) {
          var indent = cv.items[0].item.op.attributes.indent;
          if (indent) {
            pv[indent] = pv[indent] || [];
            pv[indent].push(cv);
          }
          return pv;
        }, {});
      };
      ListNester2.prototype.placeUnderParent = function(target, items) {
        for (var i = items.length - 1; i >= 0; i--) {
          var elm = items[i];
          if (target.items[0].item.op.hasHigherIndentThan(elm.items[0].item.op)) {
            var parent = elm.items[elm.items.length - 1];
            if (parent.innerList) {
              parent.innerList.items = parent.innerList.items.concat(target.items);
            } else {
              parent.innerList = target;
            }
            return true;
          }
        }
        return false;
      };
      return ListNester2;
    }();
    exports.ListNester = ListNester;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/grouper/TableGrouper.js
var require_TableGrouper = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/grouper/TableGrouper.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var group_types_1 = require_group_types();
    var array_1 = require_array();
    var TableGrouper = function() {
      function TableGrouper2() {
      }
      TableGrouper2.prototype.group = function(groups) {
        var tableBlocked = this.convertTableBlocksToTableGroups(groups);
        return tableBlocked;
      };
      TableGrouper2.prototype.convertTableBlocksToTableGroups = function(items) {
        var _this = this;
        var grouped = array_1.groupConsecutiveElementsWhile(items, function(g, gPrev) {
          return g instanceof group_types_1.BlockGroup && gPrev instanceof group_types_1.BlockGroup && g.op.isTable() && gPrev.op.isTable();
        });
        return grouped.map(function(item) {
          if (!Array.isArray(item)) {
            if (item instanceof group_types_1.BlockGroup && item.op.isTable()) {
              return new group_types_1.TableGroup([new group_types_1.TableRow([new group_types_1.TableCell(item)])]);
            }
            return item;
          }
          return new group_types_1.TableGroup(_this.convertTableBlocksToTableRows(item));
        });
      };
      TableGrouper2.prototype.convertTableBlocksToTableRows = function(items) {
        var grouped = array_1.groupConsecutiveElementsWhile(items, function(g, gPrev) {
          return g instanceof group_types_1.BlockGroup && gPrev instanceof group_types_1.BlockGroup && g.op.isTable() && gPrev.op.isTable() && g.op.isSameTableRowAs(gPrev.op);
        });
        return grouped.map(function(item) {
          return new group_types_1.TableRow(Array.isArray(item) ? item.map(function(it) {
            return new group_types_1.TableCell(it);
          }) : [new group_types_1.TableCell(item)]);
        });
      };
      return TableGrouper2;
    }();
    exports.TableGrouper = TableGrouper;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/QuillDeltaToHtmlConverter.js
var require_QuillDeltaToHtmlConverter = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/QuillDeltaToHtmlConverter.js"(exports) {
    "use strict";
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
      }
      result["default"] = mod;
      return result;
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var InsertOpsConverter_1 = require_InsertOpsConverter();
    var OpToHtmlConverter_1 = require_OpToHtmlConverter();
    var Grouper_1 = require_Grouper();
    var group_types_1 = require_group_types();
    var ListNester_1 = require_ListNester();
    var funcs_html_1 = require_funcs_html();
    var obj = __importStar(require_object());
    var value_types_1 = require_value_types();
    var TableGrouper_1 = require_TableGrouper();
    var BrTag = "<br/>";
    var QuillDeltaToHtmlConverter2 = function() {
      function QuillDeltaToHtmlConverter3(deltaOps, options) {
        this.rawDeltaOps = [];
        this.callbacks = {};
        this.options = obj.assign({
          paragraphTag: "p",
          encodeHtml: true,
          classPrefix: "ql",
          inlineStyles: false,
          multiLineBlockquote: true,
          multiLineHeader: true,
          multiLineCodeblock: true,
          multiLineParagraph: true,
          multiLineCustomBlock: true,
          allowBackgroundClasses: false,
          linkTarget: "_blank"
        }, options, {
          orderedListTag: "ol",
          bulletListTag: "ul",
          listItemTag: "li"
        });
        var inlineStyles;
        if (!this.options.inlineStyles) {
          inlineStyles = void 0;
        } else if (typeof this.options.inlineStyles === "object") {
          inlineStyles = this.options.inlineStyles;
        } else {
          inlineStyles = {};
        }
        this.converterOptions = {
          encodeHtml: this.options.encodeHtml,
          classPrefix: this.options.classPrefix,
          inlineStyles,
          listItemTag: this.options.listItemTag,
          paragraphTag: this.options.paragraphTag,
          linkRel: this.options.linkRel,
          linkTarget: this.options.linkTarget,
          allowBackgroundClasses: this.options.allowBackgroundClasses,
          customTag: this.options.customTag,
          customTagAttributes: this.options.customTagAttributes,
          customCssClasses: this.options.customCssClasses,
          customCssStyles: this.options.customCssStyles
        };
        this.rawDeltaOps = deltaOps;
      }
      QuillDeltaToHtmlConverter3.prototype._getListTag = function(op) {
        return op.isOrderedList() ? this.options.orderedListTag + "" : op.isBulletList() ? this.options.bulletListTag + "" : op.isCheckedList() ? this.options.bulletListTag + "" : op.isUncheckedList() ? this.options.bulletListTag + "" : "";
      };
      QuillDeltaToHtmlConverter3.prototype.getGroupedOps = function() {
        var deltaOps = InsertOpsConverter_1.InsertOpsConverter.convert(this.rawDeltaOps, this.options);
        var pairedOps = Grouper_1.Grouper.pairOpsWithTheirBlock(deltaOps);
        var groupedSameStyleBlocks = Grouper_1.Grouper.groupConsecutiveSameStyleBlocks(pairedOps, {
          blockquotes: !!this.options.multiLineBlockquote,
          header: !!this.options.multiLineHeader,
          codeBlocks: !!this.options.multiLineCodeblock,
          customBlocks: !!this.options.multiLineCustomBlock
        });
        var groupedOps = Grouper_1.Grouper.reduceConsecutiveSameStyleBlocksToOne(groupedSameStyleBlocks);
        var tableGrouper = new TableGrouper_1.TableGrouper();
        groupedOps = tableGrouper.group(groupedOps);
        var listNester = new ListNester_1.ListNester();
        return listNester.nest(groupedOps);
      };
      QuillDeltaToHtmlConverter3.prototype.convert = function() {
        var _this = this;
        var groups = this.getGroupedOps();
        return groups.map(function(group) {
          if (group instanceof group_types_1.ListGroup) {
            return _this._renderWithCallbacks(value_types_1.GroupType.List, group, function() {
              return _this._renderList(group);
            });
          } else if (group instanceof group_types_1.TableGroup) {
            return _this._renderWithCallbacks(value_types_1.GroupType.Table, group, function() {
              return _this._renderTable(group);
            });
          } else if (group instanceof group_types_1.BlockGroup) {
            var g = group;
            return _this._renderWithCallbacks(value_types_1.GroupType.Block, group, function() {
              return _this._renderBlock(g.op, g.ops);
            });
          } else if (group instanceof group_types_1.BlotBlock) {
            return _this._renderCustom(group.op, null);
          } else if (group instanceof group_types_1.VideoItem) {
            return _this._renderWithCallbacks(value_types_1.GroupType.Video, group, function() {
              var g2 = group;
              var converter = new OpToHtmlConverter_1.OpToHtmlConverter(g2.op, _this.converterOptions);
              return converter.getHtml();
            });
          } else {
            return _this._renderWithCallbacks(value_types_1.GroupType.InlineGroup, group, function() {
              return _this._renderInlines(group.ops, true);
            });
          }
        }).join("");
      };
      QuillDeltaToHtmlConverter3.prototype._renderWithCallbacks = function(groupType, group, myRenderFn) {
        var html = "";
        var beforeCb = this.callbacks["beforeRender_cb"];
        html = typeof beforeCb === "function" ? beforeCb.apply(null, [groupType, group]) : "";
        if (!html) {
          html = myRenderFn();
        }
        var afterCb = this.callbacks["afterRender_cb"];
        html = typeof afterCb === "function" ? afterCb.apply(null, [groupType, html]) : html;
        return html;
      };
      QuillDeltaToHtmlConverter3.prototype._renderList = function(list) {
        var _this = this;
        var firstItem = list.items[0];
        return funcs_html_1.makeStartTag(this._getListTag(firstItem.item.op)) + list.items.map(function(li) {
          return _this._renderListItem(li);
        }).join("") + funcs_html_1.makeEndTag(this._getListTag(firstItem.item.op));
      };
      QuillDeltaToHtmlConverter3.prototype._renderListItem = function(li) {
        li.item.op.attributes.indent = 0;
        var converter = new OpToHtmlConverter_1.OpToHtmlConverter(li.item.op, this.converterOptions);
        var parts = converter.getHtmlParts();
        var liElementsHtml = this._renderInlines(li.item.ops, false);
        return parts.openingTag + liElementsHtml + (li.innerList ? this._renderList(li.innerList) : "") + parts.closingTag;
      };
      QuillDeltaToHtmlConverter3.prototype._renderTable = function(table) {
        var _this = this;
        return funcs_html_1.makeStartTag("table") + funcs_html_1.makeStartTag("tbody") + table.rows.map(function(row) {
          return _this._renderTableRow(row);
        }).join("") + funcs_html_1.makeEndTag("tbody") + funcs_html_1.makeEndTag("table");
      };
      QuillDeltaToHtmlConverter3.prototype._renderTableRow = function(row) {
        var _this = this;
        return funcs_html_1.makeStartTag("tr") + row.cells.map(function(cell) {
          return _this._renderTableCell(cell);
        }).join("") + funcs_html_1.makeEndTag("tr");
      };
      QuillDeltaToHtmlConverter3.prototype._renderTableCell = function(cell) {
        var converter = new OpToHtmlConverter_1.OpToHtmlConverter(cell.item.op, this.converterOptions);
        var parts = converter.getHtmlParts();
        var cellElementsHtml = this._renderInlines(cell.item.ops, false);
        return funcs_html_1.makeStartTag("td", {
          key: "data-row",
          value: cell.item.op.attributes.table
        }) + parts.openingTag + cellElementsHtml + parts.closingTag + funcs_html_1.makeEndTag("td");
      };
      QuillDeltaToHtmlConverter3.prototype._renderBlock = function(bop, ops) {
        var _this = this;
        var converter = new OpToHtmlConverter_1.OpToHtmlConverter(bop, this.converterOptions);
        var htmlParts = converter.getHtmlParts();
        if (bop.isCodeBlock()) {
          return htmlParts.openingTag + funcs_html_1.encodeHtml(ops.map(function(iop) {
            return iop.isCustomEmbed() ? _this._renderCustom(iop, bop) : iop.insert.value;
          }).join("")) + htmlParts.closingTag;
        }
        var inlines = ops.map(function(op) {
          return _this._renderInline(op, bop);
        }).join("");
        return htmlParts.openingTag + (inlines || BrTag) + htmlParts.closingTag;
      };
      QuillDeltaToHtmlConverter3.prototype._renderInlines = function(ops, isInlineGroup) {
        var _this = this;
        if (isInlineGroup === void 0) {
          isInlineGroup = true;
        }
        var opsLen = ops.length - 1;
        var html = ops.map(function(op, i) {
          if (i > 0 && i === opsLen && op.isJustNewline()) {
            return "";
          }
          return _this._renderInline(op, null);
        }).join("");
        if (!isInlineGroup) {
          return html;
        }
        var startParaTag = funcs_html_1.makeStartTag(this.options.paragraphTag);
        var endParaTag = funcs_html_1.makeEndTag(this.options.paragraphTag);
        if (html === BrTag || this.options.multiLineParagraph) {
          return startParaTag + html + endParaTag;
        }
        return startParaTag + html.split(BrTag).map(function(v) {
          return v === "" ? BrTag : v;
        }).join(endParaTag + startParaTag) + endParaTag;
      };
      QuillDeltaToHtmlConverter3.prototype._renderInline = function(op, contextOp) {
        if (op.isCustomEmbed()) {
          return this._renderCustom(op, contextOp);
        }
        var converter = new OpToHtmlConverter_1.OpToHtmlConverter(op, this.converterOptions);
        return converter.getHtml().replace(/\n/g, BrTag);
      };
      QuillDeltaToHtmlConverter3.prototype._renderCustom = function(op, contextOp) {
        var renderCb = this.callbacks["renderCustomOp_cb"];
        if (typeof renderCb === "function") {
          return renderCb.apply(null, [op, contextOp]);
        }
        return "";
      };
      QuillDeltaToHtmlConverter3.prototype.beforeRender = function(cb) {
        if (typeof cb === "function") {
          this.callbacks["beforeRender_cb"] = cb;
        }
      };
      QuillDeltaToHtmlConverter3.prototype.afterRender = function(cb) {
        if (typeof cb === "function") {
          this.callbacks["afterRender_cb"] = cb;
        }
      };
      QuillDeltaToHtmlConverter3.prototype.renderCustomWith = function(cb) {
        this.callbacks["renderCustomOp_cb"] = cb;
      };
      return QuillDeltaToHtmlConverter3;
    }();
    exports.QuillDeltaToHtmlConverter = QuillDeltaToHtmlConverter2;
  }
});

// node_modules/quill-delta-to-html/dist/commonjs/main.js
var require_main = __commonJS({
  "node_modules/quill-delta-to-html/dist/commonjs/main.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var QuillDeltaToHtmlConverter_1 = require_QuillDeltaToHtmlConverter();
    exports.QuillDeltaToHtmlConverter = QuillDeltaToHtmlConverter_1.QuillDeltaToHtmlConverter;
    var OpToHtmlConverter_1 = require_OpToHtmlConverter();
    exports.OpToHtmlConverter = OpToHtmlConverter_1.OpToHtmlConverter;
    var group_types_1 = require_group_types();
    exports.InlineGroup = group_types_1.InlineGroup;
    exports.VideoItem = group_types_1.VideoItem;
    exports.BlockGroup = group_types_1.BlockGroup;
    exports.ListGroup = group_types_1.ListGroup;
    exports.ListItem = group_types_1.ListItem;
    exports.BlotBlock = group_types_1.BlotBlock;
    var DeltaInsertOp_1 = require_DeltaInsertOp();
    exports.DeltaInsertOp = DeltaInsertOp_1.DeltaInsertOp;
    var InsertData_1 = require_InsertData();
    exports.InsertDataQuill = InsertData_1.InsertDataQuill;
    exports.InsertDataCustom = InsertData_1.InsertDataCustom;
    var value_types_1 = require_value_types();
    exports.NewLine = value_types_1.NewLine;
    exports.ListType = value_types_1.ListType;
    exports.ScriptType = value_types_1.ScriptType;
    exports.DirectionType = value_types_1.DirectionType;
    exports.AlignType = value_types_1.AlignType;
    exports.DataType = value_types_1.DataType;
    exports.GroupType = value_types_1.GroupType;
  }
});

// src/app/shared/components/import-export/import-export.component.ts
var _c0 = () => [".csv", ".xls", ".xlsx"];
function ImportExportComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1, " Click or drag a CSV/Excel file to this area ");
    \u0275\u0275elementEnd();
  }
}
function ImportExportComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 8);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "span", 14);
    \u0275\u0275listener("click", function ImportExportComponent_Conditional_11_Template_span_click_2_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      ctx_r1.onClearFile();
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.selectedFile.name, " ");
  }
}
function ImportExportComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 15)(2, "p", 3);
    \u0275\u0275text(3, "Export");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 16);
    \u0275\u0275listener("click", function ImportExportComponent_Conditional_19_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.onExport());
    });
    \u0275\u0275text(5, " Export Data ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 9)(7, "span", 10);
    \u0275\u0275text(8, " Note: ");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9, " Download the file to export data from the table in the required format. ");
    \u0275\u0275elementEnd()()();
  }
}
var ImportExportComponent = class _ImportExportComponent {
  data;
  constructor(data) {
    this.data = data;
  }
  handleUpload = (item) => {
    return new Subscription();
  };
  onImport() {
    this.data?.onImport(this.selectedFile);
  }
  onExport() {
    this.data?.onExport();
  }
  onDownloadTemplate() {
    this.data?.onDownloadTemplate();
  }
  onClose() {
    this.data?.onClose();
  }
  selectedFile = null;
  handleChange(info) {
    if (info?.file) {
      this.selectedFile = info?.file?.originFileObj;
    }
  }
  onClearFile() {
    this.selectedFile = null;
  }
  static \u0275fac = function ImportExportComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ImportExportComponent)(\u0275\u0275directiveInject(NZ_MODAL_DATA));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ImportExportComponent, selectors: [["app-import-export"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 20, vars: 10, consts: [[1, "row"], [1, "mb-md-0", "mb-4"], [1, "d-flex", "flex-wrap", "col-gap-16", "justify-content-between", "align-items-center"], [1, "font-20", "font-500", "mb-2"], ["nz-button", "", 1, "download-template-btn", 3, "click"], ["nzType", "drag", 1, "d-block", "mt-3", "import-upload", 3, "nzChange", "nzMultiple", "nzCustomRequest", "nzShowUploadList", "nzAccept"], [1, "ant-upload-drag-icon"], ["nz-icon", "", "nzType", "inbox", 2, "color", "#266149"], [1, "ant-upload-text"], [1, "font-12", "font-400", "mt-3"], [1, "font-500"], [1, "d-flex", "justify-content-center", "mt-3"], ["nz-button", "", 1, "import-export-btn", "px-5", 3, "click", "disabled"], [1, "col-md-4", "bl-md-1"], ["nz-icon", "", "nzType", "delete", 1, "text-danger", "ml-2", 3, "click"], [1, "bt-md-0", "bt-1", "pt-md-0", "pt-3", "h-100"], ["nz-button", "", 1, "import-export-btn", "px-5", 3, "click"]], template: function ImportExportComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "p", 3);
      \u0275\u0275text(4, "Import");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "button", 4);
      \u0275\u0275listener("click", function ImportExportComponent_Template_button_click_5_listener() {
        return ctx.onDownloadTemplate();
      });
      \u0275\u0275text(6, " Download Template ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "nz-upload", 5);
      \u0275\u0275listener("nzChange", function ImportExportComponent_Template_nz_upload_nzChange_7_listener($event) {
        return ctx.handleChange($event);
      });
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275element(9, "span", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275template(10, ImportExportComponent_Conditional_10_Template, 2, 0, "p", 8)(11, ImportExportComponent_Conditional_11_Template, 3, 1, "p", 8);
      \u0275\u0275elementStart(12, "p", 9)(13, "span", 10);
      \u0275\u0275text(14, "Note");
      \u0275\u0275elementEnd();
      \u0275\u0275text(15, ": Select a valid file to import data into the table, ensuring it matches the required format and structure. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 11)(17, "button", 12);
      \u0275\u0275listener("click", function ImportExportComponent_Template_button_click_17_listener() {
        return ctx.onImport();
      });
      \u0275\u0275text(18, " Save ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(19, ImportExportComponent_Conditional_19_Template, 10, 0, "div", 13);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275classMap((ctx.data == null ? null : ctx.data.isExport) ? "col-md-8" : "col-md-12");
      \u0275\u0275advance(6);
      \u0275\u0275property("nzMultiple", false)("nzCustomRequest", ctx.handleUpload)("nzShowUploadList", false)("nzAccept", \u0275\u0275pureFunction0(9, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275conditional(!ctx.selectedFile ? 10 : 11);
      \u0275\u0275advance(7);
      \u0275\u0275property("disabled", !ctx.selectedFile);
      \u0275\u0275advance(2);
      \u0275\u0275conditional((ctx.data == null ? null : ctx.data.isExport) ? 19 : -1);
    }
  }, dependencies: [NzButtonModule, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzUploadModule, NzUploadComponent, NzIconModule, NzIconDirective], styles: ["\n\nbutton[nz-button].download-template-btn[_ngcontent-%COMP%], \nbutton[nz-button].import-export-btn[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border-radius: 4px;\n  border: 1px solid #266149;\n  height: auto;\n  transition: border-color ease-in-out 0.4s;\n}\nbutton[nz-button].download-template-btn[_ngcontent-%COMP%]:hover, \nbutton[nz-button].import-export-btn[_ngcontent-%COMP%]:hover {\n  border-color: #1a4031;\n}\nbutton[nz-button].download-template-btn[_ngcontent-%COMP%] {\n  background-color: white;\n  color: #266149;\n  transition: color ease-in-out 0.4s, background-color ease-in-out 0.4s;\n}\nbutton[nz-button].download-template-btn[_ngcontent-%COMP%]:hover {\n  color: #1a4031;\n}\nbutton[nz-button].download-template-btn[_ngcontent-%COMP%]:active, \nbutton[nz-button].download-template-btn[_ngcontent-%COMP%]:focus {\n  background-color: rgba(38, 97, 73, 0.06);\n}\nbutton[nz-button].download-template-btn[_ngcontent-%COMP%]:disabled {\n  border-color: #c1c1c1;\n  color: #c1c1c1;\n  cursor: not-allowed;\n}\nbutton[nz-button].import-export-btn[_ngcontent-%COMP%] {\n  background-color: #266149;\n  color: white;\n  transition: background-color ease-in-out 0.4s;\n}\nbutton[nz-button].import-export-btn[_ngcontent-%COMP%]:hover {\n  background-color: #1a4031;\n}\nbutton[nz-button].import-export-btn[_ngcontent-%COMP%]:active, \nbutton[nz-button].import-export-btn[_ngcontent-%COMP%]:focus {\n  background-color: #0d1e17;\n}\nbutton[nz-button].import-export-btn[_ngcontent-%COMP%]:disabled {\n  background-color: #c1c1c1;\n  color: #4a4a4a;\n  cursor: not-allowed;\n  border-color: #c1c1c1;\n}\n  .import-upload .ant-upload.ant-upload-drag:not(.ant-upload-disabled):hover {\n  border-color: #1a4031;\n}\n/*# sourceMappingURL=import-export.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ImportExportComponent, { className: "ImportExportComponent", filePath: "src\\app\\shared\\components\\import-export\\import-export.component.ts", lineNumber: 168 });
})();

// src/app/masters/industry/industry.component.ts
var _c02 = () => ({ x: "auto" });
function IndustryComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 23);
  }
}
function IndustryComponent_tr_28_Template(rf, ctx) {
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
    \u0275\u0275elementStart(7, "td")(8, "p");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "nz-switch", 24);
    \u0275\u0275listener("ngModelChange", function IndustryComponent_tr_28_Template_nz_switch_ngModelChange_14_listener($event) {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onChangeStatus(data_r3, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "span", 25)(17, "a", 26);
    \u0275\u0275element(18, "span", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "nz-dropdown-menu", null, 4)(21, "ul", 28)(22, "li", 29);
    \u0275\u0275listener("click", function IndustryComponent_tr_28_Template_li_click_22_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onOpenModal("view", data_r3));
    });
    \u0275\u0275text(23, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "li", 29);
    \u0275\u0275listener("click", function IndustryComponent_tr_28_Template_li_click_24_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onOpenModal("edit", data_r3));
    });
    \u0275\u0275text(25, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "li", 29);
    \u0275\u0275listener("click", function IndustryComponent_tr_28_Template_li_click_26_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onClickDelete(data_r3));
    });
    \u0275\u0275text(27, "Delete");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_10_0;
    let tmp_13_0;
    const data_r3 = ctx.$implicit;
    const i_r5 = ctx.index;
    const menu_r6 = \u0275\u0275reference(20);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", i_r5 % 2 == 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r3.pageIndex - 1) * ctx_r3.pageSize + i_r5 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_10_0 = data_r3 == null ? null : data_r3.industry_id) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r3 == null ? null : data_r3.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 9, data_r3 == null ? null : data_r3.created_at, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_13_0 = data_r3 == null ? null : data_r3.created_by == null ? null : data_r3.created_by.username) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(data_r3 == null ? null : data_r3.is_deleted));
    \u0275\u0275advance(3);
    \u0275\u0275property("nzDropdownMenu", menu_r6);
  }
}
function IndustryComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30)(1, "span", 31);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " results found.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r3.totalCount);
  }
}
function IndustryComponent_ng_template_32_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r7 = \u0275\u0275nextContext().page;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r7);
  }
}
function IndustryComponent_ng_template_32_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30);
    \u0275\u0275element(1, "span", 32);
    \u0275\u0275text(2, " Previous");
    \u0275\u0275elementEnd();
  }
}
function IndustryComponent_ng_template_32_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30);
    \u0275\u0275text(1, "Next ");
    \u0275\u0275element(2, "span", 33);
    \u0275\u0275elementEnd();
  }
}
function IndustryComponent_ng_template_32_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30);
    \u0275\u0275text(1, "<<");
    \u0275\u0275elementEnd();
  }
}
function IndustryComponent_ng_template_32_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 30);
    \u0275\u0275text(1, ">>");
    \u0275\u0275elementEnd();
  }
}
function IndustryComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, IndustryComponent_ng_template_32_Case_0_Template, 2, 1, "a", 30)(1, IndustryComponent_ng_template_32_Case_1_Template, 3, 0, "a", 30)(2, IndustryComponent_ng_template_32_Case_2_Template, 3, 0, "a", 30)(3, IndustryComponent_ng_template_32_Case_3_Template, 2, 0, "a", 30)(4, IndustryComponent_ng_template_32_Case_4_Template, 2, 0, "a", 30);
  }
  if (rf & 2) {
    let tmp_7_0;
    const type_r8 = ctx.$implicit;
    \u0275\u0275conditional((tmp_7_0 = type_r8) === "page" ? 0 : tmp_7_0 === "prev" ? 1 : tmp_7_0 === "next" ? 2 : tmp_7_0 === "prev_5" ? 3 : tmp_7_0 === "next_5" ? 4 : -1);
  }
}
function IndustryComponent_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 34)(2, "div", 35)(3, "p", 36);
    \u0275\u0275text(4, "Industry Name:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 37);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 38)(8, "p", 36);
    \u0275\u0275text(9, "Industry ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 37);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 38)(13, "p", 36);
    \u0275\u0275text(14, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 37);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 38)(18, "p", 36);
    \u0275\u0275text(19, "Created By:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 37);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 38)(23, "p", 36);
    \u0275\u0275text(24, "Created At:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 37);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    let tmp_8_0;
    let tmp_9_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((tmp_5_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.name) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_6_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.industry_id) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", !(ctx_r3.viewData == null ? null : ctx_r3.viewData.is_deleted) ? "Active" : "Inactive", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_8_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.created_by == null ? null : ctx_r3.viewData.created_by.username) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_9_0 = \u0275\u0275pipeBind2(27, 5, ctx_r3.viewData == null ? null : ctx_r3.viewData.created_at, "dd/MM/yyyy")) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : "-");
  }
}
function IndustryComponent_ng_container_37_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Industry Name is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function IndustryComponent_ng_container_37_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, IndustryComponent_ng_container_37_ng_template_9_ng_container_0_Template, 2, 0, "ng-container", 47);
  }
  if (rf & 2) {
    const control_r10 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r10.hasError("required"));
  }
}
function IndustryComponent_ng_container_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 39)(2, "div", 34)(3, "div", 35)(4, "nz-form-label", 40);
    \u0275\u0275text(5, " Industry Name ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "nz-form-item")(7, "nz-form-control", 41);
    \u0275\u0275element(8, "input", 42);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, IndustryComponent_ng_container_37_ng_template_9_Template, 1, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 35)(12, "nz-form-label", 40);
    \u0275\u0275text(13, " Status ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "nz-form-item")(15, "nz-form-control");
    \u0275\u0275element(16, "nz-switch", 43);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(17, "div", 44)(18, "button", 45);
    \u0275\u0275listener("click", function IndustryComponent_ng_container_37_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onModalClose());
    });
    \u0275\u0275text(19, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 46);
    \u0275\u0275listener("click", function IndustryComponent_ng_container_37_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onSubmitForm());
    });
    \u0275\u0275text(21, "Submit");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const nameError_r11 = \u0275\u0275reference(10);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r3.addEditForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("nzErrorTip", nameError_r11);
  }
}
function IndustryComponent_ng_container_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 48);
    \u0275\u0275text(2, "Are you sure you want to delete this Industry?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 49)(4, "button", 45);
    \u0275\u0275listener("click", function IndustryComponent_ng_container_39_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onModalClose());
    });
    \u0275\u0275text(5, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 46);
    \u0275\u0275listener("click", function IndustryComponent_ng_container_39_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onDelete(ctx_r3.deleteData));
    });
    \u0275\u0275text(7, "Delete");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
var IndustryComponent = class _IndustryComponent {
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  http = inject(HttpService);
  gs = inject(GlobalService);
  fb = inject(FormBuilder);
  globalRoutes = new RoutePaths();
  masterApiPaths = new MastersApiPaths();
  industries;
  displayIndustry;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  filterSearch = "";
  filterStatus;
  isViewModalVisible = false;
  viewData = {};
  isAddEditModalVisible = false;
  isEdit = false;
  addEditForm;
  addEditData = {};
  isDeleteModalVisible = false;
  deleteData = {};
  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: "Industry",
        routerLink: `/${this.globalRoutes.masters}/${industryRoute}`
      }
    ];
    this.gs.g_options = [
      {
        type: "link",
        title: "Import/Export",
        icon: "upload",
        function: () => this.onClickImportExport()
      },
      {
        type: "button",
        title: "+ Create Industry ",
        function: () => this.onOpenModal("add", null)
      }
    ];
    this.getIndustryList();
  }
  getIndustryList() {
    this.isLoading = true;
    this.http.getApi(this.masterApiPaths.get_industry).subscribe((res) => {
      this.isLoading = false;
      if (res) {
        this.industries = res;
        this.onFilter();
      } else {
        this.message.error(res?.error);
      }
    }, (error) => {
      this.isLoading = false;
      this.message.error("Something went wrong");
    });
  }
  onFilterSearch() {
    this.onFilter();
  }
  onFilter() {
    let filterIndustry = this.industries;
    if (this.filterStatus) {
      filterIndustry = filterIndustry.filter((industry) => industry.is_deleted === (this.filterStatus !== "active"));
    }
    if (this.filterSearch) {
      filterIndustry = filterIndustry.filter((industry) => industry.name.toLowerCase().includes(this.filterSearch.toLowerCase()));
    }
    this.totalCount = filterIndustry.length;
    this.displayIndustry = filterIndustry.slice((this.pageIndex - 1) * this.pageSize, this.pageIndex * this.pageSize);
  }
  onOpenModal(type, data) {
    if (type === "view") {
      this.viewData = data;
      this.isViewModalVisible = true;
    } else if (type === "add") {
      this.isEdit = false;
      this.addEditForm = this.createForm();
      this.isAddEditModalVisible = true;
    } else if (type === "edit") {
      this.isEdit = true;
      this.addEditData = data;
      this.addEditForm = this.createForm(data);
      this.isAddEditModalVisible = true;
    } else if (type === "delete") {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error("Invalid action");
    }
  }
  createForm(data) {
    return this.fb.group({
      name: [data?.name ?? void 0, [Validators.required]],
      status: [!data?.is_deleted]
    });
  }
  onSubmitForm() {
    if (this.addEditForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const data = this.addEditForm.value;
    data["is_deleted"] = !data.status;
    delete data.status;
    if (this.isEdit) {
      this.http.putApi(`${this.masterApiPaths.get_industry}${this.addEditData.id}/update/`, data).subscribe({
        next: (res) => {
          this.message.success("Edited successfully");
          this.getIndustryList();
          this.onModalClose();
        },
        error: (error) => {
          this.message.error("Something went wrong");
        }
      });
    } else {
      this.http.postApi(this.masterApiPaths.get_industry, data).subscribe({
        next: (res) => {
          this.message.success("Created successfully");
          this.getIndustryList();
          this.onModalClose();
        },
        error: (error) => {
          this.message.error("Something went wrong");
        }
      });
    }
  }
  onClickDelete(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "Industry",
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
  onDelete(industry) {
    this.http.deleteApi(`${this.masterApiPaths.get_industry}${industry.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully");
        this.getIndustryList();
        this.modal.closeAll();
      },
      error: (error) => {
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onModalClose() {
    this.isViewModalVisible = false;
    this.viewData = {};
    this.isAddEditModalVisible = false;
    this.addEditData = {};
    this.isEdit = false;
    this.deleteData = {};
    this.isDeleteModalVisible = false;
  }
  onClickImportExport() {
    const modal = this.modal.create({
      nzContent: ImportExportComponent,
      nzFooter: null,
      nzData: {
        title: "",
        onImport: (file) => this.onImport(file),
        onExport: () => this.onExport(),
        onDownloadTemplate: () => this.onDownloadTemplate(),
        onClose: () => modal.destroy(),
        isExport: true
      },
      nzClosable: true,
      nzCentered: true,
      nzClassName: "",
      nzTitle: "Import/Export Industry",
      nzWidth: 720,
      nzMaskClosable: false
    });
  }
  onImport(file) {
    this.gs.postImportData(file, "industry");
  }
  onExport() {
    this.gs.getExportData("industry");
  }
  onDownloadTemplate() {
    this.gs.createTemplateCSV("industry", ["Name"]);
  }
  onChangeStatus(industry, status) {
    this.http.postApi(`${this.masterApiPaths.get_industry}${industry.id}/${status ? "active" : "inactive"}/`, {}).subscribe({
      next: (res) => {
        this.message.success("Status updated successfully");
        this.getIndustryList();
      },
      error: (error) => {
        this.message.error("Something went wrong");
      }
    });
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  static \u0275fac = function IndustryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IndustryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _IndustryComponent, selectors: [["app-industry"]], decls: 40, vars: 33, consts: [["suffixIconSearch", ""], ["industryTable", ""], ["showTotalCount", ""], ["renderItemTemplate", ""], ["menu", "nzDropdownMenu"], ["nameError", ""], ["nzBorderless", "", "nzHoverable", ""], [1, "row", "align-items-center", "mb-3"], [1, "col-md-4"], [1, "filter-input-group", 3, "nzPrefix"], ["type", "text", "nz-input", "", "placeholder", "Search by Industry", 3, "ngModelChange", "ngModel"], [1, "col-md-3"], ["nzPlaceHolder", "Filter by Status", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "ngModel"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "table-container"], [3, "nzData", "nzFrontPagination", "nzPageIndex", "nzPageSize", "nzTotal", "nzShowSizeChanger", "nzLoading", "nzShowPagination", "nzScroll"], [3, "colored-tr", 4, "ngFor", "ngForOf"], [3, "nzPageSizeChange", "nzPageIndexChange", "nzPageIndex", "nzPageSize", "nzTotal", "nzShowTotal", "nzItemRender"], ["nzTitle", "View Industry", "nzMaskClosable", "", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter"], [4, "nzModalContent"], ["nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzTitle", "nzMaskClosable"], ["nzTitle", "Confirmation", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzMaskClosable"], ["nz-icon", "", "nzType", "search"], [3, "ngModelChange", "ngModel"], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", "", 3, "click"], [1, "font-12", "font-400"], [1, "font-600"], ["nz-icon", "", "nzType", "left", 1, "font-14"], ["nz-icon", "", "nzType", "right", 1, "font-14"], [1, "row"], [1, "col-12"], [1, "font-14", "font-400"], [1, "font-16", "font-600", "mt-0"], [1, "col-6", "mt-3"], [3, "formGroup"], ["nzNoColon", ""], [3, "nzErrorTip"], ["nz-input", "", "type", "text", "placeholder", "Enter Name", "formControlName", "name", 1, "form-input"], ["formControlName", "status"], [1, "d-flex", "justify-content-end"], ["nz-button", "", 1, "secondary-btn", "mr-2", 3, "click"], ["nz-button", "", "nzType", "primary", 3, "click"], [4, "ngIf"], [1, "font-16", "font-400"], [1, "d-flex", "justify-content-end", "mt-4"]], template: function IndustryComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 6)(1, "div", 7)(2, "div", 8)(3, "nz-input-group", 9)(4, "input", 10);
      \u0275\u0275twoWayListener("ngModelChange", function IndustryComponent_Template_input_ngModelChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function IndustryComponent_Template_input_ngModelChange_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilterSearch());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, IndustryComponent_ng_template_5_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 11)(8, "nz-select", 12);
      \u0275\u0275twoWayListener("ngModelChange", function IndustryComponent_Template_nz_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function IndustryComponent_Template_nz_select_ngModelChange_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275element(9, "nz-option", 13)(10, "nz-option", 14);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 15)(12, "nz-table", 16, 1)(14, "thead")(15, "tr")(16, "th");
      \u0275\u0275text(17, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, "Industry ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, "Industry Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, "Created At/By");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275element(26, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "tbody");
      \u0275\u0275template(28, IndustryComponent_tr_28_Template, 28, 12, "tr", 17);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "nz-pagination", 18);
      \u0275\u0275listener("nzPageSizeChange", function IndustryComponent_Template_nz_pagination_nzPageSizeChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageSize = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      })("nzPageIndexChange", function IndustryComponent_Template_nz_pagination_nzPageIndexChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageIndex = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(30, IndustryComponent_ng_template_30_Template, 4, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor)(32, IndustryComponent_ng_template_32_Template, 5, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "nz-modal", 19);
      \u0275\u0275twoWayListener("nzVisibleChange", function IndustryComponent_Template_nz_modal_nzVisibleChange_34_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isViewModalVisible, $event) || (ctx.isViewModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function IndustryComponent_Template_nz_modal_nzOnCancel_34_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(35, IndustryComponent_ng_container_35_Template, 28, 8, "ng-container", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "nz-modal", 21);
      \u0275\u0275twoWayListener("nzVisibleChange", function IndustryComponent_Template_nz_modal_nzVisibleChange_36_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isAddEditModalVisible, $event) || (ctx.isAddEditModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function IndustryComponent_Template_nz_modal_nzOnCancel_36_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(37, IndustryComponent_ng_container_37_Template, 22, 2, "ng-container", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "nz-modal", 22);
      \u0275\u0275twoWayListener("nzVisibleChange", function IndustryComponent_Template_nz_modal_nzVisibleChange_38_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isDeleteModalVisible, $event) || (ctx.isDeleteModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function IndustryComponent_Template_nz_modal_nzOnCancel_38_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(39, IndustryComponent_ng_container_39_Template, 8, 0, "ng-container", 20);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const suffixIconSearch_r13 = \u0275\u0275reference(6);
      const industryTable_r14 = \u0275\u0275reference(13);
      const showTotalCount_r15 = \u0275\u0275reference(31);
      const renderItemTemplate_r16 = \u0275\u0275reference(33);
      \u0275\u0275advance(3);
      \u0275\u0275property("nzPrefix", suffixIconSearch_r13);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "active");
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "inactive");
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.displayIndustry)("nzFrontPagination", false)("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzShowSizeChanger", false)("nzLoading", ctx.isLoading)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(32, _c02));
      \u0275\u0275advance(16);
      \u0275\u0275property("ngForOf", industryTable_r14.data);
      \u0275\u0275advance();
      \u0275\u0275property("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzShowTotal", showTotalCount_r15)("nzItemRender", renderItemTemplate_r16);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isViewModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isAddEditModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzTitle", ctx.isEdit ? "Edit Industry" : "Create Industry")("nzMaskClosable", false);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isDeleteModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzMaskClosable", true);
    }
  }, dependencies: [NgForOf, NgIf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, NzModalComponent, NzModalContentDirective, NzPaginationComponent, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, FormGroupDirective, FormControlName, DatePipe] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(IndustryComponent, { className: "IndustryComponent", filePath: "src\\app\\masters\\industry\\industry.component.ts", lineNumber: 20 });
})();

// src/app/masters/product/product.component.ts
var _c03 = () => ({ x: "auto" });
function ProductComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 22);
  }
}
function ProductComponent_tr_28_Template(rf, ctx) {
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
    \u0275\u0275elementStart(7, "td")(8, "p");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "nz-switch", 23);
    \u0275\u0275listener("ngModelChange", function ProductComponent_tr_28_Template_nz_switch_ngModelChange_14_listener($event) {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onChangeStatus(data_r3, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "span", 24)(17, "a", 25);
    \u0275\u0275element(18, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "nz-dropdown-menu", null, 3)(21, "ul", 27)(22, "li", 28);
    \u0275\u0275listener("click", function ProductComponent_tr_28_Template_li_click_22_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onOpenModal("view", data_r3));
    });
    \u0275\u0275text(23, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "li", 28);
    \u0275\u0275listener("click", function ProductComponent_tr_28_Template_li_click_24_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onOpenModal("edit", data_r3));
    });
    \u0275\u0275text(25, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "li", 28);
    \u0275\u0275listener("click", function ProductComponent_tr_28_Template_li_click_26_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onClickDelete(data_r3));
    });
    \u0275\u0275text(27, "Delete");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_12_0;
    const data_r3 = ctx.$implicit;
    const i_r5 = ctx.index;
    const menu_r6 = \u0275\u0275reference(20);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", i_r5 % 2 == 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r3.pageIndex - 1) * ctx_r3.pageSize + i_r5 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r3 == null ? null : data_r3.product_id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r3 == null ? null : data_r3.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 9, data_r3 == null ? null : data_r3.created_at, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_12_0 = data_r3 == null ? null : data_r3.created_by == null ? null : data_r3.created_by.username) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(data_r3 == null ? null : data_r3.is_deleted));
    \u0275\u0275advance(3);
    \u0275\u0275property("nzDropdownMenu", menu_r6);
  }
}
function ProductComponent_ng_template_30_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r7 = \u0275\u0275nextContext().page;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r7);
  }
}
function ProductComponent_ng_template_30_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275element(1, "span", 30);
    \u0275\u0275text(2, " Previous");
    \u0275\u0275elementEnd();
  }
}
function ProductComponent_ng_template_30_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1, "Next ");
    \u0275\u0275element(2, "span", 31);
    \u0275\u0275elementEnd();
  }
}
function ProductComponent_ng_template_30_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1, "<<");
    \u0275\u0275elementEnd();
  }
}
function ProductComponent_ng_template_30_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1, ">>");
    \u0275\u0275elementEnd();
  }
}
function ProductComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProductComponent_ng_template_30_Case_0_Template, 2, 1, "a", 29)(1, ProductComponent_ng_template_30_Case_1_Template, 3, 0, "a", 29)(2, ProductComponent_ng_template_30_Case_2_Template, 3, 0, "a", 29)(3, ProductComponent_ng_template_30_Case_3_Template, 2, 0, "a", 29)(4, ProductComponent_ng_template_30_Case_4_Template, 2, 0, "a", 29);
  }
  if (rf & 2) {
    let tmp_6_0;
    const type_r8 = ctx.$implicit;
    \u0275\u0275conditional((tmp_6_0 = type_r8) === "page" ? 0 : tmp_6_0 === "prev" ? 1 : tmp_6_0 === "next" ? 2 : tmp_6_0 === "prev_5" ? 3 : tmp_6_0 === "next_5" ? 4 : -1);
  }
}
function ProductComponent_ng_container_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 32)(2, "div", 33)(3, "p", 34);
    \u0275\u0275text(4, "Product Name:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 36)(8, "p", 34);
    \u0275\u0275text(9, "Product ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 35);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 36)(13, "p", 34);
    \u0275\u0275text(14, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 35);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 36)(18, "p", 34);
    \u0275\u0275text(19, "Created By:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 35);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 36)(23, "p", 34);
    \u0275\u0275text(24, "Created At:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 35);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_7_0;
    let tmp_8_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((tmp_4_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.name) !== null && tmp_4_0 !== void 0 ? tmp_4_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_5_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.product_id) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", !(ctx_r3.viewData == null ? null : ctx_r3.viewData.is_deleted) ? "Active" : "Inactive", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_7_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.created_by == null ? null : ctx_r3.viewData.created_by.username) !== null && tmp_7_0 !== void 0 ? tmp_7_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (tmp_8_0 = \u0275\u0275pipeBind2(27, 5, ctx_r3.viewData == null ? null : ctx_r3.viewData.created_at, "dd/MM/yyyy")) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : "-", " ");
  }
}
function ProductComponent_ng_container_35_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Product Name is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function ProductComponent_ng_container_35_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ProductComponent_ng_container_35_ng_template_9_ng_container_0_Template, 2, 0, "ng-container", 45);
  }
  if (rf & 2) {
    const control_r10 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r10.hasError("required"));
  }
}
function ProductComponent_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 37)(2, "div", 32)(3, "div", 33)(4, "nz-form-label", 38);
    \u0275\u0275text(5, " Product Name ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "nz-form-item")(7, "nz-form-control", 39);
    \u0275\u0275element(8, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ProductComponent_ng_container_35_ng_template_9_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 33)(12, "nz-form-label", 38);
    \u0275\u0275text(13, " Status ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "nz-form-item")(15, "nz-form-control");
    \u0275\u0275element(16, "nz-switch", 41);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(17, "div", 42)(18, "button", 43);
    \u0275\u0275listener("click", function ProductComponent_ng_container_35_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onModalClose());
    });
    \u0275\u0275text(19, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 44);
    \u0275\u0275listener("click", function ProductComponent_ng_container_35_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onSubmitForm());
    });
    \u0275\u0275text(21, " Submit ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const nameError_r11 = \u0275\u0275reference(10);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r3.addEditForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("nzErrorTip", nameError_r11);
  }
}
function ProductComponent_ng_container_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 46);
    \u0275\u0275text(2, " Are you sure you want to delete this Product? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 47)(4, "button", 43);
    \u0275\u0275listener("click", function ProductComponent_ng_container_37_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onModalClose());
    });
    \u0275\u0275text(5, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 44);
    \u0275\u0275listener("click", function ProductComponent_ng_container_37_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onDelete(ctx_r3.deleteData));
    });
    \u0275\u0275text(7, " Delete ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
var ProductComponent = class _ProductComponent {
  http = inject(HttpService);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  gs = inject(GlobalService);
  fb = inject(FormBuilder);
  globalRoutes = new RoutePaths();
  productRoute = productRoute;
  r_api = new MastersApiPaths();
  products;
  displayProduct;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  filterSearch = "";
  filterStatus;
  isViewModalVisible = false;
  viewData = {};
  isAddEditModalVisible = false;
  isEdit = false;
  addEditForm;
  addEditData = {};
  isDeleteModalVisible = false;
  deleteData = {};
  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: "Product",
        routerLink: `/${this.globalRoutes.masters}/${productRoute}`
      }
    ];
    this.gs.g_options = [
      {
        type: "link",
        title: "Import/Export",
        icon: "upload",
        function: () => null
        // routerLink: `/${this.globalRoutes.masters}/${productRoute}`,
      },
      {
        type: "button",
        title: "+  Create Product",
        function: () => this.onOpenModal("add", null)
      }
    ];
    this.getProductList();
  }
  //get product list
  getProductList() {
    this.isLoading = true;
    this.http.getApi(this.r_api.get_products).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res) {
          this.products = res;
          this.onFilter();
        } else {
          this.message.error(res?.error);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.message.error("Something went wrong");
      }
    });
  }
  onFilterSearch() {
    this.onFilter();
  }
  onFilter() {
    let filterProduct = this.products;
    if (this.filterStatus) {
      filterProduct = filterProduct.filter((product) => product.is_deleted === (this.filterStatus !== "active"));
    }
    if (this.filterSearch) {
      filterProduct = filterProduct.filter((product) => product.name.toLowerCase().includes(this.filterSearch.toLowerCase()));
    }
    this.totalCount = filterProduct.length;
    this.displayProduct = filterProduct.slice((this.pageIndex - 1) * this.pageSize, this.pageIndex * this.pageSize);
  }
  onOpenModal(type, data) {
    if (type === "view") {
      this.viewData = data;
      this.isViewModalVisible = true;
    } else if (type === "add") {
      this.isEdit = false;
      this.addEditForm = this.createForm();
      this.isAddEditModalVisible = true;
    } else if (type === "edit") {
      this.isEdit = true;
      this.addEditData = data;
      this.addEditForm = this.createForm(data);
      this.isAddEditModalVisible = true;
    } else if (type === "delete") {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error("Invalid action");
    }
  }
  createForm(data) {
    return this.fb.group({
      name: [data?.name ?? void 0, [Validators.required]],
      status: [!data?.is_deleted]
    });
  }
  onSubmitForm() {
    if (this.addEditForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const data = this.addEditForm.value;
    data["is_deleted"] = !data.status;
    delete data.status;
    if (this.isEdit) {
      this.http.putApi(`${this.r_api.get_products}${this.addEditData.id}/update/`, data).subscribe({
        next: (res) => {
          this.message.success("Edited successfully");
          this.getProductList();
          this.onModalClose();
        },
        error: (error) => {
          this.message.error("Something went wrong");
        }
      });
    } else {
      this.http.postApi(this.r_api.get_products, data).subscribe({
        next: (res) => {
          this.message.success("Created successfully");
          this.getProductList();
          this.onModalClose();
        },
        error: (error) => {
          this.message.error("Something went wrong");
        }
      });
    }
  }
  onClickDelete(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "Product",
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
  onDelete(product) {
    this.http.deleteApi(`${this.r_api.get_products}${product.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully");
        this.getProductList();
        this.modal.closeAll();
      },
      error: (error) => {
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onModalClose() {
    this.isViewModalVisible = false;
    this.viewData = {};
    this.isAddEditModalVisible = false;
    this.addEditData = {};
    this.isEdit = false;
    this.deleteData = {};
    this.isDeleteModalVisible = false;
  }
  onChangeStatus(product, status) {
    this.http.postApi(`${this.r_api.get_products}${product.id}/${status ? "active" : "inactive"}/`, {}).subscribe({
      next: (res) => {
        this.message.success("Status updated successfully");
        this.getProductList();
      },
      error: (error) => {
        this.message.error("Something went wrong");
      }
    });
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  static \u0275fac = function ProductComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductComponent, selectors: [["app-product"]], decls: 38, vars: 32, consts: [["suffixIconSearch", ""], ["productTable", ""], ["renderItemTemplate", ""], ["menu", "nzDropdownMenu"], ["nameError", ""], ["nzBorderless", "", "nzHoverable", ""], [1, "row", "align-items-center", "mb-3"], [1, "col-md-4"], [1, "filter-input-group", 3, "nzPrefix"], ["type", "text", "nz-input", "", "placeholder", "Search by Product", 3, "ngModelChange", "ngModel"], [1, "col-md-3"], ["nzPlaceHolder", "Filter by Status", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "ngModel"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "table-container"], [3, "nzData", "nzFrontPagination", "nzPageIndex", "nzPageSize", "nzTotal", "nzShowSizeChanger", "nzLoading", "nzShowPagination", "nzScroll"], [3, "colored-tr", 4, "ngFor", "ngForOf"], [3, "nzPageSizeChange", "nzPageIndexChange", "nzPageIndex", "nzPageSize", "nzTotal", "nzItemRender"], ["nzTitle", "View Product", "nzMaskClosable", "", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter"], [4, "nzModalContent"], ["nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzTitle", "nzMaskClosable"], ["nzTitle", "Confirmation", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzMaskClosable"], ["nz-icon", "", "nzType", "search"], [3, "ngModelChange", "ngModel"], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", "", 3, "click"], [1, "font-12", "font-400"], ["nz-icon", "", "nzType", "left", 1, "font-14"], ["nz-icon", "", "nzType", "right", 1, "font-14"], [1, "row"], [1, "col-12"], [1, "font-14", "font-400"], [1, "font-16", "font-600", "mt-0"], [1, "col-6", "mt-3"], [3, "formGroup"], ["nzNoColon", ""], [3, "nzErrorTip"], ["nz-input", "", "type", "text", "placeholder", "Enter Name", "formControlName", "name", 1, "form-input"], ["formControlName", "status"], [1, "d-flex", "justify-content-end"], ["nz-button", "", 1, "secondary-btn", "mr-2", 3, "click"], ["nz-button", "", "nzType", "primary", 3, "click"], [4, "ngIf"], [1, "font-16", "font-400"], [1, "d-flex", "justify-content-end", "mt-4"]], template: function ProductComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 5)(1, "div", 6)(2, "div", 7)(3, "nz-input-group", 8)(4, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function ProductComponent_Template_input_ngModelChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function ProductComponent_Template_input_ngModelChange_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilterSearch());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, ProductComponent_ng_template_5_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 10)(8, "nz-select", 11);
      \u0275\u0275twoWayListener("ngModelChange", function ProductComponent_Template_nz_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function ProductComponent_Template_nz_select_ngModelChange_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275element(9, "nz-option", 12)(10, "nz-option", 13);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 14)(12, "nz-table", 15, 1)(14, "thead")(15, "tr")(16, "th");
      \u0275\u0275text(17, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, "Product ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, "Product Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, "Created At/By");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275element(26, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "tbody");
      \u0275\u0275template(28, ProductComponent_tr_28_Template, 28, 12, "tr", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "nz-pagination", 17);
      \u0275\u0275listener("nzPageSizeChange", function ProductComponent_Template_nz_pagination_nzPageSizeChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageSize = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      })("nzPageIndexChange", function ProductComponent_Template_nz_pagination_nzPageIndexChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageIndex = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(30, ProductComponent_ng_template_30_Template, 5, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "nz-modal", 18);
      \u0275\u0275twoWayListener("nzVisibleChange", function ProductComponent_Template_nz_modal_nzVisibleChange_32_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isViewModalVisible, $event) || (ctx.isViewModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function ProductComponent_Template_nz_modal_nzOnCancel_32_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(33, ProductComponent_ng_container_33_Template, 28, 8, "ng-container", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "nz-modal", 20);
      \u0275\u0275twoWayListener("nzVisibleChange", function ProductComponent_Template_nz_modal_nzVisibleChange_34_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isAddEditModalVisible, $event) || (ctx.isAddEditModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function ProductComponent_Template_nz_modal_nzOnCancel_34_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(35, ProductComponent_ng_container_35_Template, 22, 2, "ng-container", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "nz-modal", 21);
      \u0275\u0275twoWayListener("nzVisibleChange", function ProductComponent_Template_nz_modal_nzVisibleChange_36_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isDeleteModalVisible, $event) || (ctx.isDeleteModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function ProductComponent_Template_nz_modal_nzOnCancel_36_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(37, ProductComponent_ng_container_37_Template, 8, 0, "ng-container", 19);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const suffixIconSearch_r13 = \u0275\u0275reference(6);
      const productTable_r14 = \u0275\u0275reference(13);
      const renderItemTemplate_r15 = \u0275\u0275reference(31);
      \u0275\u0275advance(3);
      \u0275\u0275property("nzPrefix", suffixIconSearch_r13);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "active");
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "inactive");
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.displayProduct)("nzFrontPagination", false)("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzShowSizeChanger", false)("nzLoading", ctx.isLoading)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(31, _c03));
      \u0275\u0275advance(16);
      \u0275\u0275property("ngForOf", productTable_r14.data);
      \u0275\u0275advance();
      \u0275\u0275property("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzItemRender", renderItemTemplate_r15);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isViewModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isAddEditModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzTitle", ctx.isEdit ? "Edit Product" : "Create Product")("nzMaskClosable", false);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isDeleteModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzMaskClosable", true);
    }
  }, dependencies: [NgForOf, NgIf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, NzModalComponent, NzModalContentDirective, NzPaginationComponent, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, FormGroupDirective, FormControlName, DatePipe] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductComponent, { className: "ProductComponent", filePath: "src\\app\\masters\\product\\product.component.ts", lineNumber: 17 });
})();

// src/app/masters/input-assumptions/input-assumptions.component.ts
var _c04 = () => ({ x: "auto" });
var _c1 = (a0) => ({ "text-underline": a0 });
var _c2 = (a0, a1, a2) => ["/", a0, a1, "edit", a2];
function InputAssumptionsComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 24);
  }
}
function InputAssumptionsComponent_nz_option_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 25);
  }
  if (rf & 2) {
    const product_r2 = ctx.$implicit;
    \u0275\u0275property("nzValue", product_r2 == null ? null : product_r2.product_id)("nzLabel", product_r2 == null ? null : product_r2.name);
  }
}
function InputAssumptionsComponent_nz_option_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 25);
  }
  if (rf & 2) {
    const industry_r3 = ctx.$implicit;
    \u0275\u0275property("nzValue", industry_r3 == null ? null : industry_r3.industry_id)("nzLabel", industry_r3 == null ? null : industry_r3.name);
  }
}
function InputAssumptionsComponent_nz_option_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 25);
  }
  if (rf & 2) {
    const geography_r4 = ctx.$implicit;
    \u0275\u0275property("nzValue", geography_r4 == null ? null : geography_r4.geography_id)("nzLabel", geography_r4 == null ? null : geography_r4.name);
  }
}
function InputAssumptionsComponent_tr_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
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
    \u0275\u0275pipe(9, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 26)(13, "span", 27);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td", 26)(16, "span", 27);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 26)(19, "span", 28);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "td")(22, "p");
    \u0275\u0275text(23);
    \u0275\u0275pipe(24, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p");
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "td")(28, "nz-switch", 29);
    \u0275\u0275listener("ngModelChange", function InputAssumptionsComponent_tr_47_Template_nz_switch_ngModelChange_28_listener($event) {
      const data_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.onStatusChange(data_r6 == null ? null : data_r6.id, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(29, "td")(30, "span", 30)(31, "a", 31);
    \u0275\u0275element(32, "span", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "nz-dropdown-menu", null, 3)(35, "ul", 33)(36, "li", 34);
    \u0275\u0275listener("click", function InputAssumptionsComponent_tr_47_Template_li_click_36_listener() {
      const data_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.onOpenModal("view", data_r6));
    });
    \u0275\u0275text(37, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "li", 35);
    \u0275\u0275text(39, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "li", 34);
    \u0275\u0275listener("click", function InputAssumptionsComponent_tr_47_Template_li_click_40_listener() {
      const data_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.onClickDelete(data_r6));
    });
    \u0275\u0275text(41, "Delete");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    let tmp_11_0;
    let tmp_12_0;
    let tmp_26_0;
    const data_r6 = ctx.$implicit;
    const i_r8 = ctx.index;
    const menu_r9 = \u0275\u0275reference(34);
    const ctx_r6 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", i_r8 % 2 == 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r6.pageIndex - 1) * ctx_r6.pageSize + i_r8 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_9_0 = data_r6 == null ? null : data_r6.input_assumption_id) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_10_0 = data_r6 == null ? null : data_r6.name) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_11_0 = \u0275\u0275pipeBind1(9, 24, data_r6 == null ? null : data_r6.uom == null ? null : data_r6.uom.name)) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_12_0 = data_r6 == null ? null : data_r6.value) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(29, _c1, (data_r6 == null ? null : data_r6.product_details == null ? null : data_r6.product_details.length) > 0));
    \u0275\u0275advance();
    \u0275\u0275property("nzPopoverContent", ctx_r6.getPopoverContent(data_r6 == null ? null : data_r6.product_details, "name"))("nzPopoverOverlayClassName", "table-popover");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((data_r6 == null ? null : data_r6.product_details == null ? null : data_r6.product_details.length) || "-");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(31, _c1, (data_r6 == null ? null : data_r6.industry_details == null ? null : data_r6.industry_details.length) > 0));
    \u0275\u0275advance();
    \u0275\u0275property("nzPopoverContent", ctx_r6.getPopoverContent(data_r6 == null ? null : data_r6.industry_details, "name"))("nzPopoverOverlayClassName", "table-popover");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((data_r6 == null ? null : data_r6.industry_details == null ? null : data_r6.industry_details.length) || "-");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", \u0275\u0275pureFunction1(33, _c1, (data_r6 == null ? null : data_r6.geography_details == null ? null : data_r6.geography_details.length) > 0));
    \u0275\u0275advance();
    \u0275\u0275property("nzPopoverContent", ctx_r6.getPopoverContent(data_r6 == null ? null : data_r6.geography_details, "name"))("nzPopoverOverlayClassName", "table-popover");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((data_r6 == null ? null : data_r6.geography_details == null ? null : data_r6.geography_details.length) || "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(24, 26, data_r6 == null ? null : data_r6.created_at, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_26_0 = data_r6 == null ? null : data_r6.created_by == null ? null : data_r6.created_by.username) !== null && tmp_26_0 !== void 0 ? tmp_26_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(data_r6 == null ? null : data_r6.is_deleted));
    \u0275\u0275advance(3);
    \u0275\u0275property("nzDropdownMenu", menu_r9);
    \u0275\u0275advance(7);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction3(35, _c2, ctx_r6.globalRoutes.masters, ctx_r6.globalRoutes.input_assumptions, data_r6 == null ? null : data_r6.id));
  }
}
function InputAssumptionsComponent_ng_template_49_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r10 = \u0275\u0275nextContext().page;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r10);
  }
}
function InputAssumptionsComponent_ng_template_49_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275element(1, "span", 37);
    \u0275\u0275text(2, " Previous");
    \u0275\u0275elementEnd();
  }
}
function InputAssumptionsComponent_ng_template_49_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275text(1, "Next ");
    \u0275\u0275element(2, "span", 38);
    \u0275\u0275elementEnd();
  }
}
function InputAssumptionsComponent_ng_template_49_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275text(1, "<<");
    \u0275\u0275elementEnd();
  }
}
function InputAssumptionsComponent_ng_template_49_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275text(1, ">>");
    \u0275\u0275elementEnd();
  }
}
function InputAssumptionsComponent_ng_template_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, InputAssumptionsComponent_ng_template_49_Case_0_Template, 2, 1, "a", 36)(1, InputAssumptionsComponent_ng_template_49_Case_1_Template, 3, 0, "a", 36)(2, InputAssumptionsComponent_ng_template_49_Case_2_Template, 3, 0, "a", 36)(3, InputAssumptionsComponent_ng_template_49_Case_3_Template, 2, 0, "a", 36)(4, InputAssumptionsComponent_ng_template_49_Case_4_Template, 2, 0, "a", 36);
  }
  if (rf & 2) {
    let tmp_6_0;
    const type_r11 = ctx.$implicit;
    \u0275\u0275conditional((tmp_6_0 = type_r11) === "page" ? 0 : tmp_6_0 === "prev" ? 1 : tmp_6_0 === "next" ? 2 : tmp_6_0 === "prev_5" ? 3 : tmp_6_0 === "next_5" ? 4 : -1);
  }
}
function InputAssumptionsComponent_ng_container_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 39)(2, "div", 40)(3, "p", 41);
    \u0275\u0275text(4, "Input Assumption Name:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 42);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 43)(8, "p", 41);
    \u0275\u0275text(9, "UoM:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 42);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 43)(13, "p", 41);
    \u0275\u0275text(14, "Value:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 42);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 44)(18, "p", 41);
    \u0275\u0275text(19, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 42);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 43)(23, "p", 41);
    \u0275\u0275text(24, "Created By:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 42);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(27, "div", 43)(28, "p", 41);
    \u0275\u0275text(29, "Created At:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "p", 42);
    \u0275\u0275text(31);
    \u0275\u0275pipe(32, "date");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(33, "div", 43)(34, "p", 41);
    \u0275\u0275text(35, "Product:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "p", 42);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(38, "div", 44)(39, "p", 41);
    \u0275\u0275text(40, "Industry:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "p", 42);
    \u0275\u0275text(42);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "div", 44)(44, "p", 41);
    \u0275\u0275text(45, "Geography:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "p", 42);
    \u0275\u0275text(47);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_6_0;
    let tmp_8_0;
    let tmp_9_0;
    const ctx_r6 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((tmp_4_0 = ctx_r6.viewData == null ? null : ctx_r6.viewData.name) !== null && tmp_4_0 !== void 0 ? tmp_4_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_5_0 = ctx_r6.viewData == null ? null : ctx_r6.viewData.uom == null ? null : ctx_r6.viewData.uom.name) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_6_0 = ctx_r6.viewData == null ? null : ctx_r6.viewData.value) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", !(ctx_r6.viewData == null ? null : ctx_r6.viewData.is_deleted) ? "Active" : "Inactive", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (tmp_8_0 = ctx_r6.viewData == null ? null : ctx_r6.viewData.created_by == null ? null : ctx_r6.viewData.created_by.username) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : "-", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_9_0 = \u0275\u0275pipeBind2(32, 9, ctx_r6.viewData == null ? null : ctx_r6.viewData.created_at, "dd/MM/yyyy")) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : "-");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", (ctx_r6.viewData == null ? null : ctx_r6.viewData.product == null ? null : ctx_r6.viewData.product.length) > 0 ? ctx_r6.viewData == null ? null : ctx_r6.viewData.product == null ? null : ctx_r6.viewData.product.join(", ") : "-", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r6.viewData == null ? null : ctx_r6.viewData.industry == null ? null : ctx_r6.viewData.industry.length) > 0 ? ctx_r6.viewData == null ? null : ctx_r6.viewData.industry == null ? null : ctx_r6.viewData.industry.join(", ") : "-", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (ctx_r6.viewData == null ? null : ctx_r6.viewData.geography == null ? null : ctx_r6.viewData.geography.length) > 0 ? ctx_r6.viewData == null ? null : ctx_r6.viewData.geography == null ? null : ctx_r6.viewData.geography.join(", ") : "-", " ");
  }
}
function InputAssumptionsComponent_ng_container_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 45);
    \u0275\u0275text(2, "Are you sure you want to delete this Input Assumption?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 46)(4, "button", 47);
    \u0275\u0275listener("click", function InputAssumptionsComponent_ng_container_54_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.onModalClose());
    });
    \u0275\u0275text(5, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 48);
    \u0275\u0275listener("click", function InputAssumptionsComponent_ng_container_54_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r6 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r6.onDelete(ctx_r6.deleteData));
    });
    \u0275\u0275text(7, "Delete");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
var InputAssumptionsComponent = class _InputAssumptionsComponent {
  http = inject(HttpService);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  gs = inject(GlobalService);
  globalRoutes = new RoutePaths();
  inputAssumptionsRoute = inputAssumptionsRoute;
  mastersApiPaths = new MastersApiPaths();
  inputAssumptions = [];
  displayList = [];
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  searchSubject = new BehaviorSubject("");
  filterSearch = "";
  filterProduct = [];
  filterIndustry = [];
  filterGeography = [];
  filterStatus;
  isViewModalVisible = false;
  viewData = {};
  isDeleteModalVisible = false;
  deleteData = {};
  ngOnInit() {
    this.getLists();
    this.gs.breadcrumbs = [
      {
        title: "Input Assumptions",
        routerLink: `/${this.globalRoutes.masters}/${inputAssumptionsRoute}`
      }
    ];
    this.gs.g_options = [
      {
        type: "link",
        title: "Import/Export",
        icon: "upload",
        function: () => null,
        routerLink: `/${this.globalRoutes.masters}/${inputAssumptionsRoute}`
      },
      {
        type: "button",
        title: "+ Create",
        routerLink: `/${this.globalRoutes.masters}/${inputAssumptionsRoute}/add`
      }
    ];
    this.getInputAssumptionsList();
  }
  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
    this.gs.getUnits();
  }
  //get input assumption list
  getInputAssumptionsList() {
    this.isLoading = true;
    this.http.getApi(this.mastersApiPaths.get_input_assumptions).subscribe((res) => {
      this.isLoading = false;
      if (res) {
        this.inputAssumptions = res;
        this.onFilter();
      } else {
        this.message.error(res?.error);
      }
    }, (error) => {
      this.isLoading = false;
      this.message.error("Something went wrong");
    });
  }
  onStatusChange(id, status) {
    this.http.postApi(`${this.mastersApiPaths.get_input_assumptions}${id}/${status ? "active" : "inactive"}/`, {}).subscribe({
      next: (res) => {
        this.message.success("Status updated successfully");
        this.getInputAssumptionsList();
      },
      error: (error) => {
        this.message.error("Something went wrong");
      }
    });
  }
  //show product name over pop-up
  getPopoverContent(details, key) {
    return details && details.length ? details.map((item) => item[key]).join(", ") : "No details available";
  }
  filterApi(search) {
    return this.http.getApi("");
  }
  onFilterSearch() {
    this.searchSubject.next(this.filterSearch);
  }
  onFilter(name) {
    console.log("executing filter");
    let filterAssumptions = this.inputAssumptions;
    filterAssumptions = filterAssumptions.filter((item) => {
      if (name) {
        return item.name.toLowerCase().includes(name.toLowerCase());
      }
      return true;
    });
    if (this.filterProduct?.length > 0) {
      filterAssumptions = filterAssumptions.filter((item) => {
        const productIds = item.product_details?.map((product) => product.product_id) || [];
        return this.filterProduct.every((filterId) => productIds.includes(filterId));
      });
    }
    if (this.filterIndustry?.length > 0) {
      filterAssumptions = filterAssumptions.filter((item) => {
        const industryIds = item.industry_details?.map((industry) => industry.industry_id) || [];
        return this.filterIndustry.every((filterId) => industryIds.includes(filterId));
      });
    }
    if (this.filterGeography?.length > 0) {
      filterAssumptions = filterAssumptions.filter((item) => {
        const geographyIds = item.geography_details?.map((geography) => geography.geography_id) || [];
        return this.filterGeography.every((filterId) => geographyIds.includes(filterId));
      });
    }
    if (this.filterStatus) {
      filterAssumptions = filterAssumptions.filter((item) => {
        return item.is_deleted === (this.filterStatus !== "active");
      });
    }
    this.totalCount = filterAssumptions.length;
    this.displayList = filterAssumptions.slice((this.pageIndex - 1) * this.pageSize, this.pageIndex * this.pageSize);
  }
  onPageChange(page) {
    this.pageIndex = page;
    this.onFilter(this.filterSearch);
  }
  onPageSizeChange(size) {
    this.pageSize = size;
    this.onFilter(this.filterSearch);
  }
  onOpenModal(type, data) {
    if (type === "view") {
      this.viewData = __spreadValues({}, data);
      this.viewData.product = data?.product_details?.map((product) => product.name);
      this.viewData.industry = data?.industry_details?.map((industry) => industry.name);
      this.viewData.geography = data?.geography_details?.map((geography) => geography.name);
      this.isViewModalVisible = true;
    } else if (type === "delete") {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error("Invalid action");
    }
  }
  onClickDelete(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "Input Assumption",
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
    this.http.deleteApi(`${this.mastersApiPaths.get_input_assumptions}${data?.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully");
        this.getInputAssumptionsList();
        this.modal.closeAll();
      },
      error: (error) => {
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onModalClose() {
    this.isViewModalVisible = false;
    this.viewData = {};
    this.isDeleteModalVisible = false;
    this.deleteData = {};
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  static \u0275fac = function InputAssumptionsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InputAssumptionsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InputAssumptionsComponent, selectors: [["app-input-assumptions"]], decls: 55, vars: 32, consts: [["suffixIconSearch", ""], ["inputAssumptionsTable", ""], ["renderItemTemplate", ""], ["menu", "nzDropdownMenu"], ["nzBorderless", "", "nzHoverable", ""], [1, "row", "align-items-center", "mb-3"], [1, "col-md-4"], [1, "filter-input-group", 3, "nzPrefix"], ["type", "text", "nz-input", "", "placeholder", "Search by Industry", 3, "ngModelChange", "ngModel"], [1, "col-md-2"], ["nzMode", "multiple", "nzPlaceHolder", "Product", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "nzMaxTagCount", "ngModel"], [3, "nzValue", "nzLabel", 4, "ngFor", "ngForOf"], ["nzMode", "multiple", "nzPlaceHolder", "Industry", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "nzMaxTagCount", "ngModel"], ["nzMode", "multiple", "nzPlaceHolder", "Geography", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "nzMaxTagCount", "ngModel"], ["nzPlaceHolder", "Filter by Status", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "ngModel"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "table-container"], [3, "nzData", "nzLoading", "nzShowPagination", "nzScroll"], [3, "colored-tr", 4, "ngFor", "ngForOf"], [3, "nzPageIndexChange", "nzPageSizeChange", "nzResponsive", "nzPageIndex", "nzPageSize", "nzTotal", "nzItemRender"], ["nzTitle", "View Input Assumption", "nzMaskClosable", "", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter"], [4, "nzModalContent"], ["nzTitle", "Confirmation", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzMaskClosable"], ["nz-icon", "", "nzType", "search"], [3, "nzValue", "nzLabel"], [3, "ngClass"], ["nz-popover", "", "nzPopoverPlacement", "rightTop", 1, "cursor-pointer", 3, "nzPopoverContent", "nzPopoverOverlayClassName"], ["nz-popover", "", "nzPopoverPlacement", "rightTop", 1, "cursor-pointer", "text-decoration", 3, "nzPopoverContent", "nzPopoverOverlayClassName"], [3, "ngModelChange", "ngModel"], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", "", 3, "click"], ["nz-menu-item", "", 3, "routerLink"], [1, "font-12", "font-400"], ["nz-icon", "", "nzType", "left", 1, "font-14"], ["nz-icon", "", "nzType", "right", 1, "font-14"], [1, "row"], [1, "col-12"], [1, "font-14", "font-400"], [1, "font-16", "font-600", "mt-0"], [1, "col-6", "mt-3"], [1, "col-12", "mt-3"], [1, "font-16", "font-400"], [1, "d-flex", "justify-content-end", "mt-4"], ["nz-button", "", 1, "secondary-btn", "mr-2", 3, "click"], ["nz-button", "", "nzType", "primary", 3, "click"]], template: function InputAssumptionsComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 4)(1, "div", 5)(2, "div", 6)(3, "nz-input-group", 7)(4, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function InputAssumptionsComponent_Template_input_ngModelChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function InputAssumptionsComponent_Template_input_ngModelChange_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter(ctx.filterSearch));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, InputAssumptionsComponent_ng_template_5_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 9)(8, "nz-select", 10);
      \u0275\u0275twoWayListener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterProduct, $event) || (ctx.filterProduct = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter(ctx.filterSearch));
      });
      \u0275\u0275template(9, InputAssumptionsComponent_nz_option_9_Template, 1, 2, "nz-option", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 9)(11, "nz-select", 12);
      \u0275\u0275twoWayListener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_11_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterIndustry, $event) || (ctx.filterIndustry = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_11_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter(ctx.filterSearch));
      });
      \u0275\u0275template(12, InputAssumptionsComponent_nz_option_12_Template, 1, 2, "nz-option", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 9)(14, "nz-select", 13);
      \u0275\u0275twoWayListener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_14_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterGeography, $event) || (ctx.filterGeography = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_14_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter(ctx.filterSearch));
      });
      \u0275\u0275template(15, InputAssumptionsComponent_nz_option_15_Template, 1, 2, "nz-option", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "div", 9)(17, "nz-select", 14);
      \u0275\u0275twoWayListener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_17_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function InputAssumptionsComponent_Template_nz_select_ngModelChange_17_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter(ctx.filterSearch));
      });
      \u0275\u0275element(18, "nz-option", 15)(19, "nz-option", 16);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "div", 17)(21, "nz-table", 18, 1)(23, "thead")(24, "tr")(25, "th");
      \u0275\u0275text(26, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "th");
      \u0275\u0275text(28, "ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "th");
      \u0275\u0275text(30, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "th");
      \u0275\u0275text(32, "UoM");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "th");
      \u0275\u0275text(34, "Value");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "th");
      \u0275\u0275text(36, "Products");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "th");
      \u0275\u0275text(38, "Industry");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "th");
      \u0275\u0275text(40, "Focus Geography");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "th");
      \u0275\u0275text(42, "Created At/By");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "th");
      \u0275\u0275text(44, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275element(45, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "tbody");
      \u0275\u0275template(47, InputAssumptionsComponent_tr_47_Template, 42, 39, "tr", 19);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "nz-pagination", 20);
      \u0275\u0275listener("nzPageIndexChange", function InputAssumptionsComponent_Template_nz_pagination_nzPageIndexChange_48_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPageChange($event));
      })("nzPageSizeChange", function InputAssumptionsComponent_Template_nz_pagination_nzPageSizeChange_48_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onPageSizeChange($event));
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(49, InputAssumptionsComponent_ng_template_49_Template, 5, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "nz-modal", 21);
      \u0275\u0275twoWayListener("nzVisibleChange", function InputAssumptionsComponent_Template_nz_modal_nzVisibleChange_51_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isViewModalVisible, $event) || (ctx.isViewModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function InputAssumptionsComponent_Template_nz_modal_nzOnCancel_51_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(52, InputAssumptionsComponent_ng_container_52_Template, 48, 12, "ng-container", 22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "nz-modal", 23);
      \u0275\u0275twoWayListener("nzVisibleChange", function InputAssumptionsComponent_Template_nz_modal_nzVisibleChange_53_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isDeleteModalVisible, $event) || (ctx.isDeleteModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function InputAssumptionsComponent_Template_nz_modal_nzOnCancel_53_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(54, InputAssumptionsComponent_ng_container_54_Template, 8, 0, "ng-container", 22);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const suffixIconSearch_r13 = \u0275\u0275reference(6);
      const inputAssumptionsTable_r14 = \u0275\u0275reference(22);
      const renderItemTemplate_r15 = \u0275\u0275reference(50);
      \u0275\u0275advance(3);
      \u0275\u0275property("nzPrefix", suffixIconSearch_r13);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(4);
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterProduct);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.gs.productList);
      \u0275\u0275advance(2);
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterIndustry);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.gs.industryList);
      \u0275\u0275advance(2);
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterGeography);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.gs.geographyList);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "active");
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "inactive");
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.displayList)("nzLoading", ctx.isLoading)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(31, _c04));
      \u0275\u0275advance(26);
      \u0275\u0275property("ngForOf", inputAssumptionsTable_r14.data);
      \u0275\u0275advance();
      \u0275\u0275property("nzResponsive", true)("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzItemRender", renderItemTemplate_r15);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isViewModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isDeleteModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzMaskClosable", true);
    }
  }, dependencies: [NgClass, NgForOf, DefaultValueAccessor, NgControlStatus, NgModel, RouterLink, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, NzModalComponent, NzModalContentDirective, NzPaginationComponent, NzPopoverDirective, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, TitleCasePipe, DatePipe], styles: ["\n\nth[_ngcontent-%COMP%], \ntd[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  overflow: hidden;\n}\ntable[_ngcontent-%COMP%] {\n  table-layout: auto;\n  width: 100%;\n}\n/*# sourceMappingURL=input-assumptions.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InputAssumptionsComponent, { className: "InputAssumptionsComponent", filePath: "src\\app\\masters\\input-assumptions\\input-assumptions.component.ts", lineNumber: 17 });
})();

// src/app/masters/value-driver-category/value-driver-category.component.ts
var _c05 = () => ({ x: "auto" });
var _c12 = (a0, a1, a2) => ["/", a0, a1, "view", a2];
var _c22 = (a0, a1, a2) => ["/", a0, a1, "edit", a2];
var _c3 = (a0, a1, a2) => ["/", a0, a1, a2, "add-sub-category"];
function ValueDriverCategoryComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 20);
  }
}
function ValueDriverCategoryComponent_tr_30_Conditional_8_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const valueDriverCategory_r3 = \u0275\u0275nextContext(2).$implicit;
    \u0275\u0275textInterpolate1(" ", (valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.components == null ? null : valueDriverCategory_r3.components.length) > 0 ? valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.components == null ? null : valueDriverCategory_r3.components.join(", ") : "-", " ");
  }
}
function ValueDriverCategoryComponent_tr_30_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 31);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, ValueDriverCategoryComponent_tr_30_Conditional_8_ng_template_2_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    let tmp_11_0;
    const contentTemplate_r4 = \u0275\u0275reference(3);
    const valueDriverCategory_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("nzPopoverContent", contentTemplate_r4)("nzPopoverOverlayClassName", "table-popover");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate((tmp_11_0 = valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.components == null ? null : valueDriverCategory_r3.components.length) !== null && tmp_11_0 !== void 0 ? tmp_11_0 : "-");
  }
}
function ValueDriverCategoryComponent_tr_30_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 22);
  }
  if (rf & 2) {
    const valueDriverCategory_r3 = \u0275\u0275nextContext().$implicit;
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction3(1, _c3, ctx_r4.globalRoutes.masters, ctx_r4.valueDriverCategoryRoute, valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.id));
  }
}
function ValueDriverCategoryComponent_tr_30_Template(rf, ctx) {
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
    \u0275\u0275elementStart(7, "td", 21);
    \u0275\u0275template(8, ValueDriverCategoryComponent_tr_30_Conditional_8_Template, 4, 3)(9, ValueDriverCategoryComponent_tr_30_Conditional_9_Template, 1, 5, "span", 22);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td")(11, "p");
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "td")(17, "nz-switch", 23);
    \u0275\u0275listener("ngModelChange", function ValueDriverCategoryComponent_tr_30_Template_nz_switch_ngModelChange_17_listener($event) {
      const valueDriverCategory_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onChangeStatus(valueDriverCategory_r3, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td", 24)(19, "span", 25)(20, "a", 26);
    \u0275\u0275element(21, "span", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "nz-dropdown-menu", null, 3)(24, "ul", 28)(25, "li", 29);
    \u0275\u0275text(26, " View ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "li", 29);
    \u0275\u0275text(28, " Edit ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "li", 30);
    \u0275\u0275listener("click", function ValueDriverCategoryComponent_tr_30_Template_li_click_29_listener() {
      const valueDriverCategory_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onClickDelete(valueDriverCategory_r3));
    });
    \u0275\u0275text(30, "Delete");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    let tmp_12_0;
    let tmp_13_0;
    const valueDriverCategory_r3 = ctx.$implicit;
    const i_r6 = ctx.index;
    const menu_r7 = \u0275\u0275reference(23);
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", i_r6 % 2 == 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r4.pageIndex - 1) * ctx_r4.pageSize + i_r6 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_9_0 = valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.value_driver_category_master_id) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_10_0 = valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.name) !== null && tmp_10_0 !== void 0 ? tmp_10_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275conditional((valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.components == null ? null : valueDriverCategory_r3.components.length) > 0 ? 8 : 9);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate((tmp_12_0 = \u0275\u0275pipeBind2(13, 12, valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.created_at, "dd/MM/yyyy")) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_13_0 = valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.created_by == null ? null : valueDriverCategory_r3.created_by.username) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.is_deleted));
    \u0275\u0275advance(3);
    \u0275\u0275property("nzDropdownMenu", menu_r7);
    \u0275\u0275advance(5);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction3(15, _c12, ctx_r4.globalRoutes.masters, ctx_r4.valueDriverCategoryRoute, valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.id));
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction3(19, _c22, ctx_r4.globalRoutes.masters, ctx_r4.valueDriverCategoryRoute, valueDriverCategory_r3 == null ? null : valueDriverCategory_r3.id));
  }
}
function ValueDriverCategoryComponent_ng_template_32_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r8 = \u0275\u0275nextContext().page;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r8);
  }
}
function ValueDriverCategoryComponent_ng_template_32_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275element(1, "span", 33);
    \u0275\u0275text(2, " Previous");
    \u0275\u0275elementEnd();
  }
}
function ValueDriverCategoryComponent_ng_template_32_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275text(1, "Next ");
    \u0275\u0275element(2, "span", 34);
    \u0275\u0275elementEnd();
  }
}
function ValueDriverCategoryComponent_ng_template_32_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275text(1, "<<");
    \u0275\u0275elementEnd();
  }
}
function ValueDriverCategoryComponent_ng_template_32_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 32);
    \u0275\u0275text(1, ">>");
    \u0275\u0275elementEnd();
  }
}
function ValueDriverCategoryComponent_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ValueDriverCategoryComponent_ng_template_32_Case_0_Template, 2, 1, "a", 32)(1, ValueDriverCategoryComponent_ng_template_32_Case_1_Template, 3, 0, "a", 32)(2, ValueDriverCategoryComponent_ng_template_32_Case_2_Template, 3, 0, "a", 32)(3, ValueDriverCategoryComponent_ng_template_32_Case_3_Template, 2, 0, "a", 32)(4, ValueDriverCategoryComponent_ng_template_32_Case_4_Template, 2, 0, "a", 32);
  }
  if (rf & 2) {
    let tmp_6_0;
    const type_r9 = ctx.$implicit;
    \u0275\u0275conditional((tmp_6_0 = type_r9) === "page" ? 0 : tmp_6_0 === "prev" ? 1 : tmp_6_0 === "next" ? 2 : tmp_6_0 === "prev_5" ? 3 : tmp_6_0 === "next_5" ? 4 : -1);
  }
}
function ValueDriverCategoryComponent_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 35);
    \u0275\u0275text(2, "Are you sure you want to delete this Value Driver Category?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 36)(4, "button", 37);
    \u0275\u0275listener("click", function ValueDriverCategoryComponent_ng_container_35_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onModalClose());
    });
    \u0275\u0275text(5, "Cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 38);
    \u0275\u0275listener("click", function ValueDriverCategoryComponent_ng_container_35_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onDelete(ctx_r4.deleteData));
    });
    \u0275\u0275text(7, "Delete");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
var ValueDriverCategoryComponent = class _ValueDriverCategoryComponent {
  http = inject(HttpService);
  gs = inject(GlobalService);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  globalRoutes = new RoutePaths();
  masterApiPaths = new MastersApiPaths();
  valueDriverCategories;
  displayCategories = [];
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  filterSearch = "";
  filterStatus;
  isDeleteModalVisible = false;
  deleteData = {};
  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: "Value Driver Category",
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      }
    ];
    this.gs.g_options = [
      {
        type: "link",
        title: "Import/Export",
        icon: "upload",
        function: () => null,
        routerLink: void 0
      },
      {
        type: "button",
        title: "+ Create Value Driver",
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/add`
      }
    ];
    this.getValueDrivers();
  }
  // Get Value Drivers
  valueDrivers;
  getValueDrivers() {
    this.isLoading = true;
    this.http.getApi(`${this.masterApiPaths.valueDriverCategory}`).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.valueDrivers = res;
        this.valueDrivers.forEach((category) => {
          category.components = category?.components?.map((component) => component.name);
        });
        this.onFilter();
        this.totalCount = res?.length;
      },
      error: (error) => {
        this.isLoading = false;
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onFilterSearch() {
    this.filterSearch = this.filterSearch.trim();
    this.onFilter();
  }
  onFilter() {
    let filterCategories = this.valueDrivers;
    if (this.filterStatus) {
      filterCategories = filterCategories.filter((category) => category.is_deleted === (this.filterStatus !== "active"));
    }
    if (this.filterSearch) {
      filterCategories = filterCategories.filter((category) => category.name.toLowerCase().includes(this.filterSearch.toLowerCase()));
    }
    this.totalCount = filterCategories.length;
    this.displayCategories = filterCategories.slice((this.pageIndex - 1) * this.pageSize, this.pageIndex * this.pageSize);
  }
  editValueDriverCategory(valueDriverCategory) {
  }
  // Change Status
  onChangeStatus(valueDriverCategory, status) {
    this.http.postApi(`${this.masterApiPaths.valueDriverCategory}/${valueDriverCategory?.id}/${status ? "active" : "inactive"}/`).subscribe({
      next: (res) => {
        this.message.success("Status updated successfully.");
        console.log(res);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  onOpenModal(type, data) {
    if (type === "delete") {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error("Invalid action");
    }
  }
  onClickDelete(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "Value Driver Category",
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
  // Delete Value Driver Category
  onDelete(valueDriverCategory) {
    this.http.deleteApi(`${this.masterApiPaths.valueDriverCategory}/${valueDriverCategory?.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully.");
        this.getValueDrivers();
        this.modal.closeAll();
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  onModalClose() {
    this.deleteData = {};
    this.isDeleteModalVisible = false;
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  valueDriverCategoryRoute = valueDriverCategoryRoute;
  static \u0275fac = function ValueDriverCategoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ValueDriverCategoryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ValueDriverCategoryComponent, selectors: [["app-value-driver-category"]], decls: 36, vars: 24, consts: [["suffixIconSearch", ""], ["valueDriverCategoryTable", ""], ["renderItemTemplate", ""], ["menu", "nzDropdownMenu"], ["contentTemplate", ""], ["nzBorderless", "", "nzHoverable", ""], [1, "row", "align-items-center", "mb-3"], [1, "col-md-4"], [1, "filter-input-group", 3, "nzPrefix"], ["type", "text", "nz-input", "", "placeholder", "Search by Value Driver Category", 3, "ngModelChange", "ngModel"], [1, "col-md-3"], ["nzPlaceHolder", "Filter by Status", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "ngModel"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "table-container"], [3, "nzData", "nzFrontPagination", "nzPageIndex", "nzPageSize", "nzTotal", "nzShowSizeChanger", "nzLoading", "nzShowPagination", "nzScroll"], [3, "colored-tr", 4, "ngFor", "ngForOf"], [3, "nzPageSizeChange", "nzPageIndexChange", "nzPageIndex", "nzPageSize", "nzTotal", "nzItemRender"], ["nzTitle", "Confirmation", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzMaskClosable"], [4, "nzModalContent"], ["nz-icon", "", "nzType", "search"], [1, "text-underline"], ["nz-icon", "", "nzType", "plus-circle", "nzTheme", "fill", 1, "text-primary", "font-20", "cursor-pointer", 3, "routerLink"], [3, "ngModelChange", "ngModel"], [1, "text-center"], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", "", 3, "routerLink"], ["nz-menu-item", "", 3, "click"], ["nz-popover", "", "nzPopoverPlacement", "rightTop", 1, "cursor-pointer", 3, "nzPopoverContent", "nzPopoverOverlayClassName"], [1, "font-12", "font-400"], ["nz-icon", "", "nzType", "left", 1, "font-14"], ["nz-icon", "", "nzType", "right", 1, "font-14"], [1, "font-16", "font-400"], [1, "d-flex", "justify-content-end", "mt-4"], ["nz-button", "", 1, "secondary-btn", "mr-2", 3, "click"], ["nz-button", "", "nzType", "primary", 3, "click"]], template: function ValueDriverCategoryComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 5)(1, "div", 6)(2, "div", 7)(3, "nz-input-group", 8)(4, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function ValueDriverCategoryComponent_Template_input_ngModelChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function ValueDriverCategoryComponent_Template_input_ngModelChange_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilterSearch());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, ValueDriverCategoryComponent_ng_template_5_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 10)(8, "nz-select", 11);
      \u0275\u0275twoWayListener("ngModelChange", function ValueDriverCategoryComponent_Template_nz_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function ValueDriverCategoryComponent_Template_nz_select_ngModelChange_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275element(9, "nz-option", 12)(10, "nz-option", 13);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 14)(12, "nz-table", 15, 1)(14, "thead")(15, "tr")(16, "th");
      \u0275\u0275text(17, " Sr. No. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, " ID ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, " Value Driver Name ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, " Components ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, " Created At/By ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "th");
      \u0275\u0275text(27, " Status ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(28, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "tbody");
      \u0275\u0275template(30, ValueDriverCategoryComponent_tr_30_Template, 31, 23, "tr", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "nz-pagination", 17);
      \u0275\u0275listener("nzPageSizeChange", function ValueDriverCategoryComponent_Template_nz_pagination_nzPageSizeChange_31_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageSize = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      })("nzPageIndexChange", function ValueDriverCategoryComponent_Template_nz_pagination_nzPageIndexChange_31_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageIndex = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(32, ValueDriverCategoryComponent_ng_template_32_Template, 5, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "nz-modal", 18);
      \u0275\u0275twoWayListener("nzVisibleChange", function ValueDriverCategoryComponent_Template_nz_modal_nzVisibleChange_34_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isDeleteModalVisible, $event) || (ctx.isDeleteModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function ValueDriverCategoryComponent_Template_nz_modal_nzOnCancel_34_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(35, ValueDriverCategoryComponent_ng_container_35_Template, 8, 0, "ng-container", 19);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const suffixIconSearch_r11 = \u0275\u0275reference(6);
      const valueDriverCategoryTable_r12 = \u0275\u0275reference(13);
      const renderItemTemplate_r13 = \u0275\u0275reference(33);
      \u0275\u0275advance(3);
      \u0275\u0275property("nzPrefix", suffixIconSearch_r11);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "active");
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "inactive");
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.displayCategories)("nzFrontPagination", false)("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzShowSizeChanger", false)("nzLoading", ctx.isLoading)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(23, _c05));
      \u0275\u0275advance(18);
      \u0275\u0275property("ngForOf", valueDriverCategoryTable_r12.data);
      \u0275\u0275advance();
      \u0275\u0275property("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzItemRender", renderItemTemplate_r13);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isDeleteModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzMaskClosable", true);
    }
  }, dependencies: [NgForOf, DefaultValueAccessor, NgControlStatus, NgModel, RouterLink, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, NzModalComponent, NzModalContentDirective, NzPaginationComponent, NzPopoverDirective, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, DatePipe] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ValueDriverCategoryComponent, { className: "ValueDriverCategoryComponent", filePath: "src\\app\\masters\\value-driver-category\\value-driver-category.component.ts", lineNumber: 17 });
})();

// src/app/masters/focus-geography/focus-geography.component.ts
var _c06 = () => ({ x: "auto" });
function FocusGeographyComponent_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 22);
  }
}
function FocusGeographyComponent_tr_28_Template(rf, ctx) {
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
    \u0275\u0275elementStart(7, "td")(8, "p");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "td")(14, "nz-switch", 23);
    \u0275\u0275listener("ngModelChange", function FocusGeographyComponent_tr_28_Template_nz_switch_ngModelChange_14_listener($event) {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onChangeStatus(data_r3, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "td")(16, "span", 24)(17, "a", 25);
    \u0275\u0275element(18, "span", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "nz-dropdown-menu", null, 3)(21, "ul", 27)(22, "li", 28);
    \u0275\u0275listener("click", function FocusGeographyComponent_tr_28_Template_li_click_22_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onOpenModal("view", data_r3));
    });
    \u0275\u0275text(23, "View");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "li", 28);
    \u0275\u0275listener("click", function FocusGeographyComponent_tr_28_Template_li_click_24_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onOpenModal("edit", data_r3));
    });
    \u0275\u0275text(25, "Edit");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "li", 28);
    \u0275\u0275listener("click", function FocusGeographyComponent_tr_28_Template_li_click_26_listener() {
      const data_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onClickDelete(data_r3));
    });
    \u0275\u0275text(27, "Delete");
    \u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_12_0;
    const data_r3 = ctx.$implicit;
    const i_r5 = ctx.index;
    const menu_r6 = \u0275\u0275reference(20);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", i_r5 % 2 == 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((ctx_r3.pageIndex - 1) * ctx_r3.pageSize + i_r5 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_9_0 = data_r3 == null ? null : data_r3.geography_id) !== null && tmp_9_0 !== void 0 ? tmp_9_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(data_r3 == null ? null : data_r3.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(10, 9, data_r3 == null ? null : data_r3.created_at, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_12_0 = data_r3 == null ? null : data_r3.created_by == null ? null : data_r3.created_by.username) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", !(data_r3 == null ? null : data_r3.is_deleted));
    \u0275\u0275advance(3);
    \u0275\u0275property("nzDropdownMenu", menu_r6);
  }
}
function FocusGeographyComponent_ng_template_30_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const page_r7 = \u0275\u0275nextContext().page;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(page_r7);
  }
}
function FocusGeographyComponent_ng_template_30_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275element(1, "span", 30);
    \u0275\u0275text(2, " Previous");
    \u0275\u0275elementEnd();
  }
}
function FocusGeographyComponent_ng_template_30_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1, "Next ");
    \u0275\u0275element(2, "span", 31);
    \u0275\u0275elementEnd();
  }
}
function FocusGeographyComponent_ng_template_30_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1, "<<");
    \u0275\u0275elementEnd();
  }
}
function FocusGeographyComponent_ng_template_30_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29);
    \u0275\u0275text(1, ">>");
    \u0275\u0275elementEnd();
  }
}
function FocusGeographyComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, FocusGeographyComponent_ng_template_30_Case_0_Template, 2, 1, "a", 29)(1, FocusGeographyComponent_ng_template_30_Case_1_Template, 3, 0, "a", 29)(2, FocusGeographyComponent_ng_template_30_Case_2_Template, 3, 0, "a", 29)(3, FocusGeographyComponent_ng_template_30_Case_3_Template, 2, 0, "a", 29)(4, FocusGeographyComponent_ng_template_30_Case_4_Template, 2, 0, "a", 29);
  }
  if (rf & 2) {
    let tmp_6_0;
    const type_r8 = ctx.$implicit;
    \u0275\u0275conditional((tmp_6_0 = type_r8) === "page" ? 0 : tmp_6_0 === "prev" ? 1 : tmp_6_0 === "next" ? 2 : tmp_6_0 === "prev_5" ? 3 : tmp_6_0 === "next_5" ? 4 : -1);
  }
}
function FocusGeographyComponent_ng_container_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 32)(2, "div", 33)(3, "p", 34);
    \u0275\u0275text(4, "Geography Name:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 35);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 36)(8, "p", 34);
    \u0275\u0275text(9, "Geography ID:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 35);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 36)(13, "p", 34);
    \u0275\u0275text(14, "Status:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 35);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 36)(18, "p", 34);
    \u0275\u0275text(19, "Created By:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 35);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 36)(23, "p", 34);
    \u0275\u0275text(24, "Created At:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 35);
    \u0275\u0275text(26);
    \u0275\u0275pipe(27, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_4_0;
    let tmp_5_0;
    let tmp_7_0;
    let tmp_8_0;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate((tmp_4_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.name) !== null && tmp_4_0 !== void 0 ? tmp_4_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_5_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.geography_id) !== null && tmp_5_0 !== void 0 ? tmp_5_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", !(ctx_r3.viewData == null ? null : ctx_r3.viewData.is_deleted) ? "Active" : "Inactive", " ");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((tmp_7_0 = ctx_r3.viewData == null ? null : ctx_r3.viewData.created_by == null ? null : ctx_r3.viewData.created_by.username) !== null && tmp_7_0 !== void 0 ? tmp_7_0 : "-");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", (tmp_8_0 = \u0275\u0275pipeBind2(27, 5, ctx_r3.viewData == null ? null : ctx_r3.viewData.created_at, "dd/MM/yyyy")) !== null && tmp_8_0 !== void 0 ? tmp_8_0 : "-", " ");
  }
}
function FocusGeographyComponent_ng_container_35_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Geography Name is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function FocusGeographyComponent_ng_container_35_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, FocusGeographyComponent_ng_container_35_ng_template_9_ng_container_0_Template, 2, 0, "ng-container", 45);
  }
  if (rf & 2) {
    const control_r10 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r10.hasError("required"));
  }
}
function FocusGeographyComponent_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 37)(2, "div", 32)(3, "div", 33)(4, "nz-form-label", 38);
    \u0275\u0275text(5, " Geography Name ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "nz-form-item")(7, "nz-form-control", 39);
    \u0275\u0275element(8, "input", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, FocusGeographyComponent_ng_container_35_ng_template_9_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "div", 33)(12, "nz-form-label", 38);
    \u0275\u0275text(13, " Status ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "nz-form-item")(15, "nz-form-control");
    \u0275\u0275element(16, "nz-switch", 41);
    \u0275\u0275elementEnd()()()()();
    \u0275\u0275elementStart(17, "div", 42)(18, "button", 43);
    \u0275\u0275listener("click", function FocusGeographyComponent_ng_container_35_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onModalClose());
    });
    \u0275\u0275text(19, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 44);
    \u0275\u0275listener("click", function FocusGeographyComponent_ng_container_35_Template_button_click_20_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onSubmitForm());
    });
    \u0275\u0275text(21, " Submit ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const nameError_r11 = \u0275\u0275reference(10);
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r3.addEditForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("nzErrorTip", nameError_r11);
  }
}
function FocusGeographyComponent_ng_container_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "p", 46);
    \u0275\u0275text(2, " Are you sure you want to delete this Geography? ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 47)(4, "button", 43);
    \u0275\u0275listener("click", function FocusGeographyComponent_ng_container_37_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onModalClose());
    });
    \u0275\u0275text(5, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 44);
    \u0275\u0275listener("click", function FocusGeographyComponent_ng_container_37_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onDelete(ctx_r3.deleteData));
    });
    \u0275\u0275text(7, " Delete ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
}
var FocusGeographyComponent = class _FocusGeographyComponent {
  http = inject(HttpService);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  gs = inject(GlobalService);
  fb = inject(FormBuilder);
  globalRoutes = new RoutePaths();
  focusGeographyRoute = focusGeographyRoute;
  r_api = new MastersApiPaths();
  focusGeography;
  displayGeography;
  totalCount = 0;
  pageIndex = 1;
  pageSize = 10;
  isLoading = false;
  filterSearch = "";
  filterStatus;
  isViewModalVisible = false;
  viewData = {};
  isAddEditModalVisible = false;
  isEdit = false;
  addEditForm;
  addEditData = {};
  isDeleteModalVisible = false;
  deleteData = {};
  ngOnInit() {
    this.gs.breadcrumbs = [
      {
        title: "Geography",
        routerLink: `/${this.globalRoutes.masters}/${focusGeographyRoute}`
      }
    ];
    this.gs.g_options = [
      {
        type: "link",
        title: "Import/Export",
        icon: "upload",
        function: () => null,
        routerLink: `/${this.globalRoutes.masters}/${focusGeographyRoute}`
      },
      {
        type: "button",
        title: "+ Create ",
        function: () => this.onOpenModal("add", {})
      }
    ];
    this.getFocusGeographyList();
  }
  //focus geography get api
  getFocusGeographyList() {
    this.isLoading = true;
    this.http.getApi(this.r_api.get_focus_geography).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res) {
          this.focusGeography = res;
          this.onFilter();
        } else {
          this.message.error(res?.error);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.message.error("Something went wrong");
      }
    });
  }
  onFilterSearch() {
    this.onFilter();
  }
  onFilter() {
    let filterGeography = this.focusGeography;
    if (this.filterStatus) {
      filterGeography = filterGeography.filter((industry) => industry.is_deleted === (this.filterStatus !== "active"));
    }
    if (this.filterSearch) {
      filterGeography = filterGeography.filter((industry) => industry.name.toLowerCase().includes(this.filterSearch.toLowerCase()));
    }
    this.totalCount = filterGeography.length;
    this.displayGeography = filterGeography.slice((this.pageIndex - 1) * this.pageSize, this.pageIndex * this.pageSize);
  }
  onOpenModal(type, data) {
    if (type === "view") {
      this.viewData = data;
      this.isViewModalVisible = true;
    } else if (type === "add") {
      this.isEdit = false;
      this.addEditForm = this.createForm();
      this.isAddEditModalVisible = true;
    } else if (type === "edit") {
      this.isEdit = true;
      this.addEditData = data;
      this.addEditForm = this.createForm(data);
      this.isAddEditModalVisible = true;
    } else if (type === "delete") {
      this.deleteData = data;
      this.isDeleteModalVisible = true;
    } else {
      this.message.error("Invalid action");
    }
  }
  createForm(data) {
    return this.fb.group({
      name: [data?.name ?? void 0, [Validators.required]],
      status: [!data?.is_deleted]
    });
  }
  onSubmitForm() {
    if (this.addEditForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.addEditForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const data = this.addEditForm.value;
    data["is_deleted"] = !data.status;
    delete data.status;
    if (this.isEdit) {
      this.http.putApi(`${this.r_api.get_focus_geography}${this.addEditData.id}/update/`, data).subscribe({
        next: (res) => {
          this.message.success("Edited successfully");
          this.getFocusGeographyList();
          this.onModalClose();
        },
        error: (error) => {
          this.message.error("Something went wrong");
        }
      });
    } else {
      this.http.postApi(this.r_api.get_focus_geography, data).subscribe({
        next: (res) => {
          this.message.success("Created successfully");
          this.getFocusGeographyList();
          this.onModalClose();
        },
        error: (error) => {
          this.message.error("Something went wrong");
        }
      });
    }
  }
  onClickDelete(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "Geography",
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
  onDelete(geography) {
    this.http.deleteApi(`${this.r_api.get_focus_geography}${geography.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully");
        this.getFocusGeographyList();
        this.modal.closeAll();
      },
      error: (error) => {
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  onModalClose() {
    this.isViewModalVisible = false;
    this.viewData = {};
    this.isAddEditModalVisible = false;
    this.addEditData = {};
    this.isEdit = false;
    this.deleteData = {};
    this.isDeleteModalVisible = false;
  }
  onChangeStatus(industry, status) {
    this.http.postApi(`${this.r_api.get_focus_geography}${industry.id}/${status ? "active" : "inactive"}/`, {}).subscribe({
      next: (res) => {
        this.message.success("Status updated successfully");
        this.getFocusGeographyList();
      },
      error: (error) => {
        this.message.error("Something went wrong");
      }
    });
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  static \u0275fac = function FocusGeographyComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FocusGeographyComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FocusGeographyComponent, selectors: [["app-focus-geography"]], decls: 38, vars: 32, consts: [["suffixIconSearch", ""], ["focusGeographyTable", ""], ["renderItemTemplate", ""], ["menu", "nzDropdownMenu"], ["nameError", ""], ["nzBorderless", "", "nzHoverable", ""], [1, "row", "align-items-center", "mb-3"], [1, "col-md-4"], [1, "filter-input-group", 3, "nzPrefix"], ["type", "text", "nz-input", "", "placeholder", "Search by Geography", 3, "ngModelChange", "ngModel"], [1, "col-md-3"], ["nzPlaceHolder", "Filter by Status", "nzAllowClear", "", "nzShowSearch", "", 1, "filter-select", "w-100", 3, "ngModelChange", "ngModel"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [1, "table-container"], [3, "nzData", "nzFrontPagination", "nzPageIndex", "nzPageSize", "nzTotal", "nzShowSizeChanger", "nzLoading", "nzShowPagination", "nzScroll"], [3, "colored-tr", 4, "ngFor", "ngForOf"], [3, "nzPageSizeChange", "nzPageIndexChange", "nzPageIndex", "nzPageSize", "nzTotal", "nzItemRender"], ["nzTitle", "View Geography", "nzMaskClosable", "", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter"], [4, "nzModalContent"], ["nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzTitle", "nzMaskClosable"], ["nzTitle", "Confirmation", "nzCentered", "", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzWidth", "nzFooter", "nzMaskClosable"], ["nz-icon", "", "nzType", "search"], [3, "ngModelChange", "ngModel"], [1, "table-operation"], ["nz-dropdown", "", "nzTrigger", "click", 1, "operation", 3, "nzDropdownMenu"], ["nz-icon", "", "nzType", "ellipsis", 1, "font-20"], ["nz-menu", "", 1, "table-dropdown-menu"], ["nz-menu-item", "", 3, "click"], [1, "font-12", "font-400"], ["nz-icon", "", "nzType", "left", 1, "font-14"], ["nz-icon", "", "nzType", "right", 1, "font-14"], [1, "row"], [1, "col-12"], [1, "font-14", "font-400"], [1, "font-16", "font-600", "mt-0"], [1, "col-6", "mt-3"], [3, "formGroup"], ["nzNoColon", ""], [3, "nzErrorTip"], ["nz-input", "", "type", "text", "placeholder", "Enter Name", "formControlName", "name", 1, "form-input"], ["formControlName", "status"], [1, "d-flex", "justify-content-end"], ["nz-button", "", 1, "secondary-btn", "mr-2", 3, "click"], ["nz-button", "", "nzType", "primary", 3, "click"], [4, "ngIf"], [1, "font-16", "font-400"], [1, "d-flex", "justify-content-end", "mt-4"]], template: function FocusGeographyComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 5)(1, "div", 6)(2, "div", 7)(3, "nz-input-group", 8)(4, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function FocusGeographyComponent_Template_input_ngModelChange_4_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function FocusGeographyComponent_Template_input_ngModelChange_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilterSearch());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(5, FocusGeographyComponent_ng_template_5_Template, 1, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 10)(8, "nz-select", 11);
      \u0275\u0275twoWayListener("ngModelChange", function FocusGeographyComponent_Template_nz_select_ngModelChange_8_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterStatus, $event) || (ctx.filterStatus = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function FocusGeographyComponent_Template_nz_select_ngModelChange_8_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275element(9, "nz-option", 12)(10, "nz-option", 13);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "div", 14)(12, "nz-table", 15, 1)(14, "thead")(15, "tr")(16, "th");
      \u0275\u0275text(17, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "th");
      \u0275\u0275text(19, "Geography ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "th");
      \u0275\u0275text(21, "Focus Geography Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "th");
      \u0275\u0275text(23, "Created At/By");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "th");
      \u0275\u0275text(25, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275element(26, "th");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "tbody");
      \u0275\u0275template(28, FocusGeographyComponent_tr_28_Template, 28, 12, "tr", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "nz-pagination", 17);
      \u0275\u0275listener("nzPageSizeChange", function FocusGeographyComponent_Template_nz_pagination_nzPageSizeChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageSize = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      })("nzPageIndexChange", function FocusGeographyComponent_Template_nz_pagination_nzPageIndexChange_29_listener($event) {
        \u0275\u0275restoreView(_r1);
        ctx.pageIndex = $event;
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(30, FocusGeographyComponent_ng_template_30_Template, 5, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "nz-modal", 18);
      \u0275\u0275twoWayListener("nzVisibleChange", function FocusGeographyComponent_Template_nz_modal_nzVisibleChange_32_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isViewModalVisible, $event) || (ctx.isViewModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function FocusGeographyComponent_Template_nz_modal_nzOnCancel_32_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(33, FocusGeographyComponent_ng_container_33_Template, 28, 8, "ng-container", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "nz-modal", 20);
      \u0275\u0275twoWayListener("nzVisibleChange", function FocusGeographyComponent_Template_nz_modal_nzVisibleChange_34_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isAddEditModalVisible, $event) || (ctx.isAddEditModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function FocusGeographyComponent_Template_nz_modal_nzOnCancel_34_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(35, FocusGeographyComponent_ng_container_35_Template, 22, 2, "ng-container", 19);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "nz-modal", 21);
      \u0275\u0275twoWayListener("nzVisibleChange", function FocusGeographyComponent_Template_nz_modal_nzVisibleChange_36_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isDeleteModalVisible, $event) || (ctx.isDeleteModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function FocusGeographyComponent_Template_nz_modal_nzOnCancel_36_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(37, FocusGeographyComponent_ng_container_37_Template, 8, 0, "ng-container", 19);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const suffixIconSearch_r13 = \u0275\u0275reference(6);
      const focusGeographyTable_r14 = \u0275\u0275reference(13);
      const renderItemTemplate_r15 = \u0275\u0275reference(31);
      \u0275\u0275advance(3);
      \u0275\u0275property("nzPrefix", suffixIconSearch_r13);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterStatus);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "active");
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", "inactive");
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.displayGeography)("nzFrontPagination", false)("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzShowSizeChanger", false)("nzLoading", ctx.isLoading)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(31, _c06));
      \u0275\u0275advance(16);
      \u0275\u0275property("ngForOf", focusGeographyTable_r14.data);
      \u0275\u0275advance();
      \u0275\u0275property("nzPageIndex", ctx.pageIndex)("nzPageSize", ctx.pageSize)("nzTotal", ctx.totalCount)("nzItemRender", renderItemTemplate_r15);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isViewModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isAddEditModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzTitle", ctx.isEdit ? "Edit Geography" : "Create Geography")("nzMaskClosable", false);
      \u0275\u0275advance(2);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isDeleteModalVisible);
      \u0275\u0275property("nzWidth", 450)("nzFooter", null)("nzMaskClosable", true);
    }
  }, dependencies: [NgForOf, NgIf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzMenuDirective, NzMenuItemComponent, NzDropDownDirective, NzDropDownADirective, NzDropdownMenuComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzIconDirective, NzInputDirective, NzInputGroupComponent, NzInputGroupWhitSuffixOrPrefixDirective, NzModalComponent, NzModalContentDirective, NzPaginationComponent, NzOptionComponent, NzSelectComponent, NzSwitchComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, FormGroupDirective, FormControlName, DatePipe] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FocusGeographyComponent, { className: "FocusGeographyComponent", filePath: "src\\app\\masters\\focus-geography\\focus-geography.component.ts", lineNumber: 18 });
})();

// src/app/masters/input-assumptions/add-edit-assumption/add-edit-assumption.component.ts
function AddEditAssumptionComponent_ng_template_11_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Name is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditAssumptionComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditAssumptionComponent_ng_template_11_ng_container_0_Template, 2, 0, "ng-container", 23);
  }
  if (rf & 2) {
    const control_r2 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r2 == null ? null : control_r2.hasError("required"));
  }
}
function AddEditAssumptionComponent_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 16);
    \u0275\u0275pipe(1, "titlecase");
  }
  if (rf & 2) {
    const unit_r3 = ctx.$implicit;
    \u0275\u0275property("nzValue", unit_r3 == null ? null : unit_r3.id)("nzLabel", \u0275\u0275pipeBind1(1, 2, unit_r3 == null ? null : unit_r3.name));
  }
}
function AddEditAssumptionComponent_ng_template_23_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " UoM is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditAssumptionComponent_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditAssumptionComponent_ng_template_23_ng_container_0_Template, 2, 0, "ng-container", 23);
  }
  if (rf & 2) {
    const control_r4 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r4 == null ? null : control_r4.hasError("required"));
  }
}
function AddEditAssumptionComponent_ng_template_33_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Value is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditAssumptionComponent_ng_template_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditAssumptionComponent_ng_template_33_ng_container_0_Template, 2, 0, "ng-container", 23);
  }
  if (rf & 2) {
    const control_r5 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r5 == null ? null : control_r5.hasError("required"));
  }
}
function AddEditAssumptionComponent_For_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 16);
  }
  if (rf & 2) {
    const industry_r6 = ctx.$implicit;
    \u0275\u0275property("nzValue", industry_r6 == null ? null : industry_r6.industry_id)("nzLabel", industry_r6 == null ? null : industry_r6.name);
  }
}
function AddEditAssumptionComponent_ng_template_45_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "button", 26);
    \u0275\u0275listener("click", function AddEditAssumptionComponent_ng_template_45_div_1_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.toggleAddIndustryInput());
    });
    \u0275\u0275text(2, " + Add Industry ");
    \u0275\u0275elementEnd()();
  }
}
function AddEditAssumptionComponent_ng_template_45_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "input", 28);
    \u0275\u0275listener("input", function AddEditAssumptionComponent_ng_template_45_div_2_Template_input_input_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.onIndustryInputChange($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 29)(3, "button", 30);
    \u0275\u0275listener("click", function AddEditAssumptionComponent_ng_template_45_div_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.addIndustry());
    });
    \u0275\u0275text(4, " Add ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 31);
    \u0275\u0275listener("click", function AddEditAssumptionComponent_ng_template_45_div_2_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r7 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r7.cancelAddIndustry());
    });
    \u0275\u0275text(6, " Cancel ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r7.newIndustry);
  }
}
function AddEditAssumptionComponent_ng_template_45_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275template(1, AddEditAssumptionComponent_ng_template_45_div_1_Template, 3, 0, "div", 23)(2, AddEditAssumptionComponent_ng_template_45_div_2_Template, 7, 1, "div", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r7 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r7.showAddIndustryInput);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r7.showAddIndustryInput);
  }
}
function AddEditAssumptionComponent_ng_template_47_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Industry is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditAssumptionComponent_ng_template_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditAssumptionComponent_ng_template_47_ng_container_0_Template, 2, 0, "ng-container", 23);
  }
  if (rf & 2) {
    const control_r10 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r10 == null ? null : control_r10.hasError("required"));
  }
}
function AddEditAssumptionComponent_For_58_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 16);
  }
  if (rf & 2) {
    const product_r11 = ctx.$implicit;
    \u0275\u0275property("nzValue", product_r11 == null ? null : product_r11.product_id)("nzLabel", product_r11 == null ? null : product_r11.name);
  }
}
function AddEditAssumptionComponent_ng_template_59_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Product is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditAssumptionComponent_ng_template_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditAssumptionComponent_ng_template_59_ng_container_0_Template, 2, 0, "ng-container", 23);
  }
  if (rf & 2) {
    const control_r12 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r12 == null ? null : control_r12.hasError("required"));
  }
}
function AddEditAssumptionComponent_For_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 16);
  }
  if (rf & 2) {
    const geography_r13 = ctx.$implicit;
    \u0275\u0275property("nzValue", geography_r13 == null ? null : geography_r13.geography_id)("nzLabel", geography_r13 == null ? null : geography_r13.name);
  }
}
function AddEditAssumptionComponent_ng_template_71_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Geography is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditAssumptionComponent_ng_template_71_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditAssumptionComponent_ng_template_71_ng_container_0_Template, 2, 0, "ng-container", 23);
  }
  if (rf & 2) {
    const control_r14 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r14 == null ? null : control_r14.hasError("required"));
  }
}
var AddEditAssumptionComponent = class _AddEditAssumptionComponent {
  fb = inject(FormBuilder);
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);
  http = inject(HttpService);
  gs = inject(GlobalService);
  inputForm;
  selectedIndustry = null;
  showAddIndustryInput = false;
  newIndustry = "";
  globalRoutes = new RoutePaths();
  mastersApiPaths = new MastersApiPaths();
  uomOptions = ["Kilograms", "Liters", "Meters", "Pieces"];
  products = ["CRM", "HRMS", "APP"];
  industries = [
    "Manufacturing",
    "Telecommunication",
    "Banking & Investment",
    `Healthcare`
  ];
  geographies = ["USA", "Europe", "Asia"];
  isEdit = false;
  editId;
  ngOnInit() {
    this.inputForm = this.createForm();
    this.getLists();
    this.gs.breadcrumbs = [
      {
        title: "Input Assumptions",
        routerLink: `/${this.globalRoutes.masters}/${this.globalRoutes.input_assumptions}`
      }
    ];
    this.gs.g_options = [];
    this.route.params.subscribe((params) => {
      if (params["id"]) {
        if (isNaN(params["id"])) {
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            this.globalRoutes.input_assumptions
          ]);
          return;
        }
        this.gs.breadcrumbs.push({
          title: "",
          routerLink: `/${this.globalRoutes.masters}/${this.globalRoutes.input_assumptions}`
        }, {
          title: "Edit"
        });
        this.isEdit = true;
        this.editId = +params["id"];
        this.getInputAssumption(this.editId);
      } else {
        this.isEdit = false;
        this.gs.breadcrumbs.push({
          title: "Create"
        });
      }
    });
  }
  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
    this.gs.getUnits();
  }
  createForm() {
    return this.fb.group({
      name: [void 0, Validators.required],
      uom: [void 0, Validators.required],
      value: [void 0, Validators.required],
      product: [void 0, Validators.required],
      industry: [void 0, Validators.required],
      geography: [void 0, Validators.required]
    });
  }
  patchForm(data) {
    this.inputForm.patchValue({
      name: data?.name,
      uom: data?.uom?.id,
      value: data?.value,
      product: data?.product_details?.map((product) => product.product_id),
      industry: data?.industry_details?.map((industry) => industry.industry_id),
      geography: data?.geography_details?.map((geography) => geography.geography_id)
    });
  }
  getInputAssumption(id) {
    this.http.getApi(`${this.mastersApiPaths.get_input_assumptions}${id}`).subscribe({
      next: (response) => {
        this.gs.breadcrumbs[1].title = response?.name;
        this.patchForm(response);
      },
      error: (error) => {
        console.error("Error fetching data", error);
      }
    });
  }
  removeIndustry(index) {
    const industry = this.inputForm.get("industry")?.value;
    industry.splice(index, 1);
    this.inputForm.patchValue({
      industry
    });
  }
  onSubmit() {
    if (this.inputForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.inputForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const formValue = this.inputForm.value;
    const data = {
      name: formValue.name,
      uom: formValue.uom,
      value: formValue.value,
      product: formValue.product,
      industry: formValue.industry,
      geography: formValue.geography
    };
    if (this.isEdit) {
      this.http.putApi(`${this.mastersApiPaths.get_input_assumptions}${this.editId}/update/`, data).subscribe({
        next: (response) => {
          this.message.success("Updated successfully");
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            this.globalRoutes.input_assumptions
          ]);
        },
        error: (error) => {
          console.error("Error updating data", error);
          this.message.error(error?.error?.message ?? "Error updating data");
        }
      });
    } else {
      this.http.postApi(`${this.mastersApiPaths.get_input_assumptions}`, data).subscribe({
        next: (response) => {
          this.message.success("Created successfully");
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            this.globalRoutes.input_assumptions
          ]);
        },
        error: (error) => {
          console.error("Error updating data", error);
          this.message.error(error?.error?.message ?? "Error updating data");
        }
      });
    }
  }
  toggleAddIndustryInput() {
    this.showAddIndustryInput = true;
  }
  onIndustryInputChange(event) {
    const input = event.target;
    this.newIndustry = input.value;
  }
  addIndustry() {
    if (this.newIndustry.trim()) {
      this.postAddIndustry(this.newIndustry.trim());
      this.newIndustry = "";
      this.showAddIndustryInput = false;
    }
  }
  postAddIndustry(name) {
    this.http.postApi(`${this.mastersApiPaths.get_industry}`, {
      name,
      is_deleted: false
    }).subscribe({
      next: (response) => {
        this.gs.getIndustryList();
      },
      error: (error) => {
        console.error("Error adding industry", error);
        this.message.error(error?.error?.message ?? "Error adding industry");
      }
    });
  }
  cancelAddIndustry() {
    this.newIndustry = "";
    this.showAddIndustryInput = false;
  }
  handleDropdownOpen(isOpen) {
    if (this.showAddIndustryInput) {
      this.showAddIndustryInput = false;
    }
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  static \u0275fac = function AddEditAssumptionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddEditAssumptionComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEditAssumptionComponent, selectors: [["app-add-edit-assumption"]], decls: 76, vars: 12, consts: [["nameError", ""], ["uomError", ""], ["valueError", ""], ["dropdownRender", ""], ["industryError", ""], ["productError", ""], ["geographyError", ""], ["nzHoverable", "", "nzBorderless", ""], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-6"], ["nzNoColon", ""], [1, "text-danger"], [3, "nzErrorTip"], ["nz-input", "", "type", "text", "placeholder", "Enter Name", "formControlName", "name", 1, "form-input"], ["nzShowSearch", "", "nzAllowClear", "", "nzPlaceHolder", "Select UoM", "formControlName", "uom", 1, "form-select"], [3, "nzValue", "nzLabel"], ["nz-input", "", "type", "number", "placeholder", "Enter Value", "formControlName", "value", 1, "form-input"], ["nzMode", "multiple", "nzShowSearch", "", "nzAllowClear", "", "nzShowArrow", "", "nzPlaceHolder", "Choose Industry", "formControlName", "industry", 1, "form-select", 3, "nzOpenChange", "nzMaxTagCount", "nzDropdownRender"], ["nzMode", "multiple", "nzShowSearch", "", "nzAllowClear", "", "nzShowArrow", "", "nzPlaceHolder", "Choose Product", "formControlName", "product", 1, "form-select", 3, "nzMaxTagCount"], ["nzMode", "multiple", "nzShowSearch", "", "nzAllowClear", "", "nzShowArrow", "", "nzPlaceHolder", "Choose Geography", "formControlName", "geography", 1, "form-select", 3, "nzMaxTagCount"], [1, "d-flex", "justify-content-end", "mt-5"], ["nz-button", "", 1, "form-primary-btn"], [4, "ngIf"], [1, "dropdown-add-industry"], ["class", "add-industry-form px-2 py-2", 4, "ngIf"], ["nz-button", "", "nzType", "link", 3, "click"], [1, "add-industry-form", "px-2", "py-2"], ["nz-input", "", "placeholder", "Enter new industry", 1, "new-industry-input", 3, "input", "value"], [1, ""], ["nz-button", "", "nzType", "primary", 3, "click"], ["nz-button", "", 1, "ml-2", "secondary-btn", 3, "click"]], template: function AddEditAssumptionComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 7)(1, "form", 8);
      \u0275\u0275listener("ngSubmit", function AddEditAssumptionComponent_Template_form_ngSubmit_1_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275elementStart(2, "div", 9)(3, "div", 10)(4, "nz-form-label", 11);
      \u0275\u0275text(5, " Assumption Name ");
      \u0275\u0275elementStart(6, "span", 12);
      \u0275\u0275text(7, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "nz-form-item")(9, "nz-form-control", 13);
      \u0275\u0275element(10, "input", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275template(11, AddEditAssumptionComponent_ng_template_11_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 10)(14, "nz-form-label", 11);
      \u0275\u0275text(15, " UoM ");
      \u0275\u0275elementStart(16, "span", 12);
      \u0275\u0275text(17, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "nz-form-item")(19, "nz-form-control", 13)(20, "nz-select", 15);
      \u0275\u0275repeaterCreate(21, AddEditAssumptionComponent_For_22_Template, 2, 4, "nz-option", 16, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(23, AddEditAssumptionComponent_ng_template_23_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(25, "div", 10)(26, "nz-form-label", 11);
      \u0275\u0275text(27, " Value ");
      \u0275\u0275elementStart(28, "span", 12);
      \u0275\u0275text(29, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "nz-form-item")(31, "nz-form-control", 13);
      \u0275\u0275element(32, "input", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275template(33, AddEditAssumptionComponent_ng_template_33_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(35, "div", 10)(36, "nz-form-label", 11);
      \u0275\u0275text(37, " Choose Industry");
      \u0275\u0275elementStart(38, "span", 12);
      \u0275\u0275text(39, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "nz-form-item")(41, "nz-form-control", 13)(42, "nz-select", 18);
      \u0275\u0275listener("nzOpenChange", function AddEditAssumptionComponent_Template_nz_select_nzOpenChange_42_listener($event) {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.handleDropdownOpen($event));
      });
      \u0275\u0275repeaterCreate(43, AddEditAssumptionComponent_For_44_Template, 1, 2, "nz-option", 16, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd();
      \u0275\u0275template(45, AddEditAssumptionComponent_ng_template_45_Template, 3, 2, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275template(47, AddEditAssumptionComponent_ng_template_47_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(49, "div", 10)(50, "nz-form-label", 11);
      \u0275\u0275text(51, "Choose Product ");
      \u0275\u0275elementStart(52, "span", 12);
      \u0275\u0275text(53, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(54, "nz-form-item")(55, "nz-form-control", 13)(56, "nz-select", 19);
      \u0275\u0275repeaterCreate(57, AddEditAssumptionComponent_For_58_Template, 1, 2, "nz-option", 16, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(59, AddEditAssumptionComponent_ng_template_59_Template, 1, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(61, "div", 10)(62, "nz-form-label", 11);
      \u0275\u0275text(63, "Geography ");
      \u0275\u0275elementStart(64, "span", 12);
      \u0275\u0275text(65, "*");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(66, "nz-form-item")(67, "nz-form-control", 13)(68, "nz-select", 20);
      \u0275\u0275repeaterCreate(69, AddEditAssumptionComponent_For_70_Template, 1, 2, "nz-option", 16, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(71, AddEditAssumptionComponent_ng_template_71_Template, 1, 1, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(73, "div", 21)(74, "button", 22);
      \u0275\u0275text(75);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      const nameError_r15 = \u0275\u0275reference(12);
      const uomError_r16 = \u0275\u0275reference(24);
      const valueError_r17 = \u0275\u0275reference(34);
      const dropdownRender_r18 = \u0275\u0275reference(46);
      const industryError_r19 = \u0275\u0275reference(48);
      const productError_r20 = \u0275\u0275reference(60);
      const geographyError_r21 = \u0275\u0275reference(72);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.inputForm);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", nameError_r15);
      \u0275\u0275advance(10);
      \u0275\u0275property("nzErrorTip", uomError_r16);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.gs.units);
      \u0275\u0275advance(10);
      \u0275\u0275property("nzErrorTip", valueError_r17);
      \u0275\u0275advance(10);
      \u0275\u0275property("nzErrorTip", industryError_r19);
      \u0275\u0275advance();
      \u0275\u0275property("nzMaxTagCount", 1)("nzDropdownRender", dropdownRender_r18);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.gs.industryList);
      \u0275\u0275advance(12);
      \u0275\u0275property("nzErrorTip", productError_r20);
      \u0275\u0275advance();
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.gs.productList);
      \u0275\u0275advance(10);
      \u0275\u0275property("nzErrorTip", geographyError_r21);
      \u0275\u0275advance();
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.gs.geographyList);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(!ctx.isEdit ? "Create" : "Save");
    }
  }, dependencies: [NgIf, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzInputDirective, NzOptionComponent, NzSelectComponent, FormGroupDirective, FormControlName, TitleCasePipe], styles: ["\n\nbutton.breadcrumb-btn[_ngcontent-%COMP%] {\n  padding: 8px 20px;\n  color: #fff;\n  background-color: #327E5F;\n  border-radius: 40px;\n  height: auto;\n  font-size: 14px;\n  font-weight: 500;\n  width: 188px;\n}\n.add-industry-option[_ngcontent-%COMP%] {\n  color: #007aff;\n  font-weight: bold;\n  cursor: pointer;\n}\n.dropdown-add-industry[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.new-industry-input[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 8px;\n}\n/*# sourceMappingURL=add-edit-assumption.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEditAssumptionComponent, { className: "AddEditAssumptionComponent", filePath: "src\\app\\masters\\input-assumptions\\add-edit-assumption\\add-edit-assumption.component.ts", lineNumber: 16 });
})();

// src/app/masters/value-driver-category/view-category/view-category.component.ts
var _c07 = () => ({ x: "840px" });
var _c13 = (a0, a1, a2, a3) => ["/", a0, a1, a2, "view", a3];
function ViewCategoryComponent_For_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementStart(5, "span", 14);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(6, "svg", 15);
    \u0275\u0275element(7, "circle", 16)(8, "path", 17);
    \u0275\u0275elementEnd()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(9, "td", 18);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 18);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const component_r1 = ctx.$implicit;
    const \u0275$index_65_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", \u0275$index_65_r2 % 2 !== 0)("last-tr", \u0275$index_65_r2 === (ctx_r2.valueDriverDetails == null ? null : ctx_r2.valueDriverDetails.components == null ? null : ctx_r2.valueDriverDetails.components.length) - 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_65_r2 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", component_r1 == null ? null : component_r1.name, " ");
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction4(12, _c13, ctx_r2.globalRoutes.masters, ctx_r2.valueDriverCategoryRoute, ctx_r2.categoryId, component_r1 == null ? null : component_r1.id));
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2(" ", (tmp_16_0 = \u0275\u0275pipeBind1(11, 10, component_r1 == null ? null : component_r1.annual_benefit == null ? null : component_r1.annual_benefit.uom == null ? null : component_r1.annual_benefit.uom.name)) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "-", " ", (tmp_16_0 = component_r1 == null ? null : component_r1.annual_benefit == null ? null : component_r1.annual_benefit.value) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "-", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (component_r1 == null ? null : component_r1.improvement == null ? null : component_r1.improvement.value) ? (component_r1 == null ? null : component_r1.improvement == null ? null : component_r1.improvement.value == null ? null : component_r1.improvement.value.endsWith("%")) ? component_r1 == null ? null : component_r1.improvement == null ? null : component_r1.improvement.value : (component_r1 == null ? null : component_r1.improvement == null ? null : component_r1.improvement.value) + "%" : "-", " ");
  }
}
var ViewCategoryComponent = class _ViewCategoryComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);
  gs = inject(GlobalService);
  http = inject(HttpService);
  globalRoutes = new RoutePaths();
  masterApiPaths = new MastersApiPaths();
  categoryId;
  ngOnInit() {
    const id = this.route.snapshot.params["category-id"];
    if (isNaN(+id)) {
      this.message.error("Invalid ID");
      this.router.navigate([
        "/",
        this.globalRoutes.masters,
        valueDriverCategoryRoute
      ]);
      return;
    }
    this.categoryId = +id;
    this.getValueDriverCategoryDetails();
    this.gs.breadcrumbs = [
      {
        title: "Value Driver Category",
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      },
      {
        title: "-",
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      },
      {
        title: "View"
        // routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      }
    ];
    this.gs.g_options = [
      {
        type: "button",
        title: "Edit Value Driver",
        isEditIcon: true,
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/edit/${this.categoryId}`
      }
    ];
  }
  valueDriverDetails;
  getValueDriverCategoryDetails() {
    this.http.getApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/`).subscribe({
      next: (res) => {
        this.valueDriverDetails = res?.data;
        this.gs.breadcrumbs[1].title = res?.data?.name;
        this.valueDriverDetails.industries = res?.data?.industry_details ? res?.data?.industry_details?.map((industry) => industry.name) : [];
        this.valueDriverDetails.geographies = res?.data?.geography_details ? res?.data?.geography_details?.map((geography) => geography.name) : [];
        this.valueDriverDetails.products = res?.data?.product_details ? res?.data?.product_details?.map((product) => product.name) : [];
        this.valueDriverDetails?.components?.forEach((component) => {
          component.annual_benefit = component?.vdcmc_subcomponents?.filter((subcomponent) => subcomponent?.temporary_id === "PAB")[0] ?? void 0;
          component.improvement = component?.vdcmc_subcomponents?.filter((subcomponent) => subcomponent?.temporary_id === "IM")[0] ?? void 0;
        });
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong.");
      }
    });
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  valueDriverCategoryRoute = valueDriverCategoryRoute;
  static \u0275fac = function ViewCategoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ViewCategoryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ViewCategoryComponent, selectors: [["app-view-category"]], decls: 41, vars: 9, consts: [["nzHoverable", "", "nzBorderless", ""], [1, "font-18", "font-500"], [1, "solid-hr"], [1, "d-flex", "flex-wrap", "col-gap-28"], [1, ""], [1, "font-14", "font-400"], [1, "font-16", "font-500"], [1, "flex-shrink-0"], [1, "lg-heading", "mt-4", "mb-3"], [1, "view-table", 3, "nzData", "nzShowPagination", "nzScroll"], ["nzWidth", "96px"], ["nzWidth", "auto"], ["nzWidth", "220px", 1, "text-center"], [3, "colored-tr", "last-tr"], ["nz-icon", "", 1, "font-14", "cursor-pointer", "ml-2", 3, "routerLink"], ["width", "14", "height", "15", "viewBox", "0 0 14 15", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["cx", "7", "cy", "7.20312", "r", "7", "fill", "#0B70BF"], ["d", "M4.1929 3.79368L4.04171 4.78033L7.95747 5.33757L3.10826 8.99691L3.71062 9.79513L8.55983 6.13579L8.01127 10.0406L9.01178 10.1795L9.79523 4.57713L4.1929 3.79368Z", "fill", "white"], [1, "text-center"]], template: function ViewCategoryComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nz-card", 0)(1, "p", 1);
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "hr", 2);
      \u0275\u0275elementStart(4, "div", 3)(5, "div", 4)(6, "p", 5);
      \u0275\u0275text(7, "Status");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 6);
      \u0275\u0275text(9);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "div", 7)(11, "p", 5);
      \u0275\u0275text(12, "Value Driver Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "p", 6);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 7)(16, "p", 5);
      \u0275\u0275text(17, "Product");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "p", 6);
      \u0275\u0275text(19);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 4)(21, "p", 5);
      \u0275\u0275text(22, "Total Value");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "p", 6);
      \u0275\u0275text(24);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "p", 8);
      \u0275\u0275text(26, "Value Driver Master Component");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "nz-table", 9)(28, "thead")(29, "tr")(30, "th", 10);
      \u0275\u0275text(31, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "th", 11);
      \u0275\u0275text(33, "Value Drivers Components");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "th", 12);
      \u0275\u0275text(35, "Total Monetary Benefits");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "th", 12);
      \u0275\u0275text(37, "Operational Benefits");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "tbody");
      \u0275\u0275repeaterCreate(39, ViewCategoryComponent_For_40_Template, 14, 17, "tr", 13, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      let tmp_0_0;
      let tmp_2_0;
      let tmp_3_0;
      let tmp_4_0;
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", "#" + ((tmp_0_0 = ctx.valueDriverDetails == null ? null : ctx.valueDriverDetails.value_driver_category_master_id) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "-"), " ");
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate1(" ", !(ctx.valueDriverDetails == null ? null : ctx.valueDriverDetails.is_deleted) ? "Active" : "Inactive", " ");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate((tmp_2_0 = ctx.valueDriverDetails == null ? null : ctx.valueDriverDetails.name) !== null && tmp_2_0 !== void 0 ? tmp_2_0 : "-");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1(" ", (tmp_3_0 = ctx.valueDriverDetails == null ? null : ctx.valueDriverDetails.product_name) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "-", "");
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("\u20B9 ", (tmp_4_0 = ctx.valueDriverDetails == null ? null : ctx.valueDriverDetails.total) !== null && tmp_4_0 !== void 0 ? tmp_4_0 : "-", "");
      \u0275\u0275advance(3);
      \u0275\u0275property("nzData", ctx.valueDriverDetails == null ? null : ctx.valueDriverDetails.components)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(8, _c07));
      \u0275\u0275advance(12);
      \u0275\u0275repeater(ctx.valueDriverDetails == null ? null : ctx.valueDriverDetails.components);
    }
  }, dependencies: [RouterLink, NzTransitionPatchDirective, NzCardComponent, NzIconDirective, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, TitleCasePipe], styles: ["\n\n.breadcrumb-buttons[_ngcontent-%COMP%] {\n  position: relative;\n}\n/*# sourceMappingURL=view-category.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ViewCategoryComponent, { className: "ViewCategoryComponent", filePath: "src\\app\\masters\\value-driver-category\\view-category\\view-category.component.ts", lineNumber: 15 });
})();

// src/app/masters/value-driver-category/view-category-sub-component/view-category-sub-component.component.ts
var import_quill_delta_to_html = __toESM(require_main());
var _c08 = () => ({});
var _c14 = (a0) => [a0];
var _c23 = () => ({ x: "auto" });
var _c32 = () => [1];
function ViewCategorySubComponentComponent_ng_container_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "th", 32);
    \u0275\u0275elementContainerEnd();
  }
}
function ViewCategorySubComponentComponent_ng_container_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function ViewCategorySubComponentComponent_For_50_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function ViewCategorySubComponentComponent_For_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, ViewCategorySubComponentComponent_For_50_ng_container_14_Template, 2, 0, "ng-container", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_16_0;
    let tmp_18_0;
    let tmp_20_0;
    const item_r1 = ctx.$implicit;
    const \u0275$index_93_r2 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.baselineAssumptions.length - 1 === \u0275$index_93_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(4, 16, item_r1 == null ? null : item_r1.temporary_id), "");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pb-5", ctx_r2.baselineAssumptions.length - 1 === \u0275$index_93_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_14_0 = (item_r1 == null ? null : item_r1.temporary_id) !== "BLT" ? item_r1 == null ? null : item_r1.input_assumption_details == null ? null : item_r1.input_assumption_details.name : item_r1 == null ? null : item_r1.name) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.baselineAssumptions.length - 1 === \u0275$index_93_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_16_0 = item_r1 == null ? null : item_r1.uom == null ? null : item_r1.uom.name) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.baselineAssumptions.length - 1 === \u0275$index_93_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_18_0 = \u0275\u0275pipeBind2(11, 18, (item_r1 == null ? null : item_r1.temporary_id) !== "BLT" ? item_r1 == null ? null : item_r1.input_assumption_details == null ? null : item_r1.input_assumption_details.value : item_r1 == null ? null : item_r1.value, "1.2-2")) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pb-5", ctx_r2.baselineAssumptions.length - 1 === \u0275$index_93_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_20_0 = item_r1 == null ? null : item_r1.remarks) !== null && tmp_20_0 !== void 0 ? tmp_20_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.selectedPhaseArray);
  }
}
function ViewCategorySubComponentComponent_ng_container_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function ViewCategorySubComponentComponent_For_61_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function ViewCategorySubComponentComponent_For_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8, "%");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "td");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, ViewCategorySubComponentComponent_For_61_ng_container_13_Template, 2, 0, "ng-container", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_17_0;
    let tmp_19_0;
    const item_r4 = ctx.$implicit;
    const \u0275$index_142_r5 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.improvementAssumptions.length - 1 === \u0275$index_142_r5);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(4, 15, item_r4 == null ? null : item_r4.temporary_id), "");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pb-5", ctx_r2.improvementAssumptions.length - 1 === \u0275$index_142_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_14_0 = item_r4 == null ? null : item_r4.name) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.improvementAssumptions.length - 1 === \u0275$index_142_r5);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pb-5", ctx_r2.improvementAssumptions.length - 1 === \u0275$index_142_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_17_0 = item_r4 == null ? null : item_r4.value) !== null && tmp_17_0 !== void 0 ? tmp_17_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.improvementAssumptions.length - 1 === \u0275$index_142_r5);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_19_0 = item_r4 == null ? null : item_r4.remarks) !== null && tmp_19_0 !== void 0 ? tmp_19_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.selectedPhaseArray);
  }
}
function ViewCategorySubComponentComponent_ng_container_70_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function ViewCategorySubComponentComponent_For_72_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function ViewCategorySubComponentComponent_For_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275template(14, ViewCategorySubComponentComponent_For_72_ng_container_14_Template, 2, 0, "ng-container", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_16_0;
    let tmp_18_0;
    let tmp_20_0;
    const item_r6 = ctx.$implicit;
    const \u0275$index_190_r7 = ctx.$index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.benefitAssumptions.length - 1 === \u0275$index_190_r7);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(4, 16, item_r6 == null ? null : item_r6.temporary_id), "");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pb-5", ctx_r2.benefitAssumptions.length - 1 === \u0275$index_190_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_14_0 = item_r6 == null ? null : item_r6.name) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.benefitAssumptions.length - 1 === \u0275$index_190_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_16_0 = item_r6 == null ? null : item_r6.uom == null ? null : item_r6.uom.name) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275classProp("pb-5", ctx_r2.benefitAssumptions.length - 1 === \u0275$index_190_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_18_0 = \u0275\u0275pipeBind2(11, 18, item_r6 == null ? null : item_r6.value, "1.2-2")) !== null && tmp_18_0 !== void 0 ? tmp_18_0 : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275classProp("pb-5", ctx_r2.benefitAssumptions.length - 1 === \u0275$index_190_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (tmp_20_0 = item_r6 == null ? null : item_r6.remarks) !== null && tmp_20_0 !== void 0 ? tmp_20_0 : "-", " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r2.selectedPhaseArray);
  }
}
function ViewCategorySubComponentComponent_ng_container_89_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td")(2, "span", 22);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const i_r8 = ctx.index;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" Year ", i_r8 + 1, " (Y", i_r8 + 1, ") ");
  }
}
function ViewCategorySubComponentComponent_ng_container_100_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const i_r9 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_3_0 = ctx_r2.phasingConfiguration == null ? null : ctx_r2.phasingConfiguration.phasing_details[0] == null ? null : ctx_r2.phasingConfiguration.phasing_details[0].phasing_config[i_r9]) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "-", " ");
  }
}
function ViewCategorySubComponentComponent_For_102_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const j_r10 = ctx.index;
    const phase_r11 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_14_0 = phase_r11 == null ? null : phase_r11.phasing_details[0] == null ? null : phase_r11.phasing_details[0].phasing_config[j_r10]) !== null && tmp_14_0 !== void 0 ? tmp_14_0 : "-");
  }
}
function ViewCategorySubComponentComponent_For_102_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "span", 19);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "td");
    \u0275\u0275template(10, ViewCategorySubComponentComponent_For_102_ng_container_10_Template, 3, 1, "ng-container", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_12_0;
    let tmp_13_0;
    const phase_r11 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(4, 4, phase_r11 == null ? null : phase_r11.temporary_id), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate((tmp_12_0 = phase_r11 == null ? null : phase_r11.name) !== null && tmp_12_0 !== void 0 ? tmp_12_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_13_0 = phase_r11 == null ? null : phase_r11.uom == null ? null : phase_r11.uom.name) !== null && tmp_13_0 !== void 0 ? tmp_13_0 : "-");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r2.selectedPhaseArray.concat(\u0275\u0275pureFunction0(6, _c32)));
  }
}
function ViewCategorySubComponentComponent_ng_container_116_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    let tmp_3_0;
    const i_r12 = ctx.index;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (tmp_3_0 = \u0275\u0275pipeBind2(3, 1, ctx_r2.annualBenefit == null ? null : ctx_r2.annualBenefit.phasing_details[0] == null ? null : ctx_r2.annualBenefit.phasing_details[0].phasing_config[i_r12], "1.2-2")) !== null && tmp_3_0 !== void 0 ? tmp_3_0 : "-", " ");
  }
}
var ViewCategorySubComponentComponent = class _ViewCategorySubComponentComponent {
  route = inject(ActivatedRoute);
  router = inject(Router);
  gs = inject(GlobalService);
  http = inject(HttpService);
  message = inject(NzMessageService);
  globalRoutes = new RoutePaths();
  masterApiPaths = new MastersApiPaths();
  categoryName = "";
  categoryId;
  subCategoryName = "";
  subCategoryId;
  selectedPhase;
  selectedPhaseArray = [];
  ngOnInit() {
    this.route.params.subscribe((route) => {
      if (isNaN(+route["category-id"]) || isNaN(+route["sub-category-id"])) {
        this.router.navigate([
          "/",
          this.globalRoutes.masters,
          valueDriverCategoryRoute
        ]);
        return;
      }
      this.categoryId = +route["category-id"];
      this.subCategoryId = +route["sub-category-id"];
      this.getCategoryComponentDetails();
      this.getValueDriverCategoryDetails();
      this.categoryName = "Operational Efficiency";
      this.subCategoryName = "Rationalize Existing Systems";
      this.gs.breadcrumbs = [
        {
          title: "Value Driver Category",
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
        },
        {
          title: this.categoryName,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/view/${this.categoryId}`
        },
        {
          title: this.subCategoryName,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/view/${this.subCategoryId}`
        },
        {
          title: "View"
        }
      ];
      this.gs.g_options = [
        {
          type: "button",
          title: "Edit Sub Component",
          isEditIcon: true,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/edit/${this.subCategoryId}`
        }
      ];
    });
    this.onChangePhase(7);
  }
  valueDriverComponentDetails;
  industries = [];
  geographies = [];
  baselineAssumptions = [];
  improvementAssumptions = [];
  benefitAssumptions = [];
  phasingAssumptions = [];
  phasingConfiguration;
  phases = [];
  annualBenefit;
  getCategoryComponentDetails() {
    this.http.getApi(`${this.masterApiPaths.valueDriverCategoryComponent}/${this.subCategoryId}/`).subscribe({
      next: (res) => {
        this.valueDriverComponentDetails = res?.data;
        this.gs.breadcrumbs[2].title = res?.data?.name;
        this.valueDriverComponentDetails.challenge_details = this.convertDeltaToHtml(res?.data?.challenges);
        this.valueDriverComponentDetails.solution_details = this.convertDeltaToHtml(res?.data?.solution_benefit);
        this.industries = res?.data?.industry?.map((industry) => industry?.name);
        this.geographies = res?.data?.geography?.map((geography) => geography?.name);
        this.baselineAssumptions = this.sortByName(res?.data?.vdcmc_subcomponents?.filter((assumption) => assumption?.section_heading == "baseline"));
        this.improvementAssumptions = res?.data?.vdcmc_subcomponents?.filter((assumption) => assumption?.section_heading === "improvement");
        this.benefitAssumptions = res?.data?.vdcmc_subcomponents?.filter((assumption) => assumption?.section_heading === "benefit");
        this.phasingAssumptions = res?.data?.vdcmc_subcomponents?.filter((assumption) => assumption?.section_heading === "phasing");
        const configIndex = this.phasingAssumptions?.findIndex((phasing) => {
          return phasing?.temporary_id == "PC";
        });
        this.phasingConfiguration = this.phasingAssumptions[configIndex];
        this.phasingAssumptions.splice(configIndex, 1);
        this.annualBenefit = this.phasingAssumptions?.find((phasing) => {
          return phasing?.temporary_id == "PAB";
        });
        this.phases = this.phasingAssumptions?.filter((phasing) => {
          return phasing?.temporary_id != "PC" && phasing?.temporary_id != "PAB";
        });
        console.log("phases", this.phases);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  valueDriverDetails;
  getValueDriverCategoryDetails() {
    this.http.getApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/`).subscribe({
      next: (res) => {
        this.valueDriverDetails = res?.data;
        this.gs.breadcrumbs[1].title = res?.data?.name;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  getLists() {
    this.gs.getIndustryList();
    this.gs.getProductList();
    this.gs.getGeographyList();
  }
  onChangePhase(phase) {
    this.selectedPhase = phase;
    this.selectedPhaseArray = [];
    for (let i = 0; i < phase - 1; i++) {
      this.selectedPhaseArray.push(i);
    }
  }
  sortByName(objects) {
    return objects.sort((a, b) => {
      const nameA = a.temporary_id.toLowerCase();
      const nameB = b.temporary_id.toLowerCase();
      if (nameA < nameB)
        return -1;
      if (nameA > nameB)
        return 1;
      return 0;
    });
  }
  convertDeltaToHtml(delta) {
    const converter = new import_quill_delta_to_html.QuillDeltaToHtmlConverter(delta.ops, {
      inlineStyles: true
      // Optional: Use inline styles if needed
    });
    return converter.convert();
  }
  valueDriverCategoryRoute = valueDriverCategoryRoute;
  static \u0275fac = function ViewCategorySubComponentComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ViewCategorySubComponentComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ViewCategorySubComponentComponent, selectors: [["app-view-category-sub-component"]], decls: 117, vars: 45, consts: [["nzHoverable", "", "nzBorderless", ""], [1, "font-16", "font-500", "mb-2"], [1, "font-16", "font-500"], [1, "font-16", "font-400", "mt-4"], [1, "font-600"], [1, "font-16", "font-400"], [1, "dashed-hr"], [1, "row", "mb-4"], [1, "col-md-6", "col-xl-5"], [1, "customer-challenges"], [1, "text-secondary", "font-16", "font-600", "mb-2"], [1, "", 3, "innerHTML"], [1, "view-sub-table", "view-table", 3, "nzData", "nzShowPagination", "nzScroll"], ["nzWidth", "96px"], ["nzWidth", "360px"], ["nzWidth", "100px", 1, "text-center"], ["nzWidth", "140px", 1, "text-center"], [4, "ngFor", "ngForOf"], [1, "colored-tr"], [1, "font-16", "font-600", "text-primary"], [1, ""], [1, "d-flex", "align-items-center"], [1, "font-16", "font-600", "text-primary", "mr-2"], ["nzPlaceHolder", "Select", "nzDisabled", "", "nzAllowClear", "", 1, "table-select", "flex-grow-1", 3, "ngModelChange", "ngModel"], ["nzLabel", "1 Year", 3, "nzValue"], ["nzLabel", "2 Years", 3, "nzValue"], ["nzLabel", "3 Years", 3, "nzValue"], ["nzLabel", "4 Years", 3, "nzValue"], ["nzLabel", "5 Years", 3, "nzValue"], ["nzLabel", "6 Years", 3, "nzValue"], ["nzLabel", "7 Years", 3, "nzValue"], [1, "last-tr"], ["nzWidth", "160px"]], template: function ViewCategorySubComponentComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nz-card", 0)(1, "p", 1);
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p", 3);
      \u0275\u0275text(6, " Industry: ");
      \u0275\u0275elementStart(7, "span", 4);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "p", 5);
      \u0275\u0275text(10, " Geography: ");
      \u0275\u0275elementStart(11, "span", 4);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(13, "hr", 6);
      \u0275\u0275elementStart(14, "div", 7)(15, "div", 8)(16, "div", 9)(17, "p", 10);
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275element(19, "div", 11);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 8)(21, "div", 9)(22, "p", 10);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd();
      \u0275\u0275element(24, "div", 11);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "nz-table", 12)(26, "thead")(27, "tr")(28, "th", 13);
      \u0275\u0275text(29, "ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "th", 14);
      \u0275\u0275text(31, "Metrics");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "th", 15);
      \u0275\u0275text(33, "UoM");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "th", 16);
      \u0275\u0275text(35, "Value");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "th", 16);
      \u0275\u0275text(37, "Remarks");
      \u0275\u0275elementEnd();
      \u0275\u0275template(38, ViewCategorySubComponentComponent_ng_container_38_Template, 2, 0, "ng-container", 17);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(39, "tbody")(40, "tr", 18);
      \u0275\u0275element(41, "td");
      \u0275\u0275elementStart(42, "td")(43, "span", 19);
      \u0275\u0275text(44, " Baseline ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(45, "td")(46, "td")(47, "td");
      \u0275\u0275template(48, ViewCategorySubComponentComponent_ng_container_48_Template, 2, 0, "ng-container", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(49, ViewCategorySubComponentComponent_For_50_Template, 15, 21, "tr", null, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementStart(51, "tr", 18);
      \u0275\u0275element(52, "td");
      \u0275\u0275elementStart(53, "td")(54, "span", 19);
      \u0275\u0275text(55, " Improvement ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(56, "td")(57, "td")(58, "td");
      \u0275\u0275template(59, ViewCategorySubComponentComponent_ng_container_59_Template, 2, 0, "ng-container", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(60, ViewCategorySubComponentComponent_For_61_Template, 14, 17, "tr", null, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementStart(62, "tr", 18);
      \u0275\u0275element(63, "td");
      \u0275\u0275elementStart(64, "td")(65, "span", 19);
      \u0275\u0275text(66, " Benefit ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(67, "td")(68, "td")(69, "td");
      \u0275\u0275template(70, ViewCategorySubComponentComponent_ng_container_70_Template, 2, 0, "ng-container", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(71, ViewCategorySubComponentComponent_For_72_Template, 15, 21, "tr", null, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementStart(73, "tr", 18);
      \u0275\u0275element(74, "td");
      \u0275\u0275elementStart(75, "td", 20)(76, "div", 21)(77, "span", 22);
      \u0275\u0275text(78, " Phasing ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "nz-select", 23);
      \u0275\u0275twoWayListener("ngModelChange", function ViewCategorySubComponentComponent_Template_nz_select_ngModelChange_79_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.selectedPhase, $event) || (ctx.selectedPhase = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function ViewCategorySubComponentComponent_Template_nz_select_ngModelChange_79_listener($event) {
        return ctx.onChangePhase($event);
      });
      \u0275\u0275element(80, "nz-option", 24)(81, "nz-option", 25)(82, "nz-option", 26)(83, "nz-option", 27)(84, "nz-option", 28)(85, "nz-option", 29)(86, "nz-option", 30);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(87, "td")(88, "td");
      \u0275\u0275template(89, ViewCategorySubComponentComponent_ng_container_89_Template, 4, 2, "ng-container", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(90, "tr")(91, "td")(92, "span", 19);
      \u0275\u0275text(93);
      \u0275\u0275pipe(94, "uppercase");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(95, "td")(96, "span", 19);
      \u0275\u0275text(97, "Phasing Configuration ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(98, "td")(99, "td");
      \u0275\u0275template(100, ViewCategorySubComponentComponent_ng_container_100_Template, 3, 1, "ng-container", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(101, ViewCategorySubComponentComponent_For_102_Template, 11, 7, "tr", null, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementStart(103, "tr", 31)(104, "td")(105, "span", 19);
      \u0275\u0275text(106);
      \u0275\u0275pipe(107, "uppercase");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(108, "td")(109, "span", 19);
      \u0275\u0275text(110, "Annual Benefit");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(111, "td");
      \u0275\u0275text(112);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(113, "td");
      \u0275\u0275text(114);
      \u0275\u0275pipe(115, "number");
      \u0275\u0275elementEnd();
      \u0275\u0275template(116, ViewCategorySubComponentComponent_ng_container_116_Template, 4, 4, "ng-container", 17);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      let tmp_0_0;
      let tmp_1_0;
      let tmp_4_0;
      let tmp_6_0;
      let tmp_31_0;
      let tmp_32_0;
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate2(" Total Monetary Benefits = \xA0 ", (tmp_0_0 = ctx.annualBenefit == null ? null : ctx.annualBenefit.uom == null ? null : ctx.annualBenefit.uom.name) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "-", " ", (tmp_0_0 = ctx.annualBenefit == null ? null : ctx.annualBenefit.value) !== null && tmp_0_0 !== void 0 ? tmp_0_0 : "-", " ");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" Operational Benefits \xA0 \xA0 \xA0 = \xA0 ", (tmp_1_0 = ctx.improvementAssumptions[0] == null ? null : ctx.improvementAssumptions[0].value) !== null && tmp_1_0 !== void 0 ? tmp_1_0 : "-", "% ");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.industries.length > 0 ? ctx.industries.join(", ") : "-");
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.geographies.length > 0 ? ctx.geographies.join(", ") : "-");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", (tmp_4_0 = ctx.valueDriverComponentDetails == null ? null : ctx.valueDriverComponentDetails.challenges_label) !== null && tmp_4_0 !== void 0 ? tmp_4_0 : "-", ": ");
      \u0275\u0275advance();
      \u0275\u0275property("innerHTML", ctx.valueDriverComponentDetails == null ? null : ctx.valueDriverComponentDetails.challenge_details, \u0275\u0275sanitizeHtml);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", (tmp_6_0 = ctx.valueDriverComponentDetails == null ? null : ctx.valueDriverComponentDetails.solution_benefit_label) !== null && tmp_6_0 !== void 0 ? tmp_6_0 : "-", ": ");
      \u0275\u0275advance();
      \u0275\u0275property("innerHTML", ctx.valueDriverComponentDetails == null ? null : ctx.valueDriverComponentDetails.solution_details, \u0275\u0275sanitizeHtml);
      \u0275\u0275advance();
      \u0275\u0275property("nzData", \u0275\u0275pureFunction1(39, _c14, \u0275\u0275pureFunction0(38, _c08)))("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(41, _c23));
      \u0275\u0275advance(13);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.baselineAssumptions);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.improvementAssumptions);
      \u0275\u0275advance(10);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.benefitAssumptions);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.selectedPhase);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", 1);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", 2);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", 3);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", 4);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", 5);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", 6);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", 7);
      \u0275\u0275advance(3);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray.concat(\u0275\u0275pureFunction0(42, _c32)));
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(94, 31, ctx.phasingConfiguration == null ? null : ctx.phasingConfiguration.temporary_id), "");
      \u0275\u0275advance(7);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray.concat(\u0275\u0275pureFunction0(43, _c32)));
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.phases);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(107, 33, ctx.annualBenefit == null ? null : ctx.annualBenefit.temporary_id), "");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate((tmp_31_0 = ctx.annualBenefit == null ? null : ctx.annualBenefit.uom == null ? null : ctx.annualBenefit.uom.name) !== null && tmp_31_0 !== void 0 ? tmp_31_0 : "-");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate((tmp_32_0 = \u0275\u0275pipeBind2(115, 35, ctx.annualBenefit == null ? null : ctx.annualBenefit.value, "1.2-2")) !== null && tmp_32_0 !== void 0 ? tmp_32_0 : "-");
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray.concat(\u0275\u0275pureFunction0(44, _c32)));
    }
  }, dependencies: [NgForOf, NgControlStatus, NgModel, NzCardComponent, NzOptionComponent, NzSelectComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, UpperCasePipe, DecimalPipe], styles: ["\n\n.breadcrumb-buttons[_ngcontent-%COMP%] {\n  position: relative;\n}\nhr.dashed-hr[_ngcontent-%COMP%] {\n  margin: 1.5rem -24px;\n  color: #A0A0A0;\n  width: calc(100% + 48px);\n  border-top-width: 1px;\n  border-top-color: #000000;\n  border-top-style: dashed;\n}\n.customer-challenges[_ngcontent-%COMP%] {\n  border-radius: 10px;\n  border: 1px solid #c1c1c1;\n  padding: 16px 20px;\n}\nol[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n  list-style-position: inside;\n}\n/*# sourceMappingURL=view-category-sub-component.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ViewCategorySubComponentComponent, { className: "ViewCategorySubComponentComponent", filePath: "src\\app\\masters\\value-driver-category\\view-category-sub-component\\view-category-sub-component.component.ts", lineNumber: 24 });
})();

// src/app/masters/value-driver-category/add-edit-category-sub-component/add-edit-category-sub-component.component.ts
var _c09 = () => ({});
var _c15 = (a0) => [a0];
var _c24 = () => ({ x: "auto" });
function AddEditCategorySubComponentComponent_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Component name is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_9_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r2 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r2 == null ? null : control_r2.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 38);
  }
  if (rf & 2) {
    const product_r3 = ctx.$implicit;
    \u0275\u0275property("nzLabel", product_r3 == null ? null : product_r3.name)("nzValue", product_r3 == null ? null : product_r3.product_id);
  }
}
function AddEditCategorySubComponentComponent_ng_template_20_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Product is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_20_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r4 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r4 == null ? null : control_r4.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_For_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 38);
  }
  if (rf & 2) {
    const industry_r5 = ctx.$implicit;
    \u0275\u0275property("nzLabel", industry_r5 == null ? null : industry_r5.name)("nzValue", industry_r5 == null ? null : industry_r5.industry_id);
  }
}
function AddEditCategorySubComponentComponent_ng_template_30_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Industry is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_30_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r6 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r6 == null ? null : control_r6.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_For_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 38);
  }
  if (rf & 2) {
    const geography_r7 = ctx.$implicit;
    \u0275\u0275property("nzLabel", geography_r7 == null ? null : geography_r7.name)("nzValue", geography_r7 == null ? null : geography_r7.geography_id);
  }
}
function AddEditCategorySubComponentComponent_ng_template_40_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Geography is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_40_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r8 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r8 == null ? null : control_r8.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_47_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Challenge heading is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_47_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r9 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r9 == null ? null : control_r9.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_54_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Challenge details is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_54_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r10 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r10 == null ? null : control_r10.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_61_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Solution heading is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_61_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_61_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r11 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r11 == null ? null : control_r11.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_68_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Solution details is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_68_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_68_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r12 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r12 == null ? null : control_r12.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_85_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "th", 86);
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_97_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 68);
  }
  if (rf & 2) {
    const option_r16 = ctx.$implicit;
    \u0275\u0275property("nzValue", option_r16)("nzLabel", option_r16.name);
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 100);
    \u0275\u0275listener("click", function AddEditCategorySubComponentComponent_tr_98_ng_template_11_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r13 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r13.onClickAddAssumption());
    });
    \u0275\u0275text(1, " + Add Input Assumption ");
    \u0275\u0275elementEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_13_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Title is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_98_ng_template_13_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r18 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r18 == null ? null : control_r18.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_98_For_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 68);
    \u0275\u0275pipe(1, "titlecase");
  }
  if (rf & 2) {
    const option_r19 = ctx.$implicit;
    \u0275\u0275property("nzValue", +option_r19.id)("nzLabel", \u0275\u0275pipeBind1(1, 2, option_r19.name));
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_27_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " UoM is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_98_ng_template_27_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r20 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r20 == null ? null : control_r20.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_32_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Value is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_98_ng_template_32_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r21 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r21 == null ? null : control_r21.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_98_Conditional_35_ng_template_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Value is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_Conditional_35_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_98_Conditional_35_ng_template_3_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r22 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r22 == null ? null : control_r22.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_98_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nz-form-control", 34);
    \u0275\u0275element(1, "input", 101, 20);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AddEditCategorySubComponentComponent_tr_98_Conditional_35_ng_template_3_Template, 1, 1, "ng-template", null, 9, \u0275\u0275templateRefExtractor);
  }
  if (rf & 2) {
    const valueError_r23 = \u0275\u0275reference(4);
    \u0275\u0275property("nzErrorTip", valueError_r23);
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_39_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Remark is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_template_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_98_ng_template_39_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r24 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r24 == null ? null : control_r24.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_98_ng_container_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td", 78);
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_98_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 87)(1, "td", 78)(2, "span", 57);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td", 78)(6, "div", 88)(7, "nz-form-control", 34)(8, "nz-select", 89);
    \u0275\u0275listener("nzOnSearch", function AddEditCategorySubComponentComponent_tr_98_Template_nz_select_nzOnSearch_8_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r13 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r13.onSearch($event));
    })("ngModelChange", function AddEditCategorySubComponentComponent_tr_98_Template_nz_select_ngModelChange_8_listener($event) {
      let tmp_26_0;
      let tmp_27_0;
      const j_r15 = \u0275\u0275restoreView(_r13).index;
      const ctx_r13 = \u0275\u0275nextContext();
      (tmp_26_0 = ctx_r13.baseline.at(j_r15)) == null ? null : (tmp_26_0 = tmp_26_0.get("value")) == null ? null : tmp_26_0.patchValue((tmp_26_0 = +($event == null ? null : $event.value)) !== null && tmp_26_0 !== void 0 ? tmp_26_0 : void 0);
      return \u0275\u0275resetView((tmp_27_0 = ctx_r13.baseline.at(j_r15)) == null ? null : (tmp_27_0 = tmp_27_0.get("uom")) == null ? null : tmp_27_0.patchValue((tmp_27_0 = +($event == null ? null : $event.uom)) !== null && tmp_27_0 !== void 0 ? tmp_27_0 : void 0));
    });
    \u0275\u0275repeaterCreate(9, AddEditCategorySubComponentComponent_tr_98_For_10_Template, 1, 2, "nz-option", 68, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, AddEditCategorySubComponentComponent_tr_98_ng_template_11_Template, 2, 0, "ng-template", null, 17, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, AddEditCategorySubComponentComponent_tr_98_ng_template_13_Template, 1, 1, "ng-template", null, 8, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementStart(15, "span", 90);
    \u0275\u0275listener("click", function AddEditCategorySubComponentComponent_tr_98_Template_span_click_15_listener() {
      const j_r15 = \u0275\u0275restoreView(_r13).index;
      const ctx_r13 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r13.onRemoveField("baseline", j_r15));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(16, "svg", 91);
    \u0275\u0275element(17, "path", 92)(18, "path", 93)(19, "path", 94)(20, "path", 95)(21, "path", 96);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(22, "td", 78)(23, "nz-form-control", 34)(24, "nz-select", 97);
    \u0275\u0275repeaterCreate(25, AddEditCategorySubComponentComponent_tr_98_For_26_Template, 2, 4, "nz-option", 68, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(27, AddEditCategorySubComponentComponent_tr_98_ng_template_27_Template, 1, 1, "ng-template", null, 18, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "td", 78)(30, "nz-form-control", 34);
    \u0275\u0275element(31, "input", 98);
    \u0275\u0275elementEnd();
    \u0275\u0275template(32, AddEditCategorySubComponentComponent_tr_98_ng_template_32_Template, 1, 1, "ng-template", null, 9, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "td", 78);
    \u0275\u0275template(35, AddEditCategorySubComponentComponent_tr_98_Conditional_35_Template, 5, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "td", 78)(37, "nz-form-control", 34);
    \u0275\u0275element(38, "input", 99);
    \u0275\u0275elementEnd();
    \u0275\u0275template(39, AddEditCategorySubComponentComponent_tr_98_ng_template_39_Template, 1, 1, "ng-template", null, 19, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275template(41, AddEditCategorySubComponentComponent_tr_98_ng_container_41_Template, 2, 0, "ng-container", 53);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_33_0;
    const j_r15 = ctx.index;
    const customBaseline_r25 = \u0275\u0275reference(12);
    const titleError_r26 = \u0275\u0275reference(14);
    const baselineUomError_r27 = \u0275\u0275reference(28);
    const valueError_r28 = \u0275\u0275reference(33);
    const remarkError_r29 = \u0275\u0275reference(40);
    const ctx_r13 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroupName", j_r15);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("#", \u0275\u0275pipeBind1(4, 10, "bl"), "", j_r15 + 1, "");
    \u0275\u0275advance(4);
    \u0275\u0275property("nzErrorTip", titleError_r26);
    \u0275\u0275advance();
    \u0275\u0275property("nzDropdownRender", customBaseline_r25);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r13.inputAssumptions);
    \u0275\u0275advance(14);
    \u0275\u0275property("nzErrorTip", baselineUomError_r27);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r13.gs.units);
    \u0275\u0275advance(5);
    \u0275\u0275property("nzErrorTip", valueError_r28);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(!((tmp_33_0 = ctx_r13.baseline.at(j_r15).get("title")) == null ? null : tmp_33_0.value == null ? null : tmp_33_0.value.id) ? 35 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("nzErrorTip", remarkError_r29);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r13.selectedPhaseArray);
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 68);
    \u0275\u0275pipe(1, "titlecase");
  }
  if (rf & 2) {
    const option_r30 = ctx.$implicit;
    \u0275\u0275property("nzValue", +option_r30.id)("nzLabel", \u0275\u0275pipeBind1(1, 2, option_r30.name));
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_ng_template_12_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " UoM is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_Conditional_100_ng_template_12_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r31 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r31 == null ? null : control_r31.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_ng_template_18_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Field is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_Conditional_100_ng_template_18_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r32 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r32 == null ? null : control_r32.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_ng_template_23_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Remark is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_ng_template_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_Conditional_100_ng_template_23_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r33 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r33 == null ? null : control_r33.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_Conditional_100_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 61)(2, "span", 57);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "uppercase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "td", 61);
    \u0275\u0275text(6, "Total Baseline");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td", 61)(8, "nz-form-control", 34)(9, "nz-select", 102);
    \u0275\u0275repeaterCreate(10, AddEditCategorySubComponentComponent_Conditional_100_For_11_Template, 2, 4, "nz-option", 68, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, AddEditCategorySubComponentComponent_Conditional_100_ng_template_12_Template, 1, 1, "ng-template", null, 18, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275element(14, "td", 61);
    \u0275\u0275elementStart(15, "td", 61)(16, "nz-form-control", 34);
    \u0275\u0275element(17, "input", 103);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, AddEditCategorySubComponentComponent_Conditional_100_ng_template_18_Template, 1, 1, "ng-template", null, 21, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td", 61)(21, "nz-form-control", 34);
    \u0275\u0275element(22, "input", 104);
    \u0275\u0275elementEnd();
    \u0275\u0275template(23, AddEditCategorySubComponentComponent_Conditional_100_ng_template_23_Template, 1, 1, "ng-template", null, 22, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, AddEditCategorySubComponentComponent_Conditional_100_ng_container_25_Template, 2, 0, "ng-container", 53);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const baselineUomError_r34 = \u0275\u0275reference(13);
    const totalBaselineError_r35 = \u0275\u0275reference(19);
    const totalBaselineRemarkError_r36 = \u0275\u0275reference(24);
    const ctx_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(4, 5, "BLT"), "");
    \u0275\u0275advance(5);
    \u0275\u0275property("nzErrorTip", baselineUomError_r34);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r13.gs.units);
    \u0275\u0275advance(6);
    \u0275\u0275property("nzErrorTip", totalBaselineError_r35);
    \u0275\u0275advance(5);
    \u0275\u0275property("nzErrorTip", totalBaselineRemarkError_r36);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r13.selectedPhaseArray);
  }
}
function AddEditCategorySubComponentComponent_ng_container_111_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_120_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Title is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_120_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_120_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r37 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r37 == null ? null : control_r37.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_127_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Value is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_127_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_127_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r38 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r38 == null ? null : control_r38.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_133_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Remark is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_133_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_133_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r39 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r39 == null ? null : control_r39.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_135_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_146_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_For_159_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 68);
    \u0275\u0275pipe(1, "titlecase");
  }
  if (rf & 2) {
    const option_r40 = ctx.$implicit;
    \u0275\u0275property("nzValue", +option_r40.id)("nzLabel", \u0275\u0275pipeBind1(1, 2, option_r40.name));
  }
}
function AddEditCategorySubComponentComponent_ng_template_160_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " UoM is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_160_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_160_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r41 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r41 == null ? null : control_r41.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_166_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Value is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_166_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_166_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r43 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r43 == null ? null : control_r43.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_171_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Formulae is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_171_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_171_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r44 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r44 == null ? null : control_r44.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_template_176_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Remark is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_176_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_176_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r45 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r45 == null ? null : control_r45.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_178_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275element(1, "td");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_Conditional_186_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 105);
    \u0275\u0275listener("click", function AddEditCategorySubComponentComponent_Conditional_186_Template_span_click_0_listener() {
      \u0275\u0275restoreView(_r46);
      const ctx_r13 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r13.phases.length < 1 ? ctx_r13.addPhase() : null);
    });
    \u0275\u0275elementEnd();
  }
}
function AddEditCategorySubComponentComponent_Conditional_188_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td")(1, "span", 57);
    \u0275\u0275text(2, "Year 1 (Y1)");
    \u0275\u0275elementEnd()();
  }
}
function AddEditCategorySubComponentComponent_Conditional_189_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td");
  }
}
function AddEditCategorySubComponentComponent_Conditional_190_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td")(1, "span", 57);
    \u0275\u0275text(2, "Year 2 (Y2)");
    \u0275\u0275elementEnd()();
  }
}
function AddEditCategorySubComponentComponent_Conditional_191_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td");
  }
}
function AddEditCategorySubComponentComponent_Conditional_192_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td")(1, "span", 57);
    \u0275\u0275text(2, "Year 3 (Y3)");
    \u0275\u0275elementEnd()();
  }
}
function AddEditCategorySubComponentComponent_Conditional_193_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td");
  }
}
function AddEditCategorySubComponentComponent_ng_container_194_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "td")(2, "span", 57);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const i_r47 = ctx.index;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2("Year ", i_r47 + 4, " (Y", i_r47 + 4, ")");
  }
}
function AddEditCategorySubComponentComponent_td_203_ng_template_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Field is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_td_203_ng_template_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Invalid value. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_td_203_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_td_203_ng_template_3_ng_container_0_Template, 2, 0, "ng-container", 85)(1, AddEditCategorySubComponentComponent_td_203_ng_template_3_ng_container_1_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r48 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r48 == null ? null : control_r48.hasError("required"));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", (control_r48 == null ? null : control_r48.hasError("max")) || (control_r48 == null ? null : control_r48.hasError("min")));
  }
}
function AddEditCategorySubComponentComponent_td_203_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td")(1, "nz-form-control", 34);
    \u0275\u0275element(2, "input", 106);
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, AddEditCategorySubComponentComponent_td_203_ng_template_3_Template, 2, 2, "ng-template", null, 23, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const j_r49 = ctx.index;
    const phaseError_r50 = \u0275\u0275reference(4);
    \u0275\u0275advance();
    \u0275\u0275property("nzErrorTip", phaseError_r50);
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", j_r49);
  }
}
function AddEditCategorySubComponentComponent_Conditional_204_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td");
  }
}
function AddEditCategorySubComponentComponent_Conditional_204_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td")(1, "td");
  }
}
function AddEditCategorySubComponentComponent_Conditional_204_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td")(1, "td")(2, "td");
  }
}
function AddEditCategorySubComponentComponent_Conditional_204_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_Conditional_204_Case_0_Template, 1, 0, "td")(1, AddEditCategorySubComponentComponent_Conditional_204_Case_1_Template, 2, 0)(2, AddEditCategorySubComponentComponent_Conditional_204_Case_2_Template, 3, 0);
  }
  if (rf & 2) {
    let tmp_18_0;
    const ctx_r13 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_18_0 = ctx_r13.selectedPhase) === 2 ? 0 : tmp_18_0 === 1 ? 1 : 2);
  }
}
function AddEditCategorySubComponentComponent_tr_206_ng_template_8_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Field is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_206_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_206_ng_template_8_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r52 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r52 == null ? null : control_r52.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_206_For_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 68);
    \u0275\u0275pipe(1, "titlecase");
  }
  if (rf & 2) {
    const option_r54 = ctx.$implicit;
    \u0275\u0275property("nzValue", +option_r54.id)("nzLabel", \u0275\u0275pipeBind1(1, 2, option_r54.name));
  }
}
function AddEditCategorySubComponentComponent_tr_206_ng_template_22_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " UoM is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_206_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_206_ng_template_22_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r55 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r55 == null ? null : control_r55.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_206_td_24_ng_template_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Field is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_tr_206_td_24_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_206_td_24_ng_template_3_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r56 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r56 == null ? null : control_r56.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_tr_206_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 109)(1, "nz-form-control", 34);
    \u0275\u0275element(2, "input", 110);
    \u0275\u0275template(3, AddEditCategorySubComponentComponent_tr_206_td_24_ng_template_3_Template, 1, 1, "ng-template", null, 26, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const valueIndex_r57 = ctx.index;
    const phaseValueError_r58 = \u0275\u0275reference(4);
    \u0275\u0275advance();
    \u0275\u0275property("nzErrorTip", phaseValueError_r58);
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", valueIndex_r57);
  }
}
function AddEditCategorySubComponentComponent_tr_206_Conditional_25_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td");
  }
}
function AddEditCategorySubComponentComponent_tr_206_Conditional_25_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td")(1, "td");
  }
}
function AddEditCategorySubComponentComponent_tr_206_Conditional_25_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td")(1, "td")(2, "td");
  }
}
function AddEditCategorySubComponentComponent_tr_206_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_tr_206_Conditional_25_Case_0_Template, 1, 0, "td")(1, AddEditCategorySubComponentComponent_tr_206_Conditional_25_Case_1_Template, 2, 0)(2, AddEditCategorySubComponentComponent_tr_206_Conditional_25_Case_2_Template, 3, 0);
  }
  if (rf & 2) {
    let tmp_23_0;
    const ctx_r13 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional((tmp_23_0 = ctx_r13.selectedPhase) === 2 ? 0 : tmp_23_0 === 1 ? 1 : 2);
  }
}
function AddEditCategorySubComponentComponent_tr_206_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr", 87)(1, "td")(2, "span", 73);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "td")(5, "div", 88)(6, "nz-form-control", 34);
    \u0275\u0275element(7, "input", 107);
    \u0275\u0275template(8, AddEditCategorySubComponentComponent_tr_206_ng_template_8_Template, 1, 1, "ng-template", null, 24, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 90);
    \u0275\u0275listener("click", function AddEditCategorySubComponentComponent_tr_206_Template_span_click_10_listener() {
      const phaseIndex_r53 = \u0275\u0275restoreView(_r51).index;
      const ctx_r13 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r13.onRemovePhase(phaseIndex_r53));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(11, "svg", 91);
    \u0275\u0275element(12, "path", 92)(13, "path", 93)(14, "path", 94)(15, "path", 95)(16, "path", 96);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(17, "td")(18, "nz-form-control", 34)(19, "nz-select", 97);
    \u0275\u0275repeaterCreate(20, AddEditCategorySubComponentComponent_tr_206_For_21_Template, 2, 4, "nz-option", 68, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(22, AddEditCategorySubComponentComponent_tr_206_ng_template_22_Template, 1, 1, "ng-template", null, 25, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
    \u0275\u0275template(24, AddEditCategorySubComponentComponent_tr_206_td_24_Template, 5, 2, "td", 108)(25, AddEditCategorySubComponentComponent_tr_206_Conditional_25_Template, 3, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const phaseIndex_r53 = ctx.index;
    const phaseTitleError_r59 = \u0275\u0275reference(9);
    const phaseUomError_r60 = \u0275\u0275reference(23);
    const ctx_r13 = \u0275\u0275nextContext();
    \u0275\u0275property("formGroupName", phaseIndex_r53);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("#PH", phaseIndex_r53 + 1, "");
    \u0275\u0275advance(3);
    \u0275\u0275property("nzErrorTip", phaseTitleError_r59);
    \u0275\u0275advance(12);
    \u0275\u0275property("nzErrorTip", phaseUomError_r60);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r13.gs.units);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r13.getValuesArray(phaseIndex_r53).controls);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r13.selectedPhase < 3 ? 25 : -1);
  }
}
function AddEditCategorySubComponentComponent_For_219_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 68);
    \u0275\u0275pipe(1, "titlecase");
  }
  if (rf & 2) {
    const option_r61 = ctx.$implicit;
    \u0275\u0275property("nzValue", +option_r61.id)("nzLabel", \u0275\u0275pipeBind1(1, 2, option_r61.name));
  }
}
function AddEditCategorySubComponentComponent_ng_template_220_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " UoM is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_template_220_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_template_220_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r62 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r62 == null ? null : control_r62.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_td_222_ng_template_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Field is required ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_td_222_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_td_222_ng_template_3_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r63 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r63 == null ? null : control_r63.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_td_222_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 111)(1, "nz-form-control", 34);
    \u0275\u0275element(2, "input", 112);
    \u0275\u0275template(3, AddEditCategorySubComponentComponent_td_222_ng_template_3_Template, 1, 1, "ng-template", null, 27, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const i_r64 = ctx.index;
    const annualBenefitValueError_r65 = \u0275\u0275reference(4);
    \u0275\u0275advance();
    \u0275\u0275property("nzErrorTip", annualBenefitValueError_r65);
    \u0275\u0275advance();
    \u0275\u0275property("formControlName", i_r64);
  }
}
function AddEditCategorySubComponentComponent_Conditional_223_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td", 78);
  }
}
function AddEditCategorySubComponentComponent_Conditional_223_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td", 78)(1, "td", 78);
  }
}
function AddEditCategorySubComponentComponent_Conditional_223_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "td", 78)(1, "td", 78)(2, "td", 78);
  }
}
function AddEditCategorySubComponentComponent_Conditional_223_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_Conditional_223_Case_0_Template, 1, 0, "td", 78)(1, AddEditCategorySubComponentComponent_Conditional_223_Case_1_Template, 2, 0)(2, AddEditCategorySubComponentComponent_Conditional_223_Case_2_Template, 3, 0);
  }
  if (rf & 2) {
    let tmp_18_0;
    const ctx_r13 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_18_0 = ctx_r13.selectedPhase) === 2 ? 0 : tmp_18_0 === 1 ? 1 : 2);
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Name is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_container_228_ng_template_9_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r67 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r67 == null ? null : control_r67.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_nz_option_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 38);
    \u0275\u0275pipe(1, "titlecase");
  }
  if (rf & 2) {
    const uom_r68 = ctx.$implicit;
    \u0275\u0275property("nzLabel", \u0275\u0275pipeBind1(1, 2, uom_r68.name))("nzValue", uom_r68.id);
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_18_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " UoM is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_container_228_ng_template_18_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r69 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r69 == null ? null : control_r69.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_26_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Value is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_container_228_ng_template_26_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r70 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r70 == null ? null : control_r70.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_nz_option_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 38);
  }
  if (rf & 2) {
    const industry_r71 = ctx.$implicit;
    \u0275\u0275property("nzLabel", industry_r71.name)("nzValue", industry_r71.industry_id);
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_35_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Industry is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_container_228_ng_template_35_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r72 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r72 == null ? null : control_r72.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_nz_option_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 38);
  }
  if (rf & 2) {
    const product_r73 = ctx.$implicit;
    \u0275\u0275property("nzLabel", product_r73.name)("nzValue", product_r73.product_id);
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_44_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Product is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_container_228_ng_template_44_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r74 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r74 == null ? null : control_r74.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_nz_option_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 38);
  }
  if (rf & 2) {
    const geography_r75 = ctx.$implicit;
    \u0275\u0275property("nzLabel", geography_r75.name)("nzValue", geography_r75.geography_id);
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_53_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Geography is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_ng_template_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddEditCategorySubComponentComponent_ng_container_228_ng_template_53_ng_container_0_Template, 2, 0, "ng-container", 85);
  }
  if (rf & 2) {
    const control_r76 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r76 == null ? null : control_r76.hasError("required"));
  }
}
function AddEditCategorySubComponentComponent_ng_container_228_Template(rf, ctx) {
  if (rf & 1) {
    const _r66 = \u0275\u0275getCurrentView();
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "form", 30);
    \u0275\u0275listener("ngSubmit", function AddEditCategorySubComponentComponent_ng_container_228_Template_form_ngSubmit_1_listener() {
      \u0275\u0275restoreView(_r66);
      const ctx_r13 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r13.onAddAssumption());
    });
    \u0275\u0275elementStart(2, "div", 31)(3, "div", 36)(4, "nz-form-label", 33);
    \u0275\u0275text(5, " Input Assumption Name ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "nz-form-item")(7, "nz-form-control", 34);
    \u0275\u0275element(8, "input", 113);
    \u0275\u0275template(9, AddEditCategorySubComponentComponent_ng_container_228_ng_template_9_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(11, "div", 36)(12, "nz-form-label", 33);
    \u0275\u0275text(13, " Uom ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "nz-form-item")(15, "nz-form-control", 34)(16, "nz-select", 114);
    \u0275\u0275template(17, AddEditCategorySubComponentComponent_ng_container_228_nz_option_17_Template, 2, 4, "nz-option", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275template(18, AddEditCategorySubComponentComponent_ng_container_228_ng_template_18_Template, 1, 1, "ng-template", null, 28, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 36)(21, "nz-form-label", 33);
    \u0275\u0275text(22, " Value ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "nz-form-item")(24, "nz-form-control", 34);
    \u0275\u0275element(25, "input", 116);
    \u0275\u0275template(26, AddEditCategorySubComponentComponent_ng_container_228_ng_template_26_Template, 1, 1, "ng-template", null, 9, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(28, "div", 36)(29, "nz-form-label", 33);
    \u0275\u0275text(30, " Industry ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "nz-form-item")(32, "nz-form-control", 34)(33, "nz-select", 117);
    \u0275\u0275template(34, AddEditCategorySubComponentComponent_ng_container_228_nz_option_34_Template, 1, 2, "nz-option", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275template(35, AddEditCategorySubComponentComponent_ng_container_228_ng_template_35_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(37, "div", 36)(38, "nz-form-label", 33);
    \u0275\u0275text(39, " Product ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "nz-form-item")(41, "nz-form-control", 34)(42, "nz-select", 118);
    \u0275\u0275template(43, AddEditCategorySubComponentComponent_ng_container_228_nz_option_43_Template, 1, 2, "nz-option", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275template(44, AddEditCategorySubComponentComponent_ng_container_228_ng_template_44_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(46, "div", 36)(47, "nz-form-label", 33);
    \u0275\u0275text(48, " Geography ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(49, "nz-form-item")(50, "nz-form-control", 34)(51, "nz-select", 119);
    \u0275\u0275template(52, AddEditCategorySubComponentComponent_ng_container_228_nz_option_52_Template, 1, 2, "nz-option", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275template(53, AddEditCategorySubComponentComponent_ng_container_228_ng_template_53_Template, 1, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(55, "div", 81)(56, "button", 120);
    \u0275\u0275listener("click", function AddEditCategorySubComponentComponent_ng_container_228_Template_button_click_56_listener() {
      \u0275\u0275restoreView(_r66);
      const ctx_r13 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r13.onModalClose());
    });
    \u0275\u0275text(57, " Cancel ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "button", 121);
    \u0275\u0275text(59, "Create");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const nameError_r77 = \u0275\u0275reference(10);
    const uomError_r78 = \u0275\u0275reference(19);
    const valueError_r79 = \u0275\u0275reference(27);
    const industryError_r80 = \u0275\u0275reference(36);
    const productError_r81 = \u0275\u0275reference(45);
    const geographyError_r82 = \u0275\u0275reference(54);
    const ctx_r13 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("formGroup", ctx_r13.assumptionForm);
    \u0275\u0275advance(6);
    \u0275\u0275property("nzErrorTip", nameError_r77);
    \u0275\u0275advance(8);
    \u0275\u0275property("nzErrorTip", uomError_r78);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r13.gs.units);
    \u0275\u0275advance(7);
    \u0275\u0275property("nzErrorTip", valueError_r79);
    \u0275\u0275advance(8);
    \u0275\u0275property("nzErrorTip", industryError_r80);
    \u0275\u0275advance();
    \u0275\u0275property("nzMaxTagCount", 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r13.gs.industryList);
    \u0275\u0275advance(7);
    \u0275\u0275property("nzErrorTip", productError_r81);
    \u0275\u0275advance();
    \u0275\u0275property("nzMaxTagCount", 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r13.gs.productList);
    \u0275\u0275advance(7);
    \u0275\u0275property("nzErrorTip", geographyError_r82);
    \u0275\u0275advance();
    \u0275\u0275property("nzMaxTagCount", 1);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r13.gs.geographyList);
  }
}
var AddEditCategorySubComponentComponent = class _AddEditCategorySubComponentComponent {
  http = inject(HttpService);
  fb = inject(FormBuilder);
  gs = inject(GlobalService);
  message = inject(NzMessageService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  globalRoutes = new RoutePaths();
  masterApiPaths = new MastersApiPaths();
  categoryName = "Operational Efficiency";
  categoryId;
  isEdit = false;
  subCategoryId;
  subCategoryName = "Rationalize Existing Systems";
  addSubComponentForm;
  heading1PointList = [];
  heading2PointList = [];
  selectedPhase = 3;
  selectedPhaseArray = [null, null, null];
  phaseOptions = [1, 2, 3, 4, 5, 6, 7];
  uomOptions = [
    { value: "1", label: "$" },
    { value: "2", label: "\u20B9" }
  ];
  inputAssumptions = [];
  isAddEditAssumptionModalVisible = false;
  assumptionForm;
  constructor(config) {
  }
  ngOnInit() {
    this.addSubComponentForm = this.createForm();
    this.route.params.subscribe((route) => {
      this.categoryId = +route["category-id"];
      this.isEdit = !!route["sub-category-id"];
      this.subCategoryId = +route["sub-category-id"];
      if (isNaN(+route["category-id"]) || route["sub-category-id"] && isNaN(+route["sub-category-id"])) {
        this.router.navigate([
          "/",
          this.globalRoutes.masters,
          valueDriverCategoryRoute
        ]);
        return;
      }
      this.gs.breadcrumbs = [
        {
          title: "Value Driver Category",
          routerLink: "/masters/value-driver-category"
        },
        {
          title: this.categoryName,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/view/${this.categoryId}`
        }
      ];
      if (this.isEdit) {
        this.gs.breadcrumbs.push({
          title: this.subCategoryName,
          routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/${this.categoryId}/view/${this.subCategoryId}`
        }, {
          title: "Edit"
        });
        this.getCategoryComponentDetails();
      } else {
        this.gs.breadcrumbs.push({
          title: "Add Value Driver Component"
        });
        this.onAddBaselineField();
      }
      this.onChangePhase(7);
      this.gs.g_options = [];
    });
    this.getValueDriverCategoryDetails();
    this.getLists();
    this.searchChange$.pipe(debounceTime(500), switchMap((name) => this.onSearchInputAssumption(name))).subscribe({
      next: (res) => {
        this.inputAssumptions = res?.data;
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong");
      }
    });
  }
  valueDriverDetails;
  getValueDriverCategoryDetails() {
    this.http.getApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/`).subscribe({
      next: (res) => {
        this.valueDriverDetails = res?.data;
        this.gs.breadcrumbs[1].title = res?.data?.name;
        if (!this.isEdit) {
          this.addSubComponentForm?.get("product")?.patchValue(res?.data?.category_product_id);
        }
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  getLists() {
    this.gs.getProductList();
    this.gs.getIndustryList();
    this.gs.getGeographyList();
    this.gs.getUnits();
  }
  valueDriverComponentDetails;
  getCategoryComponentDetails() {
    this.http.getApi(`${this.masterApiPaths.valueDriverCategoryComponent}/${this.subCategoryId}/`).subscribe({
      next: (res) => {
        this.valueDriverComponentDetails = res?.data;
        this.patchForm(res?.data);
        this.gs.breadcrumbs[1].title = res?.data?.name;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  // Form Setup
  createForm() {
    return this.fb.group({
      componentId: new FormControl(void 0, []),
      name: new FormControl(void 0, [
        Validators.required
      ]),
      industry: new FormControl(void 0, [
        Validators.required
      ]),
      product: new FormControl(void 0, [
        Validators.required
      ]),
      geography: new FormControl(void 0, [
        Validators.required
      ]),
      challengeHeading: new FormControl(void 0, [
        Validators.required
      ]),
      challengeDetails: new FormControl(void 0, [
        Validators.required
      ]),
      solutionHeading: new FormControl(void 0, [
        Validators.required
      ]),
      solutionDetails: new FormControl(void 0, [
        Validators.required
      ]),
      baseline: this.fb.array([]),
      totalBaselineId: new FormControl(void 0, []),
      totalBaselineUom: new FormControl(void 0, [
        Validators.required
      ]),
      totalBaselineFormula: new FormControl(void 0, [
        Validators.required
      ]),
      totalBaselineRemark: new FormControl(void 0, []),
      improvementId: new FormControl(void 0, []),
      improvementTitle: new FormControl(void 0, [
        Validators.required
      ]),
      improvementValue: new FormControl(void 0, [
        Validators.required
      ]),
      improvementRemark: new FormControl(void 0, []),
      benefitId: new FormControl(void 0, []),
      benefitUom: new FormControl(void 0, [
        Validators.required
      ]),
      benefitValue: new FormControl(void 0, []),
      benefitFormulae: new FormControl(void 0, []),
      benefitRemark: new FormControl(void 0, []),
      phase: new FormControl(void 0, [
        Validators.required
      ]),
      phaseConfigurationId: new FormControl(void 0, []),
      phaseConfigurationSubId: new FormControl(void 0, []),
      phaseConfiguration: this.fb.array([]),
      phases: this.fb.array([]),
      annualBenefitId: new FormControl(void 0, []),
      annualBenefitSubId: new FormControl(void 0, []),
      annualBenefitUom: new FormControl({ value: void 0, disabled: true }, [Validators.required]),
      annualBenefitValue: new FormControl({ value: void 0, disabled: true }, [Validators.required]),
      annualBenefits: this.fb.array([])
    });
  }
  // Form Getters
  get baseline() {
    return this.addSubComponentForm.get("baseline");
  }
  get phaseConfiguration() {
    return this.addSubComponentForm.get("phaseConfiguration");
  }
  get phases() {
    return this.addSubComponentForm.get("phases");
  }
  get annualBenefits() {
    return this.addSubComponentForm.get("annualBenefits");
  }
  getValuesArray(phaseIndex) {
    const phaseGroup = this.phases.at(phaseIndex);
    return phaseGroup.get("values");
  }
  // Patch Form
  patchForm(data) {
    this.addSubComponentForm.patchValue({
      componentId: data?.vdcmc_id,
      name: data?.name,
      challengeHeading: data?.challenges_label,
      challengeDetails: data?.challenges,
      solutionHeading: data?.solution_benefit_label,
      solutionDetails: data?.solution_benefit,
      product: data?.product[0]?.product_id
    });
    const industryList = this.valueDriverComponentDetails?.industry?.map((industry) => industry?.industry_id);
    this.addSubComponentForm?.patchValue({
      industry: industryList
    });
    const geographyList = this.valueDriverComponentDetails?.geography?.map((geography) => geography?.geography_id);
    this.addSubComponentForm?.patchValue({
      geography: geographyList
    });
    let baselines = data?.vdcmc_subcomponents?.filter((item) => item.section_heading === "baseline" && item.temporary_id !== "BLT");
    baselines = this.sortByName(baselines);
    baselines.map((baseline) => {
      const inputAssumption = {
        id: baseline?.input_assumption_details?.id,
        name: baseline?.input_assumption_details?.name,
        value: baseline?.input_assumption_details?.value,
        uom: baseline?.input_assumption_details?.uom
      };
      this.inputAssumptions.push(inputAssumption);
      return {
        id: baseline?.id,
        title: inputAssumption,
        uom: baseline?.uom?.id,
        value: baseline?.value,
        formulae: null,
        remark: baseline?.remarks
      };
    }).forEach((baseline) => {
      this.onAddBaselineField(baseline);
    });
    const totalBaseline = data?.vdcmc_subcomponents?.find((item) => item.section_heading === "baseline" && item.temporary_id === "BLT");
    this.addSubComponentForm.patchValue({
      totalBaselineId: totalBaseline?.id,
      totalBaselineUom: totalBaseline?.uom?.id,
      totalBaselineFormula: totalBaseline?.formulae,
      totalBaselineRemark: totalBaseline?.remarks
    });
    const benefit = data?.vdcmc_subcomponents?.filter((item) => item.section_heading === "benefit")[0] ?? {};
    this.addSubComponentForm.patchValue({
      benefitId: benefit?.id,
      benefitUom: benefit?.uom?.id,
      benefitValue: benefit?.value,
      benefitFormulae: benefit?.formulae,
      benefitRemark: benefit?.remarks
    });
    const improvement = data?.vdcmc_subcomponents?.filter((item) => item.section_heading === "improvement")[0] ?? {};
    this.addSubComponentForm.patchValue({
      improvementId: improvement?.id,
      improvementTitle: improvement?.name,
      improvementValue: +improvement?.value?.toString()?.replace("%", ""),
      improvementRemark: improvement?.remarks
    });
    this.addSubComponentForm.get("phase")?.patchValue(7);
    const phaseConfiguration = data?.vdcmc_subcomponents?.find((item) => item.section_heading === "phasing" && item.temporary_id === "PC");
    this.addSubComponentForm.patchValue({
      phaseConfigurationId: phaseConfiguration?.id,
      phaseConfigurationSubId: phaseConfiguration?.phasing_details[0]?.id,
      phaseConfiguration: phaseConfiguration?.phasing_details[0]?.phasing_config?.map((value) => value ? value?.toString().replace("%", "") : void 0)
    });
    const phases = data?.vdcmc_subcomponents?.filter((item) => item.section_heading === "phasing" && item.temporary_id !== "PC" && item.temporary_id !== "PAB");
    phases.forEach((phase) => {
      const values = phase?.phasing_details[0]?.formulae;
      this.addPhase(phase?.name, values, phase?.uom?.id, phase?.id, phase?.phasing_details[0]?.id);
    });
    const annualBenefit = data?.vdcmc_subcomponents?.find((item) => item.section_heading === "phasing" && item.temporary_id === "PAB");
    this.addSubComponentForm.patchValue({
      annualBenefitId: annualBenefit?.id,
      annualBenefitSubId: annualBenefit?.phasing_details[0]?.id,
      annualBenefitUom: annualBenefit?.uom?.id,
      annualBenefits: annualBenefit?.phasing_details[0]?.formulae
    });
  }
  sortByName(objects) {
    return objects.sort((a, b) => {
      const nameA = a.temporary_id.toLowerCase();
      const nameB = b.temporary_id.toLowerCase();
      if (nameA < nameB)
        return -1;
      if (nameA > nameB)
        return 1;
      return 0;
    });
  }
  // On Add Baseline point
  onAddBaselineField(data) {
    const control = this.fb.group({
      id: [data?.id ?? void 0, []],
      title: [data?.title ?? void 0, [Validators.required]],
      uom: [data?.uom ?? void 0, [Validators.required]],
      value: [data?.value ?? void 0, []],
      formulae: [data?.formulae ?? void 0, []],
      remark: [data?.remark ?? void 0, []]
    });
    this.baseline.push(control);
  }
  // On Remove Baseline point
  onRemoveField(type, index) {
    if (type === "baseline")
      this.baseline.removeAt(index);
  }
  // Create a phase (a FormGroup with 'title' and 'values')
  createPhase(title = "", values = [], uom, id, subId) {
    return this.fb.group({
      id: [id, []],
      title: [title, [Validators.required]],
      uom: [uom, [Validators.required]],
      values: this.fb.array(values.map((value) => this.fb.control(value, [Validators.required]))),
      subId: [subId, []]
    });
  }
  // Add a new phase
  addPhase(title = "", values = [], uom, id, subId) {
    if (this.phases.length >= 1) {
      this.message.error("Cannot add more phases!");
      return;
    }
    if (values.length == 0) {
      const val = [];
      for (let i = 0; i < this.selectedPhase; i++) {
        val.push(void 0);
      }
      this.phases.push(this.createPhase(title, val, uom, id, subId));
    } else {
      this.phases.push(this.createPhase(title, values, uom, id, subId));
    }
  }
  // Remove a phase
  onRemovePhase(index) {
    this.phases.removeAt(index);
  }
  onChangePhase(phase) {
    this.selectedPhase = phase;
    this.addSubComponentForm.get("phase")?.patchValue(phase);
    this.selectedPhaseArray = [];
    const phaseConfigurationValues = this.phaseConfiguration.value;
    const phasesValue = this.phases.value;
    const annualBenefitValues = this.annualBenefits.value;
    this.phaseConfiguration.clear();
    this.phases.clear();
    this.annualBenefits.clear();
    for (let i = 0; i < phase; i++) {
      if (i > 2) {
        this.selectedPhaseArray.push(i);
      }
      this.phaseConfiguration.push(new FormControl(phaseConfigurationValues[i] ?? void 0, [
        Validators.required
      ]));
      this.annualBenefits.push(new FormControl(annualBenefitValues[i] ?? void 0, [
        Validators.required
      ]));
    }
    phasesValue.forEach((phaseEntry) => {
      const arr = [];
      for (let i = 0; i < phase; i++) {
        arr.push(phaseEntry.values[i] ?? null);
      }
      this.addPhase(phaseEntry.title, arr);
    });
  }
  onSubmitForm() {
    if (this.addSubComponentForm.invalid) {
      console.log(this.addSubComponentForm.controls);
      this.gs.markAllFieldsAsDirtyAndTouched(this.addSubComponentForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const formData = this.addSubComponentForm.value;
    const data = {
      value_driver_category_master_id: this.valueDriverDetails?.value_driver_category_master_id,
      name: formData.name,
      challenges_label: formData.challengeHeading,
      challenges: formData.challengeDetails,
      solution_benefit_label: formData.solutionHeading,
      solution_benefit: formData.solutionDetails,
      product_id: formData.product,
      industry: formData.industry,
      geography: formData.geography,
      vdcmc_subcomponents: []
    };
    const baselineSubComponents = formData?.baseline?.map((baseline, index) => {
      const baselineEntry = {
        section_heading: "baseline",
        temporary_id: "BL" + (index + 1),
        input_assumption: baseline?.title?.id,
        formulae: baseline?.formulae?.length > 0 ? baseline?.formulae : null,
        remarks: baseline?.remark?.length > 0 ? baseline?.remark : null,
        value: baseline?.value,
        uom: baseline?.uom
      };
      if (this.isEdit) {
        baselineEntry.id = baseline?.id;
      }
      return baselineEntry;
    });
    data?.vdcmc_subcomponents?.push(...baselineSubComponents);
    const totalBaseline = {
      section_heading: "baseline",
      temporary_id: "BLT",
      name: "Total Baseline Value",
      uom: formData?.totalBaselineUom,
      formulae: formData?.totalBaselineFormula,
      remarks: formData?.totalBaselineRemark,
      input_assumption: null
    };
    if (this.isEdit) {
      totalBaseline.id = formData?.totalBaselineId;
    }
    data?.vdcmc_subcomponents?.push(totalBaseline);
    const improvement = {
      section_heading: "improvement",
      temporary_id: "IM",
      name: formData?.improvementTitle,
      uom: this.gs.units?.find((unit) => unit?.name?.toLowerCase() === "%")?.id,
      value: `${formData?.improvementValue}`,
      remarks: formData?.improvementRemark,
      input_assumption: null
    };
    improvement.id = formData?.improvementId;
    data?.vdcmc_subcomponents?.push(improvement);
    const benefit = {
      section_heading: "benefit",
      temporary_id: "AB",
      name: "Annual Benefit",
      uom: formData?.benefitUom,
      value: formData?.benefitValue,
      formulae: formData?.benefitFormulae,
      remarks: formData?.benefitRemark,
      input_assumption: null
    };
    if (this.isEdit) {
      benefit.id = formData?.benefitId;
    }
    data?.vdcmc_subcomponents?.push(benefit);
    const phasingConfig = {
      section_heading: "phasing",
      temporary_id: "PC",
      name: "Phasing Configuration",
      phasing: this.selectedPhase > 0,
      phasing_details: [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: "Years",
          phasing_config: formData?.phaseConfiguration?.map((value) => value?.toString() + "%")
        }
      ]
    };
    if (this.isEdit) {
      phasingConfig.id = formData?.phaseConfigurationId;
      phasingConfig.phasing_details[0].vdcm_phasing = formData?.phaseConfigurationId;
      phasingConfig.phasing_details[0].id = formData?.phaseConfigurationSubId;
    }
    data?.vdcmc_subcomponents?.push(phasingConfig);
    const annualBenefit = {
      section_heading: "phasing",
      temporary_id: "PAB",
      name: "Annual Benefit",
      uom: formData?.benefitUom,
      phasing: this.selectedPhase > 0,
      phasing_details: [
        {
          financial_horizon_value: this.selectedPhase,
          financial_horizon_unit: "Years",
          formulae: formData?.annualBenefits
        }
      ]
    };
    if (this.isEdit) {
      annualBenefit.id = formData?.annualBenefitId;
      annualBenefit.phasing_details[0].id = formData?.annualBenefitSubId;
      annualBenefit.phasing_details[0].vdcm_phasing = formData?.annualBenefitId;
    }
    data?.vdcmc_subcomponents?.push(annualBenefit);
    const phasingSubComponents = formData?.phases?.map((phase, index) => {
      const phaseEntry = {
        section_heading: "phasing",
        temporary_id: "PH" + (index + 1),
        name: phase?.title,
        uom: phase?.uom,
        phasing: this.selectedPhase > 0,
        phasing_details: [
          {
            financial_horizon_value: this.selectedPhase,
            financial_horizon_unit: "Years",
            formulae: phase?.values
          }
        ]
      };
      if (this.isEdit) {
        phaseEntry.id = phase?.id;
        phaseEntry.phasing_details[0].id = phase?.subId;
        phaseEntry.phasing_details[0].vdcm_phasing = phase?.id;
      }
      return phaseEntry;
    });
    data?.vdcmc_subcomponents?.push(...phasingSubComponents);
    console.log("data", data);
    if (this.isEdit) {
      data.vdcmc_id = formData?.componentId;
      this.http.putApi(`${this.masterApiPaths.valueDriverCategoryComponent}/${this.subCategoryId}/update/`, data).subscribe({
        next: (res) => {
          this.message.success(`Successfully edited category component.`);
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            valueDriverCategoryRoute,
            "view",
            this.categoryId
          ]);
        },
        error: (err) => {
          console.log(err);
          this.message.error(err?.error?.message ?? "Something went wrong.");
        }
      });
    } else {
      this.http.postApi(`${this.masterApiPaths.valueDriverCategoryComponent}/`, data).subscribe({
        next: (res) => {
          this.message.success(`Successfully ${this.isEdit ? "edited" : "created"} category component.`);
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            valueDriverCategoryRoute,
            "view",
            this.categoryId
          ]);
        },
        error: (err) => {
          console.log(err);
          this.message.error(err?.error?.message ?? "Something went wrong.");
        }
      });
    }
  }
  searchChange$ = new BehaviorSubject("");
  onSearchInputAssumption(text) {
    const data = {};
    data["product"] = this.addSubComponentForm?.get("product")?.value;
    this.addSubComponentForm?.get("industry")?.value ? data["industry[]"] = this.addSubComponentForm?.get("industry")?.value : null;
    this.addSubComponentForm?.get("geography")?.value ? data["geography[]"] = this.addSubComponentForm?.get("geography")?.value : null;
    data["name"] = text;
    return this.http.getApi(`${this.masterApiPaths.search_input_assumptions}`, data);
  }
  onSearch(value) {
    this.searchChange$.next(value);
  }
  onClickAddAssumption() {
    this.assumptionForm = this.createAssumptionForm();
    this.isAddEditAssumptionModalVisible = true;
  }
  createAssumptionForm(data) {
    return this.fb.group({
      name: [void 0, [Validators.required]],
      value: [void 0, [Validators.required]],
      uom: [void 0, [Validators.required]],
      industry: [void 0, [Validators.required]],
      geography: [void 0, [Validators.required]],
      product: [void 0, [Validators.required]]
    });
  }
  onAddAssumption() {
    if (this.assumptionForm.invalid) {
      this.gs.markAllFieldsAsDirtyAndTouched(this.assumptionForm);
      this.message.error("Marked fields are mandatory");
      return;
    }
    const data = this.assumptionForm.value;
    this.http.postApi(`${this.masterApiPaths.get_input_assumptions}`, data).subscribe({
      next: (res) => {
        this.message.success("Input Assumption created successfully");
        this.isAddEditAssumptionModalVisible = false;
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong");
      }
    });
  }
  onModalClose() {
    this.isAddEditAssumptionModalVisible = false;
  }
  static \u0275fac = function AddEditCategorySubComponentComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddEditCategorySubComponentComponent)(\u0275\u0275directiveInject(QUILL_CONFIG_TOKEN));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddEditCategorySubComponentComponent, selectors: [["app-add-edit-category-sub-component"]], decls: 229, vars: 58, consts: [["nameError", ""], ["productError", ""], ["industryError", ""], ["geographyError", ""], ["challengeHeadingError", ""], ["headingDetailsError", ""], ["solutionHeadingError", ""], ["solutionDetailsError", ""], ["titleError", ""], ["valueError", ""], ["improvementRemarkError", ""], ["benefitUomError", ""], ["benefitInput", ""], ["benefitValueError", ""], ["benefitFormulaeError", ""], ["benefitRemarkError", ""], ["annualBenefitUomError", ""], ["customBaseline", ""], ["baselineUomError", ""], ["remarkError", ""], ["baselineFormulaInput", ""], ["totalBaselineError", ""], ["totalBaselineRemarkError", ""], ["phaseError", ""], ["phaseTitleError", ""], ["phaseUomError", ""], ["phaseValueError", ""], ["annualBenefitValueError", ""], ["uomError", ""], ["nzHoverable", "", "nzBorderless", ""], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-6", "col-xl-4"], ["nzNoColon", ""], [3, "nzErrorTip"], ["nz-input", "", "type", "text", "placeholder", "Enter Value Driver Component", "formControlName", "name", 1, "form-input"], [1, "col-12"], ["nzPlaceHolder", "Select Product", "formControlName", "product", "nzAllowClear", "", "nzShowSearch", "", "nzShowArrow", "", "nzDisabled", "", 1, "form-select", 3, "ngModelChange"], [3, "nzLabel", "nzValue"], ["nzPlaceHolder", "Select Industry", "nzMode", "multiple", "formControlName", "industry", "nzAllowClear", "", "nzShowSearch", "", "nzShowArrow", "", 1, "form-select", 3, "ngModelChange", "nzMaxTagCount"], ["nzPlaceHolder", "Select Geography", "nzMode", "multiple", "formControlName", "geography", "nzAllowClear", "", "nzShowSearch", "", "nzShowArrow", "", 1, "form-select", 3, "ngModelChange", "nzMaxTagCount"], [1, "col-12", "mb-3"], [1, ""], ["nz-input", "", "type", "text", "placeholder", "Enter challenge heading", "formControlName", "challengeHeading", 1, "form-input"], [1, "col-xl-7", "mb-3"], ["format", "object", "formControlName", "challengeDetails", "placeholder", "Enter challenges", 1, "w-100"], ["nz-input", "", "type", "text", "placeholder", "Enter solution heading", "formControlName", "solutionHeading", 1, "form-input"], ["format", "object", "placeholder", "Enter solution", 1, "w-100", 3, "formControlName"], [1, "view-sub-table", "view-table", 3, "nzData", "nzShowPagination", "nzScroll"], ["nzWidth", "96px"], ["nzWidth", "360px"], ["nzWidth", "160px", 1, "text-center"], ["nzWidth", "180px", 1, "text-center"], [4, "ngFor", "ngForOf"], ["formArrayName", "baseline"], [1, "colored-tr"], [1, "d-flex", "justify-content-between", "align-items-center"], [1, "font-16", "font-600", "text-primary"], ["nz-icon", "", "nzType", "plus-circle", "nzTheme", "fill", 1, "text-primary", "font-20", 3, "click"], [3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "border-top-tbody"], [1, "pb-5"], [1, "d-flex", "flex-grow-1", "pb-5"], ["nz-input", "", "type", "text", "formControlName", "improvementTitle", "placeholder", "Enter Improvement Value", 1, "font-14"], ["nz-input", "", "type", "number", "placeholder", "Enter Value", "formControlName", "improvementValue", 1, "font-14"], ["nz-input", "", "type", "text", "placeholder", "Enter remark", "formControlName", "improvementRemark", 1, "font-14"], [1, "font-12"], ["nzPlaceHolder", "Select", "nzShowArrow", "", "formControlName", "benefitUom", 3, "ngModelChange"], [3, "nzValue", "nzLabel"], ["nz-input", "", "type", "text", "placeholder", "Enter Value", "formControlName", "benefitValue", 1, "font-14", 3, "ngModelChange"], ["nz-input", "", "type", "text", "placeholder", "Enter Formula", "formControlName", "benefitFormulae", 1, "font-14"], ["nz-input", "", "type", "text", "placeholder", "Enter remark", "formControlName", "benefitRemark", 1, "font-14"], [1, "d-flex", "align-items-center", "justify-content-between"], [1, "font-16", "font-600", "text-primary", "mr-2"], ["nz-icon", "", "nzType", "plus-circle", "nzTheme", "fill", 1, "text-primary", "font-20", "ml-2"], ["formArrayName", "phaseConfiguration"], ["formArrayName", "phases"], [1, "last-tr"], [1, "pb-4"], ["nzPlaceHolder", "Select", "nzShowArrow", "", "nzDisabled", "", "formControlName", "annualBenefitUom"], ["class", "pb-4", "formArrayName", "annualBenefits", 4, "ngFor", "ngForOf"], [1, "d-flex", "justify-content-end", "mt-4"], ["nz-button", "", "nzType", "primary", 1, "form-primary-btn"], ["nzTitle", "Add Input Assumption", 3, "nzVisibleChange", "nzOnCancel", "nzVisible", "nzMaskClosable", "nzFooter", "nzWidth"], [4, "nzModalContent"], [4, "ngIf"], ["nzWidth", "180px"], [3, "formGroupName"], [1, "d-flex"], ["nzAllowClear", "", "nzShowSearch", "", "nzPlaceHolder", "Select Assumption", "formControlName", "title", "nzServerSearch", "", 3, "nzOnSearch", "ngModelChange", "nzDropdownRender"], ["nz-icon", "", 1, "font-20", "ml-2", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M4.00586 7.00317H20.0059", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M10.0039 10.9967V16.9967", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M13.9961 10.9967V16.9967", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M4.99512 7.00317L5.99512 19.0032C5.99512 19.5336 6.20583 20.0423 6.5809 20.4174C6.95598 20.7925 7.46468 21.0032 7.99512 21.0032H15.9951C16.5256 21.0032 17.0343 20.7925 17.4093 20.4174C17.7844 20.0423 17.9951 19.5336 17.9951 19.0032L18.9951 7.00317", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M9.00098 7V4C9.00098 3.73478 9.10633 3.48043 9.29387 3.29289C9.48141 3.10536 9.73576 3 10.001 3H14.001C14.2662 3 14.5205 3.10536 14.7081 3.29289C14.8956 3.48043 15.001 3.73478 15.001 4V7", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["nzPlaceHolder", "Select", "formControlName", "uom", "nzShowArrow", ""], ["nz-input", "", "type", "text", "formControlName", "value", "placeholder", "Enter Value", 1, "font-14"], ["nz-input", "", "type", "text", "formControlName", "remark", "placeholder", "Enter remark", 1, "font-14"], ["nz-button", "", "nzType", "link", 3, "click"], ["nz-input", "", "type", "text", "formControlName", "formulae", "placeholder", "Enter Formula", 1, "font-14"], ["nzPlaceHolder", "Select", "formControlName", "totalBaselineUom", "nzShowArrow", ""], ["nz-input", "", "type", "text", "formControlName", "totalBaselineFormula", "placeholder", "Enter Formula", 1, "font-14"], ["nz-input", "", "type", "text", "formControlName", "totalBaselineRemark", "placeholder", "Enter remarks", 1, "font-14"], ["nz-icon", "", "nzType", "plus-circle", "nzTheme", "fill", 1, "text-primary", "font-20", "ml-2", 3, "click"], ["nz-input", "", "type", "number", "placeholder", "Enter %", 1, "font-14", 3, "formControlName"], ["nz-input", "", "type", "text", "formControlName", "title", "placeholder", "Enter phasing subcomponent", 1, "flex-grow-1", "font-14"], ["formArrayName", "values", 4, "ngFor", "ngForOf"], ["formArrayName", "values"], ["nz-input", "", "type", "text", "placeholder", "Formula", 1, "font-14", 3, "formControlName"], ["formArrayName", "annualBenefits", 1, "pb-4"], ["nz-input", "", "type", "text", "placeholder", "Formula", 1, "table-input", "w-100", "font-14", "font-400", 3, "formControlName"], ["nz-input", "", "type", "text", "placeholder", "Enter assumption", "formControlName", "name", 1, "form-input"], ["nzPlaceHolder", "Select UoM", "formControlName", "uom", "nzShowArrow", "", 1, "form-select"], [3, "nzLabel", "nzValue", 4, "ngFor", "ngForOf"], ["nz-input", "", "type", "number", "placeholder", "Enter value", "formControlName", "value", 1, "form-input"], ["nzMode", "multiple", "nzPlaceHolder", "Select Industry", "formControlName", "industry", "nzShowArrow", "", "nzShowSearch", "", 1, "form-select", 3, "nzMaxTagCount"], ["nzMode", "multiple", "nzPlaceHolder", "Select Product", "formControlName", "product", "nzShowArrow", "", "nzShowSearch", "", 1, "form-select", 3, "nzMaxTagCount"], ["nzMode", "multiple", "nzPlaceHolder", "Select Geography", "formControlName", "geography", "nzShowArrow", "", "nzShowSearch", "", 1, "form-select", 3, "nzMaxTagCount"], ["nz-button", "", "nzType", "default", "type", "button", 1, "secondary-btn", "px-4", "mr-2", 3, "click"], ["nz-button", "", "nzType", "primary", 1, "px-4"]], template: function AddEditCategorySubComponentComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 29)(1, "form", 30);
      \u0275\u0275listener("ngSubmit", function AddEditCategorySubComponentComponent_Template_form_ngSubmit_1_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmitForm());
      });
      \u0275\u0275elementStart(2, "div", 31)(3, "div", 32)(4, "nz-form-label", 33);
      \u0275\u0275text(5, " Value Driver Component ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "nz-form-item")(7, "nz-form-control", 34);
      \u0275\u0275element(8, "input", 35);
      \u0275\u0275elementEnd();
      \u0275\u0275template(9, AddEditCategorySubComponentComponent_ng_template_9_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(11, "div", 36);
      \u0275\u0275elementStart(12, "div", 32)(13, "nz-form-label", 33);
      \u0275\u0275text(14, " Product ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "nz-form-item")(16, "nz-form-control", 34)(17, "nz-select", 37);
      \u0275\u0275listener("ngModelChange", function AddEditCategorySubComponentComponent_Template_nz_select_ngModelChange_17_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSearch(""));
      });
      \u0275\u0275repeaterCreate(18, AddEditCategorySubComponentComponent_For_19_Template, 1, 2, "nz-option", 38, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(20, AddEditCategorySubComponentComponent_ng_template_20_Template, 1, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "div", 32)(23, "nz-form-label", 33);
      \u0275\u0275text(24, " Industry ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "nz-form-item")(26, "nz-form-control", 34)(27, "nz-select", 39);
      \u0275\u0275listener("ngModelChange", function AddEditCategorySubComponentComponent_Template_nz_select_ngModelChange_27_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSearch(""));
      });
      \u0275\u0275repeaterCreate(28, AddEditCategorySubComponentComponent_For_29_Template, 1, 2, "nz-option", 38, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(30, AddEditCategorySubComponentComponent_ng_template_30_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 32)(33, "nz-form-label", 33);
      \u0275\u0275text(34, " Geography ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "nz-form-item")(36, "nz-form-control", 34)(37, "nz-select", 40);
      \u0275\u0275listener("ngModelChange", function AddEditCategorySubComponentComponent_Template_nz_select_ngModelChange_37_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSearch(""));
      });
      \u0275\u0275repeaterCreate(38, AddEditCategorySubComponentComponent_For_39_Template, 1, 2, "nz-option", 38, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(40, AddEditCategorySubComponentComponent_ng_template_40_Template, 1, 1, "ng-template", null, 3, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(42, "div", 41);
      \u0275\u0275elementStart(43, "div", 32)(44, "nz-form-item", 42)(45, "nz-form-control", 34);
      \u0275\u0275element(46, "input", 43);
      \u0275\u0275elementEnd();
      \u0275\u0275template(47, AddEditCategorySubComponentComponent_ng_template_47_Template, 1, 1, "ng-template", null, 4, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(49, "div", 36);
      \u0275\u0275elementStart(50, "div", 44)(51, "nz-form-item")(52, "nz-form-control", 34);
      \u0275\u0275element(53, "quill-editor", 45);
      \u0275\u0275elementEnd();
      \u0275\u0275template(54, AddEditCategorySubComponentComponent_ng_template_54_Template, 1, 1, "ng-template", null, 5, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(56, "div", 36);
      \u0275\u0275elementStart(57, "div", 32)(58, "nz-form-item", 42)(59, "nz-form-control", 34);
      \u0275\u0275element(60, "input", 46);
      \u0275\u0275elementEnd();
      \u0275\u0275template(61, AddEditCategorySubComponentComponent_ng_template_61_Template, 1, 1, "ng-template", null, 6, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(63, "div", 36);
      \u0275\u0275elementStart(64, "div", 44)(65, "nz-form-item")(66, "nz-form-control", 34);
      \u0275\u0275element(67, "quill-editor", 47);
      \u0275\u0275elementEnd();
      \u0275\u0275template(68, AddEditCategorySubComponentComponent_ng_template_68_Template, 1, 1, "ng-template", null, 7, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(70, "nz-table", 48)(71, "thead")(72, "tr")(73, "th", 49);
      \u0275\u0275text(74, "ID");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "th", 50);
      \u0275\u0275text(76, "Metrics");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(77, "th", 51);
      \u0275\u0275text(78, "UoM");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(79, "th", 52);
      \u0275\u0275text(80, "Value");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(81, "th", 52);
      \u0275\u0275text(82, "Formulae");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(83, "th", 52);
      \u0275\u0275text(84, "Remarks");
      \u0275\u0275elementEnd();
      \u0275\u0275template(85, AddEditCategorySubComponentComponent_ng_container_85_Template, 2, 0, "ng-container", 53);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(86, "tbody", 54)(87, "tr", 55);
      \u0275\u0275element(88, "td");
      \u0275\u0275elementStart(89, "td", 56)(90, "span", 57);
      \u0275\u0275text(91);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "span", 58);
      \u0275\u0275listener("click", function AddEditCategorySubComponentComponent_Template_span_click_92_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onAddBaselineField());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275element(93, "td")(94, "td")(95, "td")(96, "td");
      \u0275\u0275template(97, AddEditCategorySubComponentComponent_ng_container_97_Template, 2, 0, "ng-container", 53);
      \u0275\u0275elementEnd();
      \u0275\u0275template(98, AddEditCategorySubComponentComponent_tr_98_Template, 42, 12, "tr", 59);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(99, "tbody", 60);
      \u0275\u0275template(100, AddEditCategorySubComponentComponent_Conditional_100_Template, 26, 7, "tr");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(101, "tbody")(102, "tr", 55);
      \u0275\u0275element(103, "td");
      \u0275\u0275elementStart(104, "td", 56)(105, "span", 57);
      \u0275\u0275text(106);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(107, "td")(108, "td")(109, "td")(110, "td");
      \u0275\u0275template(111, AddEditCategorySubComponentComponent_ng_container_111_Template, 2, 0, "ng-container", 53);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(112, "tr")(113, "td", 61)(114, "span", 57);
      \u0275\u0275text(115);
      \u0275\u0275pipe(116, "uppercase");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(117, "td", 62)(118, "nz-form-control", 34);
      \u0275\u0275element(119, "input", 63);
      \u0275\u0275elementEnd();
      \u0275\u0275template(120, AddEditCategorySubComponentComponent_ng_template_120_Template, 1, 1, "ng-template", null, 8, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(122, "td", 61);
      \u0275\u0275text(123, "%");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(124, "td", 61)(125, "nz-form-control", 34);
      \u0275\u0275element(126, "input", 64);
      \u0275\u0275elementEnd();
      \u0275\u0275template(127, AddEditCategorySubComponentComponent_ng_template_127_Template, 1, 1, "ng-template", null, 9, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275element(129, "td", 61);
      \u0275\u0275elementStart(130, "td", 61)(131, "nz-form-control", 34);
      \u0275\u0275element(132, "input", 65);
      \u0275\u0275elementEnd();
      \u0275\u0275template(133, AddEditCategorySubComponentComponent_ng_template_133_Template, 1, 1, "ng-template", null, 10, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275template(135, AddEditCategorySubComponentComponent_ng_container_135_Template, 2, 0, "ng-container", 53);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(136, "tbody")(137, "tr", 55);
      \u0275\u0275element(138, "td");
      \u0275\u0275elementStart(139, "td", 56)(140, "span", 57);
      \u0275\u0275text(141);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(142, "td")(143, "td")(144, "td")(145, "td");
      \u0275\u0275template(146, AddEditCategorySubComponentComponent_ng_container_146_Template, 2, 0, "ng-container", 53);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(147, "tr")(148, "td", 61)(149, "span", 57);
      \u0275\u0275text(150);
      \u0275\u0275pipe(151, "uppercase");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(152, "td", 61)(153, "span", 66);
      \u0275\u0275text(154, " Annual Benefit ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(155, "td", 61)(156, "nz-form-control", 34)(157, "nz-select", 67);
      \u0275\u0275listener("ngModelChange", function AddEditCategorySubComponentComponent_Template_nz_select_ngModelChange_157_listener($event) {
        let tmp_18_0;
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView((tmp_18_0 = ctx.addSubComponentForm.get("annualBenefitUom")) == null ? null : tmp_18_0.patchValue($event));
      });
      \u0275\u0275repeaterCreate(158, AddEditCategorySubComponentComponent_For_159_Template, 2, 4, "nz-option", 68, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(160, AddEditCategorySubComponentComponent_ng_template_160_Template, 1, 1, "ng-template", null, 11, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(162, "td", 61)(163, "nz-form-control", 34)(164, "input", 69, 12);
      \u0275\u0275listener("ngModelChange", function AddEditCategorySubComponentComponent_Template_input_ngModelChange_164_listener() {
        let tmp_18_0;
        \u0275\u0275restoreView(_r1);
        const benefitInput_r42 = \u0275\u0275reference(165);
        return \u0275\u0275resetView((tmp_18_0 = ctx.addSubComponentForm.get("annualBenefitValue")) == null ? null : tmp_18_0.patchValue(benefitInput_r42.value));
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(166, AddEditCategorySubComponentComponent_ng_template_166_Template, 1, 1, "ng-template", null, 13, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(168, "td", 61)(169, "nz-form-control", 34);
      \u0275\u0275element(170, "input", 70);
      \u0275\u0275elementEnd();
      \u0275\u0275template(171, AddEditCategorySubComponentComponent_ng_template_171_Template, 1, 1, "ng-template", null, 14, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(173, "td", 61)(174, "nz-form-control", 34);
      \u0275\u0275element(175, "input", 71);
      \u0275\u0275elementEnd();
      \u0275\u0275template(176, AddEditCategorySubComponentComponent_ng_template_176_Template, 1, 1, "ng-template", null, 15, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275template(178, AddEditCategorySubComponentComponent_ng_container_178_Template, 2, 0, "ng-container", 53);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(179, "tbody")(180, "tr", 55);
      \u0275\u0275element(181, "td");
      \u0275\u0275elementStart(182, "td")(183, "div", 72)(184, "span", 73);
      \u0275\u0275text(185, " Phasing ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(186, AddEditCategorySubComponentComponent_Conditional_186_Template, 1, 0, "span", 74);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(187, "td");
      \u0275\u0275template(188, AddEditCategorySubComponentComponent_Conditional_188_Template, 3, 0, "td")(189, AddEditCategorySubComponentComponent_Conditional_189_Template, 1, 0, "td")(190, AddEditCategorySubComponentComponent_Conditional_190_Template, 3, 0, "td")(191, AddEditCategorySubComponentComponent_Conditional_191_Template, 1, 0, "td")(192, AddEditCategorySubComponentComponent_Conditional_192_Template, 3, 0, "td")(193, AddEditCategorySubComponentComponent_Conditional_193_Template, 1, 0, "td")(194, AddEditCategorySubComponentComponent_ng_container_194_Template, 4, 2, "ng-container", 53);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(195, "tr", 75)(196, "td")(197, "span", 73);
      \u0275\u0275text(198, " #PC ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(199, "td")(200, "span", 73);
      \u0275\u0275text(201, " Phasing Configuration ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(202, "td");
      \u0275\u0275template(203, AddEditCategorySubComponentComponent_td_203_Template, 5, 2, "td", 53)(204, AddEditCategorySubComponentComponent_Conditional_204_Template, 3, 1);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(205, "tbody", 76);
      \u0275\u0275template(206, AddEditCategorySubComponentComponent_tr_206_Template, 26, 6, "tr", 59);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(207, "tbody")(208, "tr", 77)(209, "td", 78)(210, "span", 73);
      \u0275\u0275text(211, "#PAB");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(212, "td", 78)(213, "span", 57);
      \u0275\u0275text(214, "Annual Benefit");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(215, "td", 78)(216, "nz-form-control", 34)(217, "nz-select", 79);
      \u0275\u0275repeaterCreate(218, AddEditCategorySubComponentComponent_For_219_Template, 2, 4, "nz-option", 68, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(220, AddEditCategorySubComponentComponent_ng_template_220_Template, 1, 1, "ng-template", null, 16, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
      \u0275\u0275template(222, AddEditCategorySubComponentComponent_td_222_Template, 5, 2, "td", 80)(223, AddEditCategorySubComponentComponent_Conditional_223_Template, 3, 1);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(224, "div", 81)(225, "button", 82);
      \u0275\u0275text(226, "Save");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(227, "nz-modal", 83);
      \u0275\u0275twoWayListener("nzVisibleChange", function AddEditCategorySubComponentComponent_Template_nz_modal_nzVisibleChange_227_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.isAddEditAssumptionModalVisible, $event) || (ctx.isAddEditAssumptionModalVisible = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("nzOnCancel", function AddEditCategorySubComponentComponent_Template_nz_modal_nzOnCancel_227_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onModalClose());
      });
      \u0275\u0275template(228, AddEditCategorySubComponentComponent_ng_container_228_Template, 60, 14, "ng-container", 84);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const nameError_r83 = \u0275\u0275reference(10);
      const productError_r84 = \u0275\u0275reference(21);
      const industryError_r85 = \u0275\u0275reference(31);
      const geographyError_r86 = \u0275\u0275reference(41);
      const challengeHeadingError_r87 = \u0275\u0275reference(48);
      const headingDetailsError_r88 = \u0275\u0275reference(55);
      const solutionHeadingError_r89 = \u0275\u0275reference(62);
      const solutionDetailsError_r90 = \u0275\u0275reference(69);
      const titleError_r91 = \u0275\u0275reference(121);
      const valueError_r92 = \u0275\u0275reference(128);
      const improvementRemarkError_r93 = \u0275\u0275reference(134);
      const benefitUomError_r94 = \u0275\u0275reference(161);
      const benefitValueError_r95 = \u0275\u0275reference(167);
      const benefitFormulaeError_r96 = \u0275\u0275reference(172);
      const benefitRemarkError_r97 = \u0275\u0275reference(177);
      const annualBenefitUomError_r98 = \u0275\u0275reference(221);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.addSubComponentForm);
      \u0275\u0275advance(6);
      \u0275\u0275property("nzErrorTip", nameError_r83);
      \u0275\u0275advance(9);
      \u0275\u0275property("nzErrorTip", productError_r84);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.gs.productList);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", industryError_r85);
      \u0275\u0275advance();
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.gs.industryList);
      \u0275\u0275advance(8);
      \u0275\u0275property("nzErrorTip", geographyError_r86);
      \u0275\u0275advance();
      \u0275\u0275property("nzMaxTagCount", 1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.gs.geographyList);
      \u0275\u0275advance(7);
      \u0275\u0275property("nzErrorTip", challengeHeadingError_r87);
      \u0275\u0275advance(7);
      \u0275\u0275property("nzErrorTip", headingDetailsError_r88);
      \u0275\u0275advance(7);
      \u0275\u0275property("nzErrorTip", solutionHeadingError_r89);
      \u0275\u0275advance(7);
      \u0275\u0275property("nzErrorTip", solutionDetailsError_r90);
      \u0275\u0275advance();
      \u0275\u0275property("formControlName", "solutionDetails");
      \u0275\u0275advance(3);
      \u0275\u0275property("nzData", \u0275\u0275pureFunction1(55, _c15, \u0275\u0275pureFunction0(54, _c09)))("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(57, _c24));
      \u0275\u0275advance(15);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", "Baseline", " ");
      \u0275\u0275advance(6);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance();
      \u0275\u0275property("ngForOf", ctx.baseline.controls);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.baseline.controls.length > 0 ? 100 : -1);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", "Improvement", " ");
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(116, 50, "im"), "");
      \u0275\u0275advance(3);
      \u0275\u0275property("nzErrorTip", titleError_r91);
      \u0275\u0275advance(7);
      \u0275\u0275property("nzErrorTip", valueError_r92);
      \u0275\u0275advance(6);
      \u0275\u0275property("nzErrorTip", improvementRemarkError_r93);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" ", "Benefit", " ");
      \u0275\u0275advance(5);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1("#", \u0275\u0275pipeBind1(151, 52, "ab"), "");
      \u0275\u0275advance(6);
      \u0275\u0275property("nzErrorTip", benefitUomError_r94);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.gs.units);
      \u0275\u0275advance(5);
      \u0275\u0275property("nzErrorTip", benefitValueError_r95);
      \u0275\u0275advance(6);
      \u0275\u0275property("nzErrorTip", benefitFormulaeError_r96);
      \u0275\u0275advance(5);
      \u0275\u0275property("nzErrorTip", benefitRemarkError_r97);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance(8);
      \u0275\u0275conditional(ctx.phases.length < 1 ? 186 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.selectedPhase >= 1 ? 188 : 189);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.selectedPhase >= 2 ? 190 : 191);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.selectedPhase >= 3 ? 192 : 193);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.selectedPhaseArray);
      \u0275\u0275advance(9);
      \u0275\u0275property("ngForOf", ctx.phaseConfiguration.controls);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.selectedPhase < 3 ? 204 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.phases.controls);
      \u0275\u0275advance(10);
      \u0275\u0275property("nzErrorTip", annualBenefitUomError_r98);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.gs.units);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngForOf", ctx.annualBenefits.controls);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.selectedPhase < 3 ? 223 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("nzVisible", ctx.isAddEditAssumptionModalVisible);
      \u0275\u0275property("nzMaskClosable", false)("nzFooter", null)("nzWidth", 450);
    }
  }, dependencies: [NgForOf, NgIf, \u0275NgNoValidate, DefaultValueAccessor, NumberValueAccessor, NgControlStatus, NgControlStatusGroup, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzIconDirective, NzInputDirective, NzModalComponent, NzModalContentDirective, NzOptionComponent, NzSelectComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, FormGroupDirective, FormControlName, FormGroupName, FormArrayName, QuillEditorComponent, UpperCasePipe, TitleCasePipe], styles: ["\n\n.formula-input-container[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.formula-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 8px;\n  font-size: 14px;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n  box-sizing: border-box;\n}\n.autocomplete-list[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 100%;\n  left: 0;\n  right: 0;\n  border: 1px solid #d9d9d9;\n  border-radius: 4px;\n  background-color: #fff;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  z-index: 1000;\n  max-height: 150px;\n  overflow-y: auto;\n}\n.autocomplete-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 8px;\n  cursor: pointer;\n}\n.autocomplete-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover {\n  background-color: #f5f5f5;\n}\n/*# sourceMappingURL=add-edit-category-sub-component.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddEditCategorySubComponentComponent, { className: "AddEditCategorySubComponentComponent", filePath: "src\\app\\masters\\value-driver-category\\add-edit-category-sub-component\\add-edit-category-sub-component.component.ts", lineNumber: 24 });
})();

// src/app/masters/value-driver-category/add-category/add-category.component.ts
function AddCategoryComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 11);
  }
  if (rf & 2) {
    const product_r2 = ctx.$implicit;
    \u0275\u0275property("nzLabel", product_r2 == null ? null : product_r2.name)("nzValue", product_r2 == null ? null : product_r2.product_id);
  }
}
function AddCategoryComponent_ng_template_20_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Product is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function AddCategoryComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, AddCategoryComponent_ng_template_20_ng_container_0_Template, 2, 0, "ng-container", 15);
  }
  if (rf & 2) {
    const control_r3 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r3 == null ? null : control_r3.hasError("required"));
  }
}
var AddCategoryComponent = class _AddCategoryComponent {
  fb = inject(FormBuilder);
  http = inject(HttpService);
  message = inject(NzMessageService);
  gs = inject(GlobalService);
  router = inject(Router);
  globalRoutes = new RoutePaths();
  masterApiPaths = new MastersApiPaths();
  addCategoryForm;
  categoryId;
  ngOnInit() {
    this.addCategoryForm = this.createForm();
    this.gs.breadcrumbs = [
      {
        title: "Value Driver Category",
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      },
      {
        title: "Create New"
      }
    ];
    this.gs.g_options = [];
    this.getLists();
  }
  // Create Form
  createForm() {
    return this.fb.group({
      // id: new FormControl<string | undefined>(
      //   { value: undefined, disabled: true },
      //   [Validators.required],
      // ),
      name: new FormControl(void 0, [
        Validators.required
      ]),
      // industry: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
      product: new FormControl(void 0, [
        Validators.required
      ])
      // geography: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
    });
  }
  getLists() {
    this.gs.getProductList();
  }
  onClickAddComponent() {
    this.onSubmitForm(true);
  }
  onSubmitForm(route = false) {
    let data = {};
    const formData = this.addCategoryForm.value;
    data = {
      name: formData?.name,
      product_id: formData?.product
      // List of Product IDs (product_id)
      // industry: [...formData?.industry], // List of Industry IDs (industry_id)
      // geography: [...formData?.geography], // List of Geography IDs (geography_id)
    };
    this.http.postApi(`${this.masterApiPaths.valueDriverCategory}/`, data).subscribe({
      next: (res) => {
        this.message.success("Value driver category successfully created.");
        if (route) {
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            valueDriverCategoryRoute
          ]);
        } else {
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            valueDriverCategoryRoute
          ]);
        }
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong!");
      }
    });
  }
  valueDriverCategoryRoute = valueDriverCategoryRoute;
  static \u0275fac = function AddCategoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddCategoryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddCategoryComponent, selectors: [["app-add-category"]], decls: 27, vars: 2, consts: [["productError", ""], ["nzHoverable", "", "nzBorderless", ""], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-12"], [1, "col-md-6", "col-xl-4"], ["nzNoColon", ""], ["nz-input", "", "type", "text", "placeholder", "Enter Value Driver Category", "formControlName", "name", 1, "form-input"], [1, "col-md-5", "col-xl-4"], [3, "nzErrorTip"], ["formControlName", "product", "nzPlaceHolder", "Select Product", "nzAllowClear", "", "nzShowArrow", "", "nzShowSearch", "", 1, "form-select"], [3, "nzLabel", "nzValue"], [1, "col-md-12"], [1, "d-flex", "justify-content-end"], ["nz-button", "", "nzType", "primary", 1, "form-primary-btn"], [4, "ngIf"]], template: function AddCategoryComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 1)(1, "form", 2);
      \u0275\u0275listener("ngSubmit", function AddCategoryComponent_Template_form_ngSubmit_1_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmitForm(false));
      });
      \u0275\u0275elementStart(2, "div", 3);
      \u0275\u0275element(3, "div", 4);
      \u0275\u0275elementStart(4, "div", 5)(5, "nz-form-label", 6);
      \u0275\u0275text(6, " Value Driver Category ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "nz-form-item")(8, "nz-form-control");
      \u0275\u0275element(9, "input", 7);
      \u0275\u0275elementEnd()()();
      \u0275\u0275element(10, "div", 4)(11, "div", 4);
      \u0275\u0275elementStart(12, "div", 8)(13, "nz-form-label", 6);
      \u0275\u0275text(14, " Product ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "nz-form-item")(16, "nz-form-control", 9)(17, "nz-select", 10);
      \u0275\u0275repeaterCreate(18, AddCategoryComponent_For_19_Template, 1, 2, "nz-option", 11, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(20, AddCategoryComponent_ng_template_20_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(22, "div", 4);
      \u0275\u0275elementStart(23, "div", 12)(24, "div", 13)(25, "button", 14);
      \u0275\u0275text(26, " Save ");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      const productError_r4 = \u0275\u0275reference(21);
      \u0275\u0275advance();
      \u0275\u0275property("formGroup", ctx.addCategoryForm);
      \u0275\u0275advance(15);
      \u0275\u0275property("nzErrorTip", productError_r4);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.gs.productList);
    }
  }, dependencies: [NgIf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzInputDirective, NzOptionComponent, NzSelectComponent, FormGroupDirective, FormControlName] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddCategoryComponent, { className: "AddCategoryComponent", filePath: "src\\app\\masters\\value-driver-category\\add-category\\add-category.component.ts", lineNumber: 21 });
})();

// src/app/masters/value-driver-category/edit-category/edit-category.component.ts
var _c010 = (a0, a1, a2) => ["/", a0, a1, a2, "add-sub-category"];
var _c16 = () => ({ x: "auto" });
var _c25 = (a0, a1, a2, a3) => ["/", a0, a1, a2, "edit", a3];
function EditCategoryComponent_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "nz-option", 14);
  }
  if (rf & 2) {
    const product_r2 = ctx.$implicit;
    \u0275\u0275property("nzLabel", product_r2 == null ? null : product_r2.name)("nzValue", product_r2 == null ? null : product_r2.product_id);
  }
}
function EditCategoryComponent_ng_template_28_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275text(1, " Product is required. ");
    \u0275\u0275elementContainerEnd();
  }
}
function EditCategoryComponent_ng_template_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, EditCategoryComponent_ng_template_28_ng_container_0_Template, 2, 0, "ng-container", 31);
  }
  if (rf & 2) {
    const control_r3 = ctx.$implicit;
    \u0275\u0275property("ngIf", control_r3 == null ? null : control_r3.hasError("required"));
  }
}
function EditCategoryComponent_For_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td", 32);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td", 32);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td", 32)(11, "span", 33);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(12, "svg", 34);
    \u0275\u0275element(13, "path", 35)(14, "path", 36);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(15, "span", 37);
    \u0275\u0275listener("click", function EditCategoryComponent_For_57_Template_span_click_15_listener() {
      const data_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r5 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r5.onClickDeleteComponent(data_r5));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(16, "svg", 38);
    \u0275\u0275element(17, "path", 39)(18, "path", 40)(19, "path", 41)(20, "path", 42)(21, "path", 43);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const data_r5 = ctx.$implicit;
    const \u0275$index_104_r7 = ctx.$index;
    const ctx_r5 = \u0275\u0275nextContext();
    \u0275\u0275classProp("colored-tr", \u0275$index_104_r7 % 2 !== 0)("last-tr", \u0275$index_104_r7 === (ctx_r5.displayData == null ? null : ctx_r5.displayData.components == null ? null : ctx_r5.displayData.components.length) - 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_104_r7 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", data_r5 == null ? null : data_r5.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", (tmp_16_0 = \u0275\u0275pipeBind1(7, 10, data_r5 == null ? null : data_r5.annual_benefit == null ? null : data_r5.annual_benefit.uom == null ? null : data_r5.annual_benefit.uom.name)) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "-", " ", (tmp_16_0 = data_r5 == null ? null : data_r5.annual_benefit == null ? null : data_r5.annual_benefit.value) !== null && tmp_16_0 !== void 0 ? tmp_16_0 : "-", " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (data_r5 == null ? null : data_r5.improvement == null ? null : data_r5.improvement.value) ? (data_r5 == null ? null : data_r5.improvement == null ? null : data_r5.improvement.value == null ? null : data_r5.improvement.value.endsWith("%")) ? data_r5 == null ? null : data_r5.improvement == null ? null : data_r5.improvement.value : (data_r5 == null ? null : data_r5.improvement == null ? null : data_r5.improvement.value) + "%" : "-", " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction4(12, _c25, ctx_r5.globalRoutes.masters, ctx_r5.valueDriverCategoryRoute, ctx_r5.categoryId, data_r5 == null ? null : data_r5.id));
  }
}
var EditCategoryComponent = class _EditCategoryComponent {
  fb = inject(FormBuilder);
  http = inject(HttpService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  message = inject(NzMessageService);
  modal = inject(NzModalService);
  gs = inject(GlobalService);
  globalRoutes = new RoutePaths();
  masterApiPaths = new MastersApiPaths();
  editCategoryForm;
  categoryName = "-";
  categoryId;
  filterSearch = "";
  ngOnInit() {
    const id = this.route.snapshot.params["category-id"];
    if (isNaN(+id)) {
      this.router.navigate([
        "/",
        this.globalRoutes.masters,
        valueDriverCategoryRoute
      ]);
      this.message.error("Invalid ID");
      return;
    }
    this.categoryId = +id;
    this.gs.breadcrumbs = [
      {
        title: "Value Driver Category",
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      },
      {
        title: this.categoryName,
        routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}/view/${this.categoryId}`
      },
      {
        title: "Edit"
        // routerLink: `/${this.globalRoutes.masters}/${valueDriverCategoryRoute}`
      }
    ];
    this.gs.g_options = [];
    this.editCategoryForm = this.createForm();
    this.getLists();
    this.getValueDriverCategoryDetails();
  }
  getLists() {
    this.gs.getProductList();
  }
  valueDriverDetails;
  displayData;
  getValueDriverCategoryDetails() {
    this.http.getApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/`).subscribe({
      next: (res) => {
        this.valueDriverDetails = res?.data;
        this.patchForm(res?.data);
        this.gs.breadcrumbs[1].title = res?.data?.name;
        this.valueDriverDetails?.components?.forEach((component) => {
          component.annual_benefit = component?.vdcmc_subcomponents?.filter((subcomponent) => subcomponent?.temporary_id === "PAB")[0] ?? void 0;
          component.improvement = component?.vdcmc_subcomponents?.filter((subcomponent) => subcomponent?.temporary_id === "IM")[0] ?? void 0;
        });
        this.onFilter();
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
  onFilter() {
    const filteredData = JSON.parse(JSON.stringify(this.valueDriverDetails));
    if (this.filterSearch) {
      filteredData.components = filteredData.components.filter((component) => {
        return component?.name?.toLowerCase().includes(this.filterSearch.toLowerCase()) || component?.description?.toLowerCase().includes(this.filterSearch.toLowerCase());
      });
    }
    this.displayData = filteredData;
  }
  onClickDeleteComponent(data) {
    const modal = this.modal.create({
      nzContent: DeleteConfirmationComponent,
      nzFooter: null,
      nzData: {
        title: "Value Driver Category Component",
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
  onDelete(component) {
    this.http.deleteApi(`${this.masterApiPaths.valueDriverCategoryComponent}/${component?.id}/delete/`).subscribe({
      next: (res) => {
        this.message.success("Deleted successfully.");
        this.getValueDriverCategoryDetails();
      },
      error: (error) => {
        console.log(error);
        this.message.error(error?.error?.message ?? "Something went wrong.");
      }
    });
  }
  createForm() {
    return this.fb.group({
      name: new FormControl(void 0, [
        Validators.required
      ]),
      status: new FormControl(void 0, [
        Validators.required
      ]),
      product: new FormControl(void 0, [
        Validators.required
      ])
      // industry: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
      // geography: new FormControl<string | undefined>(undefined, [
      //   Validators.required,
      // ]),
    });
  }
  patchForm(data) {
    this.editCategoryForm.patchValue({
      name: data?.name,
      status: !data?.is_deleted,
      product: data?.category_product_id
      // industry: data?.industry_details?.map(
      //   (industry: any) => industry?.industry_id,
      // ),
      // geography: data?.geography_details?.map(
      //   (geography: any) => geography?.geography_id,
      // ),
    });
  }
  onSubmitForm(route = false) {
    let data = {};
    const formData = this.editCategoryForm.value;
    data = {
      name: formData?.name,
      is_deleted: !formData?.status,
      product_id: formData?.product
      // List of Product IDs (product_id)
      // industry: [...formData?.industry], // List of Industry IDs (industry_id)
      // geography: [...formData?.geography], // List of Geography IDs (geography_id)
    };
    this.http.putApi(`${this.masterApiPaths.valueDriverCategory}/${this.categoryId}/update/`, data).subscribe({
      next: (res) => {
        this.message.success("Value driver category successfully created.");
        if (route) {
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            valueDriverCategoryRoute
          ]);
        } else {
          this.router.navigate([
            "/",
            this.globalRoutes.masters,
            valueDriverCategoryRoute
          ]);
        }
      },
      error: (err) => {
        console.log(err);
        this.message.error(err?.error?.message ?? "Something went wrong!");
      }
    });
  }
  ngOnDestroy() {
    this.gs.breadcrumbs = [];
    this.gs.g_options = [];
  }
  valueDriverCategoryRoute = valueDriverCategoryRoute;
  static \u0275fac = function EditCategoryComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EditCategoryComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EditCategoryComponent, selectors: [["app-edit-category"]], decls: 58, vars: 15, consts: [["productError", ""], ["nzHoverable", "", "nzBorderless", ""], [1, "font-18", "font-500"], [1, "solid-hr"], [3, "ngSubmit", "formGroup"], [1, "row"], [1, "col-md-6", "col-xl-4"], ["nzNoColon", ""], ["nz-input", "", "type", "text", "placeholder", "#ID", "formControlName", "name", 1, "form-input"], ["nzPlaceHolder", "Status", "formControlName", "status", "nzAllowClear", "", "nzShowSearch", "", "nzShowArrow", "", 1, "form-select"], ["nzLabel", "Active", 3, "nzValue"], ["nzLabel", "Inactive", 3, "nzValue"], [3, "nzErrorTip"], ["nzPlaceHolder", "Select Product", "formControlName", "product", "nzAllowClear", "", "nzShowSearch", "", "nzShowArrow", "", 1, "form-select"], [3, "nzLabel", "nzValue"], [1, "d-flex", "flex-wrap", "justify-content-between", "align-items-center"], [1, "lg-heading", "mt-4", "mb-3", "order-md-0", "order-1"], [1, "d-flex", "justify-content-end", "flex-grow-1", "mt-md-4", "mt-md-2", "mb-3", "order-md-1", "order-0"], ["nz-button", "", "type", "submit", "nzType", "primary", 1, "form-primary-btn"], [1, "bordered-table-container"], [1, "row", "justify-content-between", "align-items-center"], [1, "col-md-4", "col-xl-3"], ["nz-input", "", "type", "text", "placeholder", "Search By Value Drivers", 1, "form-input", "font-12", 3, "ngModelChange", "ngModel"], [1, "col-md-7", "d-flex", "justify-content-end", "mt-md-0", "mt-2"], ["nz-button", "", "type", "button", "nzType", "primary", 3, "routerLink"], [1, "view-table", 3, "nzData", "nzShowPagination", "nzScroll"], ["nzWidth", "96px"], ["nzWidth", "auto"], ["nzWidth", "220px", 1, "text-center"], ["nzWidth", "112px", 1, "text-center"], [3, "colored-tr", "last-tr"], [4, "ngIf"], [1, "text-center"], ["nz-icon", "", 1, "mr-1", "cursor-pointer", 3, "routerLink"], ["width", "24", "height", "24", "viewBox", "0 0 24 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M9.32634 18.5764L8.98145 17.9672L9.32634 18.5764C9.53028 18.4609 9.69283 18.2978 9.84955 18.1405C9.86196 18.128 9.87433 18.1156 9.88669 18.1033L17.0808 10.9092L17.1109 10.8791C17.4183 10.5717 17.6968 10.2933 17.8923 10.037C18.1065 9.75633 18.2858 9.4217 18.2858 9C18.2858 8.5783 18.1065 8.24367 17.8923 7.96296C17.6968 7.70673 17.4183 7.42829 17.1109 7.1209L17.0808 7.09081L16.9092 6.91924L16.4142 7.41421L16.9092 6.91924L16.8791 6.88914C16.5717 6.58169 16.2933 6.30319 16.037 6.1077C15.7563 5.89352 15.4217 5.71421 15 5.71421C14.5783 5.71421 14.2437 5.89352 13.963 6.1077C13.7067 6.30319 13.4283 6.58168 13.1209 6.88913C13.1109 6.89914 13.1009 6.90917 13.0908 6.91924L13.5858 7.41421L13.0908 6.91924L5.89674 14.1133C5.88438 14.1257 5.87197 14.138 5.85951 14.1505C5.70223 14.3072 5.53909 14.4697 5.42362 14.6737C5.30816 14.8776 5.2527 15.1011 5.19924 15.3166C5.195 15.3337 5.19078 15.3507 5.18654 15.3677L4.52301 18.0218C4.52046 18.032 4.51785 18.0424 4.51521 18.0529C4.47714 18.2047 4.43167 18.386 4.41641 18.5421C4.39924 18.7176 4.39868 19.055 4.67184 19.3282C4.945 19.6013 5.28242 19.6008 5.45793 19.5836C5.61398 19.5683 5.79527 19.5229 5.94709 19.4848C5.95762 19.4821 5.968 19.4795 5.97823 19.477L8.63235 18.8135C8.6493 18.8092 8.66632 18.805 8.68338 18.8008C8.89888 18.7473 9.1224 18.6918 9.32634 18.5764Z", "stroke", "#448A6D", "stroke-width", "1.4"], ["d", "M12.5 7.5L15.5 5.5L18.5 8.5L16.5 11.5L12.5 7.5Z", "fill", "#448A6D"], ["nz-icon", "", 1, "cursor-pointer", 3, "click"], ["width", "25", "height", "24", "viewBox", "0 0 25 24", "fill", "none", "xmlns", "http://www.w3.org/2000/svg"], ["d", "M4.66211 7.00317H20.6621", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M10.6602 10.9967V16.9967", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M14.6523 10.9967V16.9967", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M5.65137 7.00317L6.65137 19.0032C6.65137 19.5336 6.86208 20.0423 7.23715 20.4174C7.61223 20.7925 8.12093 21.0032 8.65137 21.0032H16.6514C17.1818 21.0032 17.6905 20.7925 18.0656 20.4174C18.4407 20.0423 18.6514 19.5336 18.6514 19.0032L19.6514 7.00317", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M9.65723 7V4C9.65723 3.73478 9.76258 3.48043 9.95012 3.29289C10.1377 3.10536 10.392 3 10.6572 3H14.6572C14.9224 3 15.1768 3.10536 15.3643 3.29289C15.5519 3.48043 15.6572 3.73478 15.6572 4V7", "stroke", "#448A6D", "stroke-width", "1.4", "stroke-linecap", "round", "stroke-linejoin", "round"]], template: function EditCategoryComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "nz-card", 1)(1, "p", 2);
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "hr", 3);
      \u0275\u0275elementStart(4, "form", 4);
      \u0275\u0275listener("ngSubmit", function EditCategoryComponent_Template_form_ngSubmit_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmitForm());
      });
      \u0275\u0275elementStart(5, "div", 5)(6, "div", 6)(7, "nz-form-label", 7);
      \u0275\u0275text(8, " Value Driver ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "nz-form-item")(10, "nz-form-control");
      \u0275\u0275element(11, "input", 8);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(12, "div", 6)(13, "nz-form-label", 7);
      \u0275\u0275text(14, " Status ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "nz-form-item")(16, "nz-form-control")(17, "nz-select", 9);
      \u0275\u0275element(18, "nz-option", 10)(19, "nz-option", 11);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(20, "div", 6)(21, "nz-form-label", 7);
      \u0275\u0275text(22, " Product ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "nz-form-item")(24, "nz-form-control", 12)(25, "nz-select", 13);
      \u0275\u0275repeaterCreate(26, EditCategoryComponent_For_27_Template, 1, 2, "nz-option", 14, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(28, EditCategoryComponent_ng_template_28_Template, 1, 1, "ng-template", null, 0, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "div", 15)(31, "p", 16);
      \u0275\u0275text(32, " Value Driver Master Component ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "div", 17)(34, "button", 18);
      \u0275\u0275text(35, " Save ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(36, "div", 19)(37, "div", 20)(38, "div", 21)(39, "input", 22);
      \u0275\u0275twoWayListener("ngModelChange", function EditCategoryComponent_Template_input_ngModelChange_39_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.filterSearch, $event) || (ctx.filterSearch = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275listener("ngModelChange", function EditCategoryComponent_Template_input_ngModelChange_39_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onFilter());
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 23)(41, "button", 24);
      \u0275\u0275text(42, " + Add Value Driver Master Component ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(43, "nz-table", 25)(44, "thead")(45, "tr")(46, "th", 26);
      \u0275\u0275text(47, "Sr. No.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "th", 27);
      \u0275\u0275text(49, "Value Drivers Components");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "th", 28);
      \u0275\u0275text(51, "Total Monetary Benefits");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "th", 28);
      \u0275\u0275text(53, "Operational Benefits");
      \u0275\u0275elementEnd();
      \u0275\u0275element(54, "th", 29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "tbody");
      \u0275\u0275repeaterCreate(56, EditCategoryComponent_For_57_Template, 22, 17, "tr", 30, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      const productError_r8 = \u0275\u0275reference(29);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate("#GGG");
      \u0275\u0275advance(2);
      \u0275\u0275property("formGroup", ctx.editCategoryForm);
      \u0275\u0275advance(14);
      \u0275\u0275property("nzValue", true);
      \u0275\u0275advance();
      \u0275\u0275property("nzValue", false);
      \u0275\u0275advance(5);
      \u0275\u0275property("nzErrorTip", productError_r8);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.gs.productList);
      \u0275\u0275advance(13);
      \u0275\u0275twoWayProperty("ngModel", ctx.filterSearch);
      \u0275\u0275advance(2);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction3(10, _c010, ctx.globalRoutes.masters, ctx.valueDriverCategoryRoute, ctx.categoryId));
      \u0275\u0275advance(2);
      \u0275\u0275property("nzData", ctx.displayData == null ? null : ctx.displayData.components)("nzShowPagination", false)("nzScroll", \u0275\u0275pureFunction0(14, _c16));
      \u0275\u0275advance(13);
      \u0275\u0275repeater(ctx.displayData == null ? null : ctx.displayData.components);
    }
  }, dependencies: [NgIf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, RouterLink, NzButtonComponent, NzTransitionPatchDirective, NzWaveDirective, NzCardComponent, NzColDirective, NzRowDirective, NzFormItemComponent, NzFormLabelComponent, NzFormControlComponent, NzIconDirective, NzInputDirective, NzOptionComponent, NzSelectComponent, NzTableComponent, NzTableCellDirective, NzThMeasureDirective, NzTheadComponent, NzTbodyComponent, NzTrDirective, FormGroupDirective, FormControlName, TitleCasePipe], styles: ["\n\n.bordered-table-container[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-radius: 10px 10px 0 0;\n  border: 1px solid #C1C1C1;\n  border-bottom: none !important;\n}\n.bordered-table-container[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n}\n/*# sourceMappingURL=edit-category.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EditCategoryComponent, { className: "EditCategoryComponent", filePath: "src\\app\\masters\\value-driver-category\\edit-category\\edit-category.component.ts", lineNumber: 23 });
})();

// src/app/masters/masters-routing.module.ts
var globalRoutes = new RoutePaths();
var routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: `/${globalRoutes.masters}/${industryRoute}`
  },
  {
    path: industryRoute,
    component: IndustryComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    }
  },
  {
    path: productRoute,
    component: ProductComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    }
  },
  {
    path: focusGeographyRoute,
    component: FocusGeographyComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    }
  },
  {
    path: inputAssumptionsRoute,
    component: InputAssumptionsComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    }
  },
  {
    path: valueDriverCategoryRoute,
    component: ValueDriverCategoryComponent,
    // canActivate: [CustomPermissionsGuard],
    data: {
      // permissions: {
      //   only: ['Leave_Policy'],
      // },
    }
  },
  // First Child Routes
  {
    path: inputAssumptionsRoute,
    children: [
      {
        path: "add",
        component: AddEditAssumptionComponent,
        // canActivate: [],
        data: {
          // permissions: {
          //   only: ['Add_Input_Assumption']
          // }
        }
      },
      {
        path: "edit/:id",
        component: AddEditAssumptionComponent,
        // canActivate: [],
        data: {
          // permissions: {
          //   only: ['Add_Input_Assumption']
          // }
        }
      }
    ]
  },
  {
    path: valueDriverCategoryRoute,
    children: [
      {
        path: "add",
        component: AddCategoryComponent,
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      },
      {
        path: "edit/:category-id",
        component: EditCategoryComponent,
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      },
      {
        path: "view/:category-id",
        component: ViewCategoryComponent,
        data: {
          // permissions: {
          //   only: ['Leave_Policy'],
          // },
        }
      }
    ]
  },
  // Second Child Routes
  {
    path: valueDriverCategoryRoute,
    children: [
      {
        path: ":category-id",
        children: [
          // {
          //   path: '',
          //   pathMatch: 'full',
          //   redirectTo
          // },
          {
            path: "view/:sub-category-id",
            component: ViewCategorySubComponentComponent,
            data: {
              // permissions: {
              //   only: ['Leave_Policy'],
              // },
            }
          },
          {
            path: "add-sub-category",
            component: AddEditCategorySubComponentComponent,
            data: {
              // permissions: {
              //   only: ['Leave_Policy'],
              // },
            }
          },
          {
            path: "edit/:sub-category-id",
            component: AddEditCategorySubComponentComponent,
            data: {
              // permissions: {
              //   only: ['Leave_Policy'],
              // },
            }
          }
        ]
      }
    ]
  },
  {
    path: "**",
    redirectTo: `/${globalRoutes.masters}/${industryRoute}`
  }
];
var MastersRoutingModule = class _MastersRoutingModule {
  static \u0275fac = function MastersRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MastersRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MastersRoutingModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
};

// src/app/masters/masters.module.ts
quill_default.register({
  "modules/modules": QuillModule
}, true);
quill_default.register({
  "modules/theme": QuillModule
}, true);
var MastersModule = class _MastersModule {
  static \u0275fac = function MastersModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MastersModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MastersModule });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [provideHttpClient()], imports: [
    CommonModule,
    FormsModule,
    MastersRoutingModule,
    NgZorroAntdModule,
    ReactiveFormsModule,
    QuillModule.forRoot({
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, 4, 5, 6, false] }],
          [{ align: [] }],
          [{ color: [] }],
          ["bold", "italic", "underline", "strike"],
          // Add formatting buttons
          [{ list: "ordered" }, { list: "bullet" }]
        ]
      },
      theme: "snow"
    })
  ] });
};
export {
  MastersModule
};
//# sourceMappingURL=chunk-QQZC6ODN.js.map
