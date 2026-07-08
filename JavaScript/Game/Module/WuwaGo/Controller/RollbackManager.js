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
        this.K$0 = t;
        this.XV0 = s;
        this.v9 = [];
        this.grv = void 0;
        this.frv = !1;
        this.Q$0 = !1;
        this.E$0 = !1;
        this.Crv = void 0;
        this.SetAcceptingInput = t =>
        {
            this.E$0 !== t && (this.E$0 = t; this.RefreshAvailable())
        };
        this.RefreshAvailable = () =>
        {
            var t = this.IsAvailable;
            t !== this.Q$0 && (this.Q$0 = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable, t))
        };
        this.az0 = t =>
        {
            0 !== t.size && (t = WuWaGoRollbackSnapshot_1.WuWaGoRollbackSnapshot.CreateFromCaptures(this.XV0.Round, t); this.v9.push(t); t = this.Y$0(); this.v9.length > t && (this.v9.shift(); this.frv = !0); this.RefreshAvailable())
        };
        this.XV0.RollbackPreStates.RegisterCommitHandler(this.az0)
    }
    get Count()
    {
        return this.v9.length
    }
    get IsAvailable()
    {
        return !this.IsRestoring && this.E$0 && (0 < this.v9.length || this.frv)
    }
    get IsRestoring()
    {
        return void 0 !== this.Crv
    }
    BeginPlayerActionTracking()
    {
        this.Y$0() <= 0 || this.XV0.RollbackPreStates.Begin()
    }
    FlushPendingPlayerActionTracking()
    {
        this.XV0.RollbackPreStates.FlushPendingCommit()
    }
    ResetPlayerActionCaptures()
    {
        this.XV0.RollbackPreStates.ResetCaptures()
    }
    ResetForSavePoint()
    {
        this.XV0.RollbackPreStates.Discard();
        this.v9.length = 0;
        this.frv = !1;
        this.CaptureSavePointSnapshot();
        this.RefreshAvailable()
    }
    CaptureSavePointSnapshot()
    {
        this.grv = RollbackManager.CaptureAllUnits(this.XV0)
    }
    GetSavePointSnapshot()
    {
        return this.grv
    }
    async RollbackToLastStepAsync()
    {
        var t;
        return this.IsRestoring ? Promise.resolve() : (t = this.v9.pop()) ? (this.K$0.OnRollbackTriggered(); this.XV0.Round = t.Round; this.RestoreCapturesAsync(t.GetCaptures())) : this.frv ? this.prv() : Promise.resolve()
    }
    async RollbackToSavePointAsync()
    {
        return this.IsRestoring ? Promise.resolve() : (this.XV0.RollbackPreStates.Discard(); this.v9.length = 0; this.prv())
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
            this.vrv(s, t)
        })
    }
    TickYield()
    {
        this.Crv && this.yrv()
    }
    Clear()
    {
        var t;
        this.v9.length = 0;
        this.grv = void 0;
        this.frv = !1;
        this.Q$0 = !1;
        this.E$0 = !1;
        this.Crv && (t = this.Crv; this.Crv = void 0; this.XV0.RollbackPreStates.SetSuppressed(!1); this.XV0.EndGridLinkBatch(), t.OnDone());
        this.XV0.RollbackPreStates.Discard()
    }
    async prv()
    {
        return this.grv ? (this.frv = !1; this.K$0.OnRollbackTriggered(); this.RestoreCapturesAsync(this.grv)) : Promise.resolve()
    }
    vrv(t, s)
    {
        this.XV0.RollbackPreStates.Discard();
        this.XV0.BeginGridLinkBatch();
        this.XV0.RollbackPreStates.SetSuppressed(!0);
        this.Crv = {
            Captures: t,
            Index: 0,
            OnDone: s
        };
        this.RefreshAvailable();
        0 === t.length && this.Srv()
    }
    yrv()
    {
        var s = this.Crv;
        t = DEFAULT_RESTORE_BATCH_SIZE;
        i = Math.min(s.Index + t, s.Captures.length);
        for (let t = s.Index; t < i; t++) s.Captures[t].Restore();
        (s.Index = i) >= s.Captures.length && this.Srv()
    }
    Srv()
    {
        var t = this.Crv;
        this.Crv = void 0;
        this.XV0.RollbackPreStates.SetSuppressed(!1);
        this.XV0.RebuildGirdsMap();
        this.XV0.EndGridLinkBatch();
        this.K$0.NotifyGameplayEntityLinkServiceRollbackRestore();
        this.K$0.RestoreDeactivatedRoleControllersFromRollback();
        this.K$0.NotifyAllControllersRollbackRestore();
        this.RefreshAvailable(), t.OnDone()
    }
    Y$0()
    {
        return WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MaxRollbackCount ?? DEFAULT_MAX_ROLLBACK_COUNT
    }
}
exports.RollbackManager = RollbackManager;
//# sourceMappingURL=RollbackManager.js.map
