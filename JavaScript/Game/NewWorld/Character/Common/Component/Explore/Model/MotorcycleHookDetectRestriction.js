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
        this.vXv = e;
        this.yXv = !1;
        this.SXv = new Set;
        this.MXv = new Set(motorcycleHookSkillIdToType.values())
    }
    SetDisabled(e, t)
    {
        return this.yXv !== e && ((this.yXv = e) && this.EXv(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 设置钩锁探测禁用状态", ["Disabled", e], ["Reason", t]), !0)
    }
    IsDisabled()
    {
        return this.yXv || this.IXv()
    }
    CanHandleSkillId(e)
    {
        return motorcycleHookSkillIdToType.has(e)
    }
    SetDisabledBySkillId(e, t, o)
    {
        var i = motorcycleHookSkillIdToType.get(e);
        return i ? this.SXv.has(e) !== t && (t ? (this.SXv.add(e); this.MXv.delete(i); this.IsDisabled() ? this.EXv(o) : this.TXv(i, o)) : (this.SXv.delete(e); this.MXv.add(i)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 设置技能钩锁探测禁用状态", ["SkillId", e], ["HookType", i], ["Disabled", t], ["AllDisabled";
this.IXv()], ["Reason", o]), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 80, "[MotorcycleHookDetectRestriction] 设置技能钩锁探测禁用状态失败, 技能Id未映射钩锁类型", ["SkillId", e], ["Disabled", t], ["Reason", o]), !1)
    }
    ClearSkillIdRestrictions(e)
    {
        if (0 === this.SXv.size) return !1;
        this.SXv.clear();
        for (const t of motorcycleHookSkillIdToType.values()) this.MXv.add(t);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 80, "[MotorcycleHookDetectRestriction] 清空局部钩锁探测屏蔽", ["Reason", e]), !0
    }
    GetEnabledTypes()
    {
        return this.MXv
    }
    IsTypeDisabled(e)
    {
        return !this.MXv.has(e)
    }
    IXv()
    {
        for (const e of exports.motorcycleHookSkillIds)
            if (!this.SXv.has(e)) return !1;
        return !0
    }
    EXv(e)
    {
        this.vXv()?.ClearDetectedTarget(e)
    }
    TXv(e, t)
    {
        var o = this.vXv();
        (o?.FocusTarget)?.GetHookInteractType() === e && o?.ClearDetectedTarget(t)
    }
}
exports.MotorcycleHookDetectRestriction = MotorcycleHookDetectRestriction;
//# sourceMappingURL=MotorcycleHookDetectRestriction.js.map
