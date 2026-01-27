"use strict";
var __decorate = this && this.__decorate || function(e, t, o, i) {
    var n, r = arguments.length,
        s = r < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(n = e[a]) && (s = (r < 3 ? n(s) : 3 < r ? n(t, o, s) : n(t, o)) || s);
    return 3 < r && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiMotorDataComponent = void 0;
const UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiMotorDataComponent = class UiMotorDataComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.ywr = void 0, this.bVi = 0, this.fpf = 0, this.FYh = 0, this.gpf = 0
    }
    OnInit() {
        this.ywr = this.Owner.CheckGetComponent(0)
    }
    GetSkinId() {
        return this.bVi
    }
    GetStickerId() {
        return this.fpf
    }
    GetFrameId() {
        return this.FYh
    }
    GetDecorateId() {
        return this.gpf
    }
    SetSkinId(e) {
        this.bVi = e, this.ywr.ModelConfigId = e
    }
    SetStickerId(e) {
        this.fpf = e
    }
    SetFrameId(e) {
        this.FYh = e
    }
    SetDecorateId(e) {
        this.gpf = e
    }
};
UiMotorDataComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(32)], UiMotorDataComponent), exports.UiMotorDataComponent = UiMotorDataComponent;
//# sourceMappingURL=UiMotorDataComponent.js.map