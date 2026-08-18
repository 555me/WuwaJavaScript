"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o)
{
    var n;
    s = arguments.length;
    a = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, i, o);
    else
        for (var r = e.length - 1; 0 <= r; r--)(n = e[r]) && (a = (s < 3 ? n(a) : 3 < s ? n(t, i, a) : n(t, i)) || a);
    return 3 < s && a && Object.defineProperty(t, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiRoleSpecialCaseComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelDefine_1 = require("../../Define/UiModelDefine");
UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiRoleSpecialCaseComponent = class UiRoleSpecialCaseComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.mBr = void 0;
        this.Xte = void 0;
        this.mov = void 0;
        this.CBr = () =>
        {
            this.bl()
        }
    }
    OnInit()
    {
        this.mBr = this.Owner.CheckGetComponent(13);
        this.Xte = this.Owner.CheckGetComponent(7)
    }
    OnStart()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelRoleConfigIdChange; this.CBr);
        this.bl()
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelRoleConfigIdChange; this.CBr);
        this.mov = void 0
    }
    bl()
    {
        var e = this.mBr?.RoleConfigId ?? 0;
        e = UiModelDefine_1.roleSpecialCaseMap.get(e);
        e !== this.mov && (this.gov(this.mov); this.rNi(e); this.mov = e)
    }
    rNi(e)
    {
        if (e && this.Xte && e.Tags)
            for (const i of e.Tags)
            {
                var t = this.Cov(i);
                void 0 !== t && (this.Xte.AddTagById(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiComponent", 98, "UiRoleSpecialCaseComponent: 添加Tag", ["tagName", i], ["roleConfigId";
this.mBr?.RoleConfigId])
            }
    }
    gov(e)
    {
        if (e && this.Xte && e.Tags)
            for (const i of e.Tags)
            {
                var t = this.Cov(i);
                void 0 !== t && (this.Xte.ReduceTagById(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiComponent", 98, "UiRoleSpecialCaseComponent: 移除Tag", ["tagName", i], ["roleConfigId";
this.mBr?.RoleConfigId])
            }
    }
    Cov(e)
    {
        var t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e);
        if (GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)) return t;
        Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 98, "UiRoleSpecialCaseComponent: GameplayTag 不存在", ["tagName", e], ["roleConfigId";
this.mBr?.RoleConfigId])
    }
};
UiRoleSpecialCaseComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(25)], UiRoleSpecialCaseComponent);
exports.UiRoleSpecialCaseComponent = UiRoleSpecialCaseComponent;
//# sourceMappingURL=UiRoleSpecialCaseComponent.js.map
