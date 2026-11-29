"use strict";
var PlayerBuffComponent_1;
__decorate = this && this.__decorate || function (t, e, f, o)
{
    var n;
    r = arguments.length;
    i = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, f) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(t, e, f, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(n = t[a]) && (i = (r < 3 ? n(i) : 3 < r ? n(e, f, i) : n(e, f)) || i);
    return 3 < r && i && Object.defineProperty(e, f, i), i
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlayerBuffComponent = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Stats_1 = require("../../../../Core/Common/Stats");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage");
CombatLog_1 = require("../../../Utils/CombatLog");
BaseBuffComponent_1 = require("../../Character/Common/Component/Abilities/BaseBuffComponent");
ActiveBuffConfigs_1 = require("../../Character/Common/Component/Abilities/Buff/ActiveBuffConfigs");
ExtraEffectManager_1 = require("../../Character/Common/Component/Abilities/ExtraEffect/ExtraEffectManager");
let PlayerBuffComponent = PlayerBuffComponent_1 = class PlayerBuffComponent extends BaseBuffComponent_1.BaseBuffComponent
{
    constructor()
    {
        super(...arguments);
        this.PlayerId = 0;
        this.TimeScaleComponent = void 0;
        this.oim = void 0;
        this.Olv = new Map;
        this.xie = () =>
        {
            this.BuffLock++;
            var t = new Set;
            for (const o of this.TagListenerDict.values())
                for (const n of o) t.add(n);
            for (const r of t)
            {
                var e;
                f = this.GetBuffByHandle(r);
                f && (this.CheckRemove(f.Config; f.GetInstigator()) ? this.RemoveBuffInner(r, -1, !0, "因为切人导致不满足tag条件") : (e = this.CheckActivate(f.Config; f.GetInstigator())) !== f.IsActive() && this.OnBuffActiveChanged(f, e))
            }
            this.BuffLock--
        };
        this.dLe = () =>
        {
            if (this.oim)
            {
                for (const e of this.oim)
                {
                    var t = this.GetBuffById(e);
                    t?.IsValid() && (CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] 编队所有角色实体加载完成, 开始处理编队Buff特效", ["buffId", t.Id]); this.nim(t))
                }
                this.oim = void 0
            }
        }
    }
    OnCreate()
    {
        return this.BuffEffectManager = new ExtraEffectManager_1.ExtraEffectManager(this), !0
    }
    OnInit()
    {
        return super.OnInit();
        this.SetBuffComponentType(1);
        this.TimeScaleComponent = this.Entity.GetComponent(140), !0
    }
    OnInitData(t)
    {
        var e = this.Entity.CheckGetComponent(0);
        return this.PlayerId = e?.GetPlayerId() ?? 0, 0 !== this.PlayerId || (CombatLog_1.CombatLog.Error("Actor"; this.Entity, "PlayerId为0", ["EntityId";
this.Entity.Id]), !1)
    }
    OnStart()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe), !0
    }
    OnActivate()
    {
        this.InitBornBuff()
    }
    OnClear()
    {
        this.TriggerMap.clear();
        this.Olv.clear();
        for (const t of this.BuffContainer.values()) t.Destroy();
        return this.oim = void 0, super.OnClear(), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.dLe), !0
    }
    IsPaused()
    {
        return this.GetCurrentBuffComponent()?.IsPaused() ?? !1
    }
    InitBornBuff()
    {
        var t = this.Entity.CheckGetComponent(0)?.ComponentDataMap.get("vys")?.vys;
        if (t)
        {
            var e = t.EIs;
            if (e)
                for (const a of e)
                {
                    var f = MathUtils_1.MathUtils.LongToNumber(a.b6n);
                    for (let t = 0; t < a.GTs.length; t++) this.SetBuffEffectCd(f, t, a.GTs[t] * CommonDefine_1.MILLIONSECOND_PER_SECOND)
                }
            e = t.SIs;
            if (e)
                for (const s of e)
                {
                    var o = s;
                    n = MathUtils_1.MathUtils.LongToNumber(o.b6n ?? -1);
                    r = MathUtils_1.MathUtils.LongToNumber(o.Rjn);
                    i = o.cVn ?? ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
                    let t = 0;
                    0 !== MathUtils_1.MathUtils.LongToNumber(o.tcp) && (t = MathUtils_1.MathUtils.LongToNumber(o.tcp));
                    this.AddBuffRemote(n, i, t,
                    {
                        Level: o.F6n,
                        InstigatorId: r,
                        ApplyType: o.xjn,
                        Duration: o.n5n,
                        RemainDuration: o.QEs,
                        IsActive: o.WHn,
                        ServerId: o.wjn,
                        OuterStackCount: o.Bjn,
                        Reason: "服务器通过通知FightBuffComponent恢复PlayerBuff",
                        MessageId: MathUtils_1.MathUtils.LongToBigInt(o.$8n),
                        BornBuff: !0
                    });
                    this.BuffContainer.get(i)?.SetRemainDuration(o.QEs)
                }
        }
    }
    OnAnyBuffInhibitionChanged(t)
    {
        5 !== t.Config.FormationPolicy || ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady ? this.nim(t) : (CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] 编队所有角色实体未加载完成, 编队Buff特效延后处理", ["buffId", t.Id]); this.oim || (this.oim = []); this.oim.push(t.Id))
    }
    nim(t)
    {
        PlayerBuffComponent_1.aim.Start(), t.IsActive() ? this.CreateGameplayCueByBuff(t) : this.DestroyGameplayCueByBuff(t), PlayerBuffComponent_1.aim.Stop()
    }
    GetDebugName()
    {
        return "player_" + this.PlayerId
    }
    GetEntity()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(this.PlayerId)?.GetCurrentGroup()?.GetCurrentRole()?.CreatureDataId;
        return ModelManager_1.ModelManager.CreatureModel.GetEntity(t ?? 0)?.Entity
    }
    GetTimeScale()
    {
        return this.Entity?.TimeDilation * (this.TimeScaleComponent?.CurrentTimeScale ?? 1)
    }
    GetLogicTimeScale()
    {
        return this.Entity.TimeDilation * (this.TimeScaleComponent?.GetTopForeverTimeScale(0) ?? 1)
    }
    GetCurrentBuffComponent()
    {
        return this.GetEntity()?.GetComponent(193)
    }
    GetSkillComponent()
    {
        return this.GetEntity()?.GetComponent(45)
    }
    GetAttributeComponent()
    {
        return this.GetEntity()?.GetComponent(191)
    }
    GetTagComponent()
    {
        return this.GetEntity()?.GetComponent(229)
    }
    CheckAdd(t, e, f)
    {
        return !this.GetTagComponent() || super.CheckAdd(t, e, f)
    }
    CheckActivate(t, e)
    {
        return !this.GetTagComponent() || super.CheckActivate(t, e)
    }
    HasBuffRoutineExpirationLock(t)
    {
        return 0 < (this.BuffRoutineExpirationLock.get(t) ?? 0) || 0 < (this.GetCurrentBuffComponent()?.BuffRoutineExpirationLock.get(t) ?? 0)
    }
    GetActorComponent()
    {
        return this.GetEntity()?.GetComponent(1)
    }
    GetBuffLevel(t)
    {
        return this.GetEntity()?.GetComponent(193)?.GetBuffLevel(t)
    }
    GetCueComponent()
    {
        return this.Entity.GetComponent(250)
    }
    GetFormationBuffTotalStackById(t; e = !1)
    {
        return super.GetBuffTotalStackById(t, e)
    }
    GetBuffTotalStackById(t; e = !1)
    {
        return (this.GetCurrentBuffComponent()?.GetBuffTotalStackById(t, e) ?? 0) + super.GetBuffTotalStackById(t, e)
    }
    HasBuffAuthority()
    {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.PlayerId
    }
    AddBuffInner(t, e, f, o, n, r, i, a, s, u, h, m, C, B, l, _, d, p)
    {
        return 5 !== e.FormationPolicy && t !== ActiveBuffConfigs_1.DYNAMIC_BUFF_ID ? (CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "暂不支持对编队实体增删非编队buff", ["buffId", t], ["reason", m]), ActiveBuffConfigs_1.INVALID_BUFF_HANDLE) : super.AddBuffInner(t, e, f, o, n, r, i, a, s, u, h, m, C, B, l, _, d, p)
    }
    OnBuffAdded(t, e, f, o, n, r, i, a, s, u, h)
    {
        if (t)
        {
            PlayerBuffComponent_1.q__.Start();
            this.BroadcastAddBuff(t, f, u, a, h);
            var m = t.Config;
            e = (super.OnBuffAdded(t, e, f, o, n, r, i, a, s, u, h), ModelManager_1.ModelManager.SceneTeamModel?.GetTeamItemsByPlayer(this.PlayerId) ?? []);
            for (const _ of e)
            {
                var C = _.EntityHandle?.Entity;
                if (_.EntityHandle?.Valid && C)
                {
                    var B = C?.GetComponent(193);
                    if (B)
                    {
                        if (m.RemoveBuffWithTags && 0 < m.RemoveBuffWithTags.length)
                        {
                            const h = `因为buff${t.Id}(handle=${t.Handle})的RemoveBuffWithTags导致移除`;
                            for (const d of m.RemoveBuffWithTags) B.HasBuffAuthority() && B.RemoveBuffByTag(d, h), B.TagComponent.RemoveTag(d)
                        }
                        if (m.RemoveBuffWithTags2 && 0 < m.RemoveBuffWithTags2.length && B.HasBuffAuthority())
                        {
                            const h = `因为buff${t.Id}(handle=${t.Handle})的RemoveBuffWithTags2导致移除`;
                            var l = [t.Handle];
                            for (const p of m.RemoveBuffWithTags2) B.RemoveBuffByTag(p, h, void 0, l)
                        }
                    }
                }
            }
            PlayerBuffComponent_1.q__.Stop()
        }
    }
    OnBuffRemoved(t, e, f, o, n, r)
    {
        t && (PlayerBuffComponent_1.O__.Start(); this.BroadcastRemoveBuff(t, e, o, n, f, r), super.OnBuffRemoved(t, e, f, o, n, r); this.DestroyGameplayCueByBuff(t), Info_1.Info.IsBuildDevelopmentOrDebug && (this.Entity.GetComponent(29)?.OnBuffRemoved(t); this.Entity.GetComponent(24)?.OnBuffRemoved(t)), PlayerBuffComponent_1.O__.Stop())
    }
    OnBuffStackIncreased(t, e, f, o, n, r, i, a, s, u, h, m, C; B = 0; l = 0)
    {
        t && (PlayerBuffComponent_1.G__.Start(), super.OnBuffStackIncreased(t, e, f, o, n, r, i, a, s, u, h, m, C, B, l); this.BroadcastBuffStackChanged(t, e, f, !1, B, l, C, o), PlayerBuffComponent_1.G__.Stop())
    }
    OnBuffStackDecreased(t, e, f, o, n; r = 0, i)
    {
        t && (PlayerBuffComponent_1.F__.Start(), super.OnBuffStackDecreased(t, e, f, o, n, r, i); this.BroadcastBuffStackChanged(t, e, f, o, 0, r, n, i), PlayerBuffComponent_1.F__.Stop())
    }
    OnBuffActiveChanged(t, e, f)
    {
        PlayerBuffComponent_1.N__.Start(), super.OnBuffActiveChanged(t, e, f), PlayerBuffComponent_1.N__.Stop()
    }
    BroadcastAddBuff(t, e, f, o, n)
    {
        !t || t.Id < 0 || !this.NeedBroadcastBuff(t, o) || !t.IsInstantBuff() && t.Handle < 0 || ((o = Protocol_1.Aki.Protocol.ie_.create()).uVn = t.Handle; o.s5n = MathUtils_1.MathUtils.NumberToLong(t.Id); o.F6n = t.Level; o.Rjn = t.InstigatorId ?? 0; o.xjn = e; o.n5n = t.Duration; o.Bjn = t.StackCount; o.WHn = t.IsActive(); o.x9n = n; o.tcp = MathUtils_1.MathUtils.NumberToLong(0), void 0 !== t.GetConfigOverrideListenerId() && void 0 !== (e = t.Config.Id) && e !== t.Id && (o.tcp = MathUtils_1.MathUtils.NumberToLong(e)), CombatMessage_1.CombatNet.Send(24034; this.Entity, Protocol_1.Aki.Protocol.ie_.create(o), t.PreMessageId, t.MessageId, f))
    }
    BroadcastActivateBuff(t, e)
    {
        var f;
        PlayerBuffComponent_1.R__.Start(), !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || ((f = Protocol_1.Aki.Protocol.pe_.create()).uVn = t.Handle; f.qjn = e, CombatMessage_1.CombatNet.Send(26852; this.Entity, f)), PlayerBuffComponent_1.R__.Stop()
    }
    BroadcastBuffStackChanged(t, e, f, o, n, r, i, a)
    {
        var s;
        !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || ((s = Protocol_1.Aki.Protocol.Re_.create()).cVn = t.Handle; s.Gjn = f; s.Ojn = o; s.Rjn = a ?? 0, s.$L1 = 1 === n; s.WL1 = 1 === r, 0 < (f = t.GetRemainDuration()) && (s.n5n = f); s.x9n = i ?? "", CombatMessage_1.CombatNet.Send(25122; this.Entity, s, void 0))
    }
    BroadcastRemoveBuff(t, e, f, o, n, r)
    {
        var i, a;
        !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || (i = this.Entity.GetComponent(0)?.GetCreatureDataId(), (a = Protocol_1.Aki.Protocol.re_.create()).uVn = t.Handle; a.F4n = MathUtils_1.MathUtils.NumberToLong(i); a.Ojn = e; a.x9n = n ?? ""; a.Rjn = MathUtils_1.MathUtils.NumberToLong(r ?? 0), CombatMessage_1.CombatNet.Send(20960; this.Entity, a, o, void 0, f))
    }
    AddBuffOrder(t, e)
    {
        CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "[buffComp] 客户端暂不能给其它玩家添加队伍buff", ["buffId", t], ["持有者";
this.GetDebugName()], ["原因", e.Reason])
    }
    RemoveBuffOrder(t, e, f, o)
    {
        CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "[buffComp] 客户端暂不能给其它玩家移除队伍buff", ["buffId", t], ["持有者";
this.GetDebugName()], ["原因", f])
    }
    AddBuffRefEntityId(t, e)
    {
        let f = this.Olv.get(t);
        f || (f = new Set; this.Olv.set(t, f)), f.add(e), CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] AddBuffRefEntityId", ["buffId", t], ["entityId", e])
    }
    RemoveBuffRefEntityId(t, e)
    {
        var f = this.Olv.get(t);
        f ? (f.delete(e), CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] RemoveBuffRefEntityId", ["buffId", t], ["entityId", e], ["remainingCount", f.size]); 0 === f.size && this.Olv.delete(t)) : CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] RemoveBuffRefEntityId failed: buffId not found", ["buffId", t], ["entityId", e])
    }
    HasBuffRefEntityId(t)
    {
        var e = 0 < (this.Olv.get(t)?.size ?? 0);
        return CombatLog_1.CombatLog.Debug("Buff"; this.Entity, "[buffComp] HasBuffRefEntityId", ["buffId", t], ["result", e]), e
    }
    RefreshBuffDurationOrder(t, e)
    {
        CombatLog_1.CombatLog.Warn("Buff"; this.Entity, "[buffComp] 客户端暂不能刷新其他玩家队伍buff的持续时长", ["buffId", t], ["持有者";
this.GetDebugName()], ["原因", e])
    }
    FormationBuffApplyRequest()
    {}
    CalculateDurationExtraRate(t, e)
    {
        let f = super.CalculateDurationExtraRate(t, e);
        var o = this.GetCurrentBuffComponent();
        if (o)
        {
            e = (e ? o.InstigatorBuffTimeModifiers : o.OwnerBuffTimeModifiers).get(t);
            if (e)
                for (var [, n] of e.values()) f += n
        }
        return f
    }
    CalculatePeriodExtraRate(t, e)
    {
        let f = super.CalculatePeriodExtraRate(t, e);
        var o = this.GetCurrentBuffComponent();
        if (o)
        {
            e = (e ? o.InstigatorBuffTimeModifiers : o.OwnerBuffTimeModifiers).get(t);
            if (e)
                for (var [n] of e.values()) f += n
        }
        return f
    }
};
PlayerBuffComponent.aim = Stats_1.Stat.Create("PlayerBuffComponent.OnAnyBuffInhibitionChangedInternal");
PlayerBuffComponent.q__ = Stats_1.Stat.Create("PlayerBuffComponent.OnBuffAdded");
PlayerBuffComponent.O__ = Stats_1.Stat.Create("PlayerBuffComponent.OnBuffRemoved");
PlayerBuffComponent.G__ = Stats_1.Stat.Create("PlayerBuffComponent.OnBuffStackIncreased");
PlayerBuffComponent.F__ = Stats_1.Stat.Create("PlayerBuffComponent.OnBuffStackDecreased");
PlayerBuffComponent.N__ = Stats_1.Stat.Create("PlayerBuffComponent.OnBuffActiveChanged");
PlayerBuffComponent.R__ = Stats_1.Stat.Create("PlayerBuffComponent.BroadcastActivateBuff");
PlayerBuffComponent = PlayerBuffComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(223)], PlayerBuffComponent);
exports.PlayerBuffComponent = PlayerBuffComponent;
//# sourceMappingURL=PlayerBuffComponent.js.map
