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
        RhythmGameShipController.UVg = e, RhythmGameShipController.$cC = e.SkeletalMesh?.GetAnimInstance(), RhythmGameShipController.WcC(), RhythmGameShipController.b0C(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, RhythmGameShipController.P0C)
    }
    static Release() {
        if (RhythmGameShipController.UVg = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, RhythmGameShipController.P0C), -1 !== RhythmGameShipController.O0C && (EffectSystem_1.EffectSystem.StopEffectById(RhythmGameShipController.O0C, "[RhythmGameShipController] Release Fire Effect", !1), RhythmGameShipController.O0C = -1), -1 !== RhythmGameShipController.G0C && this.j0C(), 0 < RhythmGameShipController.FpC.length) {
            for (const e of RhythmGameShipController.FpC) EffectSystem_1.EffectSystem.StopEffectById(e, "[RhythmGameShipController] Stop High Speed Effect", !1);
            RhythmGameShipController.FpC.length = 0
        }
        if (0 < RhythmGameShipController.NpC.length) {
            for (const t of RhythmGameShipController.NpC) EffectSystem_1.EffectSystem.StopEffectById(t, "[RhythmGameShipController] Stop Fever Effect", !1);
            RhythmGameShipController.NpC.length = 0
        } - 1 !== RhythmGameShipController.k0C && (EffectSystem_1.EffectSystem.StopEffectById(RhythmGameShipController.k0C, "[RhythmGameShipController] Release Hit Lock Effect", !1), RhythmGameShipController.k0C = -1), -1 !== RhythmGameShipController.VpC && this.HpC(), RhythmGameShipController.B0C && (TimerSystem_1.TimerSystem.Remove(RhythmGameShipController.B0C), RhythmGameShipController.B0C = void 0);
        for (const h of RhythmGameShipController.A0C) EffectSystem_1.EffectSystem.IsValid(h) && EffectSystem_1.EffectSystem.StopEffectById(h, "[RhythmGameShipController] Release Lock Icon", !1);
        RhythmGameShipController.A0C.length = 0
    }
    static opC(e, t, h, o, r) {
        e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, e, t), t = EffectSystem_1.EffectSystem.GetEffectActor(e);
        return t && (t.K2_AttachToComponent(h, o, 2, 2, 2, !1), r) && r(t), e
    }
    static D9f(e, t) {
        -1 !== e && EffectSystem_1.EffectSystem.StopEffectById(e, t, !1)
    }
    static WcC() {
        var e;
        RhythmGameShipController.UVg ? (e = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()?.FireEffectDa.ToAssetPathName()) ? (this.D9f(RhythmGameShipController.O0C, "[RhythmGameShipController] Play New Fire Effect"), RhythmGameShipController.O0C = -1, RhythmGameShipController.O0C = this.opC(e, "[RhythmGameShipController] Play New Fire Effect", RhythmGameShipController.UVg.SkeletalMesh, fireEffectSocketName, e => {
            var t = new UE.TransformDouble;
            t.SetRotation(new UE.Rotator(0, 90, 0).Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] FireEffectPath is null") : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static D0C() {
        if (RhythmGameShipController.UVg) {
            if (!(0 < RhythmGameShipController.FpC.length))
                for (const e of RhythmGameModel_1.rhythmGameHighSpeedEffect) RhythmGameShipController.FpC.push(this.opC(e, "[RhythmGameShipController] Spawn High Speed Effect", RhythmGameShipController.UVg.SkeletalMesh))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static x0C() {
        for (const e of RhythmGameShipController.FpC) EffectSystem_1.EffectSystem.StopEffectById(e, "[RhythmGameShipController] Stop High Speed Effect", !1);
        RhythmGameShipController.FpC.length = 0
    }
    static N0C() {
        if (RhythmGameShipController.UVg) {
            if (!(0 < RhythmGameShipController.NpC.length))
                for (const e of RhythmGameModel_1.rhythmGameFeverEffect) RhythmGameShipController.NpC.push(this.opC(e, "[RhythmGameShipController] Spawn Fever Effect", RhythmGameShipController.UVg.SkeletalMesh))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static V0C() {
        for (const e of RhythmGameShipController.NpC) EffectSystem_1.EffectSystem.StopEffectById(e, "[RhythmGameShipController] Stop Fever Effect", !1);
        RhythmGameShipController.NpC.length = 0
    }
    static H0C() {
        var e, t, h, o;
        RhythmGameShipController.UVg ? -1 === RhythmGameShipController.G0C && ((e = ControllerHolder_1.ControllerHolder.RhythmGameController.GetSplineActor()) ? (o = ModelManager_1.ModelManager.RhythmGameModel.CurSplineComponent, t = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController().GetCurrentSplineDistance(), (h = new UE.TransformDouble).SetLocation(o.D_GetLocationAtDistanceAlongSpline(t, 1)), h.SetRotation(o.GetRotationAtDistanceAlongSpline(t, 1).Quaternion()), RhythmGameShipController.G0C = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, h, RhythmGameModel_1.RHYTHM_GAME_FIREWORKS_EFFECT, "[RhythmGameShipController] Spawn Fireworks Effect"), (o = EffectSystem_1.EffectSystem.GetEffectActor(RhythmGameShipController.G0C)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1), AudioSystem_1.AudioSystem.PostEvent(RhythmGameModel_1.RHYTHM_GAME_FIREWORKS_EVENT_NAME)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static j0C() {
        this.D9f(RhythmGameShipController.G0C, "[RhythmGameShipController] Stop Fireworks Effect"), RhythmGameShipController.G0C = -1
    }
    static jpC() {
        var e, t, h, o;
        RhythmGameShipController.UVg ? -1 === RhythmGameShipController.VpC && ((e = ControllerHolder_1.ControllerHolder.RhythmGameController.GetSplineActor()) ? (o = ModelManager_1.ModelManager.RhythmGameModel.CurSplineComponent, t = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController().GetCurrentSplineDistance(), (h = new UE.TransformDouble).SetLocation(o.D_GetLocationAtDistanceAlongSpline(t, 1)), h.SetRotation(o.GetRotationAtDistanceAlongSpline(t, 1).Quaternion()), RhythmGameShipController.VpC = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, h, RhythmGameModel_1.RHYTHM_GAME_SPARKS_LINE_EFFECT, "[RhythmGameShipController] Spawn Sparks Line Effect"), (o = EffectSystem_1.EffectSystem.GetEffectActor(RhythmGameShipController.VpC)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static HpC() {
        this.D9f(RhythmGameShipController.VpC, "[RhythmGameShipController] Stop Sparks Line Effect"), RhythmGameShipController.VpC = -1
    }
    static TriggerHitLockEffect() {
        var e;
        RhythmGameShipController.UVg ? (e = RhythmGameModel_1.rhythmGameLockIconEffect[2]) ? (RhythmGameShipController.B0C && (TimerSystem_1.TimerSystem.Remove(RhythmGameShipController.B0C), RhythmGameShipController.B0C = void 0), this.D9f(RhythmGameShipController.k0C, "[RhythmGameShipController] Trigger Hit Lock Effect"), RhythmGameShipController.k0C = -1, RhythmGameShipController.k0C = this.opC(e, "[RhythmGameShipController] Trigger Hit Lock Effect", RhythmGameShipController.UVg.SkeletalMesh, void 0, e => {
            var t = RhythmGameShipController.UVg.SkeletalMesh.D_GetRelativeTransform().Inverse();
            t.SetRotation(new UE.Rotator(0, 0, 0).Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
        }), this.B0C = TimerSystem_1.TimerSystem.Delay(() => {
            -1 !== RhythmGameShipController.k0C && (EffectSystem_1.EffectSystem.StopEffectById(RhythmGameShipController.k0C, "[RhythmGameShipController] Destroy Hit Lock Effect", !1), RhythmGameShipController.k0C = -1), this.B0C = void 0
        }, HIT_LOCK_EFFECT_DESTROY_TIME)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] HitLockEffect is null") : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static SpawnStartTrailEffect() {
        var e, t, h, o;
        RhythmGameShipController.UVg ? -1 === RhythmGameShipController.VpC && ((e = ControllerHolder_1.ControllerHolder.RhythmGameController.GetSplineActor()) ? (h = ModelManager_1.ModelManager.RhythmGameModel.CurSplineComponent, o = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController().GetCurrentSplineDistance(), (t = new UE.TransformDouble).SetLocation(h.D_GetLocationAtDistanceAlongSpline(o, 1)), t.SetRotation(h.GetRotationAtDistanceAlongSpline(o, 1).Quaternion()), h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, RhythmGameModel_1.RHYTHM_GAME_START_TRAIL_EFFECT, "[RhythmGameShipController] Spawn Start Trail Effect"), (o = EffectSystem_1.EffectSystem.GetEffectActor(h)) && o.K2_AttachToActor(e, void 0, 1, 1, 1, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] SplineActor is null")) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
    }
    static TriggerTranslationAnim(e) {
        RhythmGameShipController.$cC ? e ? (RhythmGameShipController.$cC.InputMoveL = !0, RhythmGameShipController.$cC.Horzontal = -1, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.InputMoveL = !1
        }, 20)) : (RhythmGameShipController.$cC.InputMoveR = !0, RhythmGameShipController.$cC.Horzontal = 1, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.InputMoveR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerRollAnim(e) {
        RhythmGameShipController.$cC ? e ? (RhythmGameShipController.$cC.InputRollL = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.InputRollL = !1
        }, 20)) : (RhythmGameShipController.$cC.InputRollR = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.InputRollR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerJumpAnim() {
        RhythmGameShipController.$cC ? (RhythmGameShipController.$cC.InputJump = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "[RhythmGameShipController] Horzontal Jump", ["Horzontal", RhythmGameShipController.$cC.Horzontal], ["ms", ControllerHolder_1.ControllerHolder.RhythmGameController.GetCurrentBeatDurationMs()]), TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.InputJump = !1
        }, 20), TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.Horzontal = 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "[RhythmGameShipController] Horzontal", ["Horzontal", RhythmGameShipController.$cC.Horzontal])
        }, ControllerHolder_1.ControllerHolder.RhythmGameController.GetCurrentBeatDurationMs())) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerLineHit() {
        RhythmGameShipController.$cC ? (RhythmGameShipController.WdC ? (RhythmGameShipController.$cC.InputRollL3 = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC && (RhythmGameShipController.$cC.InputRollL3 = !1)
        }, 20)) : (RhythmGameShipController.$cC.InputRollR3 = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC && (RhythmGameShipController.$cC.InputRollR3 = !1)
        }, 20)), RhythmGameShipController.WdC = !RhythmGameShipController.WdC) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
    static TriggerTunnelTranslationAnim(e) {
        RhythmGameShipController.$cC ? e ? (RhythmGameShipController.$cC.InputSwingL = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.InputSwingL = !1
        }, 20)) : (RhythmGameShipController.$cC.InputSwingR = !0, TimerSystem_1.TimerSystem.Delay(() => {
            RhythmGameShipController.$cC.InputSwingR = !1
        }, 20)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipAnimInstance is null")
    }
}(exports.RhythmGameShipController = RhythmGameShipController).UVg = void 0, RhythmGameShipController.$cC = void 0, RhythmGameShipController.O0C = -1, RhythmGameShipController.WdC = !0, RhythmGameShipController.A0C = [], RhythmGameShipController.k0C = -1, RhythmGameShipController.B0C = void 0, RhythmGameShipController.FpC = [], RhythmGameShipController.NpC = [], RhythmGameShipController.G0C = -1, RhythmGameShipController.VpC = -1, RhythmGameShipController.P0C = e => {
    RhythmGameShipController.WcC(), 3 <= e ? RhythmGameShipController.D0C() : RhythmGameShipController.x0C(), 4 <= e ? (RhythmGameShipController.N0C(), RhythmGameShipController.H0C(), RhythmGameShipController.jpC()) : (RhythmGameShipController.V0C(), RhythmGameShipController.j0C(), RhythmGameShipController.HpC())
}, RhythmGameShipController.b0C = () => {
    if (RhythmGameShipController.UVg)
        for (let e = 0; e < 2; e++) {
            var t = RhythmGameModel_1.rhythmGameLockIconEffect[e];
            t ? (t = RhythmGameShipController.opC(t, "[RhythmGameShipController] Spawn Lock Icon", RhythmGameShipController.UVg.SkeletalMesh, void 0, e => {
                var t = RhythmGameShipController.UVg.SkeletalMesh.D_GetRelativeTransform().Inverse();
                t.SetRotation(new UE.Rotator(0, 0, 0).Quaternion()), e.D_K2_SetActorRelativeTransform(t, !1, void 0, !1)
            }), RhythmGameShipController.A0C.push(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] LockIconEffect is null")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31, "[RhythmGameShipController] ShipActor is null")
};
//# sourceMappingURL=RhythmGameShipController.js.map