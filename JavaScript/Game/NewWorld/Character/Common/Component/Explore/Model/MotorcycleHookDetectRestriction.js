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
        this.p0y = e;
        this.v0y = !1;
        this.y0y = new Set;
        this.S0y = new Set(motorcycleHookSkillIdToType.values())
    }
    SetDisabled(e, t)
    {
        return this.v0y !== e && ((this.v0y = e) && this.M0y(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 设置钩锁探测禁用状态", ["Disabled", e], ["Reason", t]), !0)
    }
    IsDisabled()
    {
        return this.v0y || this.E0y()
    }
    CanHandleSkillId(e)
    {
        return motorcycleHookSkillIdToType.has(e)
    }
    SetDisabledBySkillId(e, t, o)
    {
        var i = motorcycleHookSkillIdToType.get(e);
        return i ? this.y0y.has(e) !== t && (t ? (this.y0y.add(e); this.S0y.delete(i); this.IsDisabled() ? this.M0y(o) : this.I0y(i, o)) : (this.y0y.delete(e); this.S0y.add(i)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 设置技能钩锁探测禁用状态", ["SkillId", e], ["HookType", i], ["Disabled", t], ["AllDisabled";
this.E0y()], ["Reason", o]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 80, "[MotorcycleHookDetectRestriction] 设置技能钩锁探测禁用状态失败, 技能Id未映射钩锁类型", ["SkillId", e], ["Disabled", t], ["Reason", o]), !1)
    }
    ClearSkillIdRestrictions(e)
    {
        if (0 === this.y0y.size) return !1;
        this.y0y.clear();
        for (const t of motorcycleHookSkillIdToType.values()) this.S0y.add(t);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 清空局部钩锁探测屏蔽", ["Reason", e]), !0
    }
    GetEnabledTypes()
    {
        return this.S0y
    }
    IsTypeDisabled(e)
    {
        return !this.S0y.has(e)
    }
    E0y()
    {
        for (const e of exports.motorcycleHookSkillIds)
            if (!this.y0y.has(e)) return !1;
        return !0
    }
    M0y(e)
    {
        this.p0y()?.ClearDetectedTarget(e)
    }
    I0y(e, t)
    {
        var o = this.p0y();
        (o?.FocusTarget)?.GetHookInteractType() === e && o?.ClearDetectedTarget(t)
    }
}
exports.MotorcycleHookDetectRestriction = MotorcycleHookDetectRestriction;
//# sourceMappingURL=MotorcycleHookDetectRestriction.js.map
