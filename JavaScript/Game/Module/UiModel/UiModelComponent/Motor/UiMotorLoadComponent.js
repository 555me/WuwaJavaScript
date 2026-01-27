"use strict";
var __decorate = this && this.__decorate || function(o, e, t, n) {
    var i, d = arguments.length,
        r = d < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(o, e, t, n);
    else
        for (var s = o.length - 1; 0 <= s; s--)(i = o[s]) && (r = (d < 3 ? i(r) : 3 < d ? i(e, t, r) : i(e, t)) || r);
    return 3 < d && r && Object.defineProperty(e, t, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiMotorLoadComponent = void 0;
const UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelLoadComponent_1 = require("../Common/UiModelLoadComponent");
let UiMotorLoadComponent = class UiMotorLoadComponent extends UiModelLoadComponent_1.UiModelLoadComponent {
    constructor() {
        super(...arguments), this.Cpf = void 0
    }
    OnInit() {
        super.OnInit(), this.Cpf = this.Owner.CheckGetComponent(32)
    }
    OnEnd() {
        super.OnEnd(), this.Cpf = void 0
    }
    LoadModelBySkinId(o, e, t) {
        this.Cpf.SetSkinId(o), this.UiModelDataComponent.ModelConfigId = o, this.LoadFinishCallBack = t, this.LoadModel(e, void 0, 1)
    }
};
UiMotorLoadComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(33)], UiMotorLoadComponent), exports.UiMotorLoadComponent = UiMotorLoadComponent;
//# sourceMappingURL=UiMotorLoadComponent.js.map