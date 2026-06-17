"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameShipController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RhythmGameModel_1 = require("./RhythmGameModel"),
    fireEffectSocketName = FNameUtil_1.FNameUtil.GetDynamicFName("Bone_Prop001"),
    HIT_LOCK_EFFECT_DESTROY_TIME = 500;
class RhythmGameShipController {
    static Initialize(e) {
        RhythmGameShipController.s7g = e, RhythmGameShipController.nMC = e.SkeletalMesh?.GetAnimInstance(),
            RhythmGameShipController.sMC(), RhythmGameShipController.SpawnLockIcon(), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, RhythmGameShipController.BVC)
    }
    static Release() {
        if (RhythmGameShipController.s7g = void 0, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnRhythmGameSpeedLevelConfigIndexChanged, RhythmGameShipController.BVC) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged,
                RhythmGameShipController.BVC), -1 !== RhythmGameShipController.kVC && (EffectSystem_1.EffectSystem
                .StopEffectById(RhythmGameShipController.kVC, "[RhythmGameShipController] Release Fire Effect", !1),
                RhythmGameShipController.kVC = -1), -1 !== RhythmGameShipController.qVC && this.GVC(), 0 <
            RhythmGameShipController.OVC.length) {
            for (const e of RhythmGameShipController.OVC) EffectSystem_1.EffectSystem.StopEffectById(e,
                "[RhythmGameShipController] Stop High Speed Effect", !1);
            RhythmGameShipController.OVC.length = 0
        }
        if (0 < RhythmGameShipController.FVC.length) {
            for (const t of RhythmGameShipController.FVC) EffectSystem_1.EffectSystem.StopEffectById(t,
                "[RhythmGameShipController] Stop Fever Effect", !1);
            RhythmGameShipController.FVC.length = 0
        } - 1 !== RhythmGameShipController.NVC && (EffectSystem_1.EffectSystem.StopEffectById(
                    RhythmGameShipController.NVC, "[RhythmGameShipController] Release Hit Lock Effect", !1),
                RhythmGameShipController.NVC = -1), -1 !== RhythmGameShipController.VVC && this.HVC(),
            RhythmGameShipController.jVC && (TimerSystem_1.TimerSystem.Remove(RhythmGameShipController.jVC),
                RhythmGameShipController.jVC = void 0), RhythmGameShipController.StopLockIconEffect()
    }
    static WVC(e, t, h, o, r) {
        e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils
            .DefaultTransformDouble, e, t), t = EffectSystem_1.EffectSystem.GetEffectActor(e);
        return t && (t.K2_AttachToComponent(h, o, 2, 2, 2, !1), r) && r(t), e
    }
    static D9f(e, t) {
        -1 !== e && EffectSystem_1.EffectSystem.StopEffectById(e, t, !1)
    }
    static sMC() {
        var e;
        RhythmGameShipController.s7g ? (e = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()
            ?.FireEffectDa.ToAssetPathName()) ? (this.D9f(RhythmGameShipController.kVC,
                "[RhythmGameShipController] Play New Fire Effect"), RhythmGameShipController.kVC = -1,
            RhythmGameShipController.kVC = this.WVC(e, "[RhythmGameShipController] Play New Fire Effect",
                RhythmGameShipController.s7g.SkeletalMesh, fireEffectSocketName, e => {
                    var t = new UE.TransformDouble;
                    t.SetRotation(new UE.Rotator(0, 90, 0)
                        .Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
                })) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] FireEffectPath is null") : Log_1.Log.CheckError() && Log_1.Log.Error(
            "RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static KVC() {
        if (RhythmGameShipController.s7g) {
            if (!(0 < RhythmGameShipController.OVC.length))
                for (const e of RhythmGameModel_1.rhythmGameHighSpeedEffect) RhythmGameShipController.OVC.push(this
                    .WVC(e, "[RhythmGameShipController] Spawn High Speed Effect", RhythmGameShipController.s7g
                        .SkeletalMesh))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] ShipActor is null")
    }
    static QVC() {
        for (const e of RhythmGameShipController.OVC) EffectSystem_1.EffectSystem.StopEffectById(e,
            "[RhythmGameShipController] Stop High Speed Effect", !1);
        RhythmGameShipController.OVC.length = 0
    }
    static XVC() {
        if (RhythmGameShipController.s7g) {
            if (!(0 < RhythmGameShipController.FVC.length))
                for (const e of RhythmGameModel_1.rhythmGameFeverEffect) RhythmGameShipController.FVC.push(this.WVC(
                    e, "[RhythmGameShipController] Spawn Fever Effect", RhythmGameShipController.s7g
                    .SkeletalMesh))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] ShipActor is null")
    }
    static YVC() {
        for (const e of RhythmGameShipController.FVC) EffectSystem_1.EffectSystem.StopEffectById(e,
            "[RhythmGameShipController] Stop Fever Effect", !1);
        RhythmGameShipController.FVC.length = 0
    }
    static zVC() {
        var e, t, h, o;
        RhythmGameShipController.s7g ? -1 === RhythmGameShipController.qVC && ((e = ControllerHolder_1
                .ControllerHolder.RhythmGameController.GetSplineActor()) ? (o = ModelManager_1.ModelManager
                .RhythmGameModel.CurSplineComponent, t = ControllerHolder_1.ControllerHolder
                .RhythmGameController.GetRhythmGameShipController()
                .GetCurrentSplineDistance(), (h = new UE.TransformDouble)
                .SetLocation(o.D_GetLocationAtDistanceAlongSpline(t, 1)), h.SetRotation(o
                    .GetRotationAtDistanceAlongSpline(t, 1)
                    .Quaternion()), RhythmGameShipController.qVC = EffectSystem_1.EffectSystem.SpawnEffect(
                    GlobalData_1.GlobalData.World, h, RhythmGameModel_1.RHYTHM_GAME_FIREWORKS_EFFECT,
                    "[RhythmGameShipController] Spawn Fireworks Effect"), (o = EffectSystem_1.EffectSystem
                    .GetEffectActor(RhythmGameShipController.qVC)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !
                1), AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_FIREWORKS_EVENT_NAME)) :
            Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
                "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static GVC() {
        this.D9f(RhythmGameShipController.qVC, "[RhythmGameShipController] Stop Fireworks Effect"),
            RhythmGameShipController.qVC = -1
    }
    static JVC() {
        var e, t, h, o;
        RhythmGameShipController.s7g ? -1 === RhythmGameShipController.VVC && ((e = ControllerHolder_1
            .ControllerHolder.RhythmGameController.GetSplineActor()) ? (o = ModelManager_1.ModelManager
            .RhythmGameModel.CurSplineComponent, t = ControllerHolder_1.ControllerHolder
            .RhythmGameController.GetRhythmGameShipController()
            .GetCurrentSplineDistance(), (h = new UE.TransformDouble)
            .SetLocation(o.D_GetLocationAtDistanceAlongSpline(t, 1)), h.SetRotation(o
                .GetRotationAtDistanceAlongSpline(t, 1)
                .Quaternion()), RhythmGameShipController.VVC = EffectSystem_1.EffectSystem.SpawnEffect(
                GlobalData_1.GlobalData.World, h, RhythmGameModel_1.RHYTHM_GAME_SPARKS_LINE_EFFECT,
                "[RhythmGameShipController] Spawn Sparks Line Effect"), (o = EffectSystem_1.EffectSystem
                .GetEffectActor(RhythmGameShipController.VVC)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1)
            ) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static HVC() {
        this.D9f(RhythmGameShipController.VVC, "[RhythmGameShipController] Stop Sparks Line Effect"),
            RhythmGameShipController.VVC = -1
    }
    static SpawnLockIcon() {
        if (RhythmGameShipController.s7g) {
            if (!(0 < RhythmGameShipController.$VC.length))
                for (let e = 0; e < 2; e++) {
                    var t = RhythmGameModel_1.rhythmGameLockIconEffect[e];
                    t ? (t = RhythmGameShipController.WVC(t, "[RhythmGameShipController] Spawn Lock Icon",
                        RhythmGameShipController.s7g.SkeletalMesh, void 0, e => {
                            var t = RhythmGameShipController.s7g.SkeletalMesh.D_GetRelativeTransform()
                                .Inverse();
                            t.SetRotation(new UE.Rotator(0, 0, 0)
                                .Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
                        }), RhythmGameShipController.$VC.push(t)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "RhythmGame", 31, "[RhythmGameShipController] LockIconEffect is null")
                }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] ShipActor is null")
    }
    static StopLockIconEffect() {
        for (const e of RhythmGameShipController.$VC) EffectSystem_1.EffectSystem.IsValid(e) && EffectSystem_1
            .EffectSystem.StopEffectById(e, "[RhythmGameShipController] Release Lock Icon", !1);
        RhythmGameShipController.$VC.length = 0
    }
    static TriggerHitLockEffect() {
        var e;
        RhythmGameShipController.s7g ? 0 === RhythmGameShipController.$VC.length ? Log_1.Log.CheckInfo() && Log_1
            .Log.Info("RhythmGame", 31,
                "[RhythmGameShipController] LockIconEffectHandles is empty, no need to trigger hit lock effect") : (
                e = RhythmGameModel_1.rhythmGameLockIconEffect[2]) ? (RhythmGameShipController.jVC && (TimerSystem_1
                    .TimerSystem.Remove(RhythmGameShipController.jVC), RhythmGameShipController.jVC = void 0), -
                1 !== RhythmGameShipController.NVC && (this.D9f(RhythmGameShipController.NVC,
                    "[RhythmGameShipController] Trigger Hit Lock Effect"), RhythmGameShipController.NVC = -1),
                RhythmGameShipController.NVC = this.WVC(e, "[RhythmGameShipController] Trigger Hit Lock Effect",
                    RhythmGameShipController.s7g.SkeletalMesh, void 0, e => {
                        var t = RhythmGameShipController.s7g.SkeletalMesh.D_GetRelativeTransform()
                            .Inverse();
                        t.SetRotation(new UE.Rotator(0, 0, 0)
                            .Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
                    }), this.jVC = TimerSystem_1.TimerSystem.Delay(() => {
                    -1 !== RhythmGameShipController.NVC && (EffectSystem_1.EffectSystem.StopEffectById(
                            RhythmGameShipController.NVC,
                            "[RhythmGameShipController] Destroy Hit Lock Effect", !1),
                        RhythmGameShipController.NVC = -1), this.jVC = void 0
                }, HIT_LOCK_EFFECT_DESTROY_TIME)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
                "[RhythmGameShipController] HitLockEffect is null") : Log_1.Log.CheckError() && Log_1.Log.Error(
                "RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static SpawnStartTrailEffect() {
        var e, t, h, o;
        RhythmGameShipController.s7g ? -1 === RhythmGameShipController.VVC && ((e = ControllerHolder_1
                    .ControllerHolder.RhythmGameController.GetSplineActor()) ? (h = ModelManager_1.ModelManager
                    .RhythmGameModel.CurSplineComponent, o = ControllerHolder_1.ControllerHolder
                    .RhythmGameController.GetRhythmGameShipController()
                    .GetCurrentSplineDistance(), (t = new UE.TransformDouble)
                    .SetLocation(h.D_GetLocationAtDistanceAlongSpline(o, 1)), t.SetRotation(h
                        .GetRotationAtDistanceAlongSpline(o, 1)
                        .Quaternion()), h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World,
                        t, RhythmGameModel_1.RHYTHM_GAME_START_TRAIL_EFFECT,
                        "[RhythmGameShipController] Spawn Start Trail Effect"), (o = EffectSystem_1.EffectSystem
                        .GetEffectActor(h)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1)) : Log_1.Log
            .CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] SplineActor is null")) :
            Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
                "[RhythmGameShipController] ShipActor is null")
    }
    static TriggerTranslationAnim(e) {
        RhythmGameShipController.nMC ? e ? (RhythmGameShipController.nMC.InputMoveL = !0, RhythmGameShipController
            .nMC.Horzontal = -1, TimerSystem_1.TimerSystem.Delay(() => {
                RhythmGameShipController.nMC.InputMoveL = !1
            }, 20)) : (RhythmGameShipController.nMC.InputMoveR = !0, RhythmGameShipController.nMC.Horzontal = 1,
            TimerSystem_1.TimerSystem.Delay(() => {
                RhythmGameShipController.nMC.InputMoveR = !1
            }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerRollAnim(e) {
        RhythmGameShipController.nMC ? e ? (RhythmGameShipController.nMC.InputRollL = !0, TimerSystem_1.TimerSystem
            .Delay(() => {
                RhythmGameShipController.nMC.InputRollL = !1
            }, 20)) : (RhythmGameShipController.nMC.InputRollR = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.nMC.InputRollR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerJumpAnim() {
        RhythmGameShipController.nMC ? (RhythmGameShipController.nMC.InputJump = !0, Log_1.Log.CheckInfo() && Log_1
                .Log.Info("RhythmGame", 31, "[RhythmGameShipController] Horzontal Jump", ["Horzontal",
                    RhythmGameShipController.nMC.Horzontal
                ], ["ms", ControllerHolder_1.ControllerHolder.RhythmGameController.GetCurrentBeatDurationMs()]),
                TimerSystem_1.TimerSystem.Delay(() => {
                    RhythmGameShipController.nMC.InputJump = !1
                }, 20), TimerSystem_1.TimerSystem.Delay(() => {
                    RhythmGameShipController.nMC.Horzontal = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "RhythmGame", 31, "[RhythmGameShipController] Horzontal", ["Horzontal",
                            RhythmGameShipController.nMC.Horzontal
                        ])
                }, ControllerHolder_1.ControllerHolder.RhythmGameController.GetCurrentBeatDurationMs())) : Log_1.Log
            .CheckError() && Log_1.Log.Error("RhythmGame", 31,
                "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerLineHit() {
        RhythmGameShipController.nMC ? (RhythmGameShipController.qbC ? (RhythmGameShipController.nMC.InputRollL3 = !
                0, TimerSystem_1.TimerSystem.Delay(() => {
                    RhythmGameShipController.nMC && (RhythmGameShipController.nMC.InputRollL3 = !1)
                }, 20)) : (RhythmGameShipController.nMC.InputRollR3 = !0, TimerSystem_1.TimerSystem.Delay(
        () => {
                RhythmGameShipController.nMC && (RhythmGameShipController.nMC.InputRollR3 = !1)
            }, 20)), RhythmGameShipController.qbC = !RhythmGameShipController.qbC) : Log_1.Log.CheckError() && Log_1
            .Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerTunnelTranslationAnim(e) {
        RhythmGameShipController.nMC ? e ? (RhythmGameShipController.nMC.InputSwingL = !0, TimerSystem_1.TimerSystem
            .Delay(() => {
                RhythmGameShipController.nMC.InputSwingL = !1
            }, 20)) : (RhythmGameShipController.nMC.InputSwingR = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.nMC.InputSwingR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "[RhythmGameShipController] ShipAnimInstance is null")
    }
}(exports.RhythmGameShipController = RhythmGameShipController)
.s7g = void 0, RhythmGameShipController.nMC = void 0, RhythmGameShipController.kVC = -1, RhythmGameShipController
    .qbC = !0, RhythmGameShipController.$VC = [], RhythmGameShipController.NVC = -1, RhythmGameShipController.jVC =
    void 0, RhythmGameShipController.OVC = [], RhythmGameShipController.FVC = [], RhythmGameShipController.qVC = -1,
    RhythmGameShipController.VVC = -1, RhythmGameShipController.BVC = e => {
        RhythmGameShipController.sMC(), 3 <= e ? RhythmGameShipController.KVC() : RhythmGameShipController.QVC(), 4 <=
            e ? (RhythmGameShipController.XVC(), RhythmGameShipController.zVC(), RhythmGameShipController.JVC()) : (
                RhythmGameShipController.YVC(), RhythmGameShipController.GVC(), RhythmGameShipController.HVC())
    };
//# sourceMappingURL=RhythmGameShipController.js.map
