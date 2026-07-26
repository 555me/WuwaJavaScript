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
        this.BW0 = t;
        this.B50 = s;
        this.v9 = [];
        this.jrv = void 0;
        this.$rv = !1;
        this.kW0 = !1;
        this.uW0 = !1;
        this.Wrv = void 0;
        this.SetAcceptingInput = t =>
        {
            this.uW0 !== t && (this.uW0 = t; this.RefreshAvailable())
        };
        this.RefreshAvailable = () =>
        {
            var t = this.IsAvailable;
            t !== this.kW0 && (this.kW0 = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoRollbackAvailable, t))
        };
        this.Xz0 = t =>
        {
            0 !== t.size && (t = WuWaGoRollbackSnapshot_1.WuWaGoRollbackSnapshot.CreateFromCaptures(this.B50.Round, t); this.v9.push(t); t = this.qW0(); this.v9.length > t && (this.v9.shift(); this.$rv = !0); this.RefreshAvailable())
        };
        this.B50.RollbackPreStates.RegisterCommitHandler(this.Xz0)
    }
    get Count()
    {
        return this.v9.length
    }
    get IsAvailable()
    {
        return !this.IsRestoring && this.uW0 && (0 < this.v9.length || this.$rv)
    }
    get IsRestoring()
    {
        return void 0 !== this.Wrv
    }
    BeginPlayerActionTracking()
    {
        this.qW0() <= 0 || this.B50.RollbackPreStates.Begin()
    }
    FlushPendingPlayerActionTracking()
    {
        this.B50.RollbackPreStates.FlushPendingCommit()
    }
    ResetPlayerActionCaptures()
    {
        this.B50.RollbackPreStates.ResetCaptures()
    }
    ResetForSavePoint()
    {
        this.B50.RollbackPreStates.Discard();
        this.v9.length = 0;
        this.$rv = !1;
        this.CaptureSavePointSnapshot();
        this.RefreshAvailable()
    }
    CaptureSavePointSnapshot()
    {
        this.jrv = RollbackManager.CaptureAllUnits(this.B50)
    }
    GetSavePointSnapshot()
    {
        return this.jrv
    }
    async RollbackToLastStepAsync()
    {
        var t;
        return this.IsRestoring ? Promise.resolve() : (t = this.v9.pop()) ? (this.BW0.OnRollbackTriggered(); this.B50.Round = t.Round; this.RestoreCapturesAsync(t.GetCaptures())) : this.$rv ? this.Krv() : Promise.resolve()
    }
    async RollbackToSavePointAsync()
    {
        return this.IsRestoring ? Promise.resolve() : (this.B50.RollbackPreStates.Discard(); this.v9.length = 0; this.Krv())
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
            this.Qrv(s, t)
        })
    }
    TickYield()
    {
        this.Wrv && this.Xrv()
    }
    Clear()
    {
        var t;
        this.v9.length = 0;
        this.jrv = void 0;
        this.$rv = !1;
        this.kW0 = !1;
        this.uW0 = !1;
        this.Wrv && (t = this.Wrv; this.Wrv = void 0; this.B50.RollbackPreStates.SetSuppressed(!1); this.B50.EndGridLinkBatch(), t.OnDone());
        this.B50.RollbackPreStates.Discard()
    }
    async Krv()
    {
        return this.jrv ? (this.$rv = !1; this.BW0.OnRollbackTriggered(); this.RestoreCapturesAsync(this.jrv)) : Promise.resolve()
    }
    Qrv(t, s)
    {
        this.B50.RollbackPreStates.Discard();
        this.B50.BeginGridLinkBatch();
        this.B50.RollbackPreStates.SetSuppressed(!0);
        this.Wrv = {
            Captures: t,
            Index: 0,
            OnDone: s
        };
        this.RefreshAvailable();
        0 === t.length && this.Yrv()
    }
    Xrv()
    {
        var s = this.Wrv;
        t = DEFAULT_RESTORE_BATCH_SIZE;
        i = Math.min(s.Index + t, s.Captures.length);
        for (let t = s.Index; t < i; t++) s.Captures[t].Restore();
        (s.Index = i) >= s.Captures.length && this.Yrv()
    }
    Yrv()
    {
        var t = this.Wrv;
        this.Wrv = void 0;
        this.B50.RollbackPreStates.SetSuppressed(!1);
        this.B50.RebuildGirdsMap();
        this.B50.EndGridLinkBatch();
        this.BW0.NotifyGameplayEntityLinkServiceRollbackRestore();
        this.BW0.RestoreDeactivatedRoleControllersFromRollback();
        this.BW0.NotifyAllControllersRollbackRestore();
        this.RefreshAvailable(), t.OnDone()
    }
    qW0()
    {
        return WuWaGoGlobal_1.WuWaGoGlobal.Setting?.MaxRollbackCount ?? DEFAULT_MAX_ROLLBACK_COUNT
    }
}
exports.RollbackManager = RollbackManager;
//# sourceMappingURL=RollbackManager.js.map
