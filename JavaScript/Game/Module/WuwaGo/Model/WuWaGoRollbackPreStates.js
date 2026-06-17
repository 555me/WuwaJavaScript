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
        this.fz0 = !1;
        this.oW0 = new Map;
        this.Cz0 = void 0
    }
    static Activate(t)
    {
        WuWaGoRollbackPreStates.pz0 = t
    }
    static MarkDirty(t)
    {
        WuWaGoRollbackPreStates.pz0?.vz0(t)
    }
    static IsSuppressed()
    {
        return WuWaGoRollbackPreStates.pz0?.fz0 ?? !1
    }
    RegisterCommitHandler(t)
    {
        this.Cz0 = t
    }
    Begin()
    {
        this.FlushPendingCommit();
        this.oW0.clear();
        this.nYa = !0
    }
    FlushPendingCommit()
    {
        var t, s;
        0 !== this.oW0.size && (t = this.Cz0) && (s = new Map(this.oW0); this.oW0.clear(), t(s))
    }
    ResetCaptures()
    {
        this.oW0.clear()
    }
    Discard()
    {
        this.nYa = !1;
        this.oW0.clear()
    }
    WithSuppressed(t)
    {
        var s = this.fz0;
        this.fz0 = !0;
        try
        {
            return t()
        }
        finally
        {
            this.fz0 = s
        }
    }
    SetSuppressed(t)
    {
        this.fz0 = t
    }
    vz0(t)
    {
        var s;
        !this.nYa || this.fz0 || this.oW0.has(t.Id) || void 0 !== (s = t.CaptureRollback()) && this.oW0.set(t.Id, s)
    }
}(exports.WuWaGoRollbackPreStates = WuWaGoRollbackPreStates).pz0 = void 0;
//# sourceMappingURL=WuWaGoRollbackPreStates.js.map
