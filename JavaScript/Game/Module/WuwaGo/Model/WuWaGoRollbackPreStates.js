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
        this.oJ0 = !1;
        this.WW0 = new Map;
        this.nJ0 = void 0
    }
    static Activate(t)
    {
        WuWaGoRollbackPreStates.sJ0 = t
    }
    static MarkDirty(t)
    {
        WuWaGoRollbackPreStates.sJ0?.aJ0(t)
    }
    static IsSuppressed()
    {
        return WuWaGoRollbackPreStates.sJ0?.oJ0 ?? !1
    }
    RegisterCommitHandler(t)
    {
        this.nJ0 = t
    }
    Begin()
    {
        this.FlushPendingCommit();
        this.WW0.clear();
        this.nYa = !0
    }
    FlushPendingCommit()
    {
        var t, s;
        0 !== this.WW0.size && (t = this.nJ0) && (s = new Map(this.WW0); this.WW0.clear(), t(s))
    }
    ResetCaptures()
    {
        this.WW0.clear()
    }
    Discard()
    {
        this.nYa = !1;
        this.WW0.clear()
    }
    WithSuppressed(t)
    {
        var s = this.oJ0;
        this.oJ0 = !0;
        try
        {
            return t()
        }
        finally
        {
            this.oJ0 = s
        }
    }
    SetSuppressed(t)
    {
        this.oJ0 = t
    }
    aJ0(t)
    {
        var s;
        !this.nYa || this.oJ0 || this.WW0.has(t.Id) || void 0 !== (s = t.CaptureRollback()) && this.WW0.set(t.Id, s)
    }
}(exports.WuWaGoRollbackPreStates = WuWaGoRollbackPreStates).sJ0 = void 0;
//# sourceMappingURL=WuWaGoRollbackPreStates.js.map
