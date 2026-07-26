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
        this.a$0 = 5e3;
        this.h$0 = new Map;
        this.l$0 = [];
        this._$0 = 1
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
        0 < t && (this.a$0 = t)
    }
    Clear()
    {
        this.It.length = 0;
        this.l$0.length = 0;
        this.h$0.clear();
        this._$0 = 1
    }
    LogEvent(t, s, i, e, r)
    {
        this.cY && (t = {
            Seq: this._$0++,
            Time: t,
            Event: i,
            CapabilityId: s.GetCapabilityId(),
            GameObjectId: s.OwnerGameObject?.GetId() ?? "",
            ClassName: s.constructor.name,
            Detail: e,
            DurationMs: r
        }; this.It.push(t); this.It.length > this.a$0) && this.It.shift()
    }
    BeginActiveSpan(t, s)
    {
        var i;
        this.cY && (i = s.GetCapabilityId(); this.h$0.has(i) || (s = {
            CapabilityId: i,
            GameObjectId: s.OwnerGameObject?.GetId() ?? "",
            ClassName: s.constructor.name,
            StartTime: t,
            EndTime: -1
        }; this.h$0.set(i, s)))
    }
    EndActiveSpan(t, s)
    {
        var i;
        this.cY && (s = s.GetCapabilityId(), void 0 !== (i = this.h$0.get(s))) && (i.EndTime = t; this.l$0.push(i); this.h$0.delete(s); this.l$0.length > this.a$0) && this.l$0.shift()
    }
    GetRecords()
    {
        return this.It
    }
    GetClosedSpans()
    {
        return this.l$0
    }
    GetOpenSpans()
    {
        return this.h$0.values()
    }
    QuerySpansInRange(t, s)
    {
        var i = [];
        for (const e of this.l$0) e.EndTime < t || e.StartTime > s || i.push(e);
        for (const r of this.h$0.values()) r.StartTime > s || i.push(r);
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
        for (const i of this.l$0) t.has(i.CapabilityId) || (t.add(i.CapabilityId), s.push(i.CapabilityId));
        for (const e of this.h$0.values()) t.has(e.CapabilityId) || (t.add(e.CapabilityId), s.push(e.CapabilityId));
        for (const r of this.It) t.has(r.CapabilityId) || (t.add(r.CapabilityId), s.push(r.CapabilityId));
        return s
    }
}
exports.CapabilityDebugger = CapabilityDebugger;
//# sourceMappingURL=CapabilityDebugger.js.map
