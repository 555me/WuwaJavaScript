"use strict";
var PawnTimeScaleComponent_1, __decorate = this && this.__decorate || function (e, t, i, s) {
    var r, o = arguments.length,
        n = o < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(r = e[h]) && (n = (o < 3 ? r(n) : 3 < o ? r(t, i, n) : r(t, i)) ||
            n);
    return 3 < o && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.PawnTimeScaleComponent = exports.ForeverTimeScale = exports.TimeScale = exports.getSourceGroup = exports
    .getSourceEffectGroup = void 0;
const puerts_1 = require("puerts"),
    Time_1 = require("../../../../Core/Common/Time"),
    PriorityQueue_1 = require("../../../../Core/Container/PriorityQueue"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LIMIT_SCALE = 0,
    sourceEffectGroup = new Map([
        [0, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15]],
        [1, [16]]
    ]);

function getSourceEffectGroup(e) {
    for (var [t, i] of sourceEffectGroup.entries())
        if (i.includes(e)) return t;
    return 0
}
exports.getSourceEffectGroup = getSourceEffectGroup;
const sourceTypeGroup = new Map([
    [1, [0, 1, 2, 3, 4, 6, 7, 8, 12, 13]],
    [2, [15]],
    [3, [16, 11]],
    [4, [9, 10]],
    [5, [5]]
]);

function getSourceGroup(e) {
    for (var [t, i] of sourceTypeGroup.entries())
        if (i.includes(e)) return t;
    return 0
}
exports.getSourceGroup = getSourceGroup;
class TimeScale {
    constructor(e, t, i, s, r, o, n, h, a, c = !1, u = !1) {
        this.StartTime = e, this.EndTime = t, this.Priority = i, this.TimeDilation = s, this.TimeCurveFloat = r,
            this.Duration = o, this.Id = n, this.SourceType = h, this.SourceTypeGroup = a, this
            .NeedAddSceneItemTag = c, this.ImmuneSelfCenter = u, this.MarkDelete = !1, this.rrr = void 0, this.nrr =
            void 0, this.srr = void 0, this.arr = void 0
    }
    hrr() {
        var e = (0, puerts_1.$ref)(0),
            t = (0, puerts_1.$ref)(0);
        this.TimeCurveFloat.GetTimeRange(e, t), this.rrr = (0, puerts_1.$unref)(e), this.nrr = (0, puerts_1.$unref)(
            t)
    }
    get CurveTimeRangeMin() {
        return void 0 === this.rrr && this.hrr(), this.rrr ?? -1 / 0
    }
    get CurveTimeRangeMax() {
        return void 0 === this.nrr && this.hrr(), this.nrr ?? 1 / 0
    }
    lrr() {
        var e = (0, puerts_1.$ref)(0),
            t = (0, puerts_1.$ref)(0);
        this.TimeCurveFloat.GetValueRange(e, t), this.srr = (0, puerts_1.$unref)(e), this.arr = (0, puerts_1.$unref)
            (t)
    }
    get _rr() {
        return void 0 === this.srr && this.lrr(), this.srr ?? -1 / 0
    }
    get urr() {
        return void 0 === this.arr && this.lrr(), this.arr ?? 1 / 0
    }
    GetCurrentTime() {
        return this.ImmuneSelfCenter ? Time_1.Time.PlayerWorldTimeSeconds : Time_1.Time.WorldTimeSeconds
    }
    CalculateTimeScale() {
        var e, t, i;
        return this.TimeCurveFloat ? (i = this.CurveTimeRangeMin, e = this.CurveTimeRangeMax, t = (this
            .GetCurrentTime() - this.StartTime) / this.Duration, t = MathUtils_1.MathUtils.RangeClamp(t, 0,
            1, i, e), i = this.TimeCurveFloat.GetFloatValue(t), 1 - MathUtils_1.MathUtils.RangeClamp(i, this
            ._rr, this.urr, 0, 1) * (1 - this.TimeDilation)) : this.TimeDilation
    }
}
exports.TimeScale = TimeScale;
class ForeverTimeScale {
    constructor(e, t, i, s, r) {
        this.Priority = e, this.TimeDilation = t, this.SourceType = i, this.SourceTypeGroup = s, this.Id = r, this
            .MarkDelete = !1
    }
    get EndTime() {
        return -1
    }
}
exports.ForeverTimeScale = ForeverTimeScale;
let PawnTimeScaleComponent = PawnTimeScaleComponent_1 = class PawnTimeScaleComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0, this.Xln = void 0, this.TimeScaleInternal = 1, this
                .DisableHandle = void 0, this.FreezeTimeScaleInternal = 1, this.Vhn = 1, this.TimeScaleList =
                new PriorityQueue_1.PriorityQueue(PawnTimeScaleComponent_1.CompareScalePriority), this
                .TimeScaleMap = new Map, this.Hhn = 1, this.ForeverTimeScaleLogicView = new PriorityQueue_1
                .PriorityQueue(PawnTimeScaleComponent_1.CompareScalePriority), this.ForeverTimeScaleViewOnly =
                new PriorityQueue_1.PriorityQueue(PawnTimeScaleComponent_1.CompareScalePriority), this
                .ForeverTimeScaleMap = new Map, this.YKp = new Map, this.zKp = new Map, this
                .NormalizeTimeScaleLocks = new Map
        }
        static CompareScalePriority(e, t) {
            return e.SourceTypeGroup !== t.SourceTypeGroup ? t.SourceTypeGroup - e.SourceTypeGroup : e.Priority !==
                t.Priority ? t.Priority - e.Priority : e.TimeDilation !== t.TimeDilation ? e.TimeDilation - t
                .TimeDilation : t.EndTime - e.EndTime
        }
        OnInit() {
            return this.TimeScaleList.Clear(), this.TimeScaleMap.clear(), this.ForeverTimeScaleLogicView.Clear(),
                this.ForeverTimeScaleViewOnly.Clear(), this.ForeverTimeScaleMap.clear(), this.Hhn = 1, this.YKp
                .clear(), !0
        }
        OnStart() {
            this.ActorComp = this.Entity.GetComponent(1), this.Xln = this.Entity.GetComponent(68);
            var e = this.ActorComp.CreatureData.GetEntityPropertyConfig();
            return this.Vhn = e.子弹受击顿帧时长比例 / 100, !0
        }
        IsTimescaleValid(e) {
            return e.EndTime > e.GetCurrentTime() && !e.MarkDelete
        }
        OnTick(e) {}
        SetTimeScale(e, t, i, s, r, o = !1, n = !1) {
            var h, a;
            return 2 === r && (s *= this.Vhn), s <= 0 ? -1 : (h = (a = n ? Time_1.Time.PlayerWorldTimeSeconds :
                    Time_1.Time.WorldTimeSeconds) + s, a = new TimeScale(a, h, e, Math.max(t, LIMIT_SCALE), i,
                    s, this.Hhn++, r, getSourceGroup(r), o, n), this.TimeScaleList.Push(a), this.TimeScaleMap
                .set(a.Id, a), a.Id)
        }
        RemoveTimeScale(e) {
            e = this.TimeScaleMap.get(e);
            e && (e.MarkDelete = !0)
        }
        RemoveAllTimeScale() {
            for (const e of this.TimeScaleMap.values()) e.MarkDelete = !0
        }
        SetForeverTimeScale(e, t, i = 0, s = !1) {
            var r = new ForeverTimeScale(i, t, e, getSourceGroup(e), this.Hhn++);
            return (1 === getSourceEffectGroup(e) ? this.ForeverTimeScaleViewOnly : this.ForeverTimeScaleLogicView)
                .Push(r), this.ForeverTimeScaleMap.set(r.Id, r), s && this.OnTick(0), EventSystem_1.EventSystem
                .EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnForeverTimeDilationAdd, e, t, i), r.Id
        }
        RemoveForeverTimeScale(e, t = !1) {
            e = this.ForeverTimeScaleMap.get(e);
            e && (e.MarkDelete = !0, t && this.OnTick(0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity,
                EventDefine_1.EEventName.OnForeverTimeDilationRemove, e.SourceType, e.TimeDilation, e
                .Priority))
        }
        GetForeverTimeScale(e) {
            e = this.ForeverTimeScaleMap.get(e);
            return void 0 === e ? 1 : e.TimeDilation
        }
        SetTimeScaleTicking(e, t) {
            e && void 0 !== this.DisableHandle ? this.Enable(this.DisableHandle, t ??
                    "[PawnTimeScaleComponent] 开启Tick") && (this.DisableHandle = void 0) : e || void 0 !== this
                .DisableHandle || (this.DisableHandle = this.Disable(t ?? "[PawnTimeScaleComponent] 关闭Tick"))
        }
        get CurrentTimeScale() {
            return this.TimeScaleInternal
        }
        get FreezeTimeScale() {
            return this.FreezeTimeScaleInternal
        }
        y_0(e, t, i, s, r, o, n = !1) {
            return PawnTimeScaleComponent_1.prototype.SetTimeScale.call(this, e, t, i, s, r, o, n)
        }
        S_0(e) {
            PawnTimeScaleComponent_1.prototype.RemoveTimeScale.call(this, e)
        }
        JKp(t, i, s, r = !1, o = !1) {
            var e = this.YKp.get(t);
            if (!(e && 0 <= e.Handle && e.Scale === s && e.SourceType === i && e.NeedImmuneCheck === o)) {
                this.M_0(t, !1);
                let e = -1;
                o && this.Xln?.IsImmuneTimeScaleEffect() || (e = this.y_0(1 / 0, s, void 0, 1 / 0, i)), this.YKp
                    .set(t, {
                        Handle: e,
                        Scale: s,
                        SourceType: i,
                        NeedImmuneCheck: o
                    }), r && this.OnTick(0)
            }
        }
        M_0(e, t = !1) {
            var i = this.YKp.get(e);
            i && (0 <= i.Handle && this.S_0(i.Handle), this.YKp.delete(e), t) && this.OnTick(0)
        }
        AddPauseLock(e) {
            this.JKp(e, 9, 0, !1, !0), this.zKp.set(e, this.YKp.get(e)
                ?.Handle ?? -1)
        }
        RemovePauseLock(e) {
            this.M_0(e), this.zKp.delete(e)
        }
        ImmunePauseLock() {
            for (const t of this.zKp.keys()) {
                var e = this.YKp.get(t);
                e && 0 <= e.Handle && (this.S_0(e.Handle), e.Handle = -1, this.YKp.set(t, e), this.zKp.set(t, -1))
            }
        }
        ResumePauseLock() {
            for (const e of this.zKp.keys()) this.JKp(e, 9, 0, !1, !0), this.zKp.set(e, this.YKp.get(e)
                ?.Handle ?? -1)
        }
        HasPauseLock() {
            return 0 < this.zKp.size
        }
        AddNormalizeTimeScaleLock(e, t = !1) {
            this.JKp(e, 10, 1, t), this.NormalizeTimeScaleLocks.set(e, this.YKp.get(e)
                ?.Handle ?? -1)
        }
        RemoveNormalizeTimeScaleLock(e, t = !1) {
            this.M_0(e, t), this.NormalizeTimeScaleLocks.delete(e)
        }
        AddForceTimeScale(e, t, i = !1, s = 11) {
            this.JKp(t, s, e, i)
        }
        RemoveForceTimeScale(e, t = !1) {
            this.M_0(e, t)
        }
        GetTopForeverTimeScale(e) {
            e = this.GetTopForeverTimeScaleConfig(e);
            return e ? e.TimeDilation : 1
        }
        GetTopForeverTimeScaleByList(e) {
            for (; !e.Empty;) {
                var t = e.Top;
                if (!t) return;
                if (!t.MarkDelete) return t;
                this.ForeverTimeScaleMap.delete(t.Id), e.Pop()
            }
        }
        GetTopForeverTimeScaleConfig(e) {
            var t, i;
            return void 0 === e ? (t = this.GetTopForeverTimeScaleByList(this.ForeverTimeScaleViewOnly), i = this
                    .GetTopForeverTimeScaleByList(this.ForeverTimeScaleLogicView), void 0 !== t && (void 0 === i ||
                        PawnTimeScaleComponent_1.CompareScalePriority(t, i) < 0) ? t : i) : 1 === e ? this
                .GetTopForeverTimeScaleByList(this.ForeverTimeScaleViewOnly) : this.GetTopForeverTimeScaleByList(
                    this.ForeverTimeScaleLogicView)
        }
        GetDebugString() {
            let e = "";
            var t;
            return this.ForeverTimeScaleLogicView.Empty && this.ForeverTimeScaleViewOnly.Empty ? e += `没有生效的ForeverTimeScale
` : ((t = this.GetTopForeverTimeScaleConfig(0)) && (e += `	生效的LogicAndViewTimeScale: SourceType: ${t.SourceType}, TimeDilation: ${t.TimeDilation}
`), (t = this.GetTopForeverTimeScaleConfig(1)) && (e += `	生效的ViewOnlyTimeScale: SourceType: ${t.SourceType}, TimeDilation: ${t.TimeDilation}
`)), e
        }
    };
PawnTimeScaleComponent = PawnTimeScaleComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(136)],
    PawnTimeScaleComponent), exports.PawnTimeScaleComponent = PawnTimeScaleComponent;
//# sourceMappingURL=PawnTimeScaleComponent.js.map
