"use strict";
var PawnTimeScaleComponent_1, __decorate = this && this.__decorate || function(e, t, i, r) {
    var s, o = arguments.length,
        n = o < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (n = (o < 3 ? s(n) : 3 < o ? s(t, i, n) : s(t, i)) || n);
    return 3 < o && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PawnTimeScaleComponent = exports.ForeverTimeScale = exports.TimeScale = exports.getSourceGroup = exports.getSourceEffectGroup = void 0;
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
        [0, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14]],
        [1, [15]]
    ]);

function getSourceEffectGroup(e) {
    for (var [t, i] of sourceEffectGroup.entries())
        if (i.includes(e)) return t;
    return 0
}
exports.getSourceEffectGroup = getSourceEffectGroup;
const sourceTypeGroup = new Map([
    [1, [0, 1, 2, 3, 4, 6, 7, 8, 11, 12]],
    [2, [14]],
    [3, [15]],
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
    constructor(e, t, i, r, s, o, n, h, a, u = !1, c = !1) {
        this.StartTime = e, this.EndTime = t, this.Priority = i, this.TimeDilation = r, this.TimeCurveFloat = s, this.Duration = o, this.Id = n, this.SourceType = h, this.SourceTypeGroup = a, this.NeedAddSceneItemTag = u, this.ImmuneSelfCenter = c, this.MarkDelete = !1, this.rrr = void 0, this.nrr = void 0, this.srr = void 0, this.arr = void 0
    }
    hrr() {
        var e = (0, puerts_1.$ref)(0),
            t = (0, puerts_1.$ref)(0);
        this.TimeCurveFloat.GetTimeRange(e, t), this.rrr = (0, puerts_1.$unref)(e), this.nrr = (0, puerts_1.$unref)(t)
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
        this.TimeCurveFloat.GetValueRange(e, t), this.srr = (0, puerts_1.$unref)(e), this.arr = (0, puerts_1.$unref)(t)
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
        return this.TimeCurveFloat ? (i = this.CurveTimeRangeMin, e = this.CurveTimeRangeMax, t = (this.GetCurrentTime() - this.StartTime) / this.Duration, t = MathUtils_1.MathUtils.RangeClamp(t, 0, 1, i, e), i = this.TimeCurveFloat.GetFloatValue(t), 1 - MathUtils_1.MathUtils.RangeClamp(i, this._rr, this.urr, 0, 1) * (1 - this.TimeDilation)) : this.TimeDilation
    }
}
exports.TimeScale = TimeScale;
class ForeverTimeScale {
    constructor(e, t, i, r, s) {
        this.Priority = e, this.TimeDilation = t, this.SourceType = i, this.SourceTypeGroup = r, this.Id = s, this.MarkDelete = !1
    }
    get EndTime() {
        return -1
    }
}
exports.ForeverTimeScale = ForeverTimeScale;
let PawnTimeScaleComponent = PawnTimeScaleComponent_1 = class PawnTimeScaleComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.Xln = void 0, this.TimeScaleInternal = 1, this.DisableHandle = void 0, this.FreezeTimeScaleInternal = 1, this.Vhn = 1, this.TimeScaleList = new PriorityQueue_1.PriorityQueue(PawnTimeScaleComponent_1.CompareScalePriority), this.TimeScaleMap = new Map, this.Hhn = 1, this.ForeverTimeScaleLogicView = new PriorityQueue_1.PriorityQueue(PawnTimeScaleComponent_1.CompareScalePriority), this.ForeverTimeScaleViewOnly = new PriorityQueue_1.PriorityQueue(PawnTimeScaleComponent_1.CompareScalePriority), this.ForeverTimeScaleMap = new Map, this.PauseLocks = new Map, this.DelayLocks = new Map
    }
    static CompareScalePriority(e, t) {
        return e.SourceTypeGroup !== t.SourceTypeGroup ? t.SourceTypeGroup - e.SourceTypeGroup : e.Priority !== t.Priority ? t.Priority - e.Priority : e.TimeDilation !== t.TimeDilation ? e.TimeDilation - t.TimeDilation : t.EndTime - e.EndTime
    }
    OnInit() {
        return this.TimeScaleList.Clear(), this.TimeScaleMap.clear(), this.ForeverTimeScaleLogicView.Clear(), this.ForeverTimeScaleViewOnly.Clear(), this.ForeverTimeScaleMap.clear(), this.Hhn = 1, !0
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
    SetTimeScale(e, t, i, r, s, o = !1, n = !1) {
        var h, a;
        return 2 === s && (r *= this.Vhn), r <= 0 ? -1 : (h = (a = n ? Time_1.Time.PlayerWorldTimeSeconds : Time_1.Time.WorldTimeSeconds) + r, a = new TimeScale(a, h, e, Math.max(t, LIMIT_SCALE), i, r, this.Hhn++, s, getSourceGroup(s), o, n), this.TimeScaleList.Push(a), this.TimeScaleMap.set(a.Id, a), a.Id)
    }
    RemoveTimeScale(e) {
        e = this.TimeScaleMap.get(e);
        e && (e.MarkDelete = !0)
    }
    RemoveAllTimeScale() {
        for (const e of this.TimeScaleMap.values()) e.MarkDelete = !0
    }
    SetForeverTimeScale(e, t, i = 0, r = !1) {
        var s = new ForeverTimeScale(i, t, e, getSourceGroup(e), this.Hhn++);
        return (1 === getSourceEffectGroup(e) ? this.ForeverTimeScaleViewOnly : this.ForeverTimeScaleLogicView).Push(s), this.ForeverTimeScaleMap.set(s.Id, s), r && this.OnTick(0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnForeverTimeDilationAdd, e, t, i), s.Id
    }
    RemoveForeverTimeScale(e, t = !1) {
        e = this.ForeverTimeScaleMap.get(e);
        e && (e.MarkDelete = !0, t && this.OnTick(0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnForeverTimeDilationRemove, e.SourceType, e.TimeDilation, e.Priority))
    }
    GetForeverTimeScale(e) {
        e = this.ForeverTimeScaleMap.get(e);
        return void 0 === e ? 1 : e.TimeDilation
    }
    SetTimeScaleTicking(e, t) {
        e && void 0 !== this.DisableHandle ? this.Enable(this.DisableHandle, t ?? "[PawnTimeScaleComponent] 开启Tick") && (this.DisableHandle = void 0) : e || void 0 !== this.DisableHandle || (this.DisableHandle = this.Disable(t ?? "[PawnTimeScaleComponent] 关闭Tick"))
    }
    get CurrentTimeScale() {
        return this.TimeScaleInternal
    }
    get FreezeTimeScale() {
        return this.FreezeTimeScaleInternal
    }
    AddPauseLock(e) {
        this.PauseLocks.has(e) && this.RemovePauseLock(e);
        let t = -1;
        this.Xln?.IsImmuneTimeScaleEffect() || (t = this.SetTimeScale(1 / 0, 0, void 0, 1 / 0, 9)), this.PauseLocks.set(e, t)
    }
    RemovePauseLock(e) {
        var t = this.PauseLocks.get(e);
        void 0 !== t && this.RemoveTimeScale(t), this.PauseLocks.delete(e)
    }
    ImmunePauseLock() {
        this.PauseLocks.forEach(e => {
            this.RemoveTimeScale(e)
        })
    }
    ResumePauseLock() {
        this.PauseLocks.forEach((e, t) => {
            var i = this.SetTimeScale(1 / 0, 0, void 0, 1 / 0, 9);
            this.PauseLocks.set(t, i)
        })
    }
    HasPauseLock() {
        return 0 < this.PauseLocks.size
    }
    AddDelayLock(e) {
        this.DelayLocks.has(e) && this.RemoveDelayLock(e);
        var t = this.SetTimeScale(1 / 0, 1, void 0, 1 / 0, 10);
        this.DelayLocks.set(e, t)
    }
    RemoveDelayLock(e) {
        var t = this.DelayLocks.get(e);
        void 0 !== t && this.RemoveTimeScale(t), this.DelayLocks.delete(e)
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
        return void 0 === e ? (t = this.GetTopForeverTimeScaleByList(this.ForeverTimeScaleViewOnly), i = this.GetTopForeverTimeScaleByList(this.ForeverTimeScaleLogicView), void 0 !== t && (void 0 === i || PawnTimeScaleComponent_1.CompareScalePriority(t, i) < 0) ? t : i) : 1 === e ? this.GetTopForeverTimeScaleByList(this.ForeverTimeScaleViewOnly) : this.GetTopForeverTimeScaleByList(this.ForeverTimeScaleLogicView)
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
PawnTimeScaleComponent = PawnTimeScaleComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(135)], PawnTimeScaleComponent), exports.PawnTimeScaleComponent = PawnTimeScaleComponent;
//# sourceMappingURL=PawnTimeScaleComponent.js.map