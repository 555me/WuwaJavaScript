"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleReportPlayer = exports.AnimCue = exports.BattleActionGroupEx = exports.VisualCue = exports.StateEntry = exports.DangoBrawlBattleHistoryEntry = exports.BattleActionGroup = void 0;
const AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../../Effect/EffectSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
DamageUiManager_1 = require("../../../../DamageUi/DamageUiManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoAttributeComponent_1 = require("../Entity/Component/DangoAttributeComponent");
DangoBrawlActorComponent_1 = require("../Entity/Component/DangoBrawlActorComponent");
DangoBrawlMontageComponent_1 = require("../Entity/Component/DangoBrawlMontageComponent");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
DangoBrawlBattleBuffManager_1 = require("./DangoBrawlBattleBuffManager");
DangoBrawlBattleFatigueDamageManager_1 = require("./DangoBrawlBattleFatigueDamageManager");
DangoBrawlBattleSkillManager_1 = require("./DangoBrawlBattleSkillManager");
class BattleActionGroup
{
    constructor()
    {
        this.GroupUid = 0;
        this.TriggerMs = 0;
        this.Actions = []
    }
}
exports.BattleActionGroup = BattleActionGroup;
class DangoBrawlBattleHistoryEntry
{
    constructor()
    {
        this.ItemUid = 0;
        this.ConfigId = 0;
        this.TotalValue = 0
    }
}
exports.DangoBrawlBattleHistoryEntry = DangoBrawlBattleHistoryEntry;
class StateEntry
{
    constructor()
    {
        this.ApplyMs = 0;
        this.SourceGroupUid = 0;
        this.OriginalIndex = 0;
        this.SegmentIndex = 0;
        this.TargetFighterUId = 0;
        this.Action = void 0;
        this.AttrDeltas = void 0;
        this.ForceLoserZero = !1
    }
}
exports.StateEntry = StateEntry;
class VisualCue
{
    constructor()
    {
        this.SettleMs = 0;
        this.SourceGroupUid = 0;
        this.OriginalIndex = 0;
        this.SegmentIndex = 0;
        this.Action = void 0
    }
}
exports.VisualCue = VisualCue;
class BattleActionGroupEx
{
    constructor()
    {
        this.GroupUid = 0;
        this.TriggerMs = 0;
        this.SegmentSettleMsList = [];
        this.Actions = [];
        this.SkillCastRef = void 0
    }
}
exports.BattleActionGroupEx = BattleActionGroupEx;
class AnimCue
{
    constructor()
    {
        this.TriggerMs = 0;
        this.State = void 0;
        this.IsSelf = !1
    }
}
exports.AnimCue = AnimCue;
class DangoBrawlBattleReportPlayer
{
    constructor()
    {
        this.trM = [];
        this.irM = [];
        this.vne = DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlRoundMaxTime * CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.rrM = !1;
        this.orM = !1;
        this.nrM = -1;
        this.srM = 5e3;
        this.arM = !1;
        this.QQM = !1;
        this.SkillManager = new DangoBrawlBattleSkillManager_1.DangoBrawlBattleSkillManager;
        this.BuffManager = new DangoBrawlBattleBuffManager_1.DangoBrawlBattleBuffManager;
        this.FatigueDamageManager = new DangoBrawlBattleFatigueDamageManager_1.DangoBrawlBattleFatigueDamageManager;
        this.hrM = [];
        this.lrM = [];
        this._rM = 0;
        this.urM = 0;
        this.crM = new Map;
        this.drM = -1;
        this.mrM = this.drM;
        this.grM = [];
        this.frM = [];
        this.CrM = 0;
        this.prM = 0
    }
    IsFightOver()
    {
        return this.rrM
    }
    vrM()
    {
        var t, e, i;
        o = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        void 0 === o || void 0 === o.IsWin ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[DriveTerminalAnimation] 无法确定胜负（IsWin 为空），跳过终结态动画") : (t = o.IsWin; e = o.GetEntity(t)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent); i = o.GetEntity(!t)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent); this.yrM(o, t), i?.PlayDefeat(), e?.PlayVictorySequence())
    }
    yrM(t, e)
    {
        var i = t.FightingClock;
        o = this.urM >= this.lrM.length && this._rM >= this.hrM.length ? "轴播完" : void 0 !== i && i.Elapsed >= this.vne ? "超时MaxTime" : "其它(未播完即结束)";
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] === 战斗结束/播终结动画 ===", ["elapsedMs", i?.Elapsed ?? -1], ["selfWin", e], ["reason", o], ["selfHp", DangoBrawlBattleReportPlayer.SrM(t, !0)], ["opponentHp", DangoBrawlBattleReportPlayer.SrM(t, !1)], ["stateIdx";
this._rM], ["stateTotal";
this.hrM.length], ["visualIdx";
this.urM], ["visualTotal";
this.lrM.length])
    }
    static SrM(t, e)
    {
        t = t.GetEntity(e)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent);
        return void 0 !== t ? t.GetAttribute(Protocol_1.Aki.Protocol.wnv.IFS) : -1
    }
    MrM()
    {
        var t, e, i;
        this.orM || void 0 !== (t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()) && (t.IsLeavingBattle ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlPauseBug]触发退出副本前试图切换状态逻辑") : (i = t.FightingClock; this.nrM < 0 && void 0 !== i && (this.nrM = i.Elapsed); e = void 0 === (e = void 0 !== t.IsWin ? t.GetEntity(t.IsWin)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent) : void 0) || e.IsTerminalAnimFinished(), (i = void 0 !== i && 0 <= this.nrM && i.Elapsed - this.nrM >= this.srM) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[TryChangeToRoundSettle] 终结态动画等待超时，强制切 RoundSettle", ["winnerDone", e]), (i || e) && (this.orM = !0; t.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle))))
    }
    Init()
    {
        this.SkillManager.Init();
        this.BuffManager.Init();
        this.FatigueDamageManager.Init();
        this.BuildDualTracks()
    }
    Tick(t)
    {
        var e;
        i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.FightingClock;
        void 0 !== i && ((i = i.Elapsed) >= this.vne ? (this.rrM || (this.ErM(); this.BuffManager.FlushPendingRemovals(); this.IrM(); this.urM = this.lrM.length; this.TrM(); this.rrM = !0; this.vrM()); this.MrM()) : (e = this._rM; this.RrM(i); e = this.wrM(e); this.LrM(i); this.BuffManager.FlushPendingRemovals(); this.PrM(i); this.SkillManager.Tick(t), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBattleBuffUpdate); this.XQM(); this.urM >= this.lrM.length && this._rM >= this.hrM.length && !this.SkillManager.HasActivePerformer && !this.rrM && (this.rrM = !0; this.vrM()); this.rrM && this.MrM()))
    }
    XQM()
    {
        var t = DamageUiManager_1.DamageUiManager.UeDamageUiManager?.DamageBatchView;
        void 0 !== t && (0 < t.SimpleDamageViewInfoList.Num() ? this.QQM = !0 : this.QQM && (t.DynamicBatch?.ClearAllGeometries(); this.QQM = !1))
    }
    wrM(e)
    {
        for (let t = e; t < this._rM; t++)
        {
            var i = this.hrM[t].Action;
            if (void 0 !== i.BuffChange || void 0 !== i.BuffRemove) return !0
        }
        return !1
    }
    Destroy()
    {
        this.IrM();
        this.SkillManager.Destroy();
        this.BuffManager.Destroy();
        this.FatigueDamageManager.Destroy()
    }
    IrM()
    {
        for (const t of this.trM) t.Remove();
        this.trM.splice(0);
        for (const e of this.irM) EffectSystem_1.EffectSystem.StopEffectById(e, "DangoBrawlBattleReportPlayer.ClearAllPerformances", !0);
        this.irM.splice(0)
    }
    BuildDualTracks()
    {
        this.hrM.splice(0);
        this.lrM.splice(0);
        this._rM = 0;
        this.urM = 0;
        this.crM.clear();
        this.grM.splice(0);
        this.frM.splice(0);
        this.CrM = 0;
        this.prM = 0;
        this.mrM = this.drM;
        var t;
        e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.BattleReport;
        void 0 !== e && 0 !== e.length && (this.brM(); this.DrM(e); t = this.ArM(e); this.UrM(e, t); this.p3M(); this.BrM(); this.xrM(); this.krM(e); this.GrM(e))
    }
    GrM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        e = void 0 !== e && this.mrM !== this.drM ? e.GetIsSelfByFighterUid(this.mrM) : void 0;
        i = 0 < this.hrM.length ? this.hrM[this.hrM.length - 1].ApplyMs : -1;
        o = 0 < this.lrM.length ? this.lrM[this.lrM.length - 1].SettleMs : -1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] === 排轴完成 ===", ["reportCount", t.length], ["stateTrackCount";
