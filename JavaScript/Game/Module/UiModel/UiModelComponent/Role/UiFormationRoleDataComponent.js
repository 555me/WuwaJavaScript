"use strict";
var __decorate = this && this.__decorate || function (e, o, t, n) {
    var i, r = arguments.length,
        a = r < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, o, t, n);
    else
        for (var l = e.length - 1; 0 <= l; l--)(i = e[l]) && (a = (r < 3 ? i(a) : 3 < r ? i(o, t, a) : i(o, t)) ||
            a);
    return 3 < r && a && Object.defineProperty(o, t, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiFormationRoleDataComponent = void 0;
const UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiFormationRoleDataComponent = class UiFormationRoleDataComponent extends UiModelComponentBase_1
    .UiModelComponentBase {
        constructor() {
            super(...arguments), this.Position = 0
        }
    };
UiFormationRoleDataComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(14)],
    UiFormationRoleDataComponent), exports.UiFormationRoleDataComponent = UiFormationRoleDataComponent;
//# sourceMappingURL=UiFormationRoleDataComponent.js.map
