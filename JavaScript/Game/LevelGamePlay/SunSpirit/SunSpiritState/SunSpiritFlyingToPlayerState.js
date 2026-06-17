"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritFlyingToPlayerState = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SunSpiritFlyingEffectState_1 = require("./SunSpiritFlyingEffectState"),
    SunSpiritOccupiedByPlayerState_1 = require("./SunSpiritOccupiedByPlayerState");
class SunSpiritFlyingToPlayerState extends SunSpiritFlyingEffectState_1.SunSpiritFlyingEffectState {
    constructor(t, i, r, e, a, n) {
        super(2, t, i, r), this.GearConfigId = e, this.GearSocketIndex = a, this.feg = 0, this
            .FlyingTargetGetter = (t, i) => (this.qYf() || (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "SunSpirit", 39,
                "日灵: SunSpiritFlyingToPlayerState.FlyingTargetGetter缓存的目标位置已过时，重新查询可用位置", [
                    "SpiritConfigId", this.SunSpiritData.ConfigId
                ]), this.geg()), this.dqf && this.mqf ? (t.DeepCopy(this.dqf), i.DeepCopy(this.mqf), !0) : (
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39,
                    "日灵: SunSpiritFlyingToPlayerState.FlyingTargetGetter缓存的目标位置为空", ["SpiritConfigId", this
                        .SunSpiritData.ConfigId
                    ]), !1)), this.dqf = void 0, this.mqf = void 0, this.FlyingFinishCallback = n, this
            .FlyingInterruptCallback = n
    }
    qYf() {
        if (!this.dqf || !this.mqf) return !1;
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (!t) return !1;
        if (this.dqf.IsZero() || t.ActorLocationProxy.IsZero()) return !1;
        if (MathUtils_1.MathUtils.VectorDistanceSquared(this.dqf, t.ActorLocationProxy) > this.feg) return !1;
        var t = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem,
            i = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        if (t && i && t.QueryUsablePositionForBoid(this.dqf.ToUeVectorOld(), 0, i
                .AroundPlayerPosQueryBoidRadius, 1)
            .IsZero()) return !1;
        return !0
    }
    geg() {
        var t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        if (t) {
            var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
            if (i) {
                var r = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem;
                if (r) {
                    r = r.QueryUsablePositionForBoid(i.ActorLocationProxy.ToUeVectorOld(), t
                        .AroundPlayerPosQueryRadius, t.AroundPlayerPosQueryBoidRadius, t
                        .AroundPlayerPosQueryMaxTryCount);
                    if (!r.IsZero()) return this.dqf && this.mqf || (this.dqf = Vector_1.Vector.Create(), this
                        .mqf = Quat_1.Quat.Create()), this.dqf.DeepCopy(r), void this.mqf.FromUeQuat(i
                        .ActorQuatProxy)
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39,
                    "日灵: SunSpiritFlyingToPlayerState.UpdateFlyingTargetCache 查找角色附近的可用位置失败", [
                        "SpiritConfigId", this.SunSpiritData.ConfigId
                    ], ["TargetLocation", i.ActorLocationProxy])
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39,
                "日灵: SunSpiritFlyingToPlayerState.UpdateFlyingTargetCache 更新目标位置失败，找不到目标角色", [
                    "SpiritConfigId", this.SunSpiritData.ConfigId
                ])
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39,
            "日灵: SunSpiritFlyingToPlayerState.UpdateFlyingTargetCache 更新目标位置失败，配置获取失败", ["SpiritConfigId",
                this.SunSpiritData.ConfigId
            ]);
        this.dqf = void 0, this.mqf = void 0
    }
    OnSunSpiritFlyToTargetEnd(t = !1, i = !1) {
        super.OnSunSpiritFlyToTargetEnd(t, i), this.SunSpiritData.StopAllAndSetNextSunSpiritState(
            new SunSpiritOccupiedByPlayerState_1.SunSpiritOccupiedByPlayerState(this.SunSpiritData))
    }
    OnEnter() {
        super.OnEnter();
        var t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        if (!t) return !1;
        if (this.feg = t.FlyFromGearToPlayerMaxOffsetForReQueryTargetLoc * t
            .FlyFromGearToPlayerMaxOffsetForReQueryTargetLoc, !this.SunSpiritData.Transform || this
            .SunSpiritData.Transform.GetLocation()
            .IsZero()) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39,
                "日灵: SunSpiritFlyingToPlayerState.OnEnter 找不到已有位置，重设飞行起点", ["SpiritConfigId", this
                    .SunSpiritData.ConfigId
                ]);
            var t = Vector_1.Vector.Create(),
                i = Quat_1.Quat.Create();
            if (!(ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.GearConfigId)
                    ?.Entity?.GetComponent(349))
                ?.GetSunSpiritSocketLocAndRot(this.GearSocketIndex, t, i)) return Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("SunSpirit", 39, "日灵: SunSpiritFlyingToPlayerState.OnEnter 重设飞行起点位置失败", [
                    "SpiritConfigId", this.SunSpiritData.ConfigId
                ]), !1;
            this.SunSpiritData.SetLocationAndRotation(t, i)
        }
        return !0
    }
}
exports.SunSpiritFlyingToPlayerState = SunSpiritFlyingToPlayerState;
//# sourceMappingURL=SunSpiritFlyingToPlayerState.js.map