this.hrM.length], ["visualTrackCount";
this.lrM.length], ["selfAnimCount";
this.grM.length], ["opponentAnimCount";
this.frM.length], ["trueLoserFighterUid";
this.mrM], ["trueLoserIsSelf", e], ["lastStateApplyMs", i], ["lastVisualSettleMs", o], ["maxTimeMs";
this.vne])
    }
    DrM(e)
    {
        for (let t = e.length - 1; 0 <= t; t--)
        {
            var i = e[t].Death;
            if (void 0 !== i) return void(this.mrM = i.Rz0)
        }
        this.mrM = this.drM
    }
    v3M()
    {
        let t = void 0;
        for (const i of this.hrM)
        {
            var e = i.AttrDeltas?.get(Protocol_1.Aki.Protocol.wnv.IFS);
            i.TargetFighterUId === this.mrM && void 0 !== e && e < 0 && (void 0 === t || i.ApplyMs > t.ApplyMs) && (t = i)
        }
        return t
    }
    p3M()
    {
        if (this.mrM !== this.drM)
        {
            var t = this.v3M();
            if (void 0 !== t)
                for (const e of this.hrM) void 0 !== e.Action.Death && e.Action.Death.Rz0 === this.mrM && (e.ApplyMs = t.ApplyMs)
        }
    }
    xrM()
    {
        if (this.mrM !== this.drM)
        {
            var e = this.v3M();
            if (void 0 === e)
            {
                let e = Number.MIN_SAFE_INTEGER;
                for (const t of this.hrM)
                    if (void 0 !== t.Action.Death && t.Action.Death.Rz0 === this.mrM)
                    {
                        e = t.ApplyMs;
                        break
                    } if (e === Number.MIN_SAFE_INTEGER) return;
                for (let t = this.hrM.length - 1; 0 <= t; t--) this.hrM[t].ApplyMs > e && this.hrM.splice(t, 1);
                for (let t = this.lrM.length - 1; 0 <= t; t--) this.lrM[t].SettleMs > e && this.lrM.splice(t, 1)
            }
            else
            {
                e.ForceLoserZero = !0;
                for (let t = this.hrM.length - 1; 0 <= t; t--) this.hrM[t].ApplyMs > e.ApplyMs && this.hrM.splice(t, 1);
                for (let t = this.lrM.length - 1; 0 <= t; t--) this.lrM[t].SettleMs > e.ApplyMs && this.lrM.splice(t, 1)
            }
        }
    }
    krM(t)
    {
        var e;
        i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        void 0 !== i && (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetMontageSpaceTime(); this.OrM(t, i, !0; this.grM, e); this.OrM(t, i, !1; this.frM, e))
    }
    OrM(e, i, o, a, t)
    {
        if (void 0 === i.GetEntity(o)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)) Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[BuildAnimTrack] 取不到 MontageComponent", ["isSelf", o]);
        else
        {
            let t = !1;
            for (const n of e)
            {
                var r = n.SkillCast;
                if (void 0 !== r && i.GetIsSelfByFighterUid(r.sC1) === o)
                {
                    t = !0;
                    break
                }
            }
            t && a.push(Object.assign(new AnimCue,
            {
                TriggerMs: 0,
                State: DangoBrawlMontageComponent_1.EDangoBrawlMontageState.AttackStart,
                IsSelf: o
            }))
        }
    }
    brM()
    {
        var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        if (void 0 !== t)
            for (const s of t.GetFighterUidToIsSelfMap())
            {
                var [e, i] = s;
                o = t.GetEntity(i)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent);
                if (void 0 !== o)
                {
                    var a;
                    r = new Map;
                    for (const l of Object.values(Protocol_1.Aki.Protocol.wnv)) "number" == typeof l && (a = l, o.HasAttribute(a)) && r.set(a; o.GetAttribute(a));
                    this.crM.set(e, r);
                    var n = [...r].map(([t, e]) => t + "=" + e).join(",");
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CheckDangoBug] InitAttrSnapshot", ["fighterUid", e], ["isSelf", i], ["attrs", n])
                }
            }
    }
    ArM(t)
    {
        var e = [];
        i = new Map;
        for (const r of t)
            if (0 === r.ActionGroupUid)
            {
                var o = Object.assign(new BattleActionGroupEx,
                {
                    GroupUid: 0,
                    TriggerMs: r.TimeMs,
                    Actions: [r]
                });
                void 0 !== r.SkillCast && (o.SkillCastRef = r.SkillCast), e.push(o)
            }
        else
        {
            let t = i.get(r.ActionGroupUid);
            void 0 === t && (t = Object.assign(new BattleActionGroupEx,
            {
                GroupUid: r.ActionGroupUid,
                TriggerMs: r.TimeMs,
                Actions: []
            }), i.set(r.ActionGroupUid, t)), void 0 !== r.SkillCast && void 0 === t.SkillCastRef && (t.SkillCastRef = r.SkillCast), r.TimeMs < t.TriggerMs && (t.TriggerMs = r.TimeMs), t.Actions.push(r)
        }
        for (const n of i.values()) e.push(n);
        for (const s of e)
            if (s.SegmentSettleMsList = [], void 0 !== s.SkillCastRef && void 0 !== s.SkillCastRef.r4v?.i4v && 0 < s.SkillCastRef.r4v.i4v.length)
            {
                var a = s.SkillCastRef.r4v.i4v.length;
                for (let t = 0; t < a; t++) s.SegmentSettleMsList.push(s.TriggerMs + this.qrM(s.SkillCastRef.Tz0, t))
            }
        else s.SegmentSettleMsList.push(s.TriggerMs);
        return e
    }
    UrM(i, o)
    {
        var a = new Map;
        let r = 0;
        for (const t of o) 0 !== t.GroupUid && a.set(t.GroupUid, t);
        for (let e = 0; e < i.length; e++)
        {
            var n = i[e];
            let t = void 0;
            if (0 !== n.ActionGroupUid) t = a.get(n.ActionGroupUid);
            else
                for (; r < o.length;)
                {
                    if (0 === o[r].GroupUid && 1 === o[r].Actions.length && o[r].Actions[0] === n)
                    {
                        t = o[r], r++;
                        break
                    }
                    r++
                }
            void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[DispatchToTracks] action 找不到所属 group", ["idx", e], ["groupUid", n.ActionGroupUid]) : (void 0 !== n.AttrChange && this.FrM(n, t, e), void 0 === n.BuffChange && void 0 === n.BuffRemove && void 0 === n.Death || this.hrM.push(Object.assign(new StateEntry,
            {
                ApplyMs: t.TriggerMs,
                SourceGroupUid: t.GroupUid,
                OriginalIndex: e,
                SegmentIndex: 0,
                TargetFighterUId: DangoBrawlBattleReportPlayer.NrM(n),
                Action: n
            })); this.VrM(n, t, e))
        }
    }
    FrM(e, o, a)
    {
        var t = e.AttrChange;
        r = t.Rz0;
        let i = this.crM.get(r);
        void 0 === i && (i = new Map; this.crM.set(r, i));
        var n, s;
        l = new Map;
        for ([n, s] of Object.entries(t.Az0))
        {
            var g = Number(n);
            h = i.get(g) ?? 0;
            d = s - h;
            g === Protocol_1.Aki.Protocol.wnv.IFS && Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CheckDangoBug] DispatchAttrChange Hp", ["groupUid", o.GroupUid], ["triggerMs", o.TriggerMs], ["originalIdx", a], ["target", r], ["prev", h], ["final", s], ["delta", d], ["hadSnapshot", i.has(g)]), 0 != d && l.set(g, d), i.set(g, s)
        }
        if (0 !== l.size)
            if (void 0 !== o.SkillCastRef && void 0 !== o.SkillCastRef.r4v?.i4v && 0 < o.SkillCastRef.r4v.i4v.length)
            {
                var v = o.SkillCastRef.r4v.i4v;
                _ = v.length;
                f = [];
                let i = 0;
                for (let t = 0; t < _; t++) f[t] = v[t].nAs, i += f[t];
                var p, u;
                c = new Map;
                D = new Map;
                for ([p, u] of l)(DangoBrawlBattleReportPlayer.HrM(p) ? c : D).set(p, u);
                if (0 < c.size)
                {
                    var B, w, m;
                    M = [];
                    for (let t = 0; t < _; t++) M[t] = new Map;
                    for ([B, w] of c)
                    {
                        let e = 0;
                        if (0 === i)
                            for (let t = 0; t < _ - 1; t++)
                            {
                                var S = Math.round(w / _);
                                M[t].set(B, S), e += S
                            }
                        else
                            for (let t = 0; t < _ - 1; t++)
                            {
                                var C = Math.round(w * f[t] / i);
                                M[t].set(B, C), e += C
                            }
                        M[_ - 1].set(B, w - e)
                    }
                    for (let t = 0; t < _; t++) 0 !== M[t].size && (void 0 !== (m = M[t].get(Protocol_1.Aki.Protocol.wnv.IFS)) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CheckDangoBug] SegSplit Hp", ["groupUid", o.GroupUid], ["originalIdx", a], ["segIdx", t], ["settleMs", o.SegmentSettleMsList[t]], ["segDelta", m], ["weight", f[t]], ["wSum", i]); this.hrM.push(Object.assign(new StateEntry,
                    {
                        ApplyMs: o.SegmentSettleMsList[t],
                        SourceGroupUid: o.GroupUid,
                        OriginalIndex: a,
                        SegmentIndex: t,
                        TargetFighterUId: r,
                        Action: e,
                        AttrDeltas: M[t]
                    })))
                }
                0 < D.size && this.hrM.push(Object.assign(new StateEntry,
                {
                    ApplyMs: o.SegmentSettleMsList[_ - 1],
                    SourceGroupUid: o.GroupUid,
                    OriginalIndex: a,
                    SegmentIndex: _ - 1,
                    TargetFighterUId: r,
                    Action: e,
                    AttrDeltas: D
                }))
            }
        else this.hrM.push(Object.assign(new StateEntry,
        {
            ApplyMs: o.TriggerMs,
            SourceGroupUid: o.GroupUid,
            OriginalIndex: a,
            SegmentIndex: 0,
            TargetFighterUId: r,
            Action: e,
            AttrDeltas: l
        }))
    }
    VrM(e, i, o)
    {
        var t = void 0 !== i.SkillCastRef && void 0 !== i.SkillCastRef.r4v?.i4v && 0 < i.SkillCastRef.r4v.i4v.length;
        a = t ? i.SkillCastRef.r4v.i4v.length : 0;
        if (void 0 !== e.SkillCast && this.lrM.push(Object.assign(new VisualCue,
            {
                SettleMs: i.TriggerMs,
                SourceGroupUid: i.GroupUid,
                OriginalIndex: o,
                SegmentIndex: 0,
                Action: e
            })), void 0 !== e.ReflectDamage)
        {
            var r = e.ReflectDamage.i4v?.length ?? 0;
            n = (t && r !== a && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[DispatchVisualForAction] ReflectDamage 段数与 SkillCast 不一致", ["reflect", r], ["skill", a]), t ? Math.min(r, a) : r);
            for (let t = 0; t < n; t++) this.lrM.push(Object.assign(new VisualCue,
            {
                SettleMs: i.SegmentSettleMsList[Math.min(t, i.SegmentSettleMsList.length - 1)],
                SourceGroupUid: i.GroupUid,
                OriginalIndex: o,
                SegmentIndex: t,
                Action: e
            }))
        }
        if (void 0 !== e.Heal)
        {
            var s = e.Heal.tVv?.length ?? 0;
            if (t)
            {
                s !== a && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[DispatchVisualForAction] Heal 段数与 SkillCast 不一致", ["heal", s], ["skill", a]);
                var l = Math.min(s, a);
                for (let t = 0; t < l; t++) this.lrM.push(Object.assign(new VisualCue,
                {
                    SettleMs: i.SegmentSettleMsList[t],
                    SourceGroupUid: i.GroupUid,
                    OriginalIndex: o,
                    SegmentIndex: t,
                    Action: e
                }))
            }
            else
                for (let t = 0; t < s; t++) this.lrM.push(Object.assign(new VisualCue,
                {
                    SettleMs: i.TriggerMs,
                    SourceGroupUid: i.GroupUid,
                    OriginalIndex: o,
                    SegmentIndex: t,
                    Action: e
                }))
        }
        if (void 0 !== e.Lifesteal)
        {
            var g = e.Lifesteal.tVv?.length ?? 0;
            if (t)
            {
                g !== a && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[DispatchVisualForAction] Lifesteal 段数与 SkillCast 不一致", ["lifesteal", g], ["skill", a]);
                var h = Math.min(g, a);
                for (let t = 0; t < h; t++) this.lrM.push(Object.assign(new VisualCue,
                {
                    SettleMs: i.SegmentSettleMsList[t],
                    SourceGroupUid: i.GroupUid,
                    OriginalIndex: o,
                    SegmentIndex: t,
                    Action: e
                }))
            }
            else
                for (let t = 0; t < g; t++) this.lrM.push(Object.assign(new VisualCue,
                {
                    SettleMs: i.TriggerMs,
                    SourceGroupUid: i.GroupUid,
                    OriginalIndex: o,
                    SegmentIndex: t,
                    Action: e
                }))
        }
        void 0 === e.BuffChange && void 0 === e.BuffRemove && void 0 === e.FatigueDamage && void 0 === e.ShieldAdd && void 0 === e.BuffTick && void 0 === e.WeaponStop && void 0 === e.EffectShow && void 0 === e.InitWeaponCd || this.lrM.push(Object.assign(new VisualCue,
        {
            SettleMs: i.TriggerMs,
            SourceGroupUid: i.GroupUid,
            OriginalIndex: o,
            SegmentIndex: 0,
            Action: e
        }))
    }
    BrM()
    {
        this.hrM.sort((t, e) => t.ApplyMs - e.ApplyMs || t.OriginalIndex - e.OriginalIndex || t.SegmentIndex - e.SegmentIndex);
        this.lrM.sort((t, e) => t.SettleMs - e.SettleMs || t.OriginalIndex - e.OriginalIndex || t.SegmentIndex - e.SegmentIndex)
    }
    RrM(t)
    {
        for (; this._rM < this.hrM.length && this.hrM[this._rM].ApplyMs <= t;) this.jrM(this.hrM[this._rM]);
        this._rM++
    }
    LrM(t)
    {
        for (; this.urM < this.lrM.length && this.lrM[this.urM].SettleMs <= t;) this.$rM(this.lrM[this.urM]);
        this.urM++
    }
    PrM(t)
    {
        if (!this.rrM)
        {
            for (; this.CrM < this.grM.length && this.grM[this.CrM].TriggerMs <= t;) this.WrM(this.grM[this.CrM]);
            this.CrM++;
            for (; this.prM < this.frM.length && this.frM[this.prM].TriggerMs <= t;) this.WrM(this.frM[this.prM]);
            this.prM++
        }
    }
    WrM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetEntity(t.IsSelf)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent);
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[PlayAnimCue] 取不到 MontageComponent", ["isSelf", t.IsSelf], ["state", t.State]) : (e.PlayMontage(t.State); t.State === DangoBrawlMontageComponent_1.EDangoBrawlMontageState.AttackStart && (e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetDangoId(t.IsSelf) ?? 0; e = (t.IsSelf ? ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e) : ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(e))?.AudioAttackStart; this.KrM(t.IsSelf, e)))
    }
    KrM(t, e)
    {
        e && void 0 !== (t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetEntity(t)?.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)?.SpawnedActor) && t.IsValid() && AudioSystem_1.AudioSystem.PostEvent(e, t)
    }
    TrM()
    {
        this.CrM = this.grM.length;
        this.prM = this.frM.length;
        var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        t?.GetEntity(!0)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayMontage(DangoBrawlMontageComponent_1.EDangoBrawlMontageState.Idle), t?.GetEntity(!1)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayMontage(DangoBrawlMontageComponent_1.EDangoBrawlMontageState.Idle)
    }
    jrM(e)
    {
        if (void 0 !== e.AttrDeltas)
        {
            var i = DangoBrawlBattleReportPlayer.QrM(e.TargetFighterUId);
            if (void 0 !== i)
                for (var [o, a] of e.AttrDeltas)
                {
                    var r;
                    n = i.GetAttribute(o);
                    let t = n + a;
                    o === Protocol_1.Aki.Protocol.wnv.IFS && ((r = e.TargetFighterUId === this.mrM) ? (e.ForceLoserZero || t < 0) && (t = 0) : t < 1 && (t = 1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] Hp变化", ["applyMs", e.ApplyMs], ["target", DangoBrawlBattleReportPlayer.sxM(e.TargetFighterUId)], ["hpBefore", n], ["rawDelta", a], ["hpAfter", t], ["canKill", r], ["isTrueLoser";
e.TargetFighterUId === this.mrM], ["forceLoserZero", e.ForceLoserZero], ["stateIdx";
this._rM], ["stateTotal";
this.hrM.length]);
                    i.SetAttribute(o, t)
                }
        }
        var t;
        void 0 === e.Action.BuffChange && void 0 === e.Action.BuffRemove || this.BuffManager.ApplyStateForAction(e.Action), void 0 !== e.Action.Death && e.Action.Death.Rz0 === this.mrM && (t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetIsSelfByFighterUid(e.Action.Death.Rz0) ?? !1, ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetEntity(t)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayDefeat())
    }
    $rM(t)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] Visual触发", ["settleMs";
