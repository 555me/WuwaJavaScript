"use strict";
var PlayerBuffComponent_1, __decorate = this && this.__decorate || function (t, e, o, n) {
    var r, f = arguments.length,
        i = f < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(t, e, o, n);
    else
        for (var a = t.length - 1; 0 <= a; a--)(r = t[a]) && (i = (f < 3 ? r(i) : 3 < f ? r(e, o, i) : r(e, o)) ||
            i);
    return 3 < f && i && Object.defineProperty(e, o, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayerBuffComponent = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CombatMessage_1 = require("../../../Module/CombatMessage/CombatMessage"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    BaseBuffComponent_1 = require("../../Character/Common/Component/Abilities/BaseBuffComponent"),
    ActiveBuffConfigs_1 = require("../../Character/Common/Component/Abilities/Buff/ActiveBuffConfigs"),
    ExtraEffectManager_1 = require("../../Character/Common/Component/Abilities/ExtraEffect/ExtraEffectManager");
let PlayerBuffComponent = PlayerBuffComponent_1 = class PlayerBuffComponent extends BaseBuffComponent_1
    .BaseBuffComponent {
        constructor() {
            super(...arguments), this.PlayerId = 0, this.TimeScaleComponent = void 0, this.oim = void 0, this.xie =
                () => {
                    this.BuffLock++;
                    var t = new Set;
                    for (const n of this.TagListenerDict.values())
                        for (const r of n) t.add(r);
                    for (const f of t) {
                        var e, o = this.GetBuffByHandle(f);
                        o && (this.CheckRemove(o.Config, o.GetInstigator()) ? this.RemoveBuffInner(f, -1, !0,
                                "因为切人导致不满足tag条件") : (e = this.CheckActivate(o.Config, o.GetInstigator())) !== o
                            .IsActive() && this.OnBuffActiveChanged(o, e))
                    }
                    this.BuffLock--
                }, this.dLe = () => {
                    if (this.oim) {
                        for (const e of this.oim) {
                            var t = this.GetBuffById(e);
                            t?.IsValid() && this.nim(t)
                        }
                        this.oim = void 0
                    }
                }
        }
        OnCreate() {
            return this.BuffEffectManager = new ExtraEffectManager_1.ExtraEffectManager(this), !0
        }
        OnInit() {
            return super.OnInit(), this.SetBuffComponentType(1), this.TimeScaleComponent = this.Entity.GetComponent(
                136), !0
        }
        OnInitData(t) {
            var e = this.Entity.CheckGetComponent(0);
            return this.PlayerId = e?.GetPlayerId() ?? 0, 0 !== this.PlayerId || (CombatLog_1.CombatLog.Error(
                "Actor", this.Entity, "PlayerId为0", ["EntityId", this.Entity.Id]), !1)
        }
        OnStart() {
            return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe), !0
        }
        OnActivate() {
            this.InitBornBuff()
        }
        OnClear() {
            this.TriggerMap.clear();
            for (const t of this.BuffContainer.values()) t.Destroy();
            return this.oim = void 0, super.OnClear(), !0
        }
        OnEnd() {
            return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe), !0
        }
        IsPaused() {
            return this.GetCurrentBuffComponent()
                ?.IsPaused() ?? !1
        }
        InitBornBuff() {
            var t = this.Entity.CheckGetComponent(0)
                ?.ComponentDataMap.get("vys")
                ?.vys;
            if (t) {
                var e = t.EIs;
                if (e)
                    for (const a of e) {
                        var o = MathUtils_1.MathUtils.LongToNumber(a.b6n);
                        for (let t = 0; t < a.GTs.length; t++) this.SetBuffEffectCd(o, t, a.GTs[t] * CommonDefine_1
                            .MILLIONSECOND_PER_SECOND)
                    }
                e = t.SIs;
                if (e)
                    for (const s of e) {
                        var n = s,
                            r = MathUtils_1.MathUtils.LongToNumber(n.b6n ?? -1),
                            f = MathUtils_1.MathUtils.LongToNumber(n.Rjn),
                            i = n.cVn ?? ActiveBuffConfigs_1.INVALID_BUFF_HANDLE;
                        let t = 0;
                        0 !== MathUtils_1.MathUtils.LongToNumber(n.tcp) && (t = MathUtils_1.MathUtils.LongToNumber(n
                                .tcp)), this.AddBuffRemote(r, i, t, {
                                Level: n.F6n,
                                InstigatorId: f,
                                ApplyType: n.xjn,
                                Duration: n.n5n,
                                RemainDuration: n.QEs,
                                IsActive: n.WHn,
                                ServerId: n.wjn,
                                OuterStackCount: n.Bjn,
                                Reason: "服务器通过通知FightBuffComponent恢复PlayerBuff",
                                MessageId: MathUtils_1.MathUtils.LongToBigInt(n.$8n),
                                BornBuff: !0
                            }), this.BuffContainer.get(i)
                            ?.SetRemainDuration(n.QEs)
                    }
            }
        }
        OnAnyBuffInhibitionChanged(t) {
            5 !== t.Config.FormationPolicy || ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady ? this.nim(t) :
                (this.oim || (this.oim = []), this.oim.push(t.Id))
        }
        nim(t) {
            PlayerBuffComponent_1.aim.Start(), t.IsActive() ? this.CreateGameplayCueByBuff(t) : this
                .DestroyGameplayCueByBuff(t), PlayerBuffComponent_1.aim.Stop()
        }
        GetDebugName() {
            return "player_" + this.PlayerId
        }
        GetEntity() {
            var t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(this.PlayerId)
                ?.GetCurrentGroup()
                ?.GetCurrentRole()
                ?.CreatureDataId;
            return ModelManager_1.ModelManager.CreatureModel.GetEntity(t ?? 0)
                ?.Entity
        }
        GetTimeScale() {
            return this.Entity?.TimeDilation * (this.TimeScaleComponent?.CurrentTimeScale ?? 1)
        }
        GetLogicTimeScale() {
            return this.Entity.TimeDilation * (this.TimeScaleComponent?.GetTopForeverTimeScale(0) ?? 1)
        }
        GetCurrentBuffComponent() {
            return this.GetEntity()
                ?.GetComponent(188)
        }
        GetSkillComponent() {
            return this.GetEntity()
                ?.GetComponent(44)
        }
        GetAttributeComponent() {
            return this.GetEntity()
                ?.GetComponent(186)
        }
        GetTagComponent() {
            return this.GetEntity()
                ?.GetComponent(221)
        }
        CheckAdd(t, e, o) {
            return !this.GetTagComponent() || super.CheckAdd(t, e, o)
        }
        CheckActivate(t, e) {
            return !this.GetTagComponent() || super.CheckActivate(t, e)
        }
        HasBuffRoutineExpirationLock(t) {
            return 0 < (this.BuffRoutineExpirationLock.get(t) ?? 0) || 0 < (this.GetCurrentBuffComponent()
                ?.BuffRoutineExpirationLock.get(t) ?? 0)
        }
        GetActorComponent() {
            return this.GetEntity()
                ?.GetComponent(1)
        }
        GetBuffLevel(t) {
            return this.GetEntity()
                ?.GetComponent(188)
                ?.GetBuffLevel(t)
        }
        GetCueComponent() {
            return this.Entity.GetComponent(242)
        }
        GetFormationBuffTotalStackById(t, e = !1) {
            return super.GetBuffTotalStackById(t, e)
        }
        GetBuffTotalStackById(t, e = !1) {
            return (this.GetCurrentBuffComponent()
                ?.GetBuffTotalStackById(t, e) ?? 0) + super.GetBuffTotalStackById(t, e)
        }
        HasBuffAuthority() {
            return ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.PlayerId
        }
        AddBuffInner(t, e, o, n, r, f, i, a, s, u, h, C, m, l, B, _, p, c) {
            return 5 !== e.FormationPolicy && t !== ActiveBuffConfigs_1.DYNAMIC_BUFF_ID ? (CombatLog_1.CombatLog
                .Warn("Buff", this.Entity, "暂不支持对编队实体增删非编队buff", ["buffId", t], ["reason", C]),
                ActiveBuffConfigs_1.INVALID_BUFF_HANDLE) : super.AddBuffInner(t, e, o, n, r, f, i, a, s, u, h,
                C, m, l, B, _, p, c)
        }
        OnBuffAdded(t, e, o, n, r, f, i, a, s, u, h) {
            if (t) {
                PlayerBuffComponent_1.q__.Start(), this.BroadcastAddBuff(t, o, u, a, h);
                var C = t.Config,
                    e = (super.OnBuffAdded(t, e, o, n, r, f, i, a, s, u, h), ModelManager_1.ModelManager
                        .SceneTeamModel?.GetTeamItemsByPlayer(this.PlayerId) ?? []);
                for (const B of e) {
                    var m = B.EntityHandle?.Entity;
                    if (B.EntityHandle?.Valid && m) {
                        var l = m?.GetComponent(188);
                        if (l && C.RemoveBuffWithTags && 0 < C.RemoveBuffWithTags.length) {
                            const h = `因为buff${t.Id}(handle=${t.Handle})的RemoveBuffWithTags导致移除`;
                            for (const _ of C.RemoveBuffWithTags) l.HasBuffAuthority() && l.RemoveBuffByTag(_, h), l
                                .TagComponent.RemoveTag(_)
                        }
                    }
                }
                PlayerBuffComponent_1.q__.Stop()
            }
        }
        OnBuffRemoved(t, e, o, n, r, f) {
            t && (PlayerBuffComponent_1.O__.Start(), this.BroadcastRemoveBuff(t, e, n, r, o, f), super
                .OnBuffRemoved(t, e, o, n, r, f), this.DestroyGameplayCueByBuff(t), Info_1.Info
                .IsBuildDevelopmentOrDebug && (this.Entity.GetComponent(29)
                    ?.OnBuffRemoved(t), this.Entity.GetComponent(24)
                    ?.OnBuffRemoved(t)), PlayerBuffComponent_1.O__.Stop())
        }
        OnBuffStackIncreased(t, e, o, n, r, f, i, a, s, u, h, C, m, l = 0, B = 0) {
            t && (PlayerBuffComponent_1.G__.Start(), super.OnBuffStackIncreased(t, e, o, n, r, f, i, a, s, u, h, C,
                    m, l, B), this.BroadcastBuffStackChanged(t, e, o, !1, l, B, m, n), PlayerBuffComponent_1.G__
                .Stop())
        }
        OnBuffStackDecreased(t, e, o, n, r, f = 0, i) {
            t && (PlayerBuffComponent_1.F__.Start(), super.OnBuffStackDecreased(t, e, o, n, r, f, i), this
                .BroadcastBuffStackChanged(t, e, o, n, 0, f, r, i), PlayerBuffComponent_1.F__.Stop())
        }
        OnBuffActiveChanged(t, e) {
            PlayerBuffComponent_1.N__.Start(), t && t.IsActive() !== e && (this.BroadcastActivateBuff(t, e), super
                .OnBuffActiveChanged(t, e)), PlayerBuffComponent_1.N__.Stop()
        }
        BroadcastAddBuff(t, e, o, n, r) {
            !t || t.Id < 0 || !this.NeedBroadcastBuff(t, n) || !t.IsInstantBuff() && t.Handle < 0 || ((n =
                    Protocol_1.Aki.Protocol.ie_.create())
                .uVn = t.Handle, n.s5n = MathUtils_1.MathUtils.NumberToLong(t.Id), n.F6n = t.Level, n.Rjn = t
                .InstigatorId ?? 0, n.xjn = e, n.n5n = t.Duration, n.Bjn = t.StackCount, n.WHn = t.IsActive(), n
                .x9n = r, n.tcp = MathUtils_1.MathUtils.NumberToLong(0), void 0 !== t
                .GetConfigOverrideListenerId() && void 0 !== (e = t.Config.Id) && e !== t.Id && (n.tcp =
                    MathUtils_1.MathUtils.NumberToLong(e)), CombatMessage_1.CombatNet.Send(29439, this.Entity,
                    Protocol_1.Aki.Protocol.ie_.create(n), t.PreMessageId, t.MessageId, o))
        }
        BroadcastActivateBuff(t, e) {
            var o;
            PlayerBuffComponent_1.R__.Start(), !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || ((o = Protocol_1.Aki
                        .Protocol.pe_.create())
                    .uVn = t.Handle, o.qjn = e, CombatMessage_1.CombatNet.Send(28202, this.Entity, o)),
                PlayerBuffComponent_1.R__.Stop()
        }
        BroadcastBuffStackChanged(t, e, o, n, r, f, i, a) {
            var s;
            !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || ((s = Protocol_1.Aki.Protocol.Re_.create())
                .cVn = t.Handle, s.Gjn = o, s.Ojn = n, s.Rjn = a ?? 0, s.$L1 = 1 === r, s.WL1 = 1 === f, 0 < (
                    o = t.GetRemainDuration()) && (s.n5n = o), s.x9n = i ?? "", CombatMessage_1.CombatNet.Send(
                    20056, this.Entity, s, void 0))
        }
        BroadcastRemoveBuff(t, e, o, n, r, f) {
            var i, a;
            !t || t.Id < 0 || !this.NeedBroadcastBuff(t) || (i = this.Entity.GetComponent(0)
                ?.GetCreatureDataId(), (a = Protocol_1.Aki.Protocol.re_.create())
                .uVn = t.Handle, a.F4n = MathUtils_1.MathUtils.NumberToLong(i), a.Ojn = e, a.x9n = r ?? "", a
                .Rjn = MathUtils_1.MathUtils.NumberToLong(f ?? 0), CombatMessage_1.CombatNet.Send(29211, this
                    .Entity, a, n, void 0, o))
        }
        AddBuffOrder(t, e) {
            CombatLog_1.CombatLog.Warn("Buff", this.Entity, "[buffComp] 客户端暂不能给其它玩家添加队伍buff", ["buffId", t], ["持有者",
                this.GetDebugName()
            ], ["原因", e.Reason])
        }
        RemoveBuffOrder(t, e, o, n) {
            CombatLog_1.CombatLog.Warn("Buff", this.Entity, "[buffComp] 客户端暂不能给其它玩家移除队伍buff", ["buffId", t], ["持有者",
                this.GetDebugName()
            ], ["原因", o])
        }
        RefreshBuffDurationOrder(t, e) {
            CombatLog_1.CombatLog.Warn("Buff", this.Entity, "[buffComp] 客户端暂不能刷新其他玩家队伍buff的持续时长", ["buffId", t], [
                "持有者", this.GetDebugName()
            ], ["原因", e])
        }
        FormationBuffApplyRequest() {}
        CalculateDurationExtraRate(t, e) {
            let o = super.CalculateDurationExtraRate(t, e);
            var n = this.GetCurrentBuffComponent();
            if (n) {
                e = (e ? n.InstigatorBuffTimeModifiers : n.OwnerBuffTimeModifiers)
                    .get(t);
                if (e)
                    for (var [, r] of e.values()) o += r
            }
            return o
        }
        CalculatePeriodExtraRate(t, e) {
            let o = super.CalculatePeriodExtraRate(t, e);
            var n = this.GetCurrentBuffComponent();
            if (n) {
                e = (e ? n.InstigatorBuffTimeModifiers : n.OwnerBuffTimeModifiers)
                    .get(t);
                if (e)
                    for (var [r] of e.values()) o += r
            }
            return o
        }
    };
PlayerBuffComponent.aim = Stats_1.Stat.Create("PlayerBuffComponent.OnAnyBuffInhibitionChangedInternal"),
    PlayerBuffComponent.q__ = Stats_1.Stat.Create("PlayerBuffComponent.OnBuffAdded"), PlayerBuffComponent.O__ = Stats_1
    .Stat.Create("PlayerBuffComponent.OnBuffRemoved"), PlayerBuffComponent.G__ = Stats_1.Stat.Create(
        "PlayerBuffComponent.OnBuffStackIncreased"), PlayerBuffComponent.F__ = Stats_1.Stat.Create(
        "PlayerBuffComponent.OnBuffStackDecreased"), PlayerBuffComponent.N__ = Stats_1.Stat.Create(
        "PlayerBuffComponent.OnBuffActiveChanged"), PlayerBuffComponent.R__ = Stats_1.Stat.Create(
        "PlayerBuffComponent.BroadcastActivateBuff"), PlayerBuffComponent = PlayerBuffComponent_1 = __decorate([(0,
        RegisterComponent_1.RegisterComponent)(215)], PlayerBuffComponent), exports.PlayerBuffComponent =
    PlayerBuffComponent;
//# sourceMappingURL=PlayerBuffComponent.js.map
