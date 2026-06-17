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
        this.Ic = void 0, this.Q_C = void 0, this.tVC = void 0, this.iVC = void 0, this.X_C = -1, this.pIC = void 0,
            this.rVC = t => {
                .02 < t.Time && this.oVC(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
            }, this.nVC = t => {
                .02 < t.Time && this.sVC(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
            }, this.aVC = t => {
                var i = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.FreeFlyCameraConfig,
                    s = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
                i && s && (s = {
                    Pos: i.TargetLoc,
                    Rot: i.TargetRot,
                    Fov: s.Fov,
                    Radius: i.Radius,
                    Interval: i.ChangeInterval,
                    InterpDuration: i.InterpDuration
                }, t ? this.hVC(s, i.EnterTime) : this.lVC(i.ExitTime))
            }
    }
    OnInit(t, i) {
        this.Ic = t, this.pIC = ControllerHolder_1.ControllerHolder.RhythmGameController
            .GetRhythmGameShipController(), this.z_C(), cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(
                this.Ic), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameStartPhase, this.rVC),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameEndPhase, this.nVC), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.aVC)
    }
    z_C() {
        this.Q_C = {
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
        }, this.tVC = {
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
    Z_C(t, i, s) {
        return t + (i - t) * s
    }
    euC(t) {
        var i, s, h;
        this.Q_C && this.Q_C.IsInterpolating && (this.Q_C.ElapsedTime += t, t = Math.min(this.Q_C.ElapsedTime / this
                .Q_C.InterpolationDuration, 1), Vector_1.Vector.Lerp(this.Q_C.StartPos, this.Q_C.TargetPos, t,
                this.Q_C.CurrentPos), s = this.Q_C.StartRot.Quaternion(), h = this.Q_C.TargetRot.Quaternion(),
            i = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(s, h, t, i), i.Rotator(this.Q_C.CurrentRot), this.Q_C
            .CurrentFov = this.Z_C(this.Q_C.StartFov, this.Q_C.TargetFov, t), 1 <= t) && (this.Q_C.CurrentPos
            .DeepCopy(this.Q_C.TargetPos), this.Q_C.CurrentRot.DeepCopy(this.Q_C.TargetRot), this.Q_C
            .CurrentFov = this.Q_C.TargetFov, this.Q_C.IsInterpolating = !1, this.iVC?.IsExiting) && (s =
            ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, this.X_C = s, (h =
                ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && ControllerHolder_1
            .ControllerHolder.RhythmGameController.SetShipSpeed(h.Speed), this.tVC.PhaseType = 0, this.iVC =
            void 0, this.Q_C.PrevConfig = void 0)
    }
    tuC(t, i, s) {
        this.Q_C && (this.Q_C.TargetPos.DeepCopy(t), this.Q_C.TargetRot.DeepCopy(i), this.Q_C.TargetFov = s)
    }
    iuC(t, i, s, h, e = .5) {
        this.Q_C && (this.Q_C.StartPos.FromUeVector(this.Ic.K2_GetActorLocation()), this.Q_C.StartRot.FromUeRotator(
                this.Ic.K2_GetActorRotation()), this.Q_C.StartFov = this.Ic.CameraComponent.FieldOfView, this
            .Q_C.CurrentPos.DeepCopy(this.Q_C.StartPos), this.Q_C.CurrentRot.DeepCopy(this.Q_C.StartRot), this
            .Q_C.CurrentFov = this.Q_C.StartFov, this.Q_C.PrevConfig = h, this.tuC(t, i, s), this.Q_C
            .InterpolationDuration = e, this.Q_C.ElapsedTime = 0, this.Q_C.IsInterpolating = !0)
    }
    oVC(t, i, s, h) {
        var e, r, o, a, _;
        this.tVC && this.Q_C && (this.tVC.PerformancePos = t, this.tVC.PerformanceRot = i, this.tVC.PerformanceFov =
            s, e = Rotator_1.Rotator.Create(this.pIC.GetShipRotation()), _ = Vector_1.Vector.Create(this.pIC
                .GetShipPosition()), r = Vector_1.Vector.Create(), o = Rotator_1.Rotator.Create(), (a = new UE
                .RhythmGameSpeedLevelConfig)
            .Pos = t, a.Rot = i, a.Fov = s, this.ruC(_, e, a, r, o), this.Ic.K2_SetActorLocationAndRotation(r
                .ToUeVectorOld(), o.ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(s),
            this.Q_C.CurrentPos.DeepCopy(r), this.Q_C.CurrentRot.DeepCopy(o), this.Q_C.CurrentFov = s, t =
            Vector_1.Vector.Create(), i = Rotator_1.Rotator.Create(), a = ModelManager_1.ModelManager
            .RhythmGameModel.GetCurrentSpeedLevelConfig()) && (this.X_C = ModelManager_1.ModelManager
            .RhythmGameModel.CurSpeedLevelConfigIndex, _ = this.ruC(_, e, a, t, i), this.tVC.StartPos.DeepCopy(
                r), this.tVC.StartRot.DeepCopy(o), this.tVC.StartFov = s, this.tVC.TargetPos.DeepCopy(t), this
            .tVC.TargetRot.DeepCopy(i), this.tVC.TargetFov = _, this.tVC.PhaseType = 1, this.tVC.Duration = h,
            this.tVC.ElapsedTime = 0, this.Q_C) && (this.Q_C.IsInterpolating = !1)
    }
    sVC(t, i, s, h) {
        var e, r, o, a, _;
        this.tVC && this.Q_C && (this.tVC.PerformancePos = t, this.tVC.PerformanceRot = i, this.tVC.PerformanceFov =
            s, e = Rotator_1.Rotator.Create(this.pIC.GetShipRotation()), r = Vector_1.Vector.Create(this.pIC
                .GetShipPosition()), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), (_ = new UE
                .RhythmGameSpeedLevelConfig)
            .Pos = t, _.Rot = i, _.Fov = s, this.ruC(r, e, _, o, a), this.tVC.StartPos.DeepCopy(this.Q_C
                .CurrentPos), this.tVC.StartRot.DeepCopy(this.Q_C.CurrentRot), this.tVC.StartFov = this.Q_C
            .CurrentFov, this.tVC.TargetPos.DeepCopy(o), this.tVC.TargetRot.DeepCopy(a), this.tVC.TargetFov = s,
            this.tVC.PhaseType = 2, this.tVC.Duration = h, this.tVC.ElapsedTime = 0, this.Q_C) && (this.Q_C
            .IsInterpolating = !1)
    }
    _VC() {
        this.tVC && (this.tVC.PhaseType = 0, this.tVC.ElapsedTime = 0, this.X_C = ModelManager_1.ModelManager
            .RhythmGameModel.CurSpeedLevelConfigIndex, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnRhythmGameStartNormalPhase))
    }
    uVC(t) {
        if (this.tVC) switch (this.tVC.PhaseType) {
            case 3:
                this.cVC(t);
                break;
            case 1:
            case 2:
                this.dVC(t)
        }
    }
    dVC(t) {
        var i, s, h, e, r, o, a;
        this.tVC && (e = Rotator_1.Rotator.Create(this.pIC.GetShipRotation()), h = Vector_1.Vector.Create(this.pIC
                .GetShipPosition()), i = Vector_1.Vector.Create(), s = Rotator_1.Rotator.Create(), (o = new UE
                .RhythmGameSpeedLevelConfig)
            .Pos = this.tVC.PerformancePos, o.Rot = this.tVC.PerformanceRot, o.Fov = this.tVC.PerformanceFov,
            this.ruC(h, e, o, i, s), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), r =
            ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (h = this.ruC(h, e, r,
                o, a), 1 === this.tVC.PhaseType ? (this.tVC.StartPos.DeepCopy(i), this.tVC.StartRot.DeepCopy(s),
                this.tVC.StartFov = this.tVC.PerformanceFov, this.tVC.TargetPos.DeepCopy(o), this.tVC.TargetRot
                .DeepCopy(a), this.tVC.TargetFov = h) : 2 === this.tVC.PhaseType && (this.tVC.StartPos.DeepCopy(
                    o), this.tVC.StartRot.DeepCopy(a), this.tVC.StartFov = h, this.tVC.TargetPos.DeepCopy(i),
                this.tVC.TargetRot.DeepCopy(s), this.tVC.TargetFov = this.tVC.PerformanceFov), this.tVC
            .ElapsedTime += t, e = Math.min(this.tVC.ElapsedTime / this.tVC.Duration, 1), Vector_1.Vector.Lerp(
                this.tVC.StartPos, this.tVC.TargetPos, e, this.Q_C.CurrentPos), r = this.tVC.StartRot
            .Quaternion(), o = this.tVC.TargetRot.Quaternion(), a = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(r,
                o, e, a), a.Rotator(this.Q_C.CurrentRot), this.Q_C.CurrentFov = this.Z_C(this.tVC.StartFov, this
                .tVC.TargetFov, e), 1 <= e) && (1 === this.tVC.PhaseType ? this._VC() : 2 === this.tVC
            .PhaseType && (this.tVC.ElapsedTime = this.tVC.Duration))
    }
    hVC(t, i) {
        var s, h, e, r, o;
        this.tVC && this.Q_C && (this.tVC.PhaseType = 3, this.iVC = {
                Config: t,
                Timer: 0,
                LastDirection: 1,
                IsInterpolating: !1,
                InterpolationElapsedTime: 0,
                StartDirection: 1,
                TargetDirection: 1
            }, h = Rotator_1.Rotator.Create(this.pIC.GetShipRotation()), e = Vector_1.Vector.Create(this.pIC
                .GetShipPosition()), (o = new UE.RhythmGameSpeedLevelConfig)
            .Pos = t.Pos, o.Rot = t.Rot, o.Fov = t.Fov, r = Vector_1.Vector.Create(), s = Rotator_1.Rotator
            .Create(), this.ruC(e, h, o, r, s), e = h.Quaternion(), o = Vector_1.Vector.Create(0, 1, 0), e
            .RotateVector(o, o), h = Vector_1.Vector.Create(r), (e = Vector_1.Vector.Create(o))
            .MultiplyEqual(t.Radius), h.AdditionEqual(e), r = Rotator_1.Rotator.Create(s), (o = ModelManager_1
                .ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.iuC(h, r, t.Fov, o, i), this
            .tVC.StartPos.DeepCopy(h), this.tVC.StartRot.DeepCopy(r), this.tVC.StartFov = t.Fov, this.tVC
            .TargetPos.DeepCopy(h), this.tVC.TargetRot.DeepCopy(r), this.tVC.TargetFov = t.Fov, this.tVC
            .Duration = 0, this.tVC.ElapsedTime = 0)
    }
    lVC(t = .5) {
        if (3 === this.tVC?.PhaseType && this.tVC && this.Q_C) {
            this.iVC.IsExiting = !0;
            var i = Vector_1.Vector.Create(),
                s = (i.FromUeVector(this.Ic.K2_GetActorLocation()), Vector_1.Vector.Create(this.pIC
                .GetShipPosition()));
            const o = Rotator_1.Rotator.Create(this.pIC.GetShipRotation());
            var h = o.Quaternion(),
                e = Vector_1.Vector.Create();
            i.Subtraction(s, e), this.iVC.ExitRelativePos = Vector_1.Vector.Create(), h.UnRotateVector(e, this.iVC
                .ExitRelativePos);
            i = Rotator_1.Rotator.Create(this.Ic.K2_GetActorRotation())
                .Quaternion(), s = Quat_1.Quat.Create(), e = (h.Inverse(s), Quat_1.Quat.Create()), h = (s.Multiply(
                    i, e), this.iVC.ExitRelativeRot = Rotator_1.Rotator.Create(), e.Rotator(this.iVC
                    .ExitRelativeRot), ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex), s =
                ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
            if (this.iVC.ExitFollowConfigIndex = h, s) {
                const o = Rotator_1.Rotator.Create(this.pIC.GetShipRotation());
                var i = Vector_1.Vector.Create(this.pIC.GetShipPosition()),
                    e = Vector_1.Vector.Create(),
                    r = Rotator_1.Rotator.Create(),
                    i = this.ruC(i, o, s, e, r);
                this.iuC(e, r, i, s, t), ControllerHolder_1.ControllerHolder.RhythmGameController.SetShipSpeed(s
                    .Speed)
            }
            this.X_C = h
        }
    }
    cVC(t) {
        if (this.iVC && this.Q_C) {
            var i = Rotator_1.Rotator.Create(this.pIC.GetShipRotation()),
                s = Vector_1.Vector.Create(this.pIC.GetShipPosition());
            if (this.Q_C.IsInterpolating)
                if (this.iVC.IsExiting) {
                    var h = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex;
                    if (this.iVC.ExitRelativePos && this.iVC.ExitRelativeRot) {
                        var e = Vector_1.Vector.Create();
                        const a = i.Quaternion();
                        a.RotateVector(this.iVC.ExitRelativePos, e);
                        var r = Vector_1.Vector.Create(s),
                            e = (r.AdditionEqual(e), this.Q_C.StartPos.DeepCopy(r), this.iVC.ExitRelativeRot
                                .Quaternion()),
                            r = Quat_1.Quat.Create();
                        a.Multiply(e, r), r.Rotator(this.Q_C.StartRot)
                    }
                    e = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
                    if (e) {
                        if (this.iVC.ExitFollowConfigIndex !== h) {
                            this.iVC.ExitFollowConfigIndex = h, ControllerHolder_1.ControllerHolder
                                .RhythmGameController.SetShipSpeed(e.Speed);
                            var r = Math.max(.01, this.Q_C.InterpolationDuration - this.Q_C.ElapsedTime),
                                h = (this.Q_C.StartPos.DeepCopy(this.Q_C.CurrentPos), this.Q_C.StartRot.DeepCopy(
                                        this.Q_C.CurrentRot), this.Q_C.StartFov = this.Q_C.CurrentFov, this.Q_C
                                    .ElapsedTime = 0, this.Q_C.InterpolationDuration = r, Vector_1.Vector.Create()),
                                r = (h.FromUeVector(this.Ic.K2_GetActorLocation()), Vector_1.Vector.Create());
                            h.Subtraction(s, r);
                            const a = i.Quaternion();
                            this.iVC.ExitRelativePos = Vector_1.Vector.Create(), a.UnRotateVector(r, this.iVC
                                .ExitRelativePos);
                            var h = Rotator_1.Rotator.Create(this.Ic.K2_GetActorRotation())
                                .Quaternion(),
                                r = Quat_1.Quat.Create(),
                                o = (a.Inverse(r), Quat_1.Quat.Create());
                            r.Multiply(h, o), this.iVC.ExitRelativeRot = Rotator_1.Rotator.Create(), o.Rotator(this
                                .iVC.ExitRelativeRot)
                        }
                        const _ = Vector_1.Vector.Create(),
                            n = Rotator_1.Rotator.Create();
                        r = this.ruC(s, i, e, _, n);
                        this.tuC(_, n, r)
                    }
                } else {
                    h = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
                    h && (o = Vector_1.Vector.Create(), e = Rotator_1.Rotator.Create(), this.ruC(s, i, h, o, e),
                        this.Q_C.StartPos.DeepCopy(o), this.Q_C.StartRot.DeepCopy(e));
                    const c = new UE.RhythmGameSpeedLevelConfig,
                        v = (c.Pos = this.iVC.Config.Pos, c.Rot = this.iVC.Config.Rot, c.Fov = this.iVC.Config.Fov,
                            Vector_1.Vector.Create()),
                        l = Rotator_1.Rotator.Create(),
                        a = (this.ruC(s, i, c, v, l), i.Quaternion()),
                        R = Vector_1.Vector.Create(0, 1, 0),
                        _ = (a.RotateVector(R, R), Vector_1.Vector.Create(v));
                    r = Vector_1.Vector.Create(R);
                    r.MultiplyEqual(this.iVC.Config.Radius), _.AdditionEqual(r);
                    const n = Rotator_1.Rotator.Create(l);
                    this.tuC(_, n, this.iVC.Config.Fov)
                }
            else {
                this.iVC.IsInterpolating || (this.iVC.Timer += t, this.iVC.Timer >= this.iVC.Config.Interval && (
                    this.iVC.Timer = 0, h = -this.iVC.LastDirection, this.iVC.StartDirection = this.iVC
                    .LastDirection, this.iVC.TargetDirection = h, this.iVC.LastDirection = h, this.iVC
                    .IsInterpolating = !0, this.iVC.InterpolationElapsedTime = 0));
                const c = new UE.RhythmGameSpeedLevelConfig,
                    v = (c.Pos = this.iVC.Config.Pos, c.Rot = this.iVC.Config.Rot, c.Fov = this.iVC.Config.Fov,
                        Vector_1.Vector.Create()),
                    l = Rotator_1.Rotator.Create(),
                    a = (this.ruC(s, i, c, v, l), i.Quaternion()),
                    R = Vector_1.Vector.Create(0, 1, 0);
                a.RotateVector(R, R);
                o = Vector_1.Vector.Create(v), e = Vector_1.Vector.Create(R), r = (e.MultiplyEqual(this.iVC
                    .StartDirection * this.iVC.Config.Radius), o.AdditionEqual(e), Rotator_1.Rotator.Create(
                    l));
                const _ = Vector_1.Vector.Create(v);
                h = Vector_1.Vector.Create(R);
                h.MultiplyEqual(this.iVC.TargetDirection * this.iVC.Config.Radius), _.AdditionEqual(h);
                const n = Rotator_1.Rotator.Create(l);
                this.iVC.IsInterpolating ? (this.iVC.InterpolationElapsedTime += t, s = Math.min(this.iVC
                        .InterpolationElapsedTime / this.iVC.Config.InterpDuration, 1), Vector_1.Vector.Lerp(o,
                        _, s, this.Q_C.CurrentPos), i = r.Quaternion(), e = n.Quaternion(), h = Quat_1.Quat
                    .Create(), Quat_1.Quat.Slerp(i, e, s, h), h.Rotator(this.Q_C.CurrentRot), this.Q_C
                    .CurrentFov = this.Z_C(this.iVC.Config.Fov, this.iVC.Config.Fov, s), 1 <= s && (this.iVC
                        .IsInterpolating = !1, this.iVC.InterpolationElapsedTime = 0, this.iVC.StartDirection =
                        this.iVC.TargetDirection)) : (this.iVC.StartDirection = this.iVC.LastDirection, this.Q_C
                    .CurrentPos.DeepCopy(_), this.Q_C.CurrentRot.DeepCopy(n), this.Q_C.CurrentFov = this.iVC
                    .Config.Fov)
            }
        }
    }
    ruC(t, i, s, h, e) {
        var i = i.Quaternion(),
            r = Vector_1.Vector.Create(s.Pos),
            t = (i.RotateVector(r, r), t.Addition(r, h), Rotator_1.Rotator.Create(s.Rot)
                .Quaternion()),
            r = Quat_1.Quat.Create();
        return i.Multiply(t, r), r.Rotator(e), s.Fov
    }
    Update(t) {
        var i, s, h, e, r, o, a, _;
        ControllerHolder_1.ControllerHolder.RhythmGameController.GetIsPause() || (i = Rotator_1.Rotator.Create(this
                .pIC.GetShipRotation()), s = Vector_1.Vector.Create(this.pIC.GetShipPosition()), (h =
                ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.Q_C && this
            .tVC && (e = this.tVC.PhaseType, 0 !== this.tVC.PhaseType && (this.uVC(t), this.euC(t)), 0 === this
                .tVC.PhaseType && 0 === e && (e = Vector_1.Vector.Create(), r = Rotator_1.Rotator.Create(), o =
                    this.ruC(s, i, h, e, r), (a = ModelManager_1.ModelManager.RhythmGameModel
                        .CurSpeedLevelConfigIndex) !== this.X_C && (_ = ModelManager_1.ModelManager
                        .RhythmGameModel.GetSpeedLevelConfigByIndex(this.X_C), this.X_C = a, _ && this.iuC(e, r,
                            o, _, CAMERA_INTERPOLATION_DURATION), ControllerHolder_1.ControllerHolder
                        .RhythmGameController.SetShipSpeed(h.Speed)), this.Q_C.IsInterpolating && this.Q_C
                    .PrevConfig ? (a = Vector_1.Vector.Create(), _ = Rotator_1.Rotator.Create(), this.ruC(s, i,
                            this.Q_C.PrevConfig, a, _), this.Q_C.StartPos.DeepCopy(a), this.Q_C.StartRot
                        .DeepCopy(_), this.tuC(e, r, o), this.euC(t)) : this.Q_C.IsInterpolating || (this.Q_C
                        .CurrentPos.DeepCopy(e), this.Q_C.CurrentRot.DeepCopy(r), this.Q_C.CurrentFov = o)),
                this.Ic.K2_SetActorLocationAndRotation(this.Q_C.CurrentPos.ToUeVectorOld(), this.Q_C.CurrentRot
                    .ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(this.Q_C.CurrentFov)
                ))
    }
    OnDestroy() {
        cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(this.Ic), this.Ic = void 0, this.Q_C = void 0,
            this.iVC = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameStartPhase,
                this.rVC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameEndPhase, this
            .nVC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.aVC)
    }
}
exports.RhythmGameCamera = RhythmGameCamera;
//# sourceMappingURL=RhythmGameCamera.js.map
