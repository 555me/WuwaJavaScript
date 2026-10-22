"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimeline = void 0;
const emptyEntries = [];
class ComboTimeline
{
    constructor(t)
    {
        this.Wqy = t;
        this.iRl = new Map;
        this.Kqy = 0
    }
    get Id()
    {
        return this.Wqy
    }
    get MaxFrame()
    {
        return this.Kqy
    }
    get FrameCount()
    {
        return this.iRl.size
    }
    AddEntry(t, e)
    {
        let r = this.iRl.get(t);
        r || (r = []; this.iRl.set(t, r)), r.push(e), t > this.Kqy && (this.Kqy = t)
    }
    GetEntriesAt(t)
    {
        return this.iRl.get(t) ?? emptyEntries
    }
    Clear()
    {
        this.iRl.clear();
        this.Kqy = 0
    }
    ToConfig()
    {
        var t = [];
        for (const e of [...this.iRl.keys()].sort((t, e) => t - e)) t.push(
        {
            Frame: e,
            Entries: [...this.iRl.get(e)]
        });
        return {
            Id: this.Wqy,
            Track:
            {
                Frames: t
            }
        }
    }
    static FromConfig(t)
    {
        var e = new ComboTimeline(t.Id);
        for (const r of t.Track.Frames)
            for (const s of r.Entries) e.AddEntry(r.Frame, s);
        return e
    }
}
exports.ComboTimeline = ComboTimeline;
//# sourceMappingURL=ComboTimeline.js.map
