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
        RhythmGameShipController.s7g = e, RhythmGameShipController.EpC = e.SkeletalMesh?.GetAnimInstance(), RhythmGameShipController.IpC(), RhythmGameShipController.SpawnLockIcon(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, RhythmGameShipController.i4C)
    }
    static Release() {
        if (RhythmGameShipController.s7g = void 0, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, RhythmGameShipController.i4C) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, RhythmGameShipController.i4C), -1 !== RhythmGameShipController.r4C && (EffectSystem_1.EffectSystem.StopEffectById(RhythmGameShipController.r4C, "[RhythmGameShipController] Release Fire Effect", !1), RhythmGameShipController.r4C = -1), -1 !== RhythmGameShipController.o4C && this.n4C(), 0 < RhythmGameShipController.s4C.length) {
            for (const e of RhythmGameShipController.s4C) EffectSystem_1.EffectSystem.StopEffectById(e, "[RhythmGameShipController] Stop High Speed Effect", !1);
            RhythmGameShipController.s4C.length = 0
        }
        if (0 < RhythmGameShipController.a4C.length) {
            for (const t of RhythmGameShipController.a4C) EffectSystem_1.EffectSystem.StopEffectById(t, "[RhythmGameShipController] Stop Fever Effect", !1);
            RhythmGameShipController.a4C.length = 0
        } - 1 !== RhythmGameShipController.h4C && (EffectSystem_1.EffectSystem.StopEffectById(RhythmGameShipController.h4C, "[RhythmGameShipController] Release Hit Lock Effect", !1), RhythmGameShipController.h4C = -1), -1 !== RhythmGameShipController.l4C && this._4C(), RhythmGameShipController.u4C && (TimerSystem_1.TimerSystem.Remove(RhythmGameShipController.u4C), RhythmGameShipController.u4C = void 0), RhythmGameShipController.StopLockIconEffect()
    }
    static d4C(e, t, h, o, r) {
        e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, e, t), t = EffectSystem_1.EffectSystem.GetEffectActor(e);
        return t && (t.K2_AttachToComponent(h, o, 2, 2, 2, !1), r) && r(t), e
    }
    static D9f(e, t) {
        -1 !== e && EffectSystem_1.EffectSystem.StopEffectById(e, t, !1)
    }
    static IpC() {
        var e;
        RhythmGameShipController.s7g ? (e = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()?.FireEffectDa.ToAssetPathName()) ? (this.D9f(RhythmGameShipController.r4C, "[RhythmGameShipController] Play New Fire Effect"), RhythmGameShipController.r4C = -1, RhythmGameShipController.r4C = this.d4C(e, "[RhythmGameShipController] Play New Fire Effect", RhythmGameShipController.s7g.SkeletalMesh, fireEffectSocketName, e => {
            var t = new UE.TransformDouble;
            t.SetRotation(new UE.Rotator(0, 90, 0).Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] FireEffectPath is null") : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static m4C() {
        if (RhythmGameShipController.s7g) {
            if (!(0 < RhythmGameShipController.s4C.length))
                for (const e of RhythmGameModel_1.rhythmGameHighSpeedEffect) RhythmGameShipController.s4C.push(this.d4C(e, "[RhythmGameShipController] Spawn High Speed Effect", RhythmGameShipController.s7g.SkeletalMesh))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static g4C() {
        for (const e of RhythmGameShipController.s4C) EffectSystem_1.EffectSystem.StopEffectById(e, "[RhythmGameShipController] Stop High Speed Effect", !1);
        RhythmGameShipController.s4C.length = 0
    }
    static f4C() {
        if (RhythmGameShipController.s7g) {
            if (!(0 < RhythmGameShipController.a4C.length))
                for (const e of RhythmGameModel_1.rhythmGameFeverEffect) RhythmGameShipController.a4C.push(this.d4C(e, "[RhythmGameShipController] Spawn Fever Effect", RhythmGameShipController.s7g.SkeletalMesh))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static C4C() {
        for (const e of RhythmGameShipController.a4C) EffectSystem_1.EffectSystem.StopEffectById(e, "[RhythmGameShipController] Stop Fever Effect", !1);
        RhythmGameShipController.a4C.length = 0
    }
    static p4C() {
        var e, t, h, o;
        RhythmGameShipController.s7g ? -1 === RhythmGameShipController.o4C && ((e = ControllerHolder_1.ControllerHolder.RhythmGameController.GetSplineActor()) ? (o = ModelManager_1.ModelManager.RhythmGameModel.CurSplineComponent, t = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController().GetCurrentSplineDistance(), (h = new UE.TransformDouble).SetLocation(o.D_GetLocationAtDistanceAlongSpline(t, 1)), h.SetRotation(o.GetRotationAtDistanceAlongSpline(t, 1).Quaternion()), RhythmGameShipController.o4C = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, h, RhythmGameModel_1.RHYTHM_GAME_FIREWORKS_EFFECT, "[RhythmGameShipController] Spawn Fireworks Effect"), (o = EffectSystem_1.EffectSystem.GetEffectActor(RhythmGameShipController.o4C)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1), AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_FIREWORKS_EVENT_NAME)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static n4C() {
        this.D9f(RhythmGameShipController.o4C, "[RhythmGameShipController] Stop Fireworks Effect"), RhythmGameShipController.o4C = -1
    }
    static v4C() {
        var e, t, h, o;
        RhythmGameShipController.s7g ? -1 === RhythmGameShipController.l4C && ((e = ControllerHolder_1.ControllerHolder.RhythmGameController.GetSplineActor()) ? (o = ModelManager_1.ModelManager.RhythmGameModel.CurSplineComponent, t = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController().GetCurrentSplineDistance(), (h = new UE.TransformDouble).SetLocation(o.D_GetLocationAtDistanceAlongSpline(t, 1)), h.SetRotation(o.GetRotationAtDistanceAlongSpline(t, 1).Quaternion()), RhythmGameShipController.l4C = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, h, RhythmGameModel_1.RHYTHM_GAME_SPARKS_LINE_EFFECT, "[RhythmGameShipController] Spawn Sparks Line Effect"), (o = EffectSystem_1.EffectSystem.GetEffectActor(RhythmGameShipController.l4C)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static _4C() {
        this.D9f(RhythmGameShipController.l4C, "[RhythmGameShipController] Stop Sparks Line Effect"), RhythmGameShipController.l4C = -1
    }
    static SpawnLockIcon() {
        if (RhythmGameShipController.s7g) {
            if (!(0 < RhythmGameShipController.c4C.length))
                for (let e = 0; e < 2; e++) {
                    var t = RhythmGameModel_1.rhythmGameLockIconEffect[e];
                    t ? (t = RhythmGameShipController.d4C(t, "[RhythmGameShipController] Spawn Lock Icon", RhythmGameShipController.s7g.SkeletalMesh, void 0, e => {
                        var t = RhythmGameShipController.s7g.SkeletalMesh.D_GetRelativeTransform().Inverse();
                        t.SetRotation(new UE.Rotator(0, 0, 0).Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
                    }), RhythmGameShipController.c4C.push(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] LockIconEffect is null")
                }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static StopLockIconEffect() {
        for (const e of RhythmGameShipController.c4C) EffectSystem_1.EffectSystem.IsValid(e) && EffectSystem_1.EffectSystem.StopEffectById(e, "[RhythmGameShipController] Release Lock Icon", !1);
        RhythmGameShipController.c4C.length = 0
    }
    static TriggerHitLockEffect() {
        var e;
        RhythmGameShipController.s7g ? 0 === RhythmGameShipController.c4C.length ? Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "[RhythmGameShipController] LockIconEffectHandles is empty, no need to trigger hit lock effect") : (e = RhythmGameModel_1.rhythmGameLockIconEffect[2]) ? (RhythmGameShipController.u4C && (TimerSystem_1.TimerSystem.Remove(RhythmGameShipController.u4C), RhythmGameShipController.u4C = void 0), -1 !== RhythmGameShipController.h4C && (this.D9f(RhythmGameShipController.h4C, "[RhythmGameShipController] Trigger Hit Lock Effect"), RhythmGameShipController.h4C = -1), RhythmGameShipController.h4C = this.d4C(e, "[RhythmGameShipController] Trigger Hit Lock Effect", RhythmGameShipController.s7g.SkeletalMesh, void 0, e => {
            var t = RhythmGameShipController.s7g.SkeletalMesh.D_GetRelativeTransform().Inverse();
            t.SetRotation(new UE.Rotator(0, 0, 0).Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
        }), this.u4C = TimerSystem_1.TimerSystem.Delay(() => {
            -1 !== RhythmGameShipController.h4C && (EffectSystem_1.EffectSystem.StopEffectById(RhythmGameShipController.h4C, "[RhythmGameShipController] Destroy Hit Lock Effect", !1), RhythmGameShipController.h4C = -1), this.u4C = void 0
        }, HIT_LOCK_EFFECT_DESTROY_TIME)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] HitLockEffect is null") : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static SpawnStartTrailEffect() {
        var e, t, h, o;
        RhythmGameShipController.s7g ? -1 === RhythmGameShipController.l4C && ((e = ControllerHolder_1.ControllerHolder.RhythmGameController.GetSplineActor()) ? (h = ModelManager_1.ModelManager.RhythmGameModel.CurSplineComponent, o = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController().GetCurrentSplineDistance(), (t = new UE.TransformDouble).SetLocation(h.D_GetLocationAtDistanceAlongSpline(o, 1)), t.SetRotation(h.GetRotationAtDistanceAlongSpline(o, 1).Quaternion()), h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, RhythmGameModel_1.RHYTHM_GAME_START_TRAIL_EFFECT, "[RhythmGameShipController] Spawn Start Trail Effect"), (o = EffectSystem_1.EffectSystem.GetEffectActor(h)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static TriggerTranslationAnim(e) {
        RhythmGameShipController.EpC ? e ? (RhythmGameShipController.EpC.InputMoveL = !0, RhythmGameShipController.EpC.Horzontal = -1, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.InputMoveL = !1
        }, 20)) : (RhythmGameShipController.EpC.InputMoveR = !0, RhythmGameShipController.EpC.Horzontal = 1, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.InputMoveR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerRollAnim(e) {
        RhythmGameShipController.EpC ? e ? (RhythmGameShipController.EpC.InputRollL = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.InputRollL = !1
        }, 20)) : (RhythmGameShipController.EpC.InputRollR = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.InputRollR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerJumpAnim() {
        RhythmGameShipController.EpC ? (RhythmGameShipController.EpC.InputJump = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "[RhythmGameShipController] Horzontal Jump", ["Horzontal", RhythmGameShipController.EpC.Horzontal], ["ms", ControllerHolder_1.ControllerHolder.RhythmGameController.GetCurrentBeatDurationMs()]), TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.InputJump = !1
        }, 20), TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.Horzontal = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "[RhythmGameShipController] Horzontal", ["Horzontal", RhythmGameShipController.EpC.Horzontal])
        }, ControllerHolder_1.ControllerHolder.RhythmGameController.GetCurrentBeatDurationMs())) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerLineHit() {
        RhythmGameShipController.EpC ? (RhythmGameShipController.$IC ? (RhythmGameShipController.EpC.InputRollL3 = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC && (RhythmGameShipController.EpC.InputRollL3 = !1)
        }, 20)) : (RhythmGameShipController.EpC.InputRollR3 = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC && (RhythmGameShipController.EpC.InputRollR3 = !1)
        }, 20)), RhythmGameShipController.$IC = !RhythmGameShipController.$IC) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerTunnelTranslationAnim(e) {
        RhythmGameShipController.EpC ? e ? (RhythmGameShipController.EpC.InputSwingL = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.InputSwingL = !1
        }, 20)) : (RhythmGameShipController.EpC.InputSwingR = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.EpC.InputSwingR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
}(exports.RhythmGameShipController = RhythmGameShipController).s7g = void 0, RhythmGameShipController.EpC = void 0, RhythmGameShipController.r4C = -1, RhythmGameShipController.$IC = !0, RhythmGameShipController.c4C = [], RhythmGameShipController.h4C = -1, RhythmGameShipController.u4C = void 0, RhythmGameShipController.s4C = [], RhythmGameShipController.a4C = [], RhythmGameShipController.o4C = -1, RhythmGameShipController.l4C = -1, RhythmGameShipController.i4C = e => {
    RhythmGameShipController.IpC(), 3 <= e ? RhythmGameShipController.m4C() : RhythmGameShipController.g4C(), 4 <= e ? (RhythmGameShipController.f4C(), RhythmGameShipController.p4C(), RhythmGameShipController.v4C()) : (RhythmGameShipController.C4C(), RhythmGameShipController.n4C(), RhythmGameShipController._4C())
};
//# sourceMappingURL=RhythmGameShipController.js.map