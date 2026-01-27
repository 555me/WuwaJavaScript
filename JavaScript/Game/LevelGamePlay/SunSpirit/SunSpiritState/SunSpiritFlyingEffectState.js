"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritFlyingEffectState = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SunSpiritEffectPerform_1 = require("../SunSpiritPerform/SunSpiritEffectPerform"),
    SunSpiritNonePerform_1 = require("../SunSpiritPerform/SunSpiritNonePerform"),
    SunSpiritBaseState_1 = require("./SunSpiritBaseState"),
    DEBUG_KEY = "SunSpirit";
class SunSpiritFlyingEffectState extends SunSpiritBaseState_1.SunSpiritBaseState {
    constructor(t, i, e, s) {
        super(t, i), this.WaitBeforeFlyDuration = e, this.FlyingDuration = s, this.cz = Vector_1.Vector.Create(), this.e7o = Quat_1.Quat.Create(), this.M8f = 0, this.E8f = 0, this.V$m = 0, this.I8f = 0, this.T8f = 0, this.F9f = 0, this.N9f = 0, this.V9f = 0, this.H9f = 0, this.j9f = 0, this.IsInterrupt = !1, this.KeepEffect = !1, this.FlyingTargetGetter = void 0, this.FlyingFinishCallback = void 0, this.FlyingInterruptCallback = void 0, this.Btg = () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 飞行中遇到传送或切场景，直接尝试设置到终点并结束", ["SunSpiritId", this.SunSpiritData.SunSpiritId], ["SunSpiritConfigId", this.SunSpiritData.ConfigId]);
            var t = this.cz,
                i = this.e7o;
            this.FlyingTargetGetter?.(t, i) && this.SunSpiritData.SetLocationAndRotation(t, i), this.OnSunSpiritFlyToTargetEnd(!1, !0)
        }
    }
    OnEnter() {
        var t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        return !!t && (this.cz.Reset(), this.e7o.Reset(), this.F9f = t.FlyingEffectMaxDist * t.FlyingEffectMaxDist, this.H9f = t.FlyingEffectMinDist * t.FlyingEffectMinDist, this.V9f = t.FlyingEffectUpdateFailMaxCount, this.N9f = t.FlyingEffectUpdateFailMaxTimeSec, this.j9f = t.FlyingEffectMaxFlyingDuration, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportStart, this.Btg) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart, this.Btg), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.LeaveInstanceDungeon, this.Btg) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LeaveInstanceDungeon, this.Btg), !0)
    }
    OnExit() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportStart, this.Btg) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.Btg), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.LeaveInstanceDungeon, this.Btg) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LeaveInstanceDungeon, this.Btg), this.KeepEffect || (EffectSystem_1.EffectSystem.StopEffectById(this.V$m, "SunSpiritFlyToTargetEnd", !1), this.V$m = 0), this.IsInterrupt ? this.FlyingInterruptCallback?.() : this.FlyingFinishCallback?.()
    }
    Csm(t) {
        this.M8f += t, this.M8f > this.N9f && (++this.E8f > this.V9f ? (Log_1.Log.CheckError() && Log_1.Log.Error("SunSpirit", 39, "日灵: 飞行中错误累积超时，直接结束", ["SunSpiritId", this.SunSpiritData.SunSpiritId], ["SunSpiritConfigId", this.SunSpiritData.ConfigId]), this.OnSunSpiritFlyToTargetEnd(!1, !0)) : this.M8f = 0)
    }
    OnTick(t) {
        var i, e, s, r, n;
        ModelManager_1.ModelManager.TeleportModel?.IsTeleport || !ModelManager_1.ModelManager.GameModeModel?.WorldDoneAndLoadingClosed ? this.Btg() : this.I8f < this.WaitBeforeFlyDuration ? (this.I8f = MathUtils_1.MathUtils.Clamp(this.I8f + t, 0, this.WaitBeforeFlyDuration), this.SunSpiritData.GetSunSpiritPerform() instanceof SunSpiritNonePerform_1.SunSpiritNonePerform || (i = Transform_1.Transform.Create(), this.SunSpiritData.GetSunSpiritPerform().GetTransform(i), this.SunSpiritData.ChangeSunSpiritPerform(new SunSpiritNonePerform_1.SunSpiritNonePerform(this.SunSpiritData, i)))) : (this.T8f = MathUtils_1.MathUtils.Clamp(this.T8f + t, 0, this.FlyingDuration), this.SunSpiritData.GetSunSpiritPerform() instanceof SunSpiritEffectPerform_1.SunSpiritEffectPerform || (i = Transform_1.Transform.Create(), this.SunSpiritData.GetSunSpiritPerform().GetTransform(i), this.SunSpiritData.ChangeSunSpiritPerform(new SunSpiritEffectPerform_1.SunSpiritEffectPerform(this.SunSpiritData, i))), i = this.cz, e = this.e7o, this.FlyingTargetGetter?.(i, e) && (s = this.SunSpiritData.Location, r = this.SunSpiritData.Quaternion, s) && r ? (this.M8f = 0, this.E8f = 0, this.T8f > this.j9f ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 飞行时间过长，直接完成", ["SunSpiritId", this.SunSpiritData.SunSpiritId], ["SunSpiritConfigId", this.SunSpiritData.ConfigId], ["Pos", i], ["Rot", e]), this.SunSpiritData.SetLocationAndRotation(i, e), this.OnSunSpiritFlyToTargetEnd(!1, !1)) : (n = Vector_1.Vector.DistSquared(s, i)) > this.F9f || n < this.H9f ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 飞行距离过长或过短，直接完成", ["SunSpiritId", this.SunSpiritData.SunSpiritId], ["SunSpiritConfigId", this.SunSpiritData.ConfigId], ["Pos", i], ["Rot", e]), this.SunSpiritData.SetLocationAndRotation(i, e), this.OnSunSpiritFlyToTargetEnd(!1, !1)) : (n = this.FlyingDuration - this.T8f, n = MathUtils_1.MathUtils.Clamp(t / n, 0, 1), Vector_1.Vector.Lerp(s, i, n, i), Quat_1.Quat.Slerp(r, e, n, e), this.SunSpiritData.SetLocationAndRotation(i, e), 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(DEBUG_KEY) ?? 0) && Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 飞行中信息", ["SunSpiritId", this.SunSpiritData.SunSpiritId], ["SunSpiritConfigId", this.SunSpiritData.ConfigId], ["Pos", i], ["Rot", e]))) : this.Csm(t))
    }
    IsSameState(t) {
        return super.IsSameState(t) && t instanceof SunSpiritFlyingEffectState && this.FlyingTargetGetter === t.FlyingTargetGetter && this.FlyingFinishCallback === t.FlyingFinishCallback && this.FlyingInterruptCallback === t.FlyingInterruptCallback
    }
    OnSunSpiritFlyToTargetEnd(t = !1, i = !1) {
        this.KeepEffect = t, this.IsInterrupt = i, this.IsFinished = !0
    }
}
exports.SunSpiritFlyingEffectState = SunSpiritFlyingEffectState;
//# sourceMappingURL=SunSpiritFlyingEffectState.js.map