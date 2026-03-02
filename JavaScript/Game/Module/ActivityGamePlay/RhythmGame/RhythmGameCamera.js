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
        this.Ic = void 0, this.FlC = void 0, this.l0C = void 0, this.$0C = void 0, this.NlC = -1, this.qdC = void 0, this._0C = t => {
            .02 < t.Time && this.u0C(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
        }, this.c0C = t => {
            .02 < t.Time && this.d0C(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
        }, this.W0C = t => {
            var i = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.FreeFlyCameraConfig,
                s = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
            i && s && (s = {
                Pos: i.TargetLoc,
                Rot: i.TargetRot,
                Fov: s.Fov,
                Radius: i.Radius,
                Interval: i.ChangeInterval,
                InterpDuration: i.InterpDuration
            }, t ? this.K0C(s, CAMERA_INTERPOLATION_DURATION) : this.Q0C(CAMERA_INTERPOLATION_DURATION))
        }
    }
    OnInit(t) {
        this.Ic = t, this.qdC = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController(), this.jlC(), cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(this.Ic), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameStartPhase, this._0C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameEndPhase, this.c0C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.W0C)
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
        }, this.l0C = {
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
        this.FlC && this.FlC.IsInterpolating && (this.FlC.ElapsedTime += t, t = Math.min(this.FlC.ElapsedTime / this.FlC.InterpolationDuration, 1), Vector_1.Vector.Lerp(this.FlC.StartPos, this.FlC.TargetPos, t, this.FlC.CurrentPos), i = this.FlC.StartRot.Quaternion(), s = this.FlC.TargetRot.Quaternion(), h = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(i, s, t, h), h.Rotator(this.FlC.CurrentRot), this.FlC.CurrentFov = this.$lC(this.FlC.StartFov, this.FlC.TargetFov, t), 1 <= t) && (this.FlC.IsInterpolating = !1, this.$0C?.IsExiting) && (this.l0C.PhaseType = 0, this.$0C = void 0)
    }
    KlC(t, i, s) {
        this.FlC && (this.FlC.TargetPos.DeepCopy(t), this.FlC.TargetRot.DeepCopy(i), this.FlC.TargetFov = s)
    }
    QlC(t, i, s, h, e = .5) {
        this.FlC && (this.FlC.StartPos.FromUeVector(this.Ic.K2_GetActorLocation()), this.FlC.StartRot.FromUeRotator(this.Ic.K2_GetActorRotation()), this.FlC.StartFov = this.Ic.CameraComponent.FieldOfView, this.FlC.CurrentPos.DeepCopy(this.FlC.StartPos), this.FlC.CurrentRot.DeepCopy(this.FlC.StartRot), this.FlC.CurrentFov = this.FlC.StartFov, this.FlC.PrevConfig = h, this.KlC(t, i, s), this.FlC.InterpolationDuration = e, this.FlC.ElapsedTime = 0, this.FlC.IsInterpolating = !0)
    }
    u0C(t, i, s, h) {
        var e, r, o, a, _;
        this.l0C && this.FlC && (this.l0C.PerformancePos = t, this.l0C.PerformanceRot = i, this.l0C.PerformanceFov = s, e = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), _ = Vector_1.Vector.Create(this.qdC.GetShipPosition()), r = Vector_1.Vector.Create(), o = Rotator_1.Rotator.Create(), (a = new UE.RhythmGameSpeedLevelConfig).Pos = t, a.Rot = i, a.Fov = s, this.XlC(_, e, a, r, o), this.Ic.K2_SetActorLocationAndRotation(r.ToUeVectorOld(), o.ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(s), this.FlC.CurrentPos.DeepCopy(r), this.FlC.CurrentRot.DeepCopy(o), this.FlC.CurrentFov = s, t = Vector_1.Vector.Create(), i = Rotator_1.Rotator.Create(), a = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (this.NlC = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, _ = this.XlC(_, e, a, t, i), this.l0C.StartPos.DeepCopy(r), this.l0C.StartRot.DeepCopy(o), this.l0C.StartFov = s, this.l0C.TargetPos.DeepCopy(t), this.l0C.TargetRot.DeepCopy(i), this.l0C.TargetFov = _, this.l0C.PhaseType = 1, this.l0C.Duration = h, this.l0C.ElapsedTime = 0, this.FlC) && (this.FlC.IsInterpolating = !1)
    }
    d0C(t, i, s, h) {
        var e, r, o, a, _;
        this.l0C && this.FlC && (this.l0C.PerformancePos = t, this.l0C.PerformanceRot = i, this.l0C.PerformanceFov = s, e = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), r = Vector_1.Vector.Create(this.qdC.GetShipPosition()), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), (_ = new UE.RhythmGameSpeedLevelConfig).Pos = t, _.Rot = i, _.Fov = s, this.XlC(r, e, _, o, a), this.l0C.StartPos.DeepCopy(this.FlC.CurrentPos), this.l0C.StartRot.DeepCopy(this.FlC.CurrentRot), this.l0C.StartFov = this.FlC.CurrentFov, this.l0C.TargetPos.DeepCopy(o), this.l0C.TargetRot.DeepCopy(a), this.l0C.TargetFov = s, this.l0C.PhaseType = 2, this.l0C.Duration = h, this.l0C.ElapsedTime = 0, this.FlC) && (this.FlC.IsInterpolating = !1)
    }
    m0C() {
        this.l0C && (this.l0C.PhaseType = 0, this.l0C.ElapsedTime = 0, this.NlC = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameStartNormalPhase))
    }
    g0C(t) {
        if (this.l0C) switch (this.l0C.PhaseType) {
            case 3:
                this.X0C(t);
                break;
            case 1:
            case 2:
                this.Y0C(t)
        }
    }
    Y0C(t) {
        var i, s, h, e, r, o, a;
        this.l0C && (e = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), h = Vector_1.Vector.Create(this.qdC.GetShipPosition()), i = Vector_1.Vector.Create(), s = Rotator_1.Rotator.Create(), (o = new UE.RhythmGameSpeedLevelConfig).Pos = this.l0C.PerformancePos, o.Rot = this.l0C.PerformanceRot, o.Fov = this.l0C.PerformanceFov, this.XlC(h, e, o, i, s), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), r = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (h = this.XlC(h, e, r, o, a), 1 === this.l0C.PhaseType ? (this.l0C.StartPos.DeepCopy(i), this.l0C.StartRot.DeepCopy(s), this.l0C.StartFov = this.l0C.PerformanceFov, this.l0C.TargetPos.DeepCopy(o), this.l0C.TargetRot.DeepCopy(a), this.l0C.TargetFov = h) : 2 === this.l0C.PhaseType && (this.l0C.StartPos.DeepCopy(o), this.l0C.StartRot.DeepCopy(a), this.l0C.StartFov = h, this.l0C.TargetPos.DeepCopy(i), this.l0C.TargetRot.DeepCopy(s), this.l0C.TargetFov = this.l0C.PerformanceFov), this.l0C.ElapsedTime += t, e = Math.min(this.l0C.ElapsedTime / this.l0C.Duration, 1), Vector_1.Vector.Lerp(this.l0C.StartPos, this.l0C.TargetPos, e, this.FlC.CurrentPos), r = this.l0C.StartRot.Quaternion(), o = this.l0C.TargetRot.Quaternion(), a = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(r, o, e, a), a.Rotator(this.FlC.CurrentRot), this.FlC.CurrentFov = this.$lC(this.l0C.StartFov, this.l0C.TargetFov, e), 1 <= e) && (1 === this.l0C.PhaseType ? this.m0C() : 2 === this.l0C.PhaseType && (this.l0C.ElapsedTime = this.l0C.Duration))
    }
    K0C(t, i) {
        var s, h, e, r, o;
        this.l0C && this.FlC && (this.l0C.PhaseType = 3, this.$0C = {
            Config: t,
            Timer: 0,
            LastDirection: 1,
            IsInterpolating: !1,
            InterpolationElapsedTime: 0,
            StartDirection: 1,
            TargetDirection: 1
        }, h = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), e = Vector_1.Vector.Create(this.qdC.GetShipPosition()), (o = new UE.RhythmGameSpeedLevelConfig).Pos = t.Pos, o.Rot = t.Rot, o.Fov = t.Fov, r = Vector_1.Vector.Create(), s = Rotator_1.Rotator.Create(), this.XlC(e, h, o, r, s), e = h.Quaternion(), o = Vector_1.Vector.Create(0, 1, 0), e.RotateVector(o, o), h = Vector_1.Vector.Create(r), (e = Vector_1.Vector.Create(o)).MultiplyEqual(t.Radius), h.AdditionEqual(e), r = Rotator_1.Rotator.Create(s), (o = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.QlC(h, r, t.Fov, o, i), this.l0C.StartPos.DeepCopy(h), this.l0C.StartRot.DeepCopy(r), this.l0C.StartFov = t.Fov, this.l0C.TargetPos.DeepCopy(h), this.l0C.TargetRot.DeepCopy(r), this.l0C.TargetFov = t.Fov, this.l0C.Duration = 0, this.l0C.ElapsedTime = 0)
    }
    Q0C(t = .5) {
        var i, s, h, e, r, o;
        3 === this.l0C?.PhaseType && this.l0C && this.FlC && (this.$0C.IsExiting = !0, i = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, (s = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (h = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), o = Vector_1.Vector.Create(this.qdC.GetShipPosition()), e = Vector_1.Vector.Create(), r = Rotator_1.Rotator.Create(), o = this.XlC(o, h, s, e, r), this.QlC(e, r, o, s, t)), this.NlC = i)
    }
    X0C(t) {
        if (this.$0C && this.FlC) {
            var i = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()),
                s = Vector_1.Vector.Create(this.qdC.GetShipPosition());
            if (this.FlC.IsInterpolating) {
                if (this.$0C.IsExiting) {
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
                    r = (e.Pos = this.$0C.Config.Pos, e.Rot = this.$0C.Config.Rot, e.Fov = this.$0C.Config.Fov, Vector_1.Vector.Create()),
                    o = Rotator_1.Rotator.Create(),
                    a = (this.XlC(s, i, e, r, o), i.Quaternion()),
                    _ = Vector_1.Vector.Create(0, 1, 0),
                    n = (a.RotateVector(_, _), Vector_1.Vector.Create(r));
                h = Vector_1.Vector.Create(_);
                h.MultiplyEqual(this.$0C.Config.Radius), n.AdditionEqual(h);
                const v = Rotator_1.Rotator.Create(o);
                void this.KlC(n, v, this.$0C.Config.Fov)
            } else {
                this.$0C.IsInterpolating || (this.$0C.Timer += t, this.$0C.Timer >= this.$0C.Config.Interval && (this.$0C.Timer = 0, h = -this.$0C.LastDirection, this.$0C.StartDirection = this.$0C.LastDirection, this.$0C.TargetDirection = h, this.$0C.LastDirection = h, this.$0C.IsInterpolating = !0, this.$0C.InterpolationElapsedTime = 0));
                const e = new UE.RhythmGameSpeedLevelConfig,
                    r = (e.Pos = this.$0C.Config.Pos, e.Rot = this.$0C.Config.Rot, e.Fov = this.$0C.Config.Fov, Vector_1.Vector.Create()),
                    o = Rotator_1.Rotator.Create(),
                    a = (this.XlC(s, i, e, r, o), i.Quaternion()),
                    _ = Vector_1.Vector.Create(0, 1, 0);
                a.RotateVector(_, _);
                h = Vector_1.Vector.Create(r), s = Vector_1.Vector.Create(_), i = (s.MultiplyEqual(this.$0C.StartDirection * this.$0C.Config.Radius), h.AdditionEqual(s), Rotator_1.Rotator.Create(o));
                const n = Vector_1.Vector.Create(r);
                var s = Vector_1.Vector.Create(_);
                s.MultiplyEqual(this.$0C.TargetDirection * this.$0C.Config.Radius), n.AdditionEqual(s);
                const v = Rotator_1.Rotator.Create(o);
                this.$0C.IsInterpolating ? (this.$0C.InterpolationElapsedTime += t, s = Math.min(this.$0C.InterpolationElapsedTime / this.$0C.Config.InterpDuration, 1), Vector_1.Vector.Lerp(h, n, s, this.FlC.CurrentPos), t = i.Quaternion(), h = v.Quaternion(), i = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(t, h, s, i), i.Rotator(this.FlC.CurrentRot), this.FlC.CurrentFov = this.$lC(this.$0C.Config.Fov, this.$0C.Config.Fov, s), 1 <= s && (this.$0C.IsInterpolating = !1, this.$0C.InterpolationElapsedTime = 0, this.$0C.StartDirection = this.$0C.TargetDirection)) : (this.$0C.StartDirection = this.$0C.LastDirection, this.FlC.CurrentPos.DeepCopy(n), this.FlC.CurrentRot.DeepCopy(v), this.FlC.CurrentFov = this.$0C.Config.Fov)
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
        ControllerHolder_1.ControllerHolder.RhythmGameController.GetIsPause() || (i = Rotator_1.Rotator.Create(this.qdC.GetShipRotation()), s = Vector_1.Vector.Create(this.qdC.GetShipPosition()), (h = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.FlC && this.l0C && (this.WlC(t), 0 !== this.l0C.PhaseType && this.g0C(t), 0 === this.l0C.PhaseType && (e = Vector_1.Vector.Create(), r = Rotator_1.Rotator.Create(), o = this.XlC(s, i, h, e, r), (a = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex) !== this.NlC && (_ = ModelManager_1.ModelManager.RhythmGameModel.GetSpeedLevelConfigByIndex(this.NlC), this.NlC = a, _ && this.QlC(e, r, o, _, CAMERA_INTERPOLATION_DURATION), ControllerHolder_1.ControllerHolder.RhythmGameController.SetShipSpeed(h.Speed)), this.FlC.IsInterpolating && this.FlC.PrevConfig ? (a = Vector_1.Vector.Create(), _ = Rotator_1.Rotator.Create(), this.XlC(s, i, this.FlC.PrevConfig, a, _), this.FlC.StartPos.DeepCopy(a), this.FlC.StartRot.DeepCopy(_), this.KlC(e, r, o), this.WlC(t)) : this.FlC.IsInterpolating || (this.FlC.CurrentPos.DeepCopy(e), this.FlC.CurrentRot.DeepCopy(r), this.FlC.CurrentFov = o)), this.Ic.K2_SetActorLocationAndRotation(this.FlC.CurrentPos.ToUeVectorOld(), this.FlC.CurrentRot.ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(this.FlC.CurrentFov)))
    }
    OnDestroy() {
        cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(this.Ic), this.Ic = void 0, this.FlC = void 0, this.$0C = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameStartPhase, this._0C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameEndPhase, this.c0C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.W0C)
    }
}
exports.RhythmGameCamera = RhythmGameCamera;
//# sourceMappingURL=RhythmGameCamera.js.map