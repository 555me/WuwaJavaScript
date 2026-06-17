"use strict";
var SceneItemProgressControlComponent_1, __decorate = this && this.__decorate || function (t, e, i, s) {
    var r, h = arguments.length,
        a = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(r = t[n]) && (a = (h < 3 ? r(a) : 3 < h ? r(e, i, a) : r(e, i)) ||
            a);
    return 3 < h && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemProgressControlComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    IUtil_1 = require("../../../../../UniverseEditor/Interface/IUtil"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SceneInteractionManager_1 = require("../../../../Render/Scene/Interaction/SceneInteractionManager"),
    RoleTriggerController_1 = require("../../../Character/Role/RoleTriggerController"),
    CHARGING_DEVICE_DISABLE_OFFSET = 2e3;
class MatchTargetChargingOverlapActorInfo {
    constructor() {
        this.ArrayIndex = -1, this.EntityHandle = void 0, this.AllOverlapActors = [], this.ActorLocation = Vector_1
            .Vector.Create()
    }
}
let SceneItemProgressControlComponent = SceneItemProgressControlComponent_1 =
    class SceneItemProgressControlComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Rne = void 0, this.Lo = void 0, this.EIe = void 0, this.mBe = void 0, this
                .Hte = void 0, this.Lie = void 0, this.u1n = void 0, this.c1n = void 0, this.m1n = (t, e) => {
                    switch (t) {
                        case -1152559349:
                            this.d1n("[SceneItemProgressControlComponent.HandleUpdateState] 状态变为常态, 停止进度控制"), this
                                .C1n(), this.H1t(), this.g1n();
                            break;
                        case -3775711:
                            this.f1n();
                            break;
                        case 1298716444:
                            var i = this.Lo.Control,
                                s = this.EIe.GetBaseInfo()
                                .HeadStateViewConfig;
                            "ChargingDevice" === i.Type && 10 === s?.HeadStateViewType ? TimerSystem_1.TimerSystem
                                .Delay(() => {
                                    this.d1n(
                                        "[SceneItemProgressControlComponent.HandleUpdateState] 状态变为完成, 停止进度控制"
                                        )
                                }, CHARGING_DEVICE_DISABLE_OFFSET) : this.d1n(
                                    "[SceneItemProgressControlComponent.HandleUpdateState] 状态变为完成, 停止进度控制"),
                                "MatchTargetChargingDevice" === i.Type && this.CoC()
                    }
                }, this.vtn = void 0, this.p1n = !1, this.v1n = void 0, this.M1n = 0, this.E1n = t => {
                    var e = this.Lo.Control;
                    "CaptureStrategicPoint" !== e.Type && "CaptureStrategicPoint2" !== e.Type || this.p1n !== t && (
                        this.p1n = t, this.S1n())
                }, this.y1n = (t, e) => {
                    var i = this.Lo.Control;
                    if (("CaptureStrategicPoint" === i.Type || "CaptureStrategicPoint2" === i.Type) && e?.Valid) {
                        var s = e.Entity.GetComponent(3);
                        if (!s?.IsRoleAndCtrlByMe) {
                            if (t) {
                                s = i.EnemyEntitiyMatch, t = e.Entity.GetComponent(0)
                                    .GetBaseInfo()
                                    ?.Category;
                                if (!t) return;
                                if (!(0, IUtil_1.isEntitiyMatch)(s, t)) return;
                                this.v1n.add(e)
                            } else this.v1n.delete(e);
                            this.S1n()
                        }
                    }
                }, this.zpe = (t, e) => {
                    this.v1n.has(e) && this.y1n(!1, e)
                }, this.$br = void 0, this.Zln = t => {
                    if (this.D1n() && this.lcn(t) && 0 !== t.DamageId) {
                        this.u1n.CurrentValue;
                        var e, i = this.Lo?.Control;
                        switch (i?.Type) {
                            case "ChargingDevice":
                                (e = MathUtils_1.MathUtils.Clamp(this.u1n.CurrentValue + i.HitExtraValue, 0, i
                                    .MaxValue)) !== this.u1n.CurrentValue && (this.u1n.CurrentValue = e, this.H1t(),
                                    this.g1n());
                                break;
                            case "TimedStrikeDevice":
                                0 !== this.Qk1 && 6 !== this.Qk1 && this.u1n.CurrentValue < i.MaxValue && (this
                                    .Qk1 = 1, this.AMc(0))
                        }
                    }
                }, this.l_l = !0, this.Qk1 = 0, this.LMc = 0, this.wMc = 0, this.poC = void 0, this.voC = [], this
                .yoC = new Map, this.SoC = [], this.d$m = new Map, this.u$m = 0, this.mWi = void 0, this.U0n = 1,
                this.c$l = void 0, this.mmu = !1, this.Nmn = (t, e) => {
                    var i, s = this.ftn(e);
                    void 0 !== s && void 0 !== (i = s.Entity?.GetComponent(0)
                        ?.GetBaseInfo()) && (0, IUtil_1.isMatchCategory)(i.Category, this.poC.Match) && (Log_1
                        .Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93,
                            "[ProgressControlComp] OnActorOverlapCallback", ["PbDataId", this.EIe
                            ?.GetPbDataId()], ["OverlapActor", e.ActorLabel], ["OverlapEntityId", s.Id], [
                                "OverlapCreatureDataId", s.CreatureDataId
                            ]), t ? this.poC?.RayCastCheck ? (i = this.voC?.push(e), t = this.MoC(e, s, i - 1),
                            this.yoC.set(e, t), this.EoC(), this.IoC()) : this.ToC(!0, e) : (this.voC.splice(
                            this.voC.indexOf(e), 1), this.ToC(!1, e)))
                }, this.RoC = (t, e, i, s) => {
                    if (this.d$m?.has(s)) {
                        this.mmu && Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93,
                            "[ProgressControlComp] OnAsyncTraceHitResultHandle 处理异步Trace结果", ["frame", i], [
                                "index", s
                            ], ["hitResult", e.HitResult], ["isHit", t]);
                        i = this.d$m.get(s)[0];
                        if (i < this.voC.length) {
                            t = e.HitResult, i = this.voC[i];
                            for (const r of this.yoC.get(i)
                                    .AllOverlapActors) e.ActorsToIgnore.Contains(r) && e.ActorsToIgnore.RemoveAt(e
                                .ActorsToIgnore.FindIndex(r));
                            this.ToC(!t?.bBlockingHit, i)
                        }
                        e.ClearCacheData(), this.d$m.delete(s)
                    }
                }
        }
        OnInitData(t) {
            t = t.GetParam(SceneItemProgressControlComponent_1)[0], this.Lo = t, this.EIe = this.Entity
                .GetComponent(0), this.c1n = new Set, this.Rne = void 0, this.C1n(), t = this.Lo.Control;
            switch (t.Type) {
                case "CaptureStrategicPoint":
                case "CaptureStrategicPoint2":
                    this.p1n = !1, this.v1n = new Set;
                    break;
                case "ChargingDevice":
                case "TimedStrikeDevice":
                case "MatchTargetChargingDevice":
                    break;
                default:
                    return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 39,
                        "[SceneItemProgressControlComponent.OnCreate] 不支持的进度控制类型", ["PbDataId", this.EIe
                            .GetPbDataId()
                        ]), !1
            }
            return !0
        }
        OnStart() {
            if (this.mBe = this.Entity.CheckGetComponent(147), this.Lie = this.Entity.CheckGetComponent(212), this
                .Hte = this.Entity.CheckGetComponent(218), !this.mBe || !this.Lie || !this.Hte) return !1;
            switch (this.Lo.Control.Type) {
                case "CaptureStrategicPoint":
                case "CaptureStrategicPoint2":
                    if (this.vtn = this.Entity.CheckGetComponent(93), !this.vtn) return !1;
                    EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                            .OnMyPlayerInOutRangeLocal, this.E1n), EventSystem_1.EventSystem.AddWithTarget(this
                            .Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.y1n), EventSystem_1
                        .EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.zpe);
                    break;
                case "ChargingDevice":
                case "TimedStrikeDevice":
                    this.$br = this.Entity.CheckGetComponent(168), this.$br && this.$br.RegisterComponent(this, this
                        .Lo), EventSystem_1.EventSystem.AddWithTarget(this, EventDefine_1.EEventName
                        .OnSceneItemHitByHitData, this.Zln);
                    break;
                case "MatchTargetChargingDevice":
                    this.boC()
            }
            return !0
        }
        OnActivate() {
            this.d1n("[SceneItemProgressControlComponent.OnActivate] 初始停止进度控制"), this.I1n(), EventSystem_1
                .EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.m1n) ?
                Log_1.Log.CheckError() && Log_1.Log.Error("Temp", 31,
                    "SceneItemProgressControlComponent.OnActivate: 重复添加事件", ["PbDataId", this.EIe.GetPbDataId()]) :
                EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnSceneItemStateChange, this.m1n), this.g1n()
        }
        OnEnd() {
            switch (this.Lo.Control.Type) {
                case "CaptureStrategicPoint":
                case "CaptureStrategicPoint2":
                    this.vtn && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                            .OnMyPlayerInOutRangeLocal, this.E1n), EventSystem_1.EventSystem.RemoveWithTarget(
                            this.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.y1n), this.vtn =
                        void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this
                        .zpe);
                    break;
                case "ChargingDevice":
                case "TimedStrikeDevice":
                    EventSystem_1.EventSystem.HasWithTarget(this, EventDefine_1.EEventName.OnSceneItemHitByHitData,
                        this.Zln) && EventSystem_1.EventSystem.RemoveWithTarget(this, EventDefine_1.EEventName
                        .OnSceneItemHitByHitData, this.Zln);
                    break;
                case "MatchTargetChargingDevice":
                    this.CoC()
            }
            return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName
                .OnSceneItemStateChange, this.m1n) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                EventDefine_1.EEventName.OnSceneItemStateChange, this.m1n), !(this.mBe = void 0)
        }
        OnTick(t) {
            switch (this.Lo.Control.Type) {
                case "CaptureStrategicPoint":
                case "CaptureStrategicPoint2":
                    this.T1n(t);
                    break;
                case "ChargingDevice":
                    this.lQs(t);
                    break;
                case "TimedStrikeDevice":
                    this.AMc(t);
                    break;
                case "MatchTargetChargingDevice":
                    this.LoC(t)
            }
        }
        I1n() {
            this.mBe?.IsInState(2) ? this.f1n() : this.d1n(
                "[SceneItemProgressControlComponent.HandleUpdateState] 状态未激活, 停止进度控制")
        }
        L1n() {
            var t = Protocol_1.Aki.Protocol.zls.create();
            t.F4n = MathUtils_1.MathUtils.NumberToLong(this.EIe.GetCreatureDataId()), Net_1.Net.Call(21369, t,
            t => {})
        }
        g1n() {
            var t = this.Lo.Control;
            switch (t.Type) {
                case "CaptureStrategicPoint":
                case "CaptureStrategicPoint2":
                case "ChargingDevice":
                case "TimedStrikeDevice":
                case "MatchTargetChargingDevice":
                    this.u1n?.CurrentValue !== t.MaxValue || this.mBe?.IsInState(4) || this.L1n()
            }
        }
        D1n() {
            return void 0 === this.Rne
        }
        f1n() {
            !this.D1n() && this.Enable(this.Rne, "SceneItemProgressControlComponent.EnableProgressControl") && (this
                .Rne = void 0, this.R1n(!0))
        }
        d1n(t) {
            this.D1n() && (this.Rne = this.Disable(t), this.R1n(!1))
        }
        R1n(t) {
            var e = this.Lo.Control;
            switch (e.Type) {
                case "CaptureStrategicPoint":
                case "CaptureStrategicPoint2":
                    this.S1n();
                    break;
                case "TimedStrikeDevice":
                    t ? this.u1n?.CurrentValue === e.InitValue ? this.Qk1 = 5 : this.Qk1 = 4 : this.Qk1 = 0, this
                        .RMc()
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAnyProgressControlEnableStateChange, this
                .Entity, t, this.u1n)
        }
        H1t() {
            this.c1n.forEach(t => {
                t?.(this.u1n)
            })
        }
        AddProgressDataChangedCallback(t) {
            return !(!t || !this.c1n || (this.c1n.add(t), 0))
        }
        RemoveProgressDataChangedCallback(t) {
            return !(!t || !this.c1n) && this.c1n.delete(t)
        }
        GetProgressData() {
            return this.u1n
        }
        C1n() {
            var t = this.Lo.Control;
            switch (t.Type) {
                case "CaptureStrategicPoint":
                case "CaptureStrategicPoint2":
                case "TimedStrikeDevice":
                case "MatchTargetChargingDevice":
                    this.u1n = {
                        ProgressCtrlType: t.Type,
                        CurrentValue: t.InitValue,
                        MaxValue: t.MaxValue
                    };
                    break;
                case "ChargingDevice":
                    this.u1n = {
                        ProgressCtrlType: t.Type,
                        CurrentValue: t.InitValue,
                        MaxValue: t.MaxValue
                    }, this.l_l = !0
            }
        }
        U1n(t, e = 0) {
            if (0 === e) switch (t) {
                case 3:
                    return 1803735224;
                case 1:
                case 2:
                case 4:
                    return -1726296883
            } else if (1 === e) switch (t) {
                case 1:
                    return -975252567;
                case 2:
                    return -582657804;
                case 3:
                    return 852682560;
                case 4:
                    return 1345839869
            }
        }
        e4a(t) {
            var e = this.Lo.Control;
            if ("CaptureStrategicPoint" === e.Type) switch (t) {
                case 1:
                case 2:
                    return -e.DecreaseSpeed;
                case 3:
                    return e.IncreaseSpeed;
                case 4:
                    return -(e.UnoccupiedDecreaseSpeed ?? 0);
                default:
                    return 0
            } else if ("CaptureStrategicPoint2" === e.Type) switch (t) {
                case 1:
                    return e.PlayerInMonsterInCaptureSpeed;
                case 2:
                    return e.PlayerOutMonsterInCaptureSpeed;
                case 3:
                    return e.PlayerInMonsterOutCaptureSpeed;
                case 4:
                    return e.PlayerOutMonsterOutCaptureSpeed;
                default:
                    return 0
            }
            return 0
        }
        S1n() {
            var i = this.Lo.Control;
            if ("CaptureStrategicPoint" === i.Type || "CaptureStrategicPoint2" === i.Type) {
                var s = this.M1n;
                let e = 0;
                if (s !== (e = this.D1n() ? 0 < this.v1n.size ? this.p1n ? 1 : 2 : this.p1n ? 3 : 4 : e)) {
                    if (this.M1n = e, i.ProgressPerformanceAttribute) {
                        var r = i.ProgressPerformanceAttribute,
                            h = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r);
                        this.Lie.HasTag(r) && void 0 === this.Hte?.GetActiveTagSequencePlaybackProgress(h) && this
                            .Lie.RemoveTag(r);
                        let t = !1;
                        this.Lie.HasTag(r) || (this.Lie.AddTag(r), t = !0);
                        var a, r = this.e4a(s),
                            n = this.e4a(e);
                        !t && r === n || (0 !== n && (a = Math.abs(this.u1n.MaxValue / n), this.Hte
                            ?.SetActiveTagSequenceDurationTime(h, a)), a = MathUtils_1.MathUtils.Clamp(this
                            .u1n.CurrentValue / this.u1n.MaxValue, 0, 1), 0 === n ? (this.Hte
                            ?.ResumeActiveTagSequence(h, r < 0), this.Hte?.PauseActiveTagSequence(h), this
                            .Hte?.SetActiveTagSequencePlaybackProgress(h, 0 < r ? a : 1 - a)) : (this.Hte
                            ?.ResumeActiveTagSequence(h, n < 0), this.Hte
                            ?.SetActiveTagSequencePlaybackProgress(h, 0 < n ? a : 1 - a)))
                    }
                    r = "CaptureStrategicPoint" === i.Type ? i.CaptureType ?? 0 : 1, h = this.U1n(s, r), n = this
                        .U1n(e, r);
                    h !== n && this.Lie && (this.Lie.NotifyLock++, void 0 !== h && this.Lie.RemoveTag(h), void 0 !==
                        n && this.Lie.AddTag(n), this.Lie.NotifyLock--)
                }
            }
        }
        T1n(t) {
            var e, i = this.Lo.Control;
            "CaptureStrategicPoint" !== i.Type && "CaptureStrategicPoint2" !== i.Type || (e = this.e4a(this.M1n), (
                    t = MathUtils_1.MathUtils.Clamp(this.u1n.CurrentValue + t / CommonDefine_1
                        .MILLIONSECOND_PER_SECOND * e, Math.min(0, i.MaxValue), Math.max(0, i.MaxValue))) !==
                this.u1n.CurrentValue && (this.u1n.CurrentValue = t, this.H1t(), this.g1n()))
        }
        lcn(t) {
            return !ModelManager_1.ModelManager.GameModeModel.IsMulti || !!t.Attacker?.Valid && t.Attacker
                .GetComponent(3)
                .IsAutonomousProxy
        }
        lQs(t) {
            var e;
            this.l_l ? this.l_l = !1 : "ChargingDevice" === (e = this.Lo?.Control)
                ?.Type && (t = MathUtils_1.MathUtils.Clamp(this.u1n.CurrentValue + t / CommonDefine_1
                    .MILLIONSECOND_PER_SECOND * e.IncreaseSpeed, 0, e.MaxValue)) !== this.u1n.CurrentValue && (this
                    .u1n.CurrentValue = t, this.H1t(), this.g1n())
        }
        AMc(t) {
            var e = this.Lo?.Control;
            if ("TimedStrikeDevice" === e?.Type) switch (this.Qk1) {
                case 2:
                    this.LMc = Math.max(0, this.LMc - t), 0 < this.LMc || (this.u1n.CurrentValue === e
                        .MaxValue ? this.Qk1 = 6 : this.Qk1 = 3);
                    break;
                case 4:
                    this.wMc = Math.max(0, this.wMc - t), 0 < this.wMc || (0 === this.u1n.CurrentValue ? this
                        .Qk1 = 5 : this.Qk1 = 3);
                    break;
                case 3:
                    var i = this.u1n.CurrentValue,
                        s = MathUtils_1.MathUtils.Clamp(i - e.FallbackValue, 0, e.MaxValue);
                    s !== i && (this.u1n.CurrentValue = s, this.H1t(), this.g1n(), this.RMc()), this.wMc = e
                        .FallbackInterval, this.Qk1 = 4;
                    break;
                case 1:
                    i = this.u1n.CurrentValue, s = MathUtils_1.MathUtils.Clamp(i + e.AddValue, 0, e.MaxValue);
                    s !== i && (this.u1n.CurrentValue = s, this.H1t(), this.g1n(), this.RMc()), this.u1n
                        .CurrentValue === e.MaxValue ? this.Qk1 = 6 : (this.LMc = e.Timeout, this.Qk1 = 2);
                    break;
                case 5:
                    this.RMc()
            }
        }
        RMc() {
            var t = this.Lo?.Control;
            if ("TimedStrikeDevice" === t?.Type) {
                var i = t.ZeroValuePerformanceAttribute,
                    s = !!i && this.Lie.HasTag(i),
                    r = t.ProgressPerformanceAttribute,
                    h = !!r && this.Lie.HasTag(r),
                    a = t.AscendPerformanceAttribute,
                    n = !!a && this.Lie.HasTag(a),
                    o = t.DescendPerformanceAttribute,
                    c = !!o && this.Lie.HasTag(o),
                    _ = t.AddValue;
                switch (this.Qk1) {
                    case 0:
                        s && this.Lie.RemoveTag(i);
                        break;
                    case 1: {
                        let e = !1;
                        if (s && this.Lie.RemoveTag(i), r) {
                            var g = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r),
                                v = (h ? void 0 === this.Hte?.GetActiveTagSequencePlaybackProgress(g) && (this.Lie
                                    .RemoveTag(r), this.Lie.AddTag(r), this.Hte?.PauseActiveTagSequence(g), this
                                    .Hte?.SetActiveTagSequencePlaybackProgress(g, 0)) : (this.Lie.AddTag(r),
                                    this.Hte?.PauseActiveTagSequence(g), this.Hte
                                    ?.SetActiveTagSequencePlaybackProgress(g, 0)), MathUtils_1.MathUtils.Clamp((
                                    this.u1n.CurrentValue - _) / this.u1n.MaxValue, 0, 1)),
                                l = MathUtils_1.MathUtils.Clamp(this.u1n.CurrentValue / this.u1n.MaxValue, 0, 1),
                                C = this.Hte?.GetIsActiveTagSequencePlayReverseFromConfig(g);
                            let t = this.Hte?.GetActiveTagSequencePlaybackProgress(g);
                            C && (t = 1 - t, this.Hte?.ResumeActiveTagSequence(g, !1), this.Hte
                                    ?.PauseActiveTagSequence(g), this.Hte?.SetActiveTagSequencePlaybackProgress(g,
                                        t)), e = void 0 === t || v > t || MathUtils_1.MathUtils.IsNearlyEqual(v, t),
                                t !== l && (v > (t ?? 0) && this.Hte?.SetActiveTagSequencePlaybackProgress(g, v),
                                    this.Hte?.PlayActiveTagSequenceTo(g, l, !1))
                        }
                        c && this.Lie.RemoveTag(o), a && e && (n && this.Lie?.RemoveTag(a), this.Lie?.AddTag(a));
                        break
                    }
                    case 5:
                        r && (C = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r), !1 === (v = this.Hte
                                    ?.GetIsActiveTagSequencePlayReverseFromConfig(C)) ? this.Hte
                                ?.SetActiveTagSequencePlaybackProgress(C, 0) : !0 === v && this.Hte
                                ?.SetActiveTagSequencePlaybackProgress(C, 1)), h && this.Lie.RemoveTag(r), !s &&
                            i && this.Lie.AddTag(i), c && this.Lie.RemoveTag(o);
                        break;
                    case 3:
                        s && this.Lie.RemoveTag(i), r && (g = GameplayTagUtils_1.GameplayTagUtils
                            .GetGameplayTagById(r), h ? void 0 === this.Hte
                            ?.GetActiveTagSequencePlaybackProgress(g) && (this.Lie.RemoveTag(r), this.Lie
                                .AddTag(r), this.Hte?.PauseActiveTagSequence(g), this.Hte
                                ?.SetActiveTagSequencePlaybackProgress(g, 0)) : (this.Lie.AddTag(r), this.Hte
                                ?.PauseActiveTagSequence(g), this.Hte?.SetActiveTagSequencePlaybackProgress(g,
                                    0)), l = MathUtils_1.MathUtils.Clamp(this.u1n.CurrentValue / this.u1n
                                .MaxValue, 0, 1), v = this.Hte?.GetIsActiveTagSequencePlayReverseFromConfig(g),
                            C = this.Hte?.GetActiveTagSequencePlaybackProgress(g), v && C === l || this.Hte
                            ?.PlayActiveTagSequenceTo(g, 1 - l, !0)), n && this.Lie.RemoveTag(a), o && (c &&
                            this.Lie?.RemoveTag(o), this.Lie?.AddTag(o))
                }
            }
        }
        boC() {
            this.poC = this.Lo?.Control, this.c$l = (0, puerts_1.toManualReleaseDelegate)(this.RoC), EventSystem_1
                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn)
        }
        CoC() {
            (0, puerts_1.releaseManualReleaseDelegate)(this.RoC), this.c$l = void 0, EventSystem_1.EventSystem
                .HasWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn) &&
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnActorInOutRangeLocal, this.Nmn), this.d1n(
                    "[SceneItemProgressControlComponent.OnEndByMatchTargetChargingDevice] 状态变为完成, 停止进度控制")
        }
        WYr(t, e = []) {
            if (!this.mWi) {
                this.mWi = new UE.TraceLineElement, this.mWi.bIsSingle = !0, this.mWi.ActorsToIgnore.Empty();
                var i = SceneInteractionManager_1.SceneInteractionManager.Get()
                    .GetSceneInteractionAllActorsInLevel(this.Hte.GetSceneInteractionLevelHandleId());
                if (i)
                    for (let t = 0; t < i.Num(); t++) this.mWi.ActorsToIgnore.Add(i.Get(t));
                this.mWi.bIgnoreSelf = !0;
                var s, r = UE.NewArray(UE.BuiltinByte),
                    r = (r.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), r.Add(QueryTypeDefine_1
                        .KuroObjectTypeQuery.WorldDynamic), (0, puerts_1.$ref)(r)),
                    r = (this.mWi.SetObjectTypesQuery(r), this.mWi.WorldContextObject = this.Hte.Owner, MathUtils_1
                        .MathUtils.CommonTempVector);
                r.DeepCopy(this.Hte.ActorLocationProxy), this.poC?.RayCastCenter && ((s = MathUtils_1.MathUtils
                            .CommonTempVector2)
                        .Set(this.poC?.RayCastCenter?.X ?? 0, this.poC?.RayCastCenter?.Y ?? 0, this.poC
                            ?.RayCastCenter?.Z ?? 0), MathUtils_1.MathUtils.TransformPosition(this.Hte
                            .ActorLocationProxy, this.Hte.ActorRotationProxy, this.Hte.ActorScaleProxy, s, r)),
                    TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.mWi, r)
            }
            TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.mWi, t);
            for (const h of e) this.mWi.ActorsToIgnore.Contains(h) || this.mWi.ActorsToIgnore.Add(h)
        }
        EoC() {
            var t, e;
            0 !== this.voC.length && (this.u$m += 1, this.u$m %= this.voC.length, t = this.voC[this.u$m], e = this
                .yoC.get(t), this.WYr(e.ActorLocation, e.AllOverlapActors), this.mmu && (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[ProgressControlComp] TickTrace", [
                        "CurTraceIndex", this.u$m
                    ], ["TraceTargetActor", t]), this.mWi.SetDrawDebugTrace(2), this.mWi.DrawTime = 5), e =
                TraceElementCommon_1.TraceElementCommon.AsyncLineTrace(this.mWi,
                    "SceneItemProgressControlComponent.AsyncTraceCheckObstacle", this.c$l), this.d$m.set(e
                    .Index, [this.u$m, e]))
        }
        ftn(t) {
            if (ModelManager_1.ModelManager.CreatureModel && t?.IsValid()) return UE.KismetMathLibrary
                .EqualEqual_ObjectObject(t, RoleTriggerController_1.RoleTriggerController.GetMyRoleTrigger()) ?
                ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter
                .EntityId) : ModelManager_1.ModelManager.CreatureModel.GetEntityByChildActor(t)
        }
        ToC(t, e) {
            t ? this.SoC.includes(e) || (this.SoC.push(e), 1 === this.SoC.length && this.vFn(0)) : this.SoC
                .includes(e) && (this.SoC.splice(this.SoC.indexOf(e), 1), 0 === this.SoC.length) && this.vFn(1)
        }
        vFn(e) {
            if (this.Q0n() && this.U0n !== e && this.poC && this.poC.ProgressPerformanceAttribute) {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[ProgressControlComp] ChangeAnimState",
                    ["PbDataId", this.EIe?.GetPbDataId()], ["FromAnimState", this.U0n], ["ToAnimState", e]);
                var i = this.U0n,
                    s = this.poC.ProgressPerformanceAttribute,
                    r = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(s);
                this.Lie.HasTag(s) && void 0 === this.Hte?.GetActiveTagSequencePlaybackProgress(r) && this.Lie
                    .RemoveTag(s);
                let t = !1;
                this.Lie.HasTag(s) || (this.Lie.AddTag(s), t = !0);
                var h, s = this.woC(i),
                    i = this.woC(e);
                !t && s === i || (0 !== i && (h = Math.abs(this.u1n.MaxValue / i), this.Hte
                    ?.SetActiveTagSequenceDurationTime(r, h)), h = MathUtils_1.MathUtils.Clamp(this.u1n
                    .CurrentValue / this.u1n.MaxValue, 0, 1), 0 === i ? (this.Hte?.ResumeActiveTagSequence(
                        r, s < 0), this.Hte?.PauseActiveTagSequence(r), this.Hte
                    ?.SetActiveTagSequencePlaybackProgress(r, 0 < s ? h : 1 - h)) : (this.Hte
                    ?.ResumeActiveTagSequence(r, i < 0), this.Hte?.SetActiveTagSequencePlaybackProgress(r,
                        0 < i ? h : 1 - h))), this.U0n = e, this.IoC()
            }
        }
        LoC(e = 0) {
            if (this.Q0n()) {
                let t = 0;
                switch (this.U0n) {
                    case 0:
                        t = this.poC.IncreaseSpeed;
                        break;
                    case 1:
                        t = -this.poC.DecreaseSpeed
                }
                e = MathUtils_1.MathUtils.Clamp(this.u1n.CurrentValue + e / CommonDefine_1
                    .MILLIONSECOND_PER_SECOND * t, Math.min(0, this.u1n.MaxValue), Math.max(0, this.u1n
                        .MaxValue));
                e !== this.u1n.CurrentValue && (this.u1n.CurrentValue = e, this.H1t(), this.g1n()), 0 < this.voC
                    .length && this.EoC()
            } else this.d1n("[SceneItemGravityComponent] 场景交互物未初始化")
        }
        woC(t) {
            switch (t) {
                case 0:
                    return this.poC.IncreaseSpeed;
                case 1:
                    return -this.poC.DecreaseSpeed;
                default:
                    return 0
            }
        }
        Q0n() {
            return !!this.Hte?.GetIsSceneInteractionLoadCompleted()
        }
        IoC() {
            0 < this.voC.length || 1 === this.U0n && 0 < this.u1n.CurrentValue && 0 !== this.poC?.DecreaseSpeed ||
                0 === this.U0n && this.u1n.CurrentValue < this.u1n.MaxValue && 0 !== this.poC?.IncreaseSpeed ? this
                .f1n() : this.d1n("[ProgressControlComp] 不可以启用Tick")
        }
        MoC(t, e, i) {
            var s = new MatchTargetChargingOverlapActorInfo,
                i = (s.EntityHandle = e, s.ArrayIndex = i, e.Entity?.GetComponent(218)),
                r = (s.ActorLocation.DeepCopy(i.ActorLocationProxy), SceneInteractionManager_1
                    .SceneInteractionManager.Get()
                    .GetSceneInteractionAllActorsInLevel(i.GetSceneInteractionLevelHandleId()));
            if (r)
                for (let t = 0; t < r.Num(); t++) s.AllOverlapActors.push(r.Get(t));
            return s
        }
    };
SceneItemProgressControlComponent = SceneItemProgressControlComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(143)], SceneItemProgressControlComponent), exports.SceneItemProgressControlComponent =
    SceneItemProgressControlComponent;
//# sourceMappingURL=SceneItemProgressControlComponent.js.map