t.SettleMs], ["groupUid", t.SourceGroupUid], ["segIdx", t.SegmentIndex], ["visualIdx";
this.urM], ["visualTotal";
this.lrM.length], ["type";
this.XrM(t)]), void 0 !== t.Action.SkillCast)
        {
            var e = Object.assign(new BattleActionGroup,
            {
                GroupUid: t.SourceGroupUid,
                TriggerMs: t.SettleMs,
                Actions: [t.Action]
            });
            this.SkillManager.OnActivateGroup(e)
        }
        else if (void 0 !== t.Action.FatigueDamage)
        {
            this.arM || (this.arM = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered));
            e = Object.assign(new BattleActionGroup,
            {
                GroupUid: t.SourceGroupUid,
                TriggerMs: t.SettleMs,
                Actions: [t.Action]
            });
            this.FatigueDamageManager.OnActivateGroup(e)
        }
        else if (void 0 !== t.Action.BuffChange || void 0 !== t.Action.BuffRemove) this.BuffManager.PlayVisualForAction(t.Action), void 0 !== t.Action.BuffChange && 0 < (e = t.Action.BuffChange).Lqy && DangoBrawlUtil_1.DangoBrawlUtil.ShouldTriggerItemUIEffect(e.qAy, DangoBrawlDefine_1.EDangoBrawlUIEffectSource.BuffChange) && ((i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(e.wz0))?.NeedBuffChangeUICD && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate, e.qAy, e.Lqy), i?.NeedBuffChangeUIEffect) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow, Object.assign(new DangoBrawlDefine_1.DangoBrawlItemUIEffectData,
        {
            ItemUId: e.qAy,
            IsTriggerLimit: !1
        }));
        else if (void 0 !== t.Action.BuffTick) this.BuffManager.ReportBuffTick(t.Action.BuffTick);
        else if (void 0 !== t.Action.Heal || void 0 !== t.Action.ShieldAdd || void 0 !== t.Action.ReflectDamage || void 0 !== t.Action.Lifesteal) this.YrM(t.Action, t.SegmentIndex);
        else if (void 0 !== t.Action.EffectShow)
        {
            ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage?.ReportEffectShow(t.Action.EffectShow.RQy, t.Action.EffectShow.aC1);
            var i = t.Action.EffectShow.L4d;
            0 !== i && DangoBrawlUtil_1.DangoBrawlUtil.ShouldTriggerItemUIEffect(i, DangoBrawlDefine_1.EDangoBrawlUIEffectSource.EffectShow) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow, Object.assign(new DangoBrawlDefine_1.DangoBrawlItemUIEffectData,
            {
                ItemUId: i,
                IsTriggerLimit: t.Action.EffectShow.zXy
            }))
        }
        else if (void 0 !== t.Action.WeaponStop)
        {
            e = t.Action.WeaponStop;
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlWeaponStop, e.s_y, e.a_y)
        }
        else if (void 0 !== t.Action.InitWeaponCd)
        {
            i = t.Action.InitWeaponCd.bqy;
            if (void 0 !== i)
                for (var [o, a] of Object.entries(i)) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate, Number(o), a)
        }
    }
    XrM(t)
    {
        t = t.Action;
        return void 0 !== t.SkillCast ? `SkillCast(skillConfigId=${t.SkillCast.Tz0};
weaponItemId=${t.SkillCast.w4d};
weaponItem=${DangoBrawlBattleReportPlayer.axM(t.SkillCast.GAy)};
srcFighter=${DangoBrawlBattleReportPlayer.sxM(t.SkillCast.sC1)};
targetFighter=${DangoBrawlBattleReportPlayer.sxM(t.SkillCast.Rz0)})` : void 0 !== t.FatigueDamage ? "FatigueDamage(疲劳烧血)" : void 0 !== t.BuffChange ? `BuffChange(buffConfigId=${t.BuffChange.wz0};
buffUid=${t.BuffChange.Uuu};
srcItem=${DangoBrawlBattleReportPlayer.axM(t.BuffChange.qAy)};
nextReadyMs=${t.BuffChange.Lqy})` : void 0 !== t.BuffRemove ? `BuffRemove(buffUid=${t.BuffRemove.Uuu})` : void 0 !== t.BuffTick ? `BuffTick(buffUid=${t.BuffTick.Uuu}${this.hxM(t.BuffTick.Uuu)})` : void 0 !== t.Heal ? `Heal(itemConfigId=${t.Heal.bzc};
itemUid=${t.Heal.L4d};
target=${DangoBrawlBattleReportPlayer.sxM(t.Heal.Rz0)})` : void 0 !== t.ShieldAdd ? `ShieldAdd(item=${DangoBrawlBattleReportPlayer.axM(t.ShieldAdd.L4d)};
target=${DangoBrawlBattleReportPlayer.sxM(t.ShieldAdd.Rz0)})` : void 0 !== t.ReflectDamage ? `ReflectDamage(target=${DangoBrawlBattleReportPlayer.sxM(t.ReflectDamage.Rz0)})` : void 0 !== t.Lifesteal ? `Lifesteal(target=${DangoBrawlBattleReportPlayer.sxM(t.Lifesteal.Rz0)})` : void 0 !== t.EffectShow ? `EffectShow(effectId=${t.EffectShow.aC1};
owner=${DangoBrawlBattleReportPlayer.sxM(t.EffectShow.RQy)};
item=${DangoBrawlBattleReportPlayer.axM(t.EffectShow.L4d)})` : void 0 !== t.WeaponStop ? `WeaponStop(weaponItem=${DangoBrawlBattleReportPlayer.axM(t.WeaponStop.s_y)};
stopMs=${t.WeaponStop.a_y})` : void 0 !== t.InitWeaponCd ? `InitWeaponCd(count=${Object.keys(t.InitWeaponCd.bqy??{}).length})` : "Unknown"
    }
    static sxM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        return void 0 === e ? "" + t : `${t}(${e.GetIsSelfByFighterUid(t)?"Self":"Opponent"})`
    }
    static axM(t)
    {
        var e;
        return 0 === t ? "0" : (e = DangoBrawlUtil_1.DangoBrawlUtil.GetConfigIdByItemUid(t)) === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId ? "" + t : t + `(cfg=${e})`
    }
    hxM(t)
    {
        t = this.BuffManager.GetBuffBrief(t);
        return void 0 === t ? "" : `;
srcItem=${DangoBrawlBattleReportPlayer.axM(t[0])};
buffConfigId=` + t[1]
    }
    YrM(t, e)
    {
        var i, o, a;
        r = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage;
        void 0 !== r && (void 0 !== t.Heal && void 0 !== (i = t.Heal.tVv) && 0 <= e && e < i.length && r.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
        {
            Source: 4,
            SourceConfigId: t.Heal.bzc,
            TargetFighterUid: t.Heal.Rz0,
            Value: i[e],
            SourceItemUid: t.Heal.L4d
        })), void 0 !== t.ShieldAdd && r.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
        {
            Source: 5,
            TargetFighterUid: t.ShieldAdd.Rz0,
            Value: t.ShieldAdd.ETs,
            SourceItemUid: t.ShieldAdd.L4d
        })), void 0 !== t.ReflectDamage && void 0 !== (i = t.ReflectDamage.i4v) && 0 <= e && e < i.length && (o = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(), r.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
        {
            Source: 3,
            SourceConfigId: DangoBrawlDefine_1.DangoBrawlConst.ReflectLogConfigId,
            SourceFighterUid: o?.GetOppositeFighterUid(t.ReflectDamage.Rz0) ?? 0,
            TargetFighterUid: t.ReflectDamage.Rz0,
            Value: i[e]
        }))), void 0 !== t.Lifesteal) && void 0 !== (a = t.Lifesteal.tVv) && 0 <= e && e < a.length && r.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
        {
            Source: 7,
            SourceConfigId: DangoBrawlDefine_1.DangoBrawlConst.LifestealLogConfigId,
            TargetFighterUid: t.Lifesteal.Rz0,
            Value: a[e]
        }))
    }
    qrM(t, e)
    {
        return this.SkillManager.GetSegmentHitDelayMs(t, e)
    }
    ErM()
    {
        for (; this._rM < this.hrM.length;) this.jrM(this.hrM[this._rM]);
        this._rM++
    }
    static NrM(t)
    {
        return void 0 !== t.AttrChange ? t.AttrChange.Rz0 : void 0 !== t.BuffChange ? t.BuffChange.Rz0 : void 0 !== t.BuffRemove ? t.BuffRemove.Rz0 : void 0 !== t.Death ? t.Death.Rz0 : void 0 !== t.SkillCast ? t.SkillCast.Rz0 : void 0 !== t.FatigueDamage ? t.FatigueDamage.Rz0 : 0
    }
    static QrM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        if (void 0 !== e) return t = e.GetIsSelfByFighterUid(t);
        e.GetEntity(t)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent)
    }
    static HrM(t)
    {
        return t === Protocol_1.Aki.Protocol.wnv.IFS || t === Protocol_1.Aki.Protocol.wnv.Proto_Shield
    }
}
exports.DangoBrawlBattleReportPlayer = DangoBrawlBattleReportPlayer;
//# sourceMappingURL=DangoBrawlBattleReportPlayer.js.map
