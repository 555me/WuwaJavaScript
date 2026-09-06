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
        this.EAy = i;
        this.wAy = e;
        this.LAy = 0;
        this.bAy = 0;
        this.PAy = 0;
        this.AAy = -1;
        this.DAy = [];
        this.UAy = !1;
        this.xAy = 0
    }
    get Phase()
    {
        return this.LAy
    }
    get IsFinished()
    {
        return 2 === this.LAy
    }
    TickCountdown(i)
    {
        var e = ComboTimelineDefine_1.REPLAY_COUNTDOWN_SECONDS * ComboTimelineDefine_1.MILLISECONDS_PER_SECOND;
        i = i - this.wAy;
        if (!(e <= i)) return (i = Math.ceil((e - i) / ComboTimelineDefine_1.MILLISECONDS_PER_SECOND)) !== this.bAy ? this.bAy = i : void 0;
        this.LAy = 1;
        this.PAy = this.wAy + e;
        this.AAy = -1
    }
    get PendingCount()
    {
        return this.DAy.length
    }
    CurrentFrame(i)
    {
        return Math.round((i - this.PAy) / ComboTimelineDefine_1.MS_PER_FRAME)
    }
    AddPending(i)
    {
        this.DAy.push(i)
    }
    DrainPending()
    {
        var i = this.DAy.slice();
        return this.DAy.length = 0, i
    }
    CollectDueEntries(i)
    {
        var e = this.CurrentFrame(i);
        t = [];
        for (let i = this.AAy + 1; i <= e; i++)
            for (const s of this.EAy.GetEntriesAt(i)) t.push(new ComboTimelineReplayEntry(s, i));
        return (this.AAy = e) >= this.EAy.MaxFrame && !this.UAy && (this.UAy = !0; this.xAy = i), t
    }
    CheckFinished(i)
    {
        var e;
        return !!this.UAy && (e = 0 === this.DAy.length; i = i - this.xAy >= ComboTimelineDefine_1.REPLAY_DRAIN_TIMEOUT_MS, e || i) && (this.LAy = 2, !0)
    }
}
exports.ComboTimelineReplaySession = ComboTimelineReplaySession;
//# sourceMappingURL=ComboTimelineReplaySession.js.map
