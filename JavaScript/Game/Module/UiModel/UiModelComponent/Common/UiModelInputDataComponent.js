"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n) {
    var i, p = arguments.length,
        s = p < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, n);
    else
        for (var r = e.length - 1; 0 <= r; r--)(i = e[r]) && (s = (p < 3 ? i(s) : 3 < p ? i(t, o, s) : i(t, o)) ||
            s);
    return 3 < p && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiModelInputDataComponent = void 0;
const UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiModelInputDataComponent = class UiModelInputDataComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.cb0 = {
            [0]: 0,
            1: 0,
            2: 0
        }
    }
    GetAxisInput(e) {
        return this.cb0[e]
    }
    UpdateAxisInput(e, t) {
        this.cb0[e] = t
    }
};
UiModelInputDataComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(44)],
    UiModelInputDataComponent), exports.UiModelInputDataComponent = UiModelInputDataComponent;
//# sourceMappingURL=UiModelInputDataComponent.js.map
