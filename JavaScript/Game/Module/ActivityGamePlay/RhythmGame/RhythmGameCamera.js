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
        this.Ic = void 0, this.O1C = void 0, this.M3C = void 0, this.E3C = void 0, this.G1C = -1, this.AyC = void 0, this.I3C = t => {
            .02 < t.Time && this.T3C(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
        }, this.R3C = t => {
            .02 < t.Time && this.L3C(t.TargetLoc, t.TargetRot, t.Fov, t.Time)
        }, this.b3C = t => {
            var i = ModelManager_1.ModelManager.RhythmGameModel.RhythmGameConfig.FreeFlyCameraConfig,
                s = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
            i && s && (s = {
                Pos: i.TargetLoc,
                Rot: i.TargetRot,
                Fov: s.Fov,
                Radius: i.Radius,
                Interval: i.ChangeInterval,
                InterpDuration: i.InterpDuration
            }, t ? this.w3C(s, i.EnterTime) : this.P3C(i.ExitTime))
        }
    }
    OnInit(t) {
        this.Ic = t, this.AyC = ControllerHolder_1.ControllerHolder.RhythmGameController.GetRhythmGameShipController(), this.V1C(), cpp_1.FKuroGameBudgetAllocatorInterface.AddAssistantActor(this.Ic), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameStartPhase, this.I3C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameEndPhase, this.R3C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.b3C)
    }
    V1C() {
        this.O1C = {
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
        }, this.M3C = {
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
    H1C(t, i, s) {
        return t + (i - t) * s
    }
    j1C(t) {
        var i, s, h;
        this.O1C && this.O1C.IsInterpolating && (this.O1C.ElapsedTime += t, t = Math.min(this.O1C.ElapsedTime / this.O1C.InterpolationDuration, 1), Vector_1.Vector.Lerp(this.O1C.StartPos, this.O1C.TargetPos, t, this.O1C.CurrentPos), s = this.O1C.StartRot.Quaternion(), h = this.O1C.TargetRot.Quaternion(), i = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(s, h, t, i), i.Rotator(this.O1C.CurrentRot), this.O1C.CurrentFov = this.H1C(this.O1C.StartFov, this.O1C.TargetFov, t), 1 <= t) && (this.O1C.CurrentPos.DeepCopy(this.O1C.TargetPos), this.O1C.CurrentRot.DeepCopy(this.O1C.TargetRot), this.O1C.CurrentFov = this.O1C.TargetFov, this.O1C.IsInterpolating = !1, this.E3C?.IsExiting) && (s = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, this.G1C = s, (h = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && ControllerHolder_1.ControllerHolder.RhythmGameController.SetShipSpeed(h.Speed), this.M3C.PhaseType = 0, this.E3C = void 0, this.O1C.PrevConfig = void 0)
    }
    $1C(t, i, s) {
        this.O1C && (this.O1C.TargetPos.DeepCopy(t), this.O1C.TargetRot.DeepCopy(i), this.O1C.TargetFov = s)
    }
    W1C(t, i, s, h, e = .5) {
        this.O1C && (this.O1C.StartPos.FromUeVector(this.Ic.K2_GetActorLocation()), this.O1C.StartRot.FromUeRotator(this.Ic.K2_GetActorRotation()), this.O1C.StartFov = this.Ic.CameraComponent.FieldOfView, this.O1C.CurrentPos.DeepCopy(this.O1C.StartPos), this.O1C.CurrentRot.DeepCopy(this.O1C.StartRot), this.O1C.CurrentFov = this.O1C.StartFov, this.O1C.PrevConfig = h, this.$1C(t, i, s), this.O1C.InterpolationDuration = e, this.O1C.ElapsedTime = 0, this.O1C.IsInterpolating = !0)
    }
    T3C(t, i, s, h) {
        var e, r, o, a, _;
        this.M3C && this.O1C && (this.M3C.PerformancePos = t, this.M3C.PerformanceRot = i, this.M3C.PerformanceFov = s, e = Rotator_1.Rotator.Create(this.AyC.GetShipRotation()), _ = Vector_1.Vector.Create(this.AyC.GetShipPosition()), r = Vector_1.Vector.Create(), o = Rotator_1.Rotator.Create(), (a = new UE.RhythmGameSpeedLevelConfig).Pos = t, a.Rot = i, a.Fov = s, this.K1C(_, e, a, r, o), this.Ic.K2_SetActorLocationAndRotation(r.ToUeVectorOld(), o.ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(s), this.O1C.CurrentPos.DeepCopy(r), this.O1C.CurrentRot.DeepCopy(o), this.O1C.CurrentFov = s, t = Vector_1.Vector.Create(), i = Rotator_1.Rotator.Create(), a = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (this.G1C = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, _ = this.K1C(_, e, a, t, i), this.M3C.StartPos.DeepCopy(r), this.M3C.StartRot.DeepCopy(o), this.M3C.StartFov = s, this.M3C.TargetPos.DeepCopy(t), this.M3C.TargetRot.DeepCopy(i), this.M3C.TargetFov = _, this.M3C.PhaseType = 1, this.M3C.Duration = h, this.M3C.ElapsedTime = 0, this.O1C) && (this.O1C.IsInterpolating = !1)
    }
    L3C(t, i, s, h) {
        var e, r, o, a, _;
        this.M3C && this.O1C && (this.M3C.PerformancePos = t, this.M3C.PerformanceRot = i, this.M3C.PerformanceFov = s, e = Rotator_1.Rotator.Create(this.AyC.GetShipRotation()), r = Vector_1.Vector.Create(this.AyC.GetShipPosition()), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), (_ = new UE.RhythmGameSpeedLevelConfig).Pos = t, _.Rot = i, _.Fov = s, this.K1C(r, e, _, o, a), this.M3C.StartPos.DeepCopy(this.O1C.CurrentPos), this.M3C.StartRot.DeepCopy(this.O1C.CurrentRot), this.M3C.StartFov = this.O1C.CurrentFov, this.M3C.TargetPos.DeepCopy(o), this.M3C.TargetRot.DeepCopy(a), this.M3C.TargetFov = s, this.M3C.PhaseType = 2, this.M3C.Duration = h, this.M3C.ElapsedTime = 0, this.O1C) && (this.O1C.IsInterpolating = !1)
    }
    A3C() {
        this.M3C && (this.M3C.PhaseType = 0, this.M3C.ElapsedTime = 0, this.G1C = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmGameStartNormalPhase))
    }
    U3C(t) {
        if (this.M3C) switch (this.M3C.PhaseType) {
            case 3:
                this.D3C(t);
                break;
            case 1:
            case 2:
                this.x3C(t)
        }
    }
    x3C(t) {
        var i, s, h, e, r, o, a;
        this.M3C && (e = Rotator_1.Rotator.Create(this.AyC.GetShipRotation()), h = Vector_1.Vector.Create(this.AyC.GetShipPosition()), i = Vector_1.Vector.Create(), s = Rotator_1.Rotator.Create(), (o = new UE.RhythmGameSpeedLevelConfig).Pos = this.M3C.PerformancePos, o.Rot = this.M3C.PerformanceRot, o.Fov = this.M3C.PerformanceFov, this.K1C(h, e, o, i, s), o = Vector_1.Vector.Create(), a = Rotator_1.Rotator.Create(), r = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && (h = this.K1C(h, e, r, o, a), 1 === this.M3C.PhaseType ? (this.M3C.StartPos.DeepCopy(i), this.M3C.StartRot.DeepCopy(s), this.M3C.StartFov = this.M3C.PerformanceFov, this.M3C.TargetPos.DeepCopy(o), this.M3C.TargetRot.DeepCopy(a), this.M3C.TargetFov = h) : 2 === this.M3C.PhaseType && (this.M3C.StartPos.DeepCopy(o), this.M3C.StartRot.DeepCopy(a), this.M3C.StartFov = h, this.M3C.TargetPos.DeepCopy(i), this.M3C.TargetRot.DeepCopy(s), this.M3C.TargetFov = this.M3C.PerformanceFov), this.M3C.ElapsedTime += t, e = Math.min(this.M3C.ElapsedTime / this.M3C.Duration, 1), Vector_1.Vector.Lerp(this.M3C.StartPos, this.M3C.TargetPos, e, this.O1C.CurrentPos), r = this.M3C.StartRot.Quaternion(), o = this.M3C.TargetRot.Quaternion(), a = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(r, o, e, a), a.Rotator(this.O1C.CurrentRot), this.O1C.CurrentFov = this.H1C(this.M3C.StartFov, this.M3C.TargetFov, e), 1 <= e) && (1 === this.M3C.PhaseType ? this.A3C() : 2 === this.M3C.PhaseType && (this.M3C.ElapsedTime = this.M3C.Duration))
    }
    w3C(t, i) {
        var s, h, e, r, o;
        this.M3C && this.O1C && (this.M3C.PhaseType = 3, this.E3C = {
            Config: t,
            Timer: 0,
            LastDirection: 1,
            IsInterpolating: !1,
            InterpolationElapsedTime: 0,
            StartDirection: 1,
            TargetDirection: 1
        }, h = Rotator_1.Rotator.Create(this.AyC.GetShipRotation()), e = Vector_1.Vector.Create(this.AyC.GetShipPosition()), (o = new UE.RhythmGameSpeedLevelConfig).Pos = t.Pos, o.Rot = t.Rot, o.Fov = t.Fov, r = Vector_1.Vector.Create(), s = Rotator_1.Rotator.Create(), this.K1C(e, h, o, r, s), e = h.Quaternion(), o = Vector_1.Vector.Create(0, 1, 0), e.RotateVector(o, o), h = Vector_1.Vector.Create(r), (e = Vector_1.Vector.Create(o)).MultiplyEqual(t.Radius), h.AdditionEqual(e), r = Rotator_1.Rotator.Create(s), (o = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.W1C(h, r, t.Fov, o, i), this.M3C.StartPos.DeepCopy(h), this.M3C.StartRot.DeepCopy(r), this.M3C.StartFov = t.Fov, this.M3C.TargetPos.DeepCopy(h), this.M3C.TargetRot.DeepCopy(r), this.M3C.TargetFov = t.Fov, this.M3C.Duration = 0, this.M3C.ElapsedTime = 0)
    }
    P3C(t = .5) {
        if (3 === this.M3C?.PhaseType && this.M3C && this.O1C) {
            this.E3C.IsExiting = !0;
            var i = Vector_1.Vector.Create(),
                s = (i.FromUeVector(this.Ic.K2_GetActorLocation()), Vector_1.Vector.Create(this.AyC.GetShipPosition()));
            const o = Rotator_1.Rotator.Create(this.AyC.GetShipRotation());
            var h = o.Quaternion(),
                e = Vector_1.Vector.Create();
            i.Subtraction(s, e), this.E3C.ExitRelativePos = Vector_1.Vector.Create(), h.UnRotateVector(e, this.E3C.ExitRelativePos);
            i = Rotator_1.Rotator.Create(this.Ic.K2_GetActorRotation()).Quaternion(), s = Quat_1.Quat.Create(), e = (h.Inverse(s), Quat_1.Quat.Create()), h = (s.Multiply(i, e), this.E3C.ExitRelativeRot = Rotator_1.Rotator.Create(), e.Rotator(this.E3C.ExitRelativeRot), ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex), s = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
            if (this.E3C.ExitFollowConfigIndex = h, s) {
                const o = Rotator_1.Rotator.Create(this.AyC.GetShipRotation());
                var i = Vector_1.Vector.Create(this.AyC.GetShipPosition()),
                    e = Vector_1.Vector.Create(),
                    r = Rotator_1.Rotator.Create(),
                    i = this.K1C(i, o, s, e, r);
                this.W1C(e, r, i, s, t), ControllerHolder_1.ControllerHolder.RhythmGameController.SetShipSpeed(s.Speed)
            }
            this.G1C = h
        }
    }
    D3C(t) {
        if (this.E3C && this.O1C) {
            var i = Rotator_1.Rotator.Create(this.AyC.GetShipRotation()),
                s = Vector_1.Vector.Create(this.AyC.GetShipPosition());
            if (this.O1C.IsInterpolating)
                if (this.E3C.IsExiting) {
                    var h = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex;
                    if (this.E3C.ExitRelativePos && this.E3C.ExitRelativeRot) {
                        var e = Vector_1.Vector.Create();
                        const a = i.Quaternion();
                        a.RotateVector(this.E3C.ExitRelativePos, e);
                        var r = Vector_1.Vector.Create(s),
                            e = (r.AdditionEqual(e), this.O1C.StartPos.DeepCopy(r), this.E3C.ExitRelativeRot.Quaternion()),
                            r = Quat_1.Quat.Create();
                        a.Multiply(e, r), r.Rotator(this.O1C.StartRot)
                    }
                    e = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
                    if (e) {
                        if (this.E3C.ExitFollowConfigIndex !== h) {
                            this.E3C.ExitFollowConfigIndex = h, ControllerHolder_1.ControllerHolder.RhythmGameController.SetShipSpeed(e.Speed);
                            var r = Math.max(.01, this.O1C.InterpolationDuration - this.O1C.ElapsedTime),
                                h = (this.O1C.StartPos.DeepCopy(this.O1C.CurrentPos), this.O1C.StartRot.DeepCopy(this.O1C.CurrentRot), this.O1C.StartFov = this.O1C.CurrentFov, this.O1C.ElapsedTime = 0, this.O1C.InterpolationDuration = r, Vector_1.Vector.Create()),
                                r = (h.FromUeVector(this.Ic.K2_GetActorLocation()), Vector_1.Vector.Create());
                            h.Subtraction(s, r);
                            const a = i.Quaternion();
                            this.E3C.ExitRelativePos = Vector_1.Vector.Create(), a.UnRotateVector(r, this.E3C.ExitRelativePos);
                            var h = Rotator_1.Rotator.Create(this.Ic.K2_GetActorRotation()).Quaternion(),
                                r = Quat_1.Quat.Create(),
                                o = (a.Inverse(r), Quat_1.Quat.Create());
                            r.Multiply(h, o), this.E3C.ExitRelativeRot = Rotator_1.Rotator.Create(), o.Rotator(this.E3C.ExitRelativeRot)
                        }
                        const _ = Vector_1.Vector.Create(),
                            n = Rotator_1.Rotator.Create();
                        r = this.K1C(s, i, e, _, n);
                        this.$1C(_, n, r)
                    }
                } else {
                    h = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig();
                    h && (o = Vector_1.Vector.Create(), e = Rotator_1.Rotator.Create(), this.K1C(s, i, h, o, e), this.O1C.StartPos.DeepCopy(o), this.O1C.StartRot.DeepCopy(e));
                    const c = new UE.RhythmGameSpeedLevelConfig,
                        v = (c.Pos = this.E3C.Config.Pos, c.Rot = this.E3C.Config.Rot, c.Fov = this.E3C.Config.Fov, Vector_1.Vector.Create()),
                        l = Rotator_1.Rotator.Create(),
                        a = (this.K1C(s, i, c, v, l), i.Quaternion()),
                        R = Vector_1.Vector.Create(0, 1, 0),
                        _ = (a.RotateVector(R, R), Vector_1.Vector.Create(v));
                    r = Vector_1.Vector.Create(R);
                    r.MultiplyEqual(this.E3C.Config.Radius), _.AdditionEqual(r);
                    const n = Rotator_1.Rotator.Create(l);
                    this.$1C(_, n, this.E3C.Config.Fov)
                }
            else {
                this.E3C.IsInterpolating || (this.E3C.Timer += t, this.E3C.Timer >= this.E3C.Config.Interval && (this.E3C.Timer = 0, h = -this.E3C.LastDirection, this.E3C.StartDirection = this.E3C.LastDirection, this.E3C.TargetDirection = h, this.E3C.LastDirection = h, this.E3C.IsInterpolating = !0, this.E3C.InterpolationElapsedTime = 0));
                const c = new UE.RhythmGameSpeedLevelConfig,
                    v = (c.Pos = this.E3C.Config.Pos, c.Rot = this.E3C.Config.Rot, c.Fov = this.E3C.Config.Fov, Vector_1.Vector.Create()),
                    l = Rotator_1.Rotator.Create(),
                    a = (this.K1C(s, i, c, v, l), i.Quaternion()),
                    R = Vector_1.Vector.Create(0, 1, 0);
                a.RotateVector(R, R);
                o = Vector_1.Vector.Create(v), e = Vector_1.Vector.Create(R), r = (e.MultiplyEqual(this.E3C.StartDirection * this.E3C.Config.Radius), o.AdditionEqual(e), Rotator_1.Rotator.Create(l));
                const _ = Vector_1.Vector.Create(v);
                h = Vector_1.Vector.Create(R);
                h.MultiplyEqual(this.E3C.TargetDirection * this.E3C.Config.Radius), _.AdditionEqual(h);
                const n = Rotator_1.Rotator.Create(l);
                this.E3C.IsInterpolating ? (this.E3C.InterpolationElapsedTime += t, s = Math.min(this.E3C.InterpolationElapsedTime / this.E3C.Config.InterpDuration, 1), Vector_1.Vector.Lerp(o, _, s, this.O1C.CurrentPos), i = r.Quaternion(), e = n.Quaternion(), h = Quat_1.Quat.Create(), Quat_1.Quat.Slerp(i, e, s, h), h.Rotator(this.O1C.CurrentRot), this.O1C.CurrentFov = this.H1C(this.E3C.Config.Fov, this.E3C.Config.Fov, s), 1 <= s && (this.E3C.IsInterpolating = !1, this.E3C.InterpolationElapsedTime = 0, this.E3C.StartDirection = this.E3C.TargetDirection)) : (this.E3C.StartDirection = this.E3C.LastDirection, this.O1C.CurrentPos.DeepCopy(_), this.O1C.CurrentRot.DeepCopy(n), this.O1C.CurrentFov = this.E3C.Config.Fov)
            }
        }
    }
    K1C(t, i, s, h, e) {
        var i = i.Quaternion(),
            r = Vector_1.Vector.Create(s.Pos),
            t = (i.RotateVector(r, r), t.Addition(r, h), Rotator_1.Rotator.Create(s.Rot).Quaternion()),
            r = Quat_1.Quat.Create();
        return i.Multiply(t, r), r.Rotator(e), s.Fov
    }
    Update(t) {
        var i, s, h, e, r, o, a, _;
        ControllerHolder_1.ControllerHolder.RhythmGameController.GetIsPause() || (i = Rotator_1.Rotator.Create(this.AyC.GetShipRotation()), s = Vector_1.Vector.Create(this.AyC.GetShipPosition()), (h = ModelManager_1.ModelManager.RhythmGameModel.GetCurrentSpeedLevelConfig()) && this.O1C && this.M3C && (e = this.M3C.PhaseType, 0 !== this.M3C.PhaseType && (this.U3C(t), this.j1C(t)), 0 === this.M3C.PhaseType && 0 === e && (e = Vector_1.Vector.Create(), r = Rotator_1.Rotator.Create(), o = this.K1C(s, i, h, e, r), (a = ModelManager_1.ModelManager.RhythmGameModel.CurSpeedLevelConfigIndex) !== this.G1C && (_ = ModelManager_1.ModelManager.RhythmGameModel.GetSpeedLevelConfigByIndex(this.G1C), this.G1C = a, _ && this.W1C(e, r, o, _, CAMERA_INTERPOLATION_DURATION), ControllerHolder_1.ControllerHolder.RhythmGameController.SetShipSpeed(h.Speed)), this.O1C.IsInterpolating && this.O1C.PrevConfig ? (a = Vector_1.Vector.Create(), _ = Rotator_1.Rotator.Create(), this.K1C(s, i, this.O1C.PrevConfig, a, _), this.O1C.StartPos.DeepCopy(a), this.O1C.StartRot.DeepCopy(_), this.$1C(e, r, o), this.j1C(t)) : this.O1C.IsInterpolating || (this.O1C.CurrentPos.DeepCopy(e), this.O1C.CurrentRot.DeepCopy(r), this.O1C.CurrentFov = o)), this.Ic.K2_SetActorLocationAndRotation(this.O1C.CurrentPos.ToUeVectorOld(), this.O1C.CurrentRot.ToUeRotator(), !1, void 0, !1), this.Ic.CameraComponent.SetFieldOfView(this.O1C.CurrentFov)))
    }
    OnDestroy() {
        cpp_1.FKuroGameBudgetAllocatorInterface.RemoveAssistantActor(this.Ic), this.Ic = void 0, this.O1C = void 0, this.E3C = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameStartPhase, this.I3C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameEndPhase, this.R3C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFreePhase, this.b3C)
    }
}
exports.RhythmGameCamera = RhythmGameCamera;
//# sourceMappingURL=RhythmGameCamera.js.map