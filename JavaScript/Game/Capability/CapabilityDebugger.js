"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CapabilityDebugger = void 0;
class CapabilityDebugger
{
    constructor()
    {
        this.cY = !0;
        this.It = [];
        this.vj0 = 5e3;
        this.yj0 = new Map;
        this.Sj0 = [];
        this.Mj0 = 1
    }
    SetEnabled(t)
    {
        this.cY = t
    }
    IsEnabled()
    {
        return this.cY
    }
    SetMaxRecords(t)
    {
        0 < t && (this.vj0 = t)
    }
    Clear()
    {
        this.It.length = 0;
        this.Sj0.length = 0;
        this.yj0.clear();
        this.Mj0 = 1
    }
    LogEvent(t, s, i, e, r)
    {
        this.cY && (t = {
            Seq: this.Mj0++,
            Time: t,
            Event: i,
            CapabilityId: s.GetCapabilityId(),
            GameObjectId: s.OwnerGameObject?.GetId() ?? "",
            ClassName: s.constructor.name,
            Detail: e,
            DurationMs: r
        }; this.It.push(t); this.It.length > this.vj0) && this.It.shift()
    }
    BeginActiveSpan(t, s)
    {
        var i;
        this.cY && (i = s.GetCapabilityId(); this.yj0.has(i) || (s = {
            CapabilityId: i,
            GameObjectId: s.OwnerGameObject?.GetId() ?? "",
            ClassName: s.constructor.name,
            StartTime: t,
            EndTime: -1
        }; this.yj0.set(i, s)))
    }
    EndActiveSpan(t, s)
    {
        var i;
        this.cY && (s = s.GetCapabilityId(), void 0 !== (i = this.yj0.get(s))) && (i.EndTime = t; this.Sj0.push(i); this.yj0.delete(s); this.Sj0.length > this.vj0) && this.Sj0.shift()
    }
    GetRecords()
    {
        return this.It
    }
    GetClosedSpans()
    {
        return this.Sj0
    }
    GetOpenSpans()
    {
        return this.yj0.values()
    }
    QuerySpansInRange(t, s)
    {
        var i = [];
        for (const e of this.Sj0) e.EndTime < t || e.StartTime > s || i.push(e);
        for (const r of this.yj0.values()) r.StartTime > s || i.push(r);
        return i
    }
    QueryRecordsInRange(t, s)
    {
        var i = [];
        for (const e of this.It) e.Time < t || e.Time > s || i.push(e);
        return i
    }
    CollectAllCapabilityIds()
    {
        var t = new Set;
        s = [];
        for (const i of this.Sj0) t.has(i.CapabilityId) || (t.add(i.CapabilityId), s.push(i.CapabilityId));
        for (const e of this.yj0.values()) t.has(e.CapabilityId) || (t.add(e.CapabilityId), s.push(e.CapabilityId));
        for (const r of this.It) t.has(r.CapabilityId) || (t.add(r.CapabilityId), s.push(r.CapabilityId));
        return s
    }
}
exports.CapabilityDebugger = CapabilityDebugger;
//# sourceMappingURL=CapabilityDebugger.js.map
