"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineReplaySession = exports.ComboTimelineReplayEntry = void 0;
const ComboTimelineDefine_1 = require("./ComboTimelineDefine");
class ComboTimelineReplayEntry
{
    constructor(i, e)
    {
        this.Entry = i;
        this.PlannedFrame = e
    }
}
exports.ComboTimelineReplayEntry = ComboTimelineReplayEntry;
class ComboTimelineReplaySession
{
    constructor(i, e)
    {
        this.Xqy = i;
        this.Zqy = e;
        this.eOy = 0;
        this.tOy = 0;
        this.iOy = 0;
        this.rOy = -1;
        this.oOy = [];
        this.nOy = !1;
        this.sOy = 0
    }
    get Phase()
    {
        return this.eOy
    }
    get IsFinished()
    {
        return 2 === this.eOy
    }
    TickCountdown(i)
    {
        var e = ComboTimelineDefine_1.REPLAY_COUNTDOWN_SECONDS * ComboTimelineDefine_1.MILLISECONDS_PER_SECOND;
        i = i - this.Zqy;
        if (!(e <= i)) return (i = Math.ceil((e - i) / ComboTimelineDefine_1.MILLISECONDS_PER_SECOND)) !== this.tOy ? this.tOy = i : void 0;
        this.eOy = 1;
        this.iOy = this.Zqy + e;
        this.rOy = -1
    }
    get PendingCount()
    {
        return this.oOy.length
    }
    CurrentFrame(i)
    {
        return Math.round((i - this.iOy) / ComboTimelineDefine_1.MS_PER_FRAME)
    }
    AddPending(i)
    {
        this.oOy.push(i)
    }
    DrainPending()
    {
        var i = this.oOy.slice();
        return this.oOy.length = 0, i
    }
    CollectDueEntries(i)
    {
        var e = this.CurrentFrame(i);
        t = [];
        for (let i = this.rOy + 1; i <= e; i++)
            for (const s of this.Xqy.GetEntriesAt(i)) t.push(new ComboTimelineReplayEntry(s, i));
        return (this.rOy = e) >= this.Xqy.MaxFrame && !this.nOy && (this.nOy = !0; this.sOy = i), t
    }
    CheckFinished(i)
    {
        var e;
        return !!this.nOy && (e = 0 === this.oOy.length; i = i - this.sOy >= ComboTimelineDefine_1.REPLAY_DRAIN_TIMEOUT_MS, e || i) && (this.eOy = 2, !0)
    }
}
exports.ComboTimelineReplaySession = ComboTimelineReplaySession;
//# sourceMappingURL=ComboTimelineReplaySession.js.map
