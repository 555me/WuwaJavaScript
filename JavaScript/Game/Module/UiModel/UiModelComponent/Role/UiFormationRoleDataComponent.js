"use strict";
var __decorate = this && this.__decorate || function(e, o, t, n) {
    var i, a = arguments.length,
        r = a < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, o, t, n);
    else
        for (var l = e.length - 1; 0 <= l; l--)(i = e[l]) && (r = (a < 3 ? i(r) : 3 < a ? i(o, t, r) : i(o, t)) || r);
    return 3 < a && r && Object.defineProperty(o, t, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiFormationRoleDataComponent = void 0;
const UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiRoleDataComponent_1 = require("./UiRoleDataComponent");
let UiFormationRoleDataComponent = class UiFormationRoleDataComponent extends UiRoleDataComponent_1.UiRoleDataComponent {
    constructor() {
        super(...arguments), this.Position = 0
    }
};
UiFormationRoleDataComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(14)], UiFormationRoleDataComponent), exports.UiFormationRoleDataComponent = UiFormationRoleDataComponent;
//# sourceMappingURL=UiFormationRoleDataComponent.js.map