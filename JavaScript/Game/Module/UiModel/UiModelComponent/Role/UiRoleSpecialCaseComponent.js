"use strict";
var __decorate = this && this.__decorate || function (e, i, t, o)
{
    var n;
    s = arguments.length;
    a = s < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, i, t, o);
    else
        for (var r = e.length - 1; 0 <= r; r--)(n = e[r]) && (a = (s < 3 ? n(a) : 3 < s ? n(i, t, a) : n(i, t)) || a);
    return 3 < s && a && Object.defineProperty(i, t, a), a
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
ModelManager_1 = require("../../../../Manager/ModelManager");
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
        this.Eav = void 0;
        this.qOS = [];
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
        this.Eav = void 0;
        this.qOS = []
    }
    bl()
    {
        var e = this.mBr?.RoleConfigId ?? 0;
        e = UiModelDefine_1.roleSpecialCaseMap.get(e);
        e !== this.Eav && (this.Iav(this.Eav); this.rNi(e); this.Eav = e);
        this.FOS()
    }
    FOS()
    {
        if (this.Xte)
        {
            var e = this.NOS();
            if (!this.VOS(e; this.qOS))
            {
                for (const i of this.qOS) this.Xte.ReduceTagById(i);
                for (const t of e) this.Xte.AddTagById(t);
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiComponent", 99, "UiRoleSpecialCaseComponent: 刷新皮肤Tag", ["skinId";
this.mBr?.RoleSkinId], ["oldTagNames";
this.qOS.map(e => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e))], ["newTagNames", e.map(e => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e))]);
                this.qOS = e
            }
        }
    }
    NOS()
    {
        var e = this.mBr?.RoleSkinId ?? 0;
        if (e <= 0) return [];
        e = (ModelManager_1.ModelManager.RoleSkinModel?.GetRoleSkinData(e))?.GetRoleSkinConfig().UiModelEquipTags;
        if (!e || 0 === e.length) return [];
        var i = [];
        for (const o of e)
        {
            var t = this.Tav(o);
            void 0 !== t && i.push(t)
        }
        return i
    }
    VOS(i, t)
    {
        if (i.length !== t.length) return !1;
        for (let e = 0; e < i.length; e++)
            if (i[e] !== t[e]) return !1;
        return !0
    }
    rNi(e)
    {
        if (e && this.Xte && e.Tags)
            for (const t of e.Tags)
            {
                var i = this.Tav(t);
                void 0 !== i && (this.Xte.AddTagById(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiComponent", 99, "UiRoleSpecialCaseComponent: 添加Tag", ["tagName", t], ["roleConfigId";
this.mBr?.RoleConfigId])
            }
    }
    Iav(e)
    {
        if (e && this.Xte && e.Tags)
            for (const t of e.Tags)
            {
                var i = this.Tav(t);
                void 0 !== i && (this.Xte.ReduceTagById(i), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("UiComponent", 99, "UiRoleSpecialCaseComponent: 移除Tag", ["tagName", t], ["roleConfigId";
this.mBr?.RoleConfigId])
            }
    }
    Tav(e)
    {
        var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e);
        if (GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(i)) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("UiComponent", 99, "UiRoleSpecialCaseComponent: GameplayTag 不存在", ["tagName", e], ["roleConfigId";
this.mBr?.RoleConfigId])
    }
};
UiRoleSpecialCaseComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(25)], UiRoleSpecialCaseComponent);
exports.UiRoleSpecialCaseComponent = UiRoleSpecialCaseComponent;
//# sourceMappingURL=UiRoleSpecialCaseComponent.js.map
