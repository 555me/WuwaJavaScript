"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeQuestData = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
class RoverlikeQuestData
{
    constructor()
    {
        this.ActivityId = 0;
        this.d9v = new Map
    }
    Reset()
    {
        this.ActivityId = 0;
        this.d9v.clear()
    }
    PhraseEx(t, o)
    {
        this.ActivityId = t;
        this.d9v.clear();
        this.UpdateTasks(o.nAu ?? [])
    }
    UpdateTasks(t)
    {
        for (const o of t) this.d9v.set(o.s5n, o)
    }
    GetTask(t)
    {
        return this.d9v.get(t)
    }
    GetAllTakeableTaskIds()
    {
        var t = [];
        for (const o of this.d9v.values()) o.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish && t.push(o.s5n);
        return t
    }
    MarkTaken(t)
    {
        t = this.d9v.get(t);
        t && (t.H6n = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken)
    }
    GetSortedTaskIdList()
    {
        var t = [...this.d9v.keys()];
        return t.sort((t, o) =>
        {
            var r = this.m9v(t);
            e = this.m9v(o);
            return r !== e ? r - e : t - o
        }), t
    }
    GetTakenCount()
    {
        let t = 0;
        for (const o of this.d9v.values()) o.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken && t++;
        return t
    }
    GetTotalCount()
    {
        return this.d9v.size
    }
    IsAllTaken()
    {
        if (this.d9v.size <= 0) return !1;
        for (const t of this.d9v.values())
            if (t.H6n !== Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken) return !1;
        return !0
    }
    HasRedDot()
    {
        for (const t of this.d9v.values())
            if (t.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish) return !0;
        return !1
    }
    m9v(t)
    {
        t = this.d9v.get(t)?.H6n;
        return t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish ? 0 : t === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken ? 2 : 1
    }
}
exports.RoverlikeQuestData = RoverlikeQuestData;
//# sourceMappingURL=RoverlikeQuestData.js.map
