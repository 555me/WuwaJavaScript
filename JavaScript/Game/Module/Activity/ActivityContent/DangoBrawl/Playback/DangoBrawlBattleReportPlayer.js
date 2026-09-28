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
        this.TDS = [];
        this.RDS = [];
        this.vne = DangoBrawlDefine_1.DangoBrawlConst.DangoBrawlRoundMaxTime * CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.wDS = !1;
        this.LDS = !1;
        this.PDS = -1;
        this.bDS = 5e3;
        this.DDS = !1;
        this.F0M = !1;
        this.SkillManager = new DangoBrawlBattleSkillManager_1.DangoBrawlBattleSkillManager;
        this.BuffManager = new DangoBrawlBattleBuffManager_1.DangoBrawlBattleBuffManager;
        this.FatigueDamageManager = new DangoBrawlBattleFatigueDamageManager_1.DangoBrawlBattleFatigueDamageManager;
        this.ADS = [];
        this.UDS = [];
        this.BDS = 0;
        this.xDS = 0;
        this.kDS = new Map;
        this.GDS = -1;
        this.ODS = this.GDS;
        this.qDS = [];
        this.FDS = [];
        this.NDS = 0;
        this.VDS = 0
    }
    IsFightOver()
    {
        return this.wDS
    }
    HDS()
    {
        var t, e, i;
        o = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        void 0 === o || void 0 === o.IsWin ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[DriveTerminalAnimation] 无法确定胜负（IsWin 为空），跳过终结态动画") : (t = o.IsWin; e = o.GetEntity(t)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent); i = o.GetEntity(!t)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent); this.jDS(o, t), i?.PlayDefeat(), e?.PlayVictorySequence())
    }
    jDS(t, e)
    {
        var i = t.FightingClock;
        o = this.xDS >= this.UDS.length && this.BDS >= this.ADS.length ? "轴播完" : void 0 !== i && i.Elapsed >= this.vne ? "超时MaxTime" : "其它(未播完即结束)";
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] === 战斗结束/播终结动画 ===", ["elapsedMs", i?.Elapsed ?? -1], ["selfWin", e], ["reason", o], ["selfHp", DangoBrawlBattleReportPlayer.$DS(t, !0)], ["opponentHp", DangoBrawlBattleReportPlayer.$DS(t, !1)], ["stateIdx";
this.BDS], ["stateTotal";
this.ADS.length], ["visualIdx";
this.xDS], ["visualTotal";
this.UDS.length])
    }
    static $DS(t, e)
    {
        t = t.GetEntity(e)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent);
        return void 0 !== t ? t.GetAttribute(Protocol_1.Aki.Protocol.wnv.Proto_Hp) : -1
    }
    WDS()
    {
        var t, e, i;
        this.LDS || void 0 !== (t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()) && (t.IsLeavingBattle ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlPauseBug]触发退出副本前试图切换状态逻辑") : (i = t.FightingClock; this.PDS < 0 && void 0 !== i && (this.PDS = i.Elapsed); e = void 0 === (e = void 0 !== t.IsWin ? t.GetEntity(t.IsWin)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent) : void 0) || e.IsTerminalAnimFinished(), (i = void 0 !== i && 0 <= this.PDS && i.Elapsed - this.PDS >= this.bDS) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "[TryChangeToRoundSettle] 终结态动画等待超时，强制切 RoundSettle", ["winnerDone", e]), (i || e) && (this.LDS = !0; t.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle))))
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
        void 0 !== i && ((i = i.Elapsed) >= this.vne ? (this.wDS || (this.KDS(); this.BuffManager.FlushPendingRemovals(); this.QDS(); this.xDS = this.UDS.length; this.XDS(); this.wDS = !0; this.HDS()); this.WDS()) : (e = this.BDS; this.YDS(i); e = this.zDS(e); this.JDS(i); this.BuffManager.FlushPendingRemovals(); this.ZDS(i); this.SkillManager.Tick(t), e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBattleBuffUpdate); this.N0M(); this.xDS >= this.UDS.length && this.BDS >= this.ADS.length && !this.SkillManager.HasActivePerformer && !this.wDS && (this.wDS = !0; this.HDS()); this.wDS && this.WDS()))
    }
    N0M()
    {
        var t = DamageUiManager_1.DamageUiManager.UeDamageUiManager?.DamageBatchView;
        void 0 !== t && (0 < t.SimpleDamageViewInfoList.Num() ? this.F0M = !0 : this.F0M && (t.DynamicBatch?.ClearAllGeometries(); this.F0M = !1))
    }
    zDS(e)
    {
        for (let t = e; t < this.BDS; t++)
        {
            var i = this.ADS[t].Action;
            if (void 0 !== i.BuffChange || void 0 !== i.BuffRemove) return !0
        }
        return !1
    }
    Destroy()
    {
        this.QDS();
        this.SkillManager.Destroy();
        this.BuffManager.Destroy();
        this.FatigueDamageManager.Destroy()
    }
    QDS()
    {
        for (const t of this.TDS) t.Remove();
        this.TDS.splice(0);
        for (const e of this.RDS) EffectSystem_1.EffectSystem.StopEffectById(e, "DangoBrawlBattleReportPlayer.ClearAllPerformances", !0);
        this.RDS.splice(0)
    }
    BuildDualTracks()
    {
        this.ADS.splice(0);
        this.UDS.splice(0);
        this.BDS = 0;
        this.xDS = 0;
        this.kDS.clear();
        this.qDS.splice(0);
        this.FDS.splice(0);
        this.NDS = 0;
        this.VDS = 0;
        this.ODS = this.GDS;
        var t;
        e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.BattleReport;
        void 0 !== e && 0 !== e.length && (this.eAS(); this.tAS(e); t = this.iAS(e); this.rAS(e, t); this.JlM(); this.oAS(); this.nAS(); this.sAS(e); this.aAS(e))
    }
    aAS(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        e = void 0 !== e && this.ODS !== this.GDS ? e.GetIsSelfByFighterUid(this.ODS) : void 0;
        i = 0 < this.ADS.length ? this.ADS[this.ADS.length - 1].ApplyMs : -1;
        o = 0 < this.UDS.length ? this.UDS[this.UDS.length - 1].SettleMs : -1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] === 排轴完成 ===", ["reportCount", t.length], ["stateTrackCount";
