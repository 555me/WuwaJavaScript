"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o)
{
    var r;
    s = arguments.length;
    n = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (n = (s < 3 ? r(n) : 3 < s ? r(e, i, n) : r(e, i)) || n);
    return 3 < s && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiMotorDataComponent = void 0;
const UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiMotorDataComponent = class UiMotorDataComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.bVi = 0;
        this.NGg = [];
        this.FYh = 0;
        this.VGg = [];
        this.JGi = 0;
        this.aTl = 0;
        this.dWg = "";
        this.CLv = 0;
        this.pLv = 0
    }
    NextLoadSeq()
    {
        return ++this.CLv
    }
    GetLoadSeq()
    {
        return this.CLv
    }
    SetRequestedFrameId(t)
    {
        this.pLv = t
    }
    GetRequestedFrameId()
    {
        return this.pLv
    }
    GetSkinId()
    {
        return this.bVi
    }
    GetFrameId()
    {
        return this.FYh
    }
    GetStickerIdList()
    {
        return this.NGg
    }
    GetDecorateIdList()
    {
        return this.VGg
    }
    SetSkinId(t)
    {
        this.bVi = t
    }
    SetFrameId(t)
    {
        this.FYh = t
    }
    SetStickerIdList(t)
    {
        this.NGg = t
    }
    SetDecorateIdList(t)
    {
        this.VGg = t
    }
    SetDecorationId(t, e)
    {
        this.VGg[t - 1] = e
    }
    IsSameDecorationId(t, e)
    {
        return this.VGg[t - 1] === e
    }
    SetRoleData(t, e, i)
    {
        this.JGi = t;
        this.aTl = e;
        this.dWg = i ?? ""
    }
    GetRoleId()
    {
        return this.JGi
    }
    GetRoleSkinId()
    {
        return this.aTl
    }
    GetAnimPath()
    {
        return this.dWg
    }
};
UiMotorDataComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(36)], UiMotorDataComponent);
exports.UiMotorDataComponent = UiMotorDataComponent;
//# sourceMappingURL=UiMotorDataComponent.js.map
