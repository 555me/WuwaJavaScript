"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoRollbackPreStates = void 0;
class WuWaGoRollbackPreStates
{
    constructor()
    {
        this.nYa = !1;
        this.uev = !1;
        this.fK0 = new Map;
        this.cev = void 0
    }
    static Activate(t)
    {
        WuWaGoRollbackPreStates.dev = t
    }
    static MarkDirty(t)
    {
        WuWaGoRollbackPreStates.dev?.mev(t)
    }
    static IsSuppressed()
    {
        return WuWaGoRollbackPreStates.dev?.uev ?? !1
    }
    RegisterCommitHandler(t)
    {
        this.cev = t
    }
    Begin()
    {
        this.FlushPendingCommit();
        this.fK0.clear();
        this.nYa = !0
    }
    FlushPendingCommit()
    {
        var t, s;
        0 !== this.fK0.size && (t = this.cev) && (s = new Map(this.fK0); this.fK0.clear(), t(s))
    }
    ResetCaptures()
    {
        this.fK0.clear()
    }
    Discard()
    {
        this.nYa = !1;
        this.fK0.clear()
    }
    WithSuppressed(t)
    {
        var s = this.uev;
        this.uev = !0;
        try
        {
            return t()
        }
        finally
        {
            this.uev = s
        }
    }
    SetSuppressed(t)
    {
        this.uev = t
    }
    mev(t)
    {
        var s;
        !this.nYa || this.uev || this.fK0.has(t.Id) || void 0 !== (s = t.CaptureRollback()) && this.fK0.set(t.Id, s)
    }
}(exports.WuWaGoRollbackPreStates = WuWaGoRollbackPreStates).dev = void 0;
//# sourceMappingURL=WuWaGoRollbackPreStates.js.map