this.ADS.length], ["visualTrackCount";
this.UDS.length], ["selfAnimCount";
this.qDS.length], ["opponentAnimCount";
this.FDS.length], ["trueLoserFighterUid";
this.ODS], ["trueLoserIsSelf", e], ["lastStateApplyMs", i], ["lastVisualSettleMs", o], ["maxTimeMs";
this.vne])
    }
    tAS(e)
    {
        for (let t = e.length - 1; 0 <= t; t--)
        {
            var i = e[t].Death;
            if (void 0 !== i) return void(this.ODS = i.Rz0)
        }
        this.ODS = this.GDS
    }
    ZlM()
    {
        let t = void 0;
        for (const i of this.ADS)
        {
            var e = i.AttrDeltas?.get(Protocol_1.Aki.Protocol.wnv.Proto_Hp);
            i.TargetFighterUId === this.ODS && void 0 !== e && e < 0 && (void 0 === t || i.ApplyMs > t.ApplyMs) && (t = i)
        }
        return t
    }
    JlM()
    {
        if (this.ODS !== this.GDS)
        {
            var t = this.ZlM();
            if (void 0 !== t)
                for (const e of this.ADS) void 0 !== e.Action.Death && e.Action.Death.Rz0 === this.ODS && (e.ApplyMs = t.ApplyMs)
        }
    }
    nAS()
    {
        if (this.ODS !== this.GDS)
        {
            var e = this.ZlM();
            if (void 0 === e)
            {
                let e = Number.MIN_SAFE_INTEGER;
                for (const t of this.ADS)
                    if (void 0 !== t.Action.Death && t.Action.Death.Rz0 === this.ODS)
                    {
                        e = t.ApplyMs;
                        break
                    } if (e === Number.MIN_SAFE_INTEGER) return;
                for (let t = this.ADS.length - 1; 0 <= t; t--) this.ADS[t].ApplyMs > e && this.ADS.splice(t, 1);
                for (let t = this.UDS.length - 1; 0 <= t; t--) this.UDS[t].SettleMs > e && this.UDS.splice(t, 1)
            }
            else
            {
                e.ForceLoserZero = !0;
                for (let t = this.ADS.length - 1; 0 <= t; t--) this.ADS[t].ApplyMs > e.ApplyMs && this.ADS.splice(t, 1);
                for (let t = this.UDS.length - 1; 0 <= t; t--) this.UDS[t].SettleMs > e.ApplyMs && this.UDS.splice(t, 1)
            }
        }
    }
    sAS(t)
    {
        var e;
        i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        void 0 !== i && (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetMontageSpaceTime(); this.hAS(t, i, !0; this.qDS, e); this.hAS(t, i, !1; this.FDS, e))
    }
    hAS(e, i, o, a, t)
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
    eAS()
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
                    this.kDS.set(e, r);
                    var n = [...r].map(([t, e]) => t + "=" + e).join(",");
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CheckDangoBug] InitAttrSnapshot", ["fighterUid", e], ["isSelf", i], ["attrs", n])
                }
            }
    }
    iAS(t)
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
                for (let t = 0; t < a; t++) s.SegmentSettleMsList.push(s.TriggerMs + this.lAS(s.SkillCastRef.Tz0, t))
            }
        else s.SegmentSettleMsList.push(s.TriggerMs);
        return e
    }
    rAS(i, o)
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
            void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[DispatchToTracks] action 找不到所属 group", ["idx", e], ["groupUid", n.ActionGroupUid]) : (void 0 !== n.AttrChange && this._AS(n, t, e), void 0 === n.BuffChange && void 0 === n.BuffRemove && void 0 === n.Death || this.ADS.push(Object.assign(new StateEntry,
            {
                ApplyMs: t.TriggerMs,
                SourceGroupUid: t.GroupUid,
                OriginalIndex: e,
                SegmentIndex: 0,
                TargetFighterUId: DangoBrawlBattleReportPlayer.uAS(n),
                Action: n
            })); this.cAS(n, t, e))
        }
    }
    _AS(e, o, a)
    {
        var t = e.AttrChange;
        r = t.Rz0;
        let i = this.kDS.get(r);
        void 0 === i && (i = new Map; this.kDS.set(r, i));
        var n, s;
        l = new Map;
        for ([n, s] of Object.entries(t.Az0))
        {
            var g = Number(n);
            h = i.get(g) ?? 0;
            d = s - h;
            g === Protocol_1.Aki.Protocol.wnv.Proto_Hp && Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CheckDangoBug] DispatchAttrChange Hp", ["groupUid", o.GroupUid], ["triggerMs", o.TriggerMs], ["originalIdx", a], ["target", r], ["prev", h], ["final", s], ["delta", d], ["hadSnapshot", i.has(g)]), 0 != d && l.set(g, d), i.set(g, s)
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
                for ([p, u] of l)(DangoBrawlBattleReportPlayer.dAS(p) ? c : D).set(p, u);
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
                    for (let t = 0; t < _; t++) 0 !== M[t].size && (void 0 !== (m = M[t].get(Protocol_1.Aki.Protocol.wnv.Proto_Hp)) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[CheckDangoBug] SegSplit Hp", ["groupUid", o.GroupUid], ["originalIdx", a], ["segIdx", t], ["settleMs", o.SegmentSettleMsList[t]], ["segDelta", m], ["weight", f[t]], ["wSum", i]); this.ADS.push(Object.assign(new StateEntry,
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
                0 < D.size && this.ADS.push(Object.assign(new StateEntry,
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
        else this.ADS.push(Object.assign(new StateEntry,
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
    cAS(e, i, o)
    {
        var t = void 0 !== i.SkillCastRef && void 0 !== i.SkillCastRef.r4v?.i4v && 0 < i.SkillCastRef.r4v.i4v.length;
        a = t ? i.SkillCastRef.r4v.i4v.length : 0;
        if (void 0 !== e.SkillCast && this.UDS.push(Object.assign(new VisualCue,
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
            for (let t = 0; t < n; t++) this.UDS.push(Object.assign(new VisualCue,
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
                for (let t = 0; t < l; t++) this.UDS.push(Object.assign(new VisualCue,
                {
                    SettleMs: i.SegmentSettleMsList[t],
                    SourceGroupUid: i.GroupUid,
                    OriginalIndex: o,
                    SegmentIndex: t,
                    Action: e
                }))
            }
            else
                for (let t = 0; t < s; t++) this.UDS.push(Object.assign(new VisualCue,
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
                for (let t = 0; t < h; t++) this.UDS.push(Object.assign(new VisualCue,
                {
                    SettleMs: i.SegmentSettleMsList[t],
                    SourceGroupUid: i.GroupUid,
                    OriginalIndex: o,
                    SegmentIndex: t,
                    Action: e
                }))
            }
            else
                for (let t = 0; t < g; t++) this.UDS.push(Object.assign(new VisualCue,
                {
                    SettleMs: i.TriggerMs,
                    SourceGroupUid: i.GroupUid,
                    OriginalIndex: o,
                    SegmentIndex: t,
                    Action: e
                }))
        }
        void 0 === e.BuffChange && void 0 === e.BuffRemove && void 0 === e.FatigueDamage && void 0 === e.ShieldAdd && void 0 === e.BuffTick && void 0 === e.WeaponStop && void 0 === e.EffectShow && void 0 === e.InitWeaponCd || this.UDS.push(Object.assign(new VisualCue,
        {
            SettleMs: i.TriggerMs,
            SourceGroupUid: i.GroupUid,
            OriginalIndex: o,
            SegmentIndex: 0,
            Action: e
        }))
    }
    oAS()
    {
        this.ADS.sort((t, e) => t.ApplyMs - e.ApplyMs || t.OriginalIndex - e.OriginalIndex || t.SegmentIndex - e.SegmentIndex);
        this.UDS.sort((t, e) => t.SettleMs - e.SettleMs || t.OriginalIndex - e.OriginalIndex || t.SegmentIndex - e.SegmentIndex)
    }
    YDS(t)
    {
        for (; this.BDS < this.ADS.length && this.ADS[this.BDS].ApplyMs <= t;) this.mAS(this.ADS[this.BDS]);
        this.BDS++
    }
    JDS(t)
    {
        for (; this.xDS < this.UDS.length && this.UDS[this.xDS].SettleMs <= t;) this.gAS(this.UDS[this.xDS]);
        this.xDS++
    }
    ZDS(t)
    {
        if (!this.wDS)
        {
            for (; this.NDS < this.qDS.length && this.qDS[this.NDS].TriggerMs <= t;) this.fAS(this.qDS[this.NDS]);
            this.NDS++;
            for (; this.VDS < this.FDS.length && this.FDS[this.VDS].TriggerMs <= t;) this.fAS(this.FDS[this.VDS]);
            this.VDS++
        }
    }
    fAS(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetEntity(t.IsSelf)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent);
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("DangoBrawl", 78, "[PlayAnimCue] 取不到 MontageComponent", ["isSelf", t.IsSelf], ["state", t.State]) : (e.PlayMontage(t.State); t.State === DangoBrawlMontageComponent_1.EDangoBrawlMontageState.AttackStart && (e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetDangoId(t.IsSelf) ?? 0; e = (t.IsSelf ? ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e) : ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOpponentConfigById(e))?.AudioAttackStart; this.CAS(t.IsSelf, e)))
    }
    CAS(t, e)
    {
        e && void 0 !== (t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetEntity(t)?.GetComponent(DangoBrawlActorComponent_1.DangoBrawlActorComponent)?.SpawnedActor) && t.IsValid() && AudioSystem_1.AudioSystem.PostEvent(e, t)
    }
    XDS()
    {
        this.NDS = this.qDS.length;
        this.VDS = this.FDS.length;
        var t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        t?.GetEntity(!0)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayMontage(DangoBrawlMontageComponent_1.EDangoBrawlMontageState.Idle), t?.GetEntity(!1)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayMontage(DangoBrawlMontageComponent_1.EDangoBrawlMontageState.Idle)
    }
    mAS(e)
    {
        if (void 0 !== e.AttrDeltas)
        {
            var i = DangoBrawlBattleReportPlayer.pAS(e.TargetFighterUId);
            if (void 0 !== i)
                for (var [o, a] of e.AttrDeltas)
                {
                    var r;
                    n = i.GetAttribute(o);
                    let t = n + a;
                    o === Protocol_1.Aki.Protocol.wnv.Proto_Hp && ((r = e.TargetFighterUId === this.ODS) ? (e.ForceLoserZero || t < 0) && (t = 0) : t < 1 && (t = 1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] Hp变化", ["applyMs", e.ApplyMs], ["target", DangoBrawlBattleReportPlayer.BrM(e.TargetFighterUId)], ["hpBefore", n], ["rawDelta", a], ["hpAfter", t], ["canKill", r], ["isTrueLoser";
e.TargetFighterUId === this.ODS], ["forceLoserZero", e.ForceLoserZero], ["stateIdx";
this.BDS], ["stateTotal";
this.ADS.length]);
                    i.SetAttribute(o, t)
                }
        }
        var t;
        void 0 === e.Action.BuffChange && void 0 === e.Action.BuffRemove || this.BuffManager.ApplyStateForAction(e.Action), void 0 !== e.Action.Death && e.Action.Death.Rz0 === this.ODS && (t = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetIsSelfByFighterUid(e.Action.Death.Rz0) ?? !1, ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.GetEntity(t)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)?.PlayDefeat())
    }
    gAS(t)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "[DangoBrawlBattleLog] Visual触发", ["settleMs";
t.SettleMs], ["groupUid", t.SourceGroupUid], ["segIdx", t.SegmentIndex], ["visualIdx";
this.xDS], ["visualTotal";
this.UDS.length], ["type";
this.vAS(t)]), void 0 !== t.Action.SkillCast)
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
            this.DDS || (this.DDS = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFatigueFirstTriggered));
            e = Object.assign(new BattleActionGroup,
            {
                GroupUid: t.SourceGroupUid,
                TriggerMs: t.SettleMs,
                Actions: [t.Action]
            });
            this.FatigueDamageManager.OnActivateGroup(e)
        }
        else if (void 0 !== t.Action.BuffChange || void 0 !== t.Action.BuffRemove) this.BuffManager.PlayVisualForAction(t.Action), void 0 !== t.Action.BuffChange && 0 < (e = t.Action.BuffChange).tAy && DangoBrawlUtil_1.DangoBrawlUtil.ShouldTriggerItemUIEffect(e.gRy, DangoBrawlDefine_1.EDangoBrawlUIEffectSource.BuffChange) && ((i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(e.wz0))?.NeedBuffChangeUICD && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate, e.gRy, e.tAy), i?.NeedBuffChangeUIEffect) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow, Object.assign(new DangoBrawlDefine_1.DangoBrawlItemUIEffectData,
        {
            ItemUId: e.gRy,
            IsTriggerLimit: !1
        }));
        else if (void 0 !== t.Action.BuffTick) this.BuffManager.ReportBuffTick(t.Action.BuffTick);
        else if (void 0 !== t.Action.Heal || void 0 !== t.Action.ShieldAdd || void 0 !== t.Action.ReflectDamage || void 0 !== t.Action.Lifesteal) this.yAS(t.Action, t.SegmentIndex);
        else if (void 0 !== t.Action.EffectShow)
        {
            ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage?.ReportEffectShow(t.Action.EffectShow.G5y, t.Action.EffectShow.aC1);
            var i = t.Action.EffectShow.L4d;
            0 !== i && DangoBrawlUtil_1.DangoBrawlUtil.ShouldTriggerItemUIEffect(i, DangoBrawlDefine_1.EDangoBrawlUIEffectSource.EffectShow) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemUIEffectShow, Object.assign(new DangoBrawlDefine_1.DangoBrawlItemUIEffectData,
            {
                ItemUId: i,
                IsTriggerLimit: t.Action.EffectShow.n8y
            }))
        }
        else if (void 0 !== t.Action.WeaponStop)
        {
            e = t.Action.WeaponStop;
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlWeaponStop, e.sly, e.aly)
        }
        else if (void 0 !== t.Action.InitWeaponCd)
        {
            i = t.Action.InitWeaponCd.iAy;
            if (void 0 !== i)
                for (var [o, a] of Object.entries(i)) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemCdUpdate, Number(o), a)
        }
    }
    vAS(t)
    {
        t = t.Action;
        return void 0 !== t.SkillCast ? `SkillCast(skillConfigId=${t.SkillCast.Tz0};
weaponItemId=${t.SkillCast.w4d};
weaponItem=${DangoBrawlBattleReportPlayer.xrM(t.SkillCast.mRy)};
srcFighter=${DangoBrawlBattleReportPlayer.BrM(t.SkillCast.sC1)};
targetFighter=${DangoBrawlBattleReportPlayer.BrM(t.SkillCast.Rz0)})` : void 0 !== t.FatigueDamage ? "FatigueDamage(疲劳烧血)" : void 0 !== t.BuffChange ? `BuffChange(buffConfigId=${t.BuffChange.wz0};
buffUid=${t.BuffChange.Uuu};
srcItem=${DangoBrawlBattleReportPlayer.xrM(t.BuffChange.gRy)};
nextReadyMs=${t.BuffChange.tAy})` : void 0 !== t.BuffRemove ? `BuffRemove(buffUid=${t.BuffRemove.Uuu})` : void 0 !== t.BuffTick ? `BuffTick(buffUid=${t.BuffTick.Uuu}${this.krM(t.BuffTick.Uuu)})` : void 0 !== t.Heal ? `Heal(itemConfigId=${t.Heal.bzc};
itemUid=${t.Heal.L4d};
target=${DangoBrawlBattleReportPlayer.BrM(t.Heal.Rz0)})` : void 0 !== t.ShieldAdd ? `ShieldAdd(item=${DangoBrawlBattleReportPlayer.xrM(t.ShieldAdd.L4d)};
target=${DangoBrawlBattleReportPlayer.BrM(t.ShieldAdd.Rz0)})` : void 0 !== t.ReflectDamage ? `ReflectDamage(target=${DangoBrawlBattleReportPlayer.BrM(t.ReflectDamage.Rz0)})` : void 0 !== t.Lifesteal ? `Lifesteal(target=${DangoBrawlBattleReportPlayer.BrM(t.Lifesteal.Rz0)})` : void 0 !== t.EffectShow ? `EffectShow(effectId=${t.EffectShow.aC1};
owner=${DangoBrawlBattleReportPlayer.BrM(t.EffectShow.G5y)};
item=${DangoBrawlBattleReportPlayer.xrM(t.EffectShow.L4d)})` : void 0 !== t.WeaponStop ? `WeaponStop(weaponItem=${DangoBrawlBattleReportPlayer.xrM(t.WeaponStop.sly)};
stopMs=${t.WeaponStop.aly})` : void 0 !== t.InitWeaponCd ? `InitWeaponCd(count=${Object.keys(t.InitWeaponCd.iAy??{}).length})` : "Unknown"
    }
    static BrM(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        return void 0 === e ? "" + t : `${t}(${e.GetIsSelfByFighterUid(t)?"Self":"Opponent"})`
    }
    static xrM(t)
    {
        var e;
        return 0 === t ? "0" : (e = DangoBrawlUtil_1.DangoBrawlUtil.GetConfigIdByItemUid(t)) === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId ? "" + t : t + `(cfg=${e})`
    }
    krM(t)
    {
        t = this.BuffManager.GetBuffBrief(t);
        return void 0 === t ? "" : `;
srcItem=${DangoBrawlBattleReportPlayer.xrM(t[0])};
buffConfigId=` + t[1]
    }
    yAS(t, e)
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
    lAS(t, e)
    {
        return this.SkillManager.GetSegmentHitDelayMs(t, e)
    }
    KDS()
    {
        for (; this.BDS < this.ADS.length;) this.mAS(this.ADS[this.BDS]);
        this.BDS++
    }
    static uAS(t)
    {
        return void 0 !== t.AttrChange ? t.AttrChange.Rz0 : void 0 !== t.BuffChange ? t.BuffChange.Rz0 : void 0 !== t.BuffRemove ? t.BuffRemove.Rz0 : void 0 !== t.Death ? t.Death.Rz0 : void 0 !== t.SkillCast ? t.SkillCast.Rz0 : void 0 !== t.FatigueDamage ? t.FatigueDamage.Rz0 : 0
    }
    static pAS(t)
    {
        var e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager();
        if (void 0 !== e) return t = e.GetIsSelfByFighterUid(t);
        e.GetEntity(t)?.GetComponent(DangoAttributeComponent_1.DangoAttributeComponent)
    }
    static dAS(t)
    {
        return t === Protocol_1.Aki.Protocol.wnv.Proto_Hp || t === Protocol_1.Aki.Protocol.wnv.Proto_Shield
    }
}
exports.DangoBrawlBattleReportPlayer = DangoBrawlBattleReportPlayer;
//# sourceMappingURL=DangoBrawlBattleReportPlayer.js.map
