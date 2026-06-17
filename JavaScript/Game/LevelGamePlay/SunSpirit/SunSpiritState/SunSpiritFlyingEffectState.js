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
        super(t, i), this.WaitBeforeFlyDuration = e, this.FlyingDuration = s, this.cz = Vector_1.Vector
        .Create(), this.e7o = Quat_1.Quat.Create(), this.UYf = 0, this.xYf = 0, this.GQm = 0, this.BYf = 0, this
            .kYf = 0, this.heg = 0, this._eg = 0, this.ueg = 0, this.ceg = 0, this.meg = 0, this.IsInterrupt = !
            1, this.KeepEffect = !1, this.FlyingTargetGetter = void 0, this.FlyingFinishCallback = void 0, this
            .FlyingInterruptCallback = void 0, this.NDg = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: 飞行中遇到传送或切场景，直接尝试设置到终点并结束", [
                    "SunSpiritId", this.SunSpiritData.SunSpiritId
                ], ["SunSpiritConfigId", this.SunSpiritData.ConfigId]);
                var t = this.cz,
                    i = this.e7o;
                this.FlyingTargetGetter?.(t, i) && this.SunSpiritData.SetLocationAndRotation(t, i), this
                    .OnSunSpiritFlyToTargetEnd(!1, !0)
            }
    }
    OnEnter() {
        var t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        return !!t && (this.cz.Reset(), this.e7o.Reset(), this.heg = t.FlyingEffectMaxDist * t
            .FlyingEffectMaxDist, this.ceg = t.FlyingEffectMinDist * t.FlyingEffectMinDist, this.ueg = t
            .FlyingEffectUpdateFailMaxCount, this._eg = t.FlyingEffectUpdateFailMaxTimeSec, this.meg = t
            .FlyingEffectMaxFlyingDuration, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .TeleportStart, this.NDg) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .TeleportStart, this.NDg), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .LeaveInstanceDungeon, this.NDg) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .LeaveInstanceDungeon, this.NDg), !0)
    }
    OnExit() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportStart, this.NDg) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.NDg), EventSystem_1.EventSystem
            .Has(EventDefine_1.EEventName.LeaveInstanceDungeon, this.NDg) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.LeaveInstanceDungeon, this.NDg), this.KeepEffect || (EffectSystem_1
                .EffectSystem.StopEffectById(this.GQm, "SunSpiritFlyToTargetEnd", !1), this.GQm = 0), this
            .IsInterrupt ? this.FlyingInterruptCallback?.() : this.FlyingFinishCallback?.()
    }
    Csm(t) {
        this.UYf += t, this.UYf > this._eg && (++this.xYf > this.ueg ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "SunSpirit", 39, "日灵: 飞行中错误累积超时，直接结束", ["SunSpiritId", this.SunSpiritData.SunSpiritId],
            ["SunSpiritConfigId", this.SunSpiritData.ConfigId]), this.OnSunSpiritFlyToTargetEnd(!1,
            !0)) : this.UYf = 0)
    }
    OnTick(t) {
        var i, e, s, r, n;
        ModelManager_1.ModelManager.TeleportModel?.IsTeleport || !ModelManager_1.ModelManager.GameModeModel
            ?.WorldDoneAndLoadingClosed ? this.NDg() : this.BYf < this.WaitBeforeFlyDuration ? (this.BYf =
                MathUtils_1.MathUtils.Clamp(this.BYf + t, 0, this.WaitBeforeFlyDuration), this.SunSpiritData
                .GetSunSpiritPerform() instanceof SunSpiritNonePerform_1.SunSpiritNonePerform || (i =
                    Transform_1.Transform.Create(), this.SunSpiritData.GetSunSpiritPerform()
                    .GetTransform(i), this.SunSpiritData.ChangeSunSpiritPerform(new SunSpiritNonePerform_1
                        .SunSpiritNonePerform(this.SunSpiritData, i)))) : (this.kYf = MathUtils_1.MathUtils
                .Clamp(this.kYf + t, 0, this.FlyingDuration), this.SunSpiritData
            .GetSunSpiritPerform() instanceof SunSpiritEffectPerform_1.SunSpiritEffectPerform || (i =
                    Transform_1.Transform.Create(), this.SunSpiritData.GetSunSpiritPerform()
                    .GetTransform(i), this.SunSpiritData.ChangeSunSpiritPerform(new SunSpiritEffectPerform_1
                        .SunSpiritEffectPerform(this.SunSpiritData, i))), i = this.cz, e = this.e7o, this
                .FlyingTargetGetter?.(i, e) && (s = this.SunSpiritData.Location, r = this.SunSpiritData
                    .Quaternion, s) && r ? (this.UYf = 0, this.xYf = 0, this.kYf > this.meg ? (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 飞行时间过长，直接完成", ["SunSpiritId",
                        this.SunSpiritData.SunSpiritId
                    ], ["SunSpiritConfigId", this.SunSpiritData.ConfigId], ["Pos", i], ["Rot", e]), this
                    .SunSpiritData.SetLocationAndRotation(i, e), this.OnSunSpiritFlyToTargetEnd(!1, !1)) : (
                    n = Vector_1.Vector.DistSquared(s, i)) > this.heg || n < this.ceg ? (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("SunSpirit", 39, "日灵: 飞行距离过长或过短，直接完成", ["SunSpiritId",
                        this.SunSpiritData.SunSpiritId
                    ], ["SunSpiritConfigId", this.SunSpiritData.ConfigId], ["Pos", i], ["Rot", e]), this
                    .SunSpiritData.SetLocationAndRotation(i, e), this.OnSunSpiritFlyToTargetEnd(!1, !1)) : (
                    n = this.FlyingDuration - this.kYf, n = MathUtils_1.MathUtils.Clamp(t / n, 0, 1),
                    Vector_1.Vector.Lerp(s, i, n, i), Quat_1.Quat.Slerp(r, e, n, e), this.SunSpiritData
                    .SetLocationAndRotation(i, e), 2 <= (ModelManager_1.ModelManager.SundryModel
                        ?.GetModuleDebugLevel(DEBUG_KEY) ?? 0) && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "SunSpirit", 39, "日灵: 飞行中信息", ["SunSpiritId", this.SunSpiritData.SunSpiritId], [
                            "SunSpiritConfigId", this.SunSpiritData.ConfigId
                        ], ["Pos", i], ["Rot", e]))) : this.Csm(t))
    }
    IsSameState(t) {
        return super.IsSameState(t) && t instanceof SunSpiritFlyingEffectState && this.FlyingTargetGetter === t
            .FlyingTargetGetter && this.FlyingFinishCallback === t.FlyingFinishCallback && this
            .FlyingInterruptCallback === t.FlyingInterruptCallback
    }
    OnSunSpiritFlyToTargetEnd(t = !1, i = !1) {
        this.KeepEffect = t, this.IsInterrupt = i, this.IsFinished = !0
    }
}
exports.SunSpiritFlyingEffectState = SunSpiritFlyingEffectState;
//# sourceMappingURL=SunSpiritFlyingEffectState.js.map
