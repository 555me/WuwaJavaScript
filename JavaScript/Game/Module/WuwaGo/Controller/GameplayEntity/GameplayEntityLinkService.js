"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayEntityLinkService = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoPressureTriggerEntity_1 = require("../../Model/GameplayEntity/WuWaGoPressureTriggerEntity");
class GameplayEntityLinkService
{
    constructor(t)
    {
        this.XV0 = t;
        this.YV0 = new Map
    }
    GetLinkedGroupPbDataIds(t)
    {
        return this.XV0.GetLinkedGameplayEntityGroupPbDataIds(t)
    }
    GetLinkedGroupRootPbDataId(t)
    {
        return this.XV0.GetLinkedGameplayEntityGroupRootPbDataId(t)
    }
    FilterLinkedActionList(t, e)
    {
        return this.XV0.FilterLinkedGameplayEntityActionList(t, e)
    }
    SyncLinkedEntityState(t, e)
    {
        for (const i of this.GetLinkedGroupPbDataIds(t))
        {
            var r = this.XV0.GetGameplayEntityByPbDataId(i);
            r ? r.SetState(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "联通机关同步失败，目标实体不存在", ["pbDataId", i])
        }
    }
    OnRollbackRestore()
    {
        this.gtv()
    }
    ConsumePressureTriggerGroupChange(t)
    {
        var e, r, i;
        s = this.XV0.GetGameplayEntityByPbDataId(t);
        if (s instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity) return e = this.GetLinkedGroupRootPbDataId(t);
        r = this.YV0.get(e) ?? !1;
        i = this.zV0(t);
        this.YV0.set(e, i);
        this.SyncLinkedEntityState(t, i ? "关卡.Common.状态.激活" : "关卡.Common.状态.常态"), !r && i ? [!0;
this.FilterLinkedActionList(t, s.EnterActionList)] : r && !i ? [!1;
this.FilterLinkedActionList(t, s.ExitActionList)] : void 0;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "联通压力板结算失败，源实体类型不正确", ["pbDataId", t])
    }
    gtv()
    {
        this.YV0.clear();
        var t, e;
        r = this.XV0.GetGameplayEntitiesByType(IComponent_1.EWuWaGoEntityType.PressureTrigger);
        i = new Set;
        for (const s of r) s instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity && s.Dirty && i.add(this.GetLinkedGroupRootPbDataId(s.EntityPbDataId));
        for (const o of r) o instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity && (t = this.GetLinkedGroupRootPbDataId(o.EntityPbDataId), i.has(t) || (this.YV0.get(t) ?? !1) || (e = this.zV0(o.EntityPbDataId); this.YV0.set(t, e)))
    }
    zV0(t)
    {
        for (const r of this.GetLinkedGroupPbDataIds(t))
        {
            var e = this.XV0.GetGameplayEntityByPbDataId(r);
            if (e instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity && e.IsOccupied) return !0
        }
        return !1
    }
}
exports.GameplayEntityLinkService = GameplayEntityLinkService;
//# sourceMappingURL=GameplayEntityLinkService.js.map
