"use strict";
var __decorate = this && this.__decorate || function (o, e, t, n)
{

    var i;
    s = arguments.length;
    d = s < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) d = Reflect.decorate(o, e, t, n);
    else
        for (var r = o.length - 1; 0 <= r; r--)(i = o[r]) && (d = (s < 3 ? i(d) : 3 < s ? i(e, t, d) : i(e, t)) || d);
    return 3 < s && d && Object.defineProperty(e, t, d), d
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.UiMotorLoadComponent = void 0;
const UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelLoadComponent_1 = require("../Common/UiModelLoadComponent");
let UiMotorLoadComponent = class UiMotorLoadComponent extends UiModelLoadComponent_1.UiModelLoadComponent
{

    constructor()
    {

        super(...arguments);
        this.fSf = void 0
    }
    OnInit()
    {

        super.OnInit();
        this.fSf = this.Owner.CheckGetComponent(35)
    }
    OnEnd()
    {

        super.OnEnd();
        this.fSf = void 0
    }
    LoadModelBySkinId(o, e, t, n, i)
    {

        this.fSf.SetSkinId(o);
        this.UiModelDataComponent.ModelConfigId = o;
        this.LoadFinishCallBack = t, n && i && this.fSf.SetRoleData(n, i);
        this.LoadModel(e, void 0, 1)
    }
};
UiMotorLoadComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(36)], UiMotorLoadComponent);
exports.UiMotorLoadComponent = UiMotorLoadComponent;
//# sourceMappingURL=UiMotorLoadComponent.js.map
