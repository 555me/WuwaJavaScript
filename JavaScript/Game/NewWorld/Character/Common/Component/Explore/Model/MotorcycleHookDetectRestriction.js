"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleHookDetectRestriction = exports.motorcycleHookSkillIds = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
InputDefine_1 = require("../../Input/InputLayerFunction/InputDefine");
motorcycleHookSkillIdToType = (exports.motorcycleHookSkillIds = new Set([InputDefine_1.SKILL_ID_MOTORCYCLE_FIX_HOOK, InputDefine_1.SKILL_ID_MOTORCYCLE_CABLE_WAY, InputDefine_1.SKILL_ID_MOTORCYCLE_PILOT_THROW, InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION, InputDefine_1.SKILL_ID_MOTORCYCLE_EJECT, InputDefine_1.SKILL_ID_MOTORCYCLE_KITE_HOOK]), new Map([[InputDefine_1.SKILL_ID_MOTORCYCLE_FIX_HOOK, "FixedPointHook"], [InputDefine_1.SKILL_ID_MOTORCYCLE_CABLE_WAY, "CableWay"], [InputDefine_1.SKILL_ID_MOTORCYCLE_PILOT_THROW, "PilotThrow"], [InputDefine_1.SKILL_ID_MOTORCYCLE_PULL_COLLECTION, "MotorPullInteract"], [InputDefine_1.SKILL_ID_MOTORCYCLE_EJECT, "MotorEject"], [InputDefine_1.SKILL_ID_MOTORCYCLE_KITE_HOOK, "KiteHook"]]));
class MotorcycleHookDetectRestriction
{
    constructor(e)
    {
        this.JSy = e;
        this.ZSy = !1;
        this.eMy = new Set;
        this.tMy = new Set(motorcycleHookSkillIdToType.values())
    }
    SetDisabled(e, t)
    {
        return this.ZSy !== e && ((this.ZSy = e) && this.iMy(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 设置钩锁探测禁用状态", ["Disabled", e], ["Reason", t]), !0)
    }
    IsDisabled()
    {
        return this.ZSy || this.rMy()
    }
    CanHandleSkillId(e)
    {
        return motorcycleHookSkillIdToType.has(e)
    }
    SetDisabledBySkillId(e, t, o)
    {
        var i = motorcycleHookSkillIdToType.get(e);
        return i ? this.eMy.has(e) !== t && (t ? (this.eMy.add(e); this.tMy.delete(i); this.IsDisabled() ? this.iMy(o) : this.oMy(i, o)) : (this.eMy.delete(e); this.tMy.add(i)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 设置技能钩锁探测禁用状态", ["SkillId", e], ["HookType", i], ["Disabled", t], ["AllDisabled";
this.rMy()], ["Reason", o]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 80, "[MotorcycleHookDetectRestriction] 设置技能钩锁探测禁用状态失败, 技能Id未映射钩锁类型", ["SkillId", e], ["Disabled", t], ["Reason", o]), !1)
    }
    ClearSkillIdRestrictions(e)
    {
        if (0 === this.eMy.size) return !1;
        this.eMy.clear();
        for (const t of motorcycleHookSkillIdToType.values()) this.tMy.add(t);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 清空局部钩锁探测屏蔽", ["Reason", e]), !0
    }
    GetEnabledTypes()
    {
        return this.tMy
    }
    IsTypeDisabled(e)
    {
        return !this.tMy.has(e)
    }
    rMy()
    {
        for (const e of exports.motorcycleHookSkillIds)
            if (!this.eMy.has(e)) return !1;
        return !0
    }
    iMy(e)
    {
        this.JSy()?.ClearDetectedTarget(e)
    }
    oMy(e, t)
    {
        var o = this.JSy();
        (o?.FocusTarget)?.GetHookInteractType() === e && o?.ClearDetectedTarget(t)
    }
}
exports.MotorcycleHookDetectRestriction = MotorcycleHookDetectRestriction;
//# sourceMappingURL=MotorcycleHookDetectRestriction.js.map
