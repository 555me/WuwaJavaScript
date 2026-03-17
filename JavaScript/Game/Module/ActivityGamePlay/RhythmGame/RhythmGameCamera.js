"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameCamera = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CAMERA_INTERPOLATION_DURATION = 1;
class RhythmGameCamera {
    constructor() {
        this.Ic = void 0, this.FlC = void 0, this.jpC = void 0, this.xSC = void 0, this.NlC = -1, this.qdC = void 0, this.$pC = t => {
            .02 < t.Time && this.WpC(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
        }, this.KpC = t => {
            .02 < t.Time && this.QpC(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
        }, this.BSC = t => {
            var i = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.FreeFlyCameraConfig,
                s = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
            i && s && (s = {
                Pos: i.TargetLoc,
                Rot: i.TargetRot,
                Fov: s.Fov,
                Radius: i.Radius,
                Interval: i.ChangeInterval,
                InterpDuration: i.InterpDuration
            }, t ? this.kSC(s, CAMERA_INTERPOLATION_DURATION) : this.qSC(CAMERA_INTERPOLATION_DURATION))
        }
    }
    OnInit(t) {
        this.Ic = t, this.qdC = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController(), this.jlC(), cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(this.Ic), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameStartPhase, this.$pC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameEndPhase, this.KpC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.BSC)
    }
    jlC() {
        this.FlC = {
            StartPos: Vector_1.Vector.Create(0, 0, 0),
            StartRot: Rotator_1.Rotator.Create(0, 0, 0),
            StartFov: 90,
            TargetPos: Vector_1.Vector.Create(0, 0, 0),
            TargetRot: Rotator_1.Rotator.Create(0, 0, 0),
            TargetFov: 90,
            CurrentPos: Vector_1.Vector.Create(0, 0, 0),
            CurrentRot: Rotator_1.Rotator.Create(0, 0, 0),
            CurrentFov: 90,
            IsInterpolating: !1,
            InterpolationDuration: .5,
            ElapsedTime: 0,
            PrevConfig: void 0
        }, this.jpC = {
            PhaseType: 0,
            StartPos: Vector_1.Vector.Create(0, 0, 0),
            StartRot: Rotator_1.Rotator.Create(0, 0, 0),
            StartFov: 90,
            TargetPos: Vector_1.Vector.Create(0, 0, 0),
            TargetRot: Rotator_1.Rotator.Create(0, 0, 0),
            TargetFov: 90,
            Duration: 0,
            ElapsedTime: 0,
            PerformancePos: {
                X: 0,
                Y: 0,
                Z: 0
            },
            PerformanceRot: {
                Pitch: 0,
                Yaw: 0,
                Roll: 0
            },
            PerformanceFov: 90
        }
    }
    $lC(t, i, s) {
        return t + (i - t) * s
    }
    WlC(t) {
        var i, s, h;
        this.FlC && this.FlC.IsInterpolating && (this.FlC.ElapsedTime += t, t = Math.min(this.FlC.ElapsedTime / this.FlC.InterpolationDuration, 1), Vector_1.Vector.Lerp(this.FlC.StartPos, this.FlC.TargetPos, t, this.FlC.CurrentPos), i = this.FlC.StartRot.Quaternion(), s = this.FlC.TargetRot.Quaternion(), h = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(i, s, t, h), h.Rotator(this.FlC.CurrentRot), this.FlC.CurrentFov = this.$lC(this.FlC.StartFov, this.FlC.TargetFov, t), 1 <= t) && (this.FlC.IsInterpolating = !1, this.xSC?.IsExiting) && (this.jpC.PhaseType = 0, this.xSC = void 0)
    }
    KlC(t, i, s) {
        this.FlC && (this.FlC.TargetPos.DeepCopy(t), this.FlC.TargetRot.DeepCopy(i), this.FlC.TargetFov = s)
    }
    QlC(t, i, s, h, e = .5) {
        this.FlC && (this.FlC.StartPos.FromUeVector(this.Ic.K2_GetActorLocation()), this.FlC.StartRot.FromUeRotator(this.Ic.K2_GetActorRotation()), this.FlC.StartFov = this.Ic.CameraComponent.FieldOfView, this.FlC.CurrentPos.DeepCopy(this.FlC.StartPos), this.FlC.CurrentRot.DeepCopy(this.FlC.StartRot), this.FlC.CurrentFov = this.FlC.StartFov, this.FlC.PrevConfig = h, this.KlC(t, i, s), this.FlC.InterpolationDuration = e, this.FlC.ElapsedTime = 0, this.FlC.IsInterpolating = !0)
    }
    WpC(t, i, s, h) {
        var e, r, o, a, _;
        this.jpC && this.FlC && (this.jpC.PerformancePos = t, this.jpC.PerformanceRot = i, this.jpC.PerformanceFov = s, e = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), _ = Vector_1.Vector.Create(this.qdC.GetShipPosition()), r = Vector_1.Vector.Create(), o = Rotator_1.Rotator.Create(), (a = new UE.RhythmGameSpeedLevelConfig).Pos = t, a.Rot = i, a.Fov = s, this.XlC(_, e, a, r, o), this.Ic.K2_SetActorLocationAndRotation(r.ToUeVectorOld(), o.ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(s), this.FlC.CurrentPos.DeepCopy(r), this.FlC.CurrentRot.DeepCopy(o), this.FlC.CurrentFov = s, t = Vector_1.Vector.Create(), i = Rotator_1.Rotator.Create(), a = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (this.NlC = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, _ = this.XlC(_, e, a, t, i), this.jpC.StartPos.DeepCopy(r), this.jpC.StartRot.DeepCopy(o), this.jpC.StartFov = s, this.jpC.TargetPos.DeepCopy(t), this.jpC.TargetRot.DeepCopy(i), this.jpC.TargetFov = _, this.jpC.PhaseType = 1, this.jpC.Duration = h, this.jpC.ElapsedTime = 0, this.FlC) && (this.FlC.IsInterpolating = !1)
    }
    QpC(t, i, s, h) {
        var e, r, o, a, _;
        this.jpC && this.FlC && (this.jpC.PerformancePos = t, this.jpC.PerformanceRot = i, this.jpC.PerformanceFov = s, e = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), r = Vector_1.Vector.Create(this.qdC.GetShipPosition()), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), (_ = new UE.RhythmGameSpeedLevelConfig).Pos = t, _.Rot = i, _.Fov = s, this.XlC(r, e, _, o, a), this.jpC.StartPos.DeepCopy(this.FlC.CurrentPos), this.jpC.StartRot.DeepCopy(this.FlC.CurrentRot), this.jpC.StartFov = this.FlC.CurrentFov, this.jpC.TargetPos.DeepCopy(o), this.jpC.TargetRot.DeepCopy(a), this.jpC.TargetFov = s, this.jpC.PhaseType = 2, this.jpC.Duration = h, this.jpC.ElapsedTime = 0, this.FlC) && (this.FlC.IsInterpolating = !1)
    }
    XpC() {
        this.jpC && (this.jpC.PhaseType = 0, this.jpC.ElapsedTime = 0, this.NlC = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameStartNormalPhase))
    }
    YpC(t) {
        if (this.jpC) switch (this.jpC.PhaseType) {
            case 3:
                this.OSC(t);
                break;
            case 1:
            case 2:
                this.GSC(t)
        }
    }
    GSC(t) {
        var i, s, h, e, r, o, a;
        this.jpC && (e = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), h = Vector_1.Vector.Create(this.qdC.GetShipPosition()), i = Vector_1.Vector.Create(), s = Rotator_1.Rotator.Create(), (o = new UE.RhythmGameSpeedLevelConfig).Pos = this.jpC.PerformancePos, o.Rot = this.jpC.PerformanceRot, o.Fov = this.jpC.PerformanceFov, this.XlC(h, e, o, i, s), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), r = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (h = this.XlC(h, e, r, o, a), 1 === this.jpC.PhaseType ? (this.jpC.StartPos.DeepCopy(i), this.jpC.StartRot.DeepCopy(s), this.jpC.StartFov = this.jpC.PerformanceFov, this.jpC.TargetPos.DeepCopy(o), this.jpC.TargetRot.DeepCopy(a), this.jpC.TargetFov = h) : 2 === this.jpC.PhaseType && (this.jpC.StartPos.DeepCopy(o), this.jpC.StartRot.DeepCopy(a), this.jpC.StartFov = h, this.jpC.TargetPos.DeepCopy(i), this.jpC.TargetRot.DeepCopy(s), this.jpC.TargetFov = this.jpC.PerformanceFov), this.jpC.ElapsedTime += t, e = Math.min(this.jpC.ElapsedTime / this.jpC.Duration, 1), Vector_1.Vector.Lerp(this.jpC.StartPos, this.jpC.TargetPos, e, this.FlC.CurrentPos), r = this.jpC.StartRot.Quaternion(), o = this.jpC.TargetRot.Quaternion(), a = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(r, o, e, a), a.Rotator(this.FlC.CurrentRot), this.FlC.CurrentFov = this.$lC(this.jpC.StartFov, this.jpC.TargetFov, e), 1 <= e) && (1 === this.jpC.PhaseType ? this.XpC() : 2 === this.jpC.PhaseType && (this.jpC.ElapsedTime = this.jpC.Duration))
    }
    kSC(t, i) {
        var s, h, e, r, o;
        this.jpC && this.FlC && (this.jpC.PhaseType = 3, this.xSC = {
            Config: t,
            Timer: 0,
            LastDirection: 1,
            IsInterpolating: !1,
            InterpolationElapsedTime: 0,
            StartDirection: 1,
            TargetDirection: 1
        }, h = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), e = Vector_1.Vector.Create(this.qdC.GetShipPosition()), (o = new UE.RhythmGameSpeedLevelConfig).Pos = t.Pos, o.Rot = t.Rot, o.Fov = t.Fov, r = Vector_1.Vector.Create(), s = Rotator_1.Rotator.Create(), this.XlC(e, h, o, r, s), e = h.Quaternion(), o = Vector_1.Vector.Create(0, 1, 0), e.RotateVector(o, o), h = Vector_1.Vector.Create(r), (e = Vector_1.Vector.Create(o)).MultiplyEqual(t.Radius), h.AdditionEqual(e), r = Rotator_1.Rotator.Create(s), (o = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.QlC(h, r, t.Fov, o, i), this.jpC.StartPos.DeepCopy(h), this.jpC.StartRot.DeepCopy(r), this.jpC.StartFov = t.Fov, this.jpC.TargetPos.DeepCopy(h), this.jpC.TargetRot.DeepCopy(r), this.jpC.TargetFov = t.Fov, this.jpC.Duration = 0, this.jpC.ElapsedTime = 0)
    }
    qSC(t = .5) {
        var i, s, h, e, r, o;
        3 === this.jpC?.PhaseType && this.jpC && this.FlC && (this.xSC.IsExiting = !0, i = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, (s = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (h = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), o = Vector_1.Vector.Create(this.qdC.GetShipPosition()), e = Vector_1.Vector.Create(), r = Rotator_1.Rotator.Create(), o = this.XlC(o, h, s, e, r), this.QlC(e, r, o, s, t)), this.NlC = i)
    }
    OSC(t) {
        if (this.xSC && this.FlC) {
            var i = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()),
                s = Vector_1.Vector.Create(this.qdC.GetShipPosition());
            if (this.FlC.IsInterpolating) {
                if (this.xSC.IsExiting) {
                    var h = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
                    if (h) {
                        const n = Vector_1.Vector.Create(),
                            v = Rotator_1.Rotator.Create();
                        var h = this.XlC(s, i, h, n, v);
                        this.KlC(n, v, h)
                    }
                    return
                }
                const e = new UE.RhythmGameSpeedLevelConfig,
                    r = (e.Pos = this.xSC.Config.Pos, e.Rot = this.xSC.Config.Rot, e.Fov = this.xSC.Config.Fov, Vector_1.Vector.Create()),
                    o = Rotator_1.Rotator.Create(),
                    a = (this.XlC(s, i, e, r, o), i.Quaternion()),
                    _ = Vector_1.Vector.Create(0, 1, 0),
                    n = (a.RotateVector(_, _), Vector_1.Vector.Create(r));
                h = Vector_1.Vector.Create(_);
                h.MultiplyEqual(this.xSC.Config.Radius), n.AdditionEqual(h);
                const v = Rotator_1.Rotator.Create(o);
                void this.KlC(n, v, this.xSC.Config.Fov)
            } else {
                this.xSC.IsInterpolating || (this.xSC.Timer += t, this.xSC.Timer >= this.xSC.Config.Interval && (this.xSC.Timer = 0, h = -this.xSC.LastDirection, this.xSC.StartDirection = this.xSC.LastDirection, this.xSC.TargetDirection = h, this.xSC.LastDirection = h, this.xSC.IsInterpolating = !0, this.xSC.InterpolationElapsedTime = 0));
                const e = new UE.RhythmGameSpeedLevelConfig,
                    r = (e.Pos = this.xSC.Config.Pos, e.Rot = this.xSC.Config.Rot, e.Fov = this.xSC.Config.Fov, Vector_1.Vector.Create()),
                    o = Rotator_1.Rotator.Create(),
                    a = (this.XlC(s, i, e, r, o), i.Quaternion()),
                    _ = Vector_1.Vector.Create(0, 1, 0);
                a.RotateVector(_, _);
                h = Vector_1.Vector.Create(r), s = Vector_1.Vector.Create(_), i = (s.MultiplyEqual(this.xSC.StartDirection * this.xSC.Config.Radius), h.AdditionEqual(s), Rotator_1.Rotator.Create(o));
                const n = Vector_1.Vector.Create(r);
                var s = Vector_1.Vector.Create(_);
                s.MultiplyEqual(this.xSC.TargetDirection * this.xSC.Config.Radius), n.AdditionEqual(s);
                const v = Rotator_1.Rotator.Create(o);
                this.xSC.IsInterpolating ? (this.xSC.InterpolationElapsedTime += t, s = Math.min(this.xSC.InterpolationElapsedTime / this.xSC.Config.InterpDuration, 1), Vector_1.Vector.Lerp(h, n, s, this.FlC.CurrentPos), t = i.Quaternion(), h = v.Quaternion(), i = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(t, h, s, i), i.Rotator(this.FlC.CurrentRot), this.FlC.CurrentFov = this.$lC(this.xSC.Config.Fov, this.xSC.Config.Fov, s), 1 <= s && (this.xSC.IsInterpolating = !1, this.xSC.InterpolationElapsedTime = 0, this.xSC.StartDirection = this.xSC.TargetDirection)) : (this.xSC.StartDirection = this.xSC.LastDirection, this.FlC.CurrentPos.DeepCopy(n), this.FlC.CurrentRot.DeepCopy(v), this.FlC.CurrentFov = this.xSC.Config.Fov)
            }
        }
    }
    XlC(t, i, s, h, e) {
        var i = i.Quaternion(),
            r = Vector_1.Vector.Create(s.Pos),
            t = (i.RotateVector(r, r), t.Addition(r, h), Rotator_1.Rotator.Create(s.Rot).Quaternion()),
            r = Quat_1.Quat.Create();
        return i.Multiply(t, r), r.Rotator(e), s.Fov
    }
    Update(t) {
        var i, s, h, e, r, o, a, _;
        ControllerHolder_1.ControllerHolder.RhythmGameController.GetIsPause() || (i = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), s = Vector_1.Vector.Create(this.qdC.GetShipPosition()), (h = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.FlC && this.jpC && (this.WlC(t), 0 !== this.jpC.PhaseType && this.YpC(t), 0 === this.jpC.PhaseType && (e = Vector_1.Vector.Create(), r = Rotator_1.Rotator.Create(), o = this.XlC(s, i, h, e, r), (a = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex) !== this.NlC && (_ = ModelManager_1.ModelManager.RhythmGameModel.GetSpeedLevelConfigByIndex(this.NlC), this.NlC = a, _ && this.QlC(e, r, o, _, CAMERA_INTERPOLATION_DURATION), ControllerHolder_1.ControllerHolder.RhythmGameController.SetShipSpeed(h.Speed)), this.FlC.IsInterpolating && this.FlC.PrevConfig ? (a = Vector_1.Vector.Create(), _ = Rotator_1.Rotator.Create(), this.XlC(s, i, this.FlC.PrevConfig, a, _), this.FlC.StartPos.DeepCopy(a), this.FlC.StartRot.DeepCopy(_), this.KlC(e, r, o), this.WlC(t)) : this.FlC.IsInterpolating || (this.FlC.CurrentPos.DeepCopy(e), this.FlC.CurrentRot.DeepCopy(r), this.FlC.CurrentFov = o)), this.Ic.K2_SetActorLocationAndRotation(this.FlC.CurrentPos.ToUeVectorOld(), this.FlC.CurrentRot.ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(this.FlC.CurrentFov)))
    }
    OnDestroy() {
        cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(this.Ic), this.Ic = void 0, this.FlC = void 0, this.xSC = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameStartPhase, this.$pC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameEndPhase, this.KpC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.BSC)
    }
}
exports.RhythmGameCamera = RhythmGameCamera;
//# sourceMappingURL=RhythmGameCamera.js.map