"use strict";
var CharacterBuffComponent_1;
__decorate = this && this.__decorate || function (t, e, o, r)
{
    var f;
    i = arguments.length;
    a = i < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, r);
    else
        for (var s = t.length - 1; 0 <= s; s--)(f = t[s]) && (a = (i < 3 ? f(a) : 3 < i ? f(e, o, a) : f(e, o)) || a);
    return 3 < i && a && Object.defineProperty(e, o, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterBuffComponent = void 0;
const Info_1 = require("../../../../../../Core/Common/Info");
Stats_1 = require("../../../../../../Core/Common/Stats");
Time_1 = require("../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
CombatLog_1 = require("../../../../../Utils/CombatLog");
BaseBuffComponent_1 = require("./BaseBuffComponent");
ActiveBuffConfigs_1 = require("./Buff/ActiveBuffConfigs");
CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
CharacterBuffController_1 = require("./CharacterBuffController");
ExtraEffectBaseTypes_1 = require("./ExtraEffect/ExtraEffectBaseTypes");
ExtraEffectManager_1 = require("./ExtraEffect/ExtraEffectManager");
NO_BROADCAST_CD_THRESHOLD = 1e4;
let CharacterBuffComponent = CharacterBuffComponent_1 = class CharacterBuffComponent extends BaseBuffComponent_1.BaseBuffComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComponent = void 0;
        this.AttributeComponent = void 0;
        this.DeathComponent = void 0;
        this.TagComponent = void 0;
        this.TimeScaleComponent = void 0;
        this.CueComponent = void 0;
        this.PauseLocks = new Set;
        this.PauseRateLocks = new Map;
        this.Vbr = !1;
        this.Hbr = ActiveBuffConfigs_1.INVALID_BUFF_HANDLE
    }
    GetDebugName()
    {
        return (this.CreatureDataComponent?.GetCreatureDataId() ?? "非正常实体(entity id=" + this.Entity?.Id) + ""
    }
    GetEntity()
    {
        return this.Entity
    }
    AddPauseLock(t; e = 0)
    {
        e <= 0 ? (this.PauseLocks.add(t); this.PauseRateLocks.delete(t)) : (this.PauseLocks.delete(t); this.PauseRateLocks.set(t, MathUtils_1.MathUtils.Clamp(e, 0, 1)));
        this.RefreshTimeScale()
    }
    RemovePauseLock(t)
    {
        this.PauseLocks.delete(t);
        this.PauseRateLocks.delete(t);
        this.RefreshTimeScale()
    }
    IsPaused()
    {
        return 0 < this.PauseLocks.size
    }
    jgp()
    {
        let t = 1;
        for (const e of this.PauseRateLocks.values()) t = Math.min(t, e);
        return t
    }
    GetTimeScale()
    {
        return this.Entity.TimeDilation * (this.TimeScaleComponent?.CurrentTimeScale ?? 1) * this.jgp()
    }
    GetLogicTimeScale()
    {
        return this.Entity.TimeDilation * (this.TimeScaleComponent?.GetTopForeverTimeScale(0) ?? 1) * this.jgp()
    }
    GetAttributeComponent()
    {
        return this.AttributeComponent
    }
    GetTagComponent()
    {
        return this.TagComponent
    }
    GetSkillComponent()
    {
        return this.Entity.GetComponent(45)
    }
    GetActorComponent()
    {
        return this.ActorComponent
    }
    GetCueComponent()
    {
        return this.CueComponent
    }
    OnInitData()
    {
        return this.BuffEffectManager = new ExtraEffectManager_1.ExtraEffectManager(this), !0
    }
    OnInit()
    {
        return super.OnInit();
        this.ActorComponent = this.Entity.CheckGetComponent(1);
        this.AttributeComponent = this.Entity.CheckGetComponent(191);
        this.TagComponent = this.Entity.CheckGetComponent(229);
        this.CueComponent = this.Entity.GetComponent(23);
        this.DeathComponent = this.Entity.GetComponent(17);
        this.TimeScaleComponent = this.Entity.GetComponent(140), !0
    }
    OnStart()
    {
        return this.BuffEffectManager?.Clear(), !0
    }
    InitBornBuff()
    {
        CharacterBuffComponent_1.jbr.Start();
        var t = this.CreatureDataComponent.ComponentDataMap;
        e = t.get("mys")?.mys?.MIs;
        if (e && this.HasBuffAuthority())
            for (const _ of e)
            {
                var o = MathUtils_1.MathUtils.LongToNumber(_.Rjn);
                r = _.$8n ? MathUtils_1.MathUtils.LongToBigInt(_.$8n) : void 0;
                f = MathUtils_1.MathUtils.LongToNumber(_.b6n);
                this.AddBuffLocal(f,
                {
                    InstigatorId: o,
                    Level: _.F6n,
                    ApplyType: _.xjn,
                    PreMessageId: r,
                    Duration: _.n5n,
                    IsIterable: _.Pjn,
                    OuterStackCount: _.Bjn,
                    ServerId: _.wjn,
                    IsServerOrder: !0,
                    Reason: "服务端或其它客户端请求添加Buff(缓冲) messageId=" + r,
                    BornBuff: !0
                })
            }
        e = t.get("vys")?.vys;
        if (void 0 !== e)
        {
            var t = e.EIs;
            i = e.SIs;
            if (t)
                for (const l of t)
                {
                    var a = MathUtils_1.MathUtils.LongToNumber(l.b6n);
                    for (let t = 0; t < l.GTs.length; t++) this.SetBuffEffectCd(a, t, l.GTs[t] * CommonDefine_1.MILLIONSECOND_PER_SECOND)
                }
            if (i)
                for (const B of i)
                {
                    var s = B;
                    n = MathUtils_1.MathUtils.LongToNumber(s.b6n ?? -1);
                    h = MathUtils_1.MathUtils.LongToNumber(s.Rjn);
                    u = s.cVn ?? ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
                    let t = 0;
                    0 !== MathUtils_1.MathUtils.LongToNumber(s.tcp) && (t = MathUtils_1.MathUtils.LongToNumber(s.tcp));
                    this.AddBuffRemote(n, u, t,
                    {
                        Level: s.F6n,
                        InstigatorId: h,
                        ApplyType: s.xjn,
                        Duration: s.n5n,
                        RemainDuration: s.QEs,
                        IsActive: s.WHn,
                        ServerId: s.wjn,
                        OuterStackCount: s.Bjn,
                        Reason: "服务器通过通知FightBuffComponent恢复Buff",
                        MessageId: MathUtils_1.MathUtils.LongToBigInt(s.$8n),
                        BornBuff: !0
                    });
                    this.BuffContainer.get(u)?.SetRemainDuration(s.QEs)
                }
            var t = e.ned;
            C = MathUtils_1.MathUtils.LongToBigInt(e.Dld);
            if (t)
                for (const d of t)
                {
                    var c = MathUtils_1.MathUtils.LongToNumber(d ?? -1);
                    this.AddBuff(c,
                    {
                        InstigatorId: this.CreatureDataId,
                        Reason: "客户端出生buff",
                        PreMessageId: C
                    })
                }
        }
        CharacterBuffComponent_1.jbr.Stop()
    }
    OnClear()
    {
        this.TriggerMap.clear();
        var t = [...this.BuffContainer.values()];
        this.PauseLocks.clear();
        this.PauseRateLocks.clear(), super.OnClear();
        for (const e of t) e.Destroy();
        return !0
    }
    OnActivate()
    {
        for (const t of this.GetAllBuffs()) this.CreateGameplayCueByBuff(t);
        this.Vbr = !0;
        this.InitBornBuff()
    }
    OnAnyBuffInhibitionChanged(t)
    {
        this.Vbr && super.OnAnyBuffInhibitionChanged(t)
    }
    HasBuffAuthority()
    {
        var t;
        return !(this.CreatureDataComponent && (this.CreatureDataComponent.GetEntityType() !== Protocol_1.Aki.Protocol.kks.Proto_Monster || !this.DeathComponent?.IsDead())) || (t = this.CreatureDataComponent?.GetSummonerPlayerId(), ModelManager_1.ModelManager.PlayerInfoModel.GetId() === t)
    }
    NeedAddBuffOrder(t)
    {
        t = CharacterBuffController_1.default.GetBuffDefinition(t);
        return !(!t || 5 === t.FormationPolicy && this.CreatureDataComponent?.IsMonster() && 0 === this.CreatureDataComponent?.GetSummonerPlayerId())
    }
    AddBuffWithServerId(e, o, r, f, i)
    {
        if (!(e <= ActiveBuffConfigs_1.NULL_BUFF_ID))
            for (let t = 0; t < r; t++)
            {
                var a = this.AddBuffLocal(e,
                {
                    InstigatorId: this.CreatureDataId,
                    Level: o,
                    Duration: ActiveBuffConfigs_1.DEFAULT_SERVER_GE_DURATION,
                    ServerId: f,
                    Reason: i
                });
                s = CharacterBuffController_1.default.GetBuffDefinition(e, i);
                a === ActiveBuffConfigs_1.INVALID_BUFF_HANDLE && CombatLog_1.CombatLog.Error("Buff"; this.Entity, "系统buff添加失败", ["buffId", e], ["serverId", f], ["持有者";
this.GetDebugName()], ["说明", s?.Desc])
            }
    }
    RemoveBuffByTagName(t; e = void 0)
    {
        t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t);
        void 0 !== t && this.RemoveBuffByTag(t, e)
    }
    RemoveBuffByTag(r; f = void 0, i, a)
    {
        var t;
        void 0 !== r && (this.HasBuffAuthority() ? this.RemoveBuffByTagLocal(r, f, i, a) : (CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[order] 请求根据tagId移除buff", ["tagId", r], ["持有者";
this.GetDebugName()], ["原因", f]), (t = Protocol_1.Aki.Protocol.Y3n.create()).bjn = [r]; t.Rjn = MathUtils_1.MathUtils.NumberToLong(i ?? 0), CombatMessage_1.CombatNet.Call(22965; this.Entity, t; t =>
        {
            if (t?.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrSceneEntityNotExist)
            {
                var e = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(r);
                for (const o of this.BuffContainer.values()) void 0 !== a && a.includes(o.Handle) || o.Config.GrantedTags?.some(t => GameplayTagUtils_1.GameplayTagUtils.IsChildTag(t, r)) && this.RemoveBuffInner(o.Handle, -1, !0, f ?? "移除tag " + e, void 0, !1, i)
            }
        })))
    }
    RemoveAllBuffs(t)
    {
        if (this.HasBuffAuthority())
            for (const e of [...this.BuffContainer.keys()]) this.RemoveBuffByHandle(e, -1, t);
        else
            for (const o of this.BuffContainer.values()) o?.IsValid() && this.RemoveBuffOrder(o.Id, -1, t)
    }
    RemoveAllBuffsByInstigator(t, e)
    {
        var o = t?.CreatureDataId;
        t = [...this.BuffContainer.keys()];
        if (this.HasBuffAuthority())
            for (const f of t) this.GetBuffByHandle(f)?.InstigatorId === o && this.RemoveBuffByHandle(f, -1, e);
        else
            for (const i of t)
            {
                var r = this.GetBuffByHandle(i);
                r?.InstigatorId === o && this.RemoveBuffOrder(r.Id, -1, e)
            }
    }
    RemoveAllDurationBuffs(t; e = 0)
    {
        var o = [];
        for (const r of this.BuffContainer.values()) 2 === r.Config.DurationPolicy && (0 === e ? r.Config.DeadRemove && o.push(r.Handle) : 1 === e && r.Config.DyingRemove && o.push(r.Handle));
        for (const f of o) this.RemoveBuffByHandle(f, -1, t)
    }
    GetBuffLevel(t)
    {
        var e = this.Entity.GetComponent(108)?.GetSkillLevelByBuffId(t);
        return void 0 !== e && 0 < e || void 0 !== (e = this.Entity.GetComponent(49)?.GetVisionLevelByBuffId(t)) && 0 < e ? e : void 0
    }
    OnBuffAdded(t, e, o, r, f, i, a, s, n, h, u)
    {
        if (t)
        {
            CharacterBuffComponent_1.T__.Start();
            this.BroadcastAddBuff(t, o, h, s, u);
            var C = t.Config;
            if (super.OnBuffAdded(t, e, o, r, f, i, a, s, n, h, u), C.RemoveBuffWithTags && 0 < C.RemoveBuffWithTags.length)
            {
                const u = `因为buff${t.Id}(handle=${t.Handle})的RemoveBuffWithTags导致移除`;
                for (const _ of C.RemoveBuffWithTags) this.HasBuffAuthority() && this.RemoveBuffByTag(_, u);
                this.TagComponent.RemoveTag(_)
            }
            if (C.RemoveBuffWithTags2 && 0 < C.RemoveBuffWithTags2.length && this.HasBuffAuthority())
            {
                const u = `因为buff${t.Id}(handle=${t.Handle})的RemoveBuffWithTags2导致移除`;
                var c = [t.Handle];
                for (const l of C.RemoveBuffWithTags2) this.RemoveBuffByTag(l, u, void 0, c)
            }
            n && this.ShareApplyBuffInner(t, e, o, t.MessageId, f, a), CharacterBuffComponent_1.T__.Stop()
        }
    }
    ShareApplyBuffInner(t, e, o, r, f, i)
    {
        var a, s, n;
        this.HasBuffAuthority() && (a = this.CreatureDataComponent?.GetSummonerId()) && 4 === t.Config?.FormationPolicy && (a = ModelManager_1.ModelManager.CreatureModel.GetEntity(a)?.Entity?.GetComponent(193)) && (s = t.Id; n = t.Handle, a.AddBuffLocal(s,
        {
            InstigatorId: t.InstigatorId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID,
            Level: t.Level,
            OuterStackCount: e,
            ApplyType: o,
            PreMessageId: r,
            Duration: f,
            ServerId: i,
            IsIterable: !1,
            Reason: `因为buff${s}(handle=${n})的队伍共享机制导致的buff添加`
        }))
    }
    OnBuffRemoved(t, e, o, r, f, i)
    {
        t && (CharacterBuffComponent_1.b__.Start(); this.BroadcastRemoveBuff(t, e, r, f, o, i), super.OnBuffRemoved(t, e, o, r, f, i); this.Vbr && this.DestroyGameplayCueByBuff(t), Info_1.Info.IsBuildDevelopmentOrDebug && (this.Entity.GetComponent(29)?.OnBuffRemoved(t); this.Entity.GetComponent(24)?.OnBuffRemoved(t)), CharacterBuffComponent_1.b__.Stop())
    }
    OnBuffStackIncreased(t, e, o, r, f, i, a, s, n, h, u, C, c; _ = 0; l = 0)
    {
        t && (CharacterBuffComponent_1.L__.Start(), super.OnBuffStackIncreased(t, e, o, r, f, i, a, s, n, h, u, C, c, _, l); this.BroadcastBuffStackChanged(t, e, o, !1, _, l, c, r); this.HasBuffAuthority() && u && this.ShareApplyBuffInner(t, i, a, t.MessageId, n, h), CharacterBuffComponent_1.L__.Stop())
    }
    OnBuffStackDecreased(t, e, o, r, f; i = 0, a)
    {
        t && (CharacterBuffComponent_1.A__.Start(), super.OnBuffStackDecreased(t, e, o, r, f, i, a); this.BroadcastBuffStackChanged(t, e, o, r, 0, i, f, a), CharacterBuffComponent_1.A__.Stop())
    }
    OnBuffActiveChanged(t, e, o)
    {
        CharacterBuffComponent_1.x__.Start(), super.OnBuffActiveChanged(t, e, o), CharacterBuffComponent_1.x__.Stop()
    }
    BroadcastAddBuff(t, e, o, r, f)
    {
        !t || t.Id < 0 || !this.NeedBroadcastBuff(t, r) || !t.IsInstantBuff() && t.Handle < 0 || ((r = Protocol_1.Aki.Protocol.ie_.create()).uVn = t.Handle; r.s5n = MathUtils_1.MathUtils.NumberToLong(t.Id); r.F6n = t.Level, t.InstigatorId && (r.Rjn = MathUtils_1.MathUtils.NumberToLong(t.InstigatorId)); r.xjn = e; r.x9n = f; r.n5n = t.GetRemainDuration(); r.wjn = t.ServerId; r.Bjn = t.StackCount; r.tcp = MathUtils_1.MathUtils.NumberToLong(0), void 0 !== t.GetConfigOverrideListenerId() && void 0 !== (e = t.Config.Id) && e !== t.Id && (r.tcp = MathUtils_1.MathUtils.NumberToLong(e)), CombatMessage_1.CombatNet.Send(24034; this.Entity, Protocol_1.Aki.Protocol.ie_.create(r), t.PreMessageId, t.MessageId, o))
    }
    BroadcastActivateBuff(t, e)
    {
        var o;
        CharacterBuffComponent_1.R__.Start(), !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || ((o = Protocol_1.Aki.Protocol.pe_.create()).uVn = t.Handle; o.qjn = e, CombatMessage_1.CombatNet.Send(26852; this.Entity, o)), CharacterBuffComponent_1.R__.Stop()
    }
    BroadcastBuffStackChanged(t, e, o, r, f, i, a, s)
    {
        var n;
        !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || ((n = Protocol_1.Aki.Protocol.Re_.create()).cVn = t.Handle; n.Gjn = o; n.Ojn = r; n.Rjn = s ?? 0, n.$L1 = 1 === f; n.WL1 = 1 === i, 0 < (o = t.GetRemainDuration()) && (n.n5n = o); n.x9n = a ?? "", CombatMessage_1.CombatNet.Send(25122; this.Entity, n))
    }
    BroadcastRemoveBuff(t, e, o, r, f, i)
    {
        var a;
        !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || ((a = Protocol_1.Aki.Protocol.re_.create()).uVn = t.Handle; a.F4n = MathUtils_1.MathUtils.NumberToLong(this.CreatureDataId); a.Ojn = e; a.x9n = f ?? ""; a.Rjn = MathUtils_1.MathUtils.NumberToLong(i ?? 0), CombatMessage_1.CombatNet.Send(20960; this.Entity, a, r, void 0, o))
    }
    RemoveBuffOrder(o, r, f, i)
    {
        var t;
        o <= 0 || (t = CharacterBuffController_1.default.GetBuffDefinition(o, f), CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[order] 请求远端移除buff", ["buffId", o], ["持有者";
this.GetDebugName()], ["stackCount", r], ["说明", t?.Desc], ["原因", f]), (t = Protocol_1.Aki.Protocol.X3n.create()).s5n = MathUtils_1.MathUtils.NumberToLong(o); t.Bjn = r; t.x9n = f ?? ""; t.Rjn = MathUtils_1.MathUtils.NumberToLong(i ?? 0); this.WaitRemoveBuffResponse.set(o, (this.WaitRemoveBuffResponse.get(o) ?? 0) + 1), CombatMessage_1.CombatNet.Call(27441; this.Entity, t; t =>
        {
            var e = (this.WaitRemoveBuffResponse.get(o) ?? 0) - 1;
            e <= 0 ? this.WaitRemoveBuffResponse.delete(o) : this.WaitRemoveBuffResponse.set(o, e), t?.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrSceneEntityNotExist && (e = this.GetBuffById(o)) && this.RemoveBuffInner(e.Handle, r, !0, f, void 0, !1, i)
        }))
    }
    AddBuffOrder(o,
    {
        InstigatorId: r,
        Level: f = ActiveBuffConfigs_1.DEFAULT_BUFF_LEVEL,
        OuterStackCount: i = 0,
        ApplyType: a = Protocol_1.Aki.Protocol.uFs.Proto_Common,
        PreMessageId: s = void 0,
        Duration: n = ActiveBuffConfigs_1.USE_INTERNAL_DURATION,
        ServerId: h = void 0,
        IsIterable: u = !0,
        Reason: C,
        BulletMessageId: c = void 0
    })
    {
        var t;
        o <= 0 || (CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[order] 请求远端添加buff...", ["buffId", o], ["创建者Id", r], ["持有者";
this.GetDebugName()], ["level", f], ["时间计算方式", Protocol_1.Aki.Protocol.uFs[a]], ["Duration", n], ["原因", C]); this.PendingAddBuff.set(o, Time_1.Time.Now), (t = Protocol_1.Aki.Protocol.Q3n.create()).s5n = MathUtils_1.MathUtils.NumberToLong(o); t.F6n = f; t.Bjn = i; t.Rjn = MathUtils_1.MathUtils.NumberToLong(r); t.xjn = a; t.n5n = n; t.wjn = h ?? 0; t.Pjn = u; t.x9n = C, c && (t.ZG1 = {
            JG1: MathUtils_1.MathUtils.BigIntToLong(c)
        }), CombatMessage_1.CombatNet.Call(24344; this.Entity, t; t =>
        {
            var e;
            this.PendingAddBuff.delete(o), t?.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrSceneEntityNotExist && this.AddBuffInner(o, CharacterBuffController_1.default.GetBuffDefinition(o, C), r, f, i, a, s, void 0, n, void 0, h ?? 0, C, u, !1, !1, void 0, c), t?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && r !== ActiveBuffConfigs_1.NULL_INSTIGATOR_ID && (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(r)?.Entity; e = CharacterBuffController_1.default.GetBuffDefinition(o, C), t) && e && SceneTeamController_1.SceneTeamController.EmitAbilityEvent(t, 3, o, o; this.Entity, t, i && 0 < i ? i : e.DefaultStackCount, c)
        }, s))
    }
    RefreshBuffDurationOrder(t, e)
    {
        CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[order] 请求远端刷新buff持续时长", ["buffId", t], ["持有者";
this.GetDebugName()], ["原因", e]);
        e = Protocol_1.Aki.Protocol.GG1.create();
        e.$As = t, CombatMessage_1.CombatNet.Send(23990; this.Entity, e)
    }
    UpdateSysGrowBuff(t)
    {
        CharacterBuffComponent_1.Kbr.Start(), 0 <= this.Hbr && this.RemoveBuffByHandleLocal(this.Hbr, -1, "更新系统成长值");
        const o = CharacterBuffController_1.default.CreateDynamicBuffRef();
        o.StackingType = 0;
        o.DurationPolicy = 1;
        o.Modifiers = [];
        o.Desc = "系统成长buff", t.forEach((t, e) =>
        {
            0 !== t && o.Modifiers.push(
            {
                AttributeId: e,
                Value1: [t],
                Value2: [0],
                CalculationPolicy: [0]
            })
        });
        this.Hbr = this.AddBuffInner(ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, o; this.CreatureDataId, 1, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, ActiveBuffConfigs_1.USE_INTERNAL_DURATION, void 0, ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID, "更新系统成长值", !1, !0, !1, void 0), CharacterBuffComponent_1.Kbr.Stop()
    }
    AddAttributeRateModifierLocal(t, e, o)
    {
        if (0 === e) return ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        CharacterBuffComponent_1.Qbr.Start();
        var r = CharacterBuffController_1.default.CreateDynamicBuffRef();
        t = (r.StackingType = 0; r.DurationPolicy = 1; r.Modifiers = []; r.Desc = o, r.Modifiers.push(
        {
            AttributeId: t,
            Value1: [e * CharacterAttributeTypes_1.PER_TEN_THOUSAND],
            Value2: [0],
            CalculationPolicy: [1]
        }); this.AddBuffInner(ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, r; this.CreatureDataId, 1, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, ActiveBuffConfigs_1.USE_INTERNAL_DURATION, void 0, ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID, o, !1, !0, !1, void 0));
        return CharacterBuffComponent_1.Qbr.Stop(), t
    }
    AddTagWithReturnHandle(t; e = -1)
    {
        if (!t || t.length <= 0) return ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        CharacterBuffComponent_1.Xbr.Start();
        var o = CharacterBuffController_1.default.CreateDynamicBuffRef();
        t = (o.GrantedTags = [...t]; o.StackingType = 0; o.DurationPolicy = 1, 0 < e && (o.DurationPolicy = 2; o.DurationCalculationPolicy = [0]; o.DurationMagnitude = [e]); o.Desc = "AddTagWithReturnHandle"; this.AddBuffInner(ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, o; this.CreatureDataId, 1, void 0, Protocol_1.Aki.Protocol.uFs.Proto_Common, void 0, void 0, e, void 0, ActiveBuffConfigs_1.DEFAULT_GE_SERVER_ID, "添加tag", !1, !0, !1, void 0));
        return CharacterBuffComponent_1.Xbr.Stop(), t
    }
    SetBuffEffectCd(t, e, o)
    {
        super.SetBuffEffectCd(t, e, o);
        t = this.GetBuffById(t)?.Handle ?? ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
        this.HasBuffAuthority() && t !== ActiveBuffConfigs_1.INVALID_BUFF_HANDLE && o > NO_BROADCAST_CD_THRESHOLD && ((o = Protocol_1.Aki.Protocol.Ge_.create()).cVn = t; o.c5n = e, CombatMessage_1.CombatNet.Send(17489; this.Entity, o))
    }
    GetDebugBuffString(t = "")
    {
        let o = "";
        var e = [...t.matchAll(/[0-9]+/g)].map(t => t[0] ?? "");
        for (const f of this.BuffContainer.values())
        {
            const i = String(f.Id);
            if (!(0 < e.length) || e.some(t => i.startsWith(t)))
            {
                let e = (f.Id === ActiveBuffConfigs_1.DYNAMIC_BUFF_ID ? "系统buff" : (this.HasBuffAuthority() ? "RemoteBuff_" : "Buff_") + i) + `(${this.BuffGarbageSet.has(f.Handle)?"销毁":f.IsActive()?"激活":"失效"})  handle: ${f.Handle},  层数: ${f.StackCount},  等级: ${f.Level} 
    施加者: ${f.GetInstigatorActorComponent()?.Actor.GetName()},  时长: ${f.Duration<0?"无限":f.GetRemainDuration().toFixed(1)+"/"+f.Duration.toFixed(1)},  ${0<f.Period?`周期: ${f.GetRemainPeriod()?.toFixed(1)}/`+f.Period.toFixed(1):""}
    说明: ${f.Config?.Desc}
`;
                f.Config.GrantedTags?.forEach(t =>
                {
                    e += `    +附加标签 ${GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t)}
`
                });
                for (const a of this.BuffEffectManager.GetEffectsByHandle(f.Handle)) e += `    +持续效果 ${a.GetDebugString()}(cd:${(this.GetBuffEffectCd(f.Id,a.Index)/CommonDefine_1.MILLIONSECOND_PER_SECOND).toFixed(1)}s${this.GetTargetCdDebugStr(f.Id,a.Index)})
`;
                for (const s of f.Config.EffectInfos)
                {
                    var r = s.ExecutionEffect;
                    ExtraEffectBaseTypes_1.periodExecutionIds.has(s.ExtraEffectId) && r && (e += `    +周期效果 ${r.GetDebugString()}
`)
                }
                o += e + "\n"
            }
        }
        return o
    }
};
CharacterBuffComponent.jbr = Stats_1.Stat.Create("AddBuff_Born");
CharacterBuffComponent.T__ = Stats_1.Stat.Create("CharacterBuffComponent.OnBuffAdded");
CharacterBuffComponent.b__ = Stats_1.Stat.Create("CharacterBuffComponent.OnBuffRemoved");
CharacterBuffComponent.L__ = Stats_1.Stat.Create("CharacterBuffComponent.OnBuffStackIncreased");
CharacterBuffComponent.A__ = Stats_1.Stat.Create("CharacterBuffComponent.OnBuffStackDecreased");
CharacterBuffComponent.x__ = Stats_1.Stat.Create("CharacterBuffComponent.OnBuffActiveChanged");
CharacterBuffComponent.R__ = Stats_1.Stat.Create("CharacterBuffComponent.BroadcastActivateBuff");
CharacterBuffComponent.Kbr = Stats_1.Stat.Create("AddBuff_SysGrow");
CharacterBuffComponent.Qbr = Stats_1.Stat.Create("AddBuff_AttributeRateModifier");
CharacterBuffComponent.Xbr = Stats_1.Stat.Create("AddBuff_AddTag");
CharacterBuffComponent = CharacterBuffComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(193)], CharacterBuffComponent);
exports.CharacterBuffComponent = CharacterBuffComponent;
//# sourceMappingURL=CharacterBuffComponent.js.map
