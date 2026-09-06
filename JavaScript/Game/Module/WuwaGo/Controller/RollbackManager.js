"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RollbackManager = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
WuWaGoRollbackSnapshot_1 = require("../Model/WuWaGoRollbackSnapshot");
WuWaGoGlobal_1 = require("../WuWaGoGlobal");
DEFAULT_MAX_ROLLBACK_COUNT = 3;
DEFAULT_RESTORE_BATCH_SIZE = 16;
class RollbackManager
{
    constructor(t, s)
    {
        this.nK0 = t;
        this.q50 = s;
        this.v9 = [];
        this.Zsv = void 0;
        this.eav = !1;
        this.sK0 = !1;
        this.BW0 = !1;
        this.tav = void 0;
        this.SetAcceptingInput = t =>
        {
            this.BW0 !== t && (this.BW0 = t; this.RefreshAvailable())
        };
        this.RefreshAvailable = () =>
        {
            var t = this.IsAvailable;
            t !== this.sK0 && (this.sK0 = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable, t))
        };
        this.tev = t =>
        {
            0 !== t.size && (t = WuWaGoRollbackSnapshot_1.WuWaGoRollbackSnapshot.CreateFromCaptures(this.q50.Round, t); this.v9.push(t); t = this.hK0(); this.v9.length > t && (this.v9.shift(); this.eav = !0); this.RefreshAvailable())
        };
        this.q50.RollbackPreStates.RegisterCommitHandler(this.tev)
    }
    get Count()
    {
        return this.v9.length
    }
    get IsAvailable()
    {
        return !this.IsRestoring && this.BW0 && (0 < this.v9.length || this.eav)
    }
    get IsRestoring()
    {
        return void 0 !== this.tav
    }
    BeginPlayerActionTracking()
    {
        this.hK0() <= 0 || this.q50.RollbackPreStates.Begin()
    }
    FlushPendingPlayerActionTracking()
    {
        this.q50.RollbackPreStates.FlushPendingCommit()
    }
    ResetPlayerActionCaptures()
    {
        this.q50.RollbackPreStates.ResetCaptures()
    }
    ResetForSavePoint()
    {
        this.q50.RollbackPreStates.Discard();
        this.v9.length = 0;
        this.eav = !1;
        this.CaptureSavePointSnapshot();
        this.RefreshAvailable()
    }
    CaptureSavePointSnapshot()
    {
        this.Zsv = RollbackManager.CaptureAllUnits(this.q50)
    }
    GetSavePointSnapshot()
    {
        return this.Zsv
    }
    async RollbackToLastStepAsync()
    {
        var t;
        return this.IsRestoring ? Promise.resolve() : (t = this.v9.pop()) ? (this.nK0.OnRollbackTriggered(); this.q50.Round = t.Round; this.RestoreCapturesAsync(t.GetCaptures())) : this.eav ? this.iav() : Promise.resolve()
    }
    async RollbackToSavePointAsync()
    {
        return this.IsRestoring ? Promise.resolve() : (this.q50.RollbackPreStates.Discard(); this.v9.length = 0; this.iav())
    }
    static CaptureAllUnits(t)
    {
        var s;
        i = [];
        e = t.MainControlRole;
        h = e?.CaptureRollback();
        h && i.push(h);
        for (const r of t.AllUnits.values()) r !== e && (s = r.CaptureRollback()) && i.push(s);
        return i
    }
    async RestoreCapturesAsync(s)
    {
        return this.IsRestoring ? Promise.resolve() : new Promise(t =>
        {
            this.rav(s, t)
        })
    }
    TickYield()
    {
        this.tav && this.oav()
    }
    Clear()
    {
        var t;
        this.v9.length = 0;
        this.Zsv = void 0;
        this.eav = !1;
        this.sK0 = !1;
        this.BW0 = !1;
        this.tav && (t = this.tav; this.tav = void 0; this.q50.RollbackPreStates.SetSuppressed(!1); this.q50.EndGridLinkBatch(), t.OnDone());
        this.q50.RollbackPreStates.Discard()
    }
    async iav()
    {
        return this.Zsv ? (this.eav = !1; this.nK0.OnRollbackTriggered(); this.RestoreCapturesAsync(this.Zsv)) : Promise.resolve()
    }
    rav(t, s)
    {
        this.q50.RollbackPreStates.Discard();
        this.q50.BeginGridLinkBatch();
        this.q50.RollbackPreStates.SetSuppressed(!0);
        this.tav = {
            Captures: t,
            Index: 0,
            OnDone: s
        };
        this.RefreshAvailable();
        0 === t.length && this.nav()
    }
    oav()
    {
        var s = this.tav;
        t = DEFAULT_RESTORE_BATCH_SIZE;
        i = Math.min(s.Index + t, s.Captures.length);
        for (let t = s.Index; t < i; t++) s.Captures[t].Restore();
        (s.Index = i) >= s.Captures.length && this.nav()
    }
    nav()
    {
        var t = this.tav;
        this.tav = void 0;
        this.q50.RollbackPreStates.SetSuppressed(!1);
        this.q50.RebuildGirdsMap();
        this.q50.EndGridLinkBatch();
        this.nK0.NotifyGameplayEntityLinkServiceRollbackRestore();
        this.nK0.RestoreDeactivatedRoleControllersFromRollback();
        this.nK0.NotifyAllControllersRollbackRestore();
        this.RefreshAvailable(), t.OnDone()
    }
    hK0()
    {
        return WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MaxRollbackCount ?? DEFAULT_MAX_ROLLBACK_COUNT
    }
}
exports.RollbackManager = RollbackManager;
//# sourceMappingURL=RollbackManager.js.map
