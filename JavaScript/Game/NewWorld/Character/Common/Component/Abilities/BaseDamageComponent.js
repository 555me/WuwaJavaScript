"use strict";
var BaseDamageComponent_1;
__decorate = this && this.__decorate || function (e, t, a, o)
{
    var i;
    r = arguments.length;
    s = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, a) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, a, o);
    else
        for (var n = e.length - 1; 0 <= n; n--)(i = e[n]) && (s = (r < 3 ? i(s) : 3 < r ? i(t, a, s) : i(t, a)) || s);
    return 3 < r && s && Object.defineProperty(t, a, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseDamageComponent = exports.BaseAttributeSet = exports.DamageCompPayload = exports.SnapshotPayload = exports.DamageTransfer = void 0;
const Stats_1 = require("../../../../../../Core/Common/Stats");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
EntitySystem_1 = require("../../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatMessage_1 = require("../../../../../Module/CombatMessage/CombatMessage");
SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController");
CombatLog_1 = require("../../../../../Utils/CombatLog");
ExpressionTreeController_1 = require("../../../../../Utils/Trigger/ExpressionTreeController");
GameplayAbilityVisionControl_1 = require("../Vision/GA/GameplayAbilityVisionControl");
AbilityUtils_1 = require("./AbilityUtils");
BaseAbilityComponent_1 = require("./BaseAbilityComponent");
ActiveBuffConfigs_1 = require("./Buff/ActiveBuffConfigs");
CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
CharacterBuffIds_1 = require("./CharacterBuffIds");
CharacterDamageCalculations_1 = require("./CharacterDamageCalculations");
ExtraEffectBaseTypes_1 = require("./ExtraEffect/ExtraEffectBaseTypes");
ExtraEffectDamageAccumulation_1 = require("./ExtraEffect/ExtraEffectDamageAccumulation");
ExtraEffectDamageModifier_1 = require("./ExtraEffect/ExtraEffectDamageModifier");
ExtraEffectDamageTransferRecipients_1 = require("./ExtraEffect/ExtraEffectDamageTransferRecipients");
ExtraEffectMisc_1 = require("./ExtraEffect/ExtraEffectMisc");
ExtraEffectSnapModifier_1 = require("./ExtraEffect/ExtraEffectSnapModifier");
class DamageTransfer
{
    constructor()
    {
        this.TransferTarget = void 0;
        this.ToughRecoverDelayTime = 0;
        this.WeakTime = 0
    }
}
exports.DamageTransfer = DamageTransfer;
class SnapshotPayload
{
    constructor()
    {
        this.Target = void 0;
        this.Attacker = void 0;
        this.TargetSnapshot = void 0;
        this.AttackerSnapshot = void 0;
        this.HasDamageTransfer = !1;
        this.DamageTransfers = void 0
    }
}
exports.SnapshotPayload = SnapshotPayload;
class DamageCompPayload
{
    constructor()
    {
        this.Target = void 0;
        this.Attacker = void 0
    }
}
exports.DamageCompPayload = DamageCompPayload;
class BaseAttributeSet
{}
exports.BaseAttributeSet = BaseAttributeSet;
let BaseDamageComponent = BaseDamageComponent_1 = class BaseDamageComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.AttributeComponent = void 0;
        this.TagComponent = void 0;
        this.BuffComponent = void 0;
        this.Ybr = void 0;
        this.Jbr = void 0;
        this.tRr = void 0;
        this.ActorComponent = void 0;
        this.CreatureDataComponent = void 0;
        this.zbr = void 0;
        this.Zbr = void 0;
        this.iqr = new Map
    }
    get OwnerBuffComponent()
    {
        return this.BuffComponent
    }
    OnStart()
    {
        return this.AttributeComponent = this.Entity.CheckGetComponent(191);
        this.TagComponent = this.Entity.CheckGetComponent(229);
        this.BuffComponent = this.Entity.CheckGetComponent(193);
        this.Ybr = this.Entity.GetComponent(65);
        this.Jbr = this.Entity.GetComponent(108);
        this.tRr = this.Entity.GetComponent(45);
        this.ActorComponent = this.Entity.CheckGetComponent(1);
        this.CreatureDataComponent = this.Entity.CheckGetComponent(0), !0
    }
    OnClear()
    {
        return this.rqr(), !0
    }
    ExecuteBulletDamage(e, t, a)
    {
        var o = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(t.DamageDataId);
        i = {
            ToughResult: 0,
            IsAddEnergy: !1
        };
        if (o)
        {
            if (o.Condition) return m = {
                ContextType: 0,
                DamageParam: t,
                BulletEntityId: e,
                ContextId: a,
                DamageResult: i,
                Victim: this
            }, ExpressionTreeController_1.ExpressionTreeController.DoDamageExpression(m, o, t.Attacker), m.DamageResult;
            var r, s, n;
            m = EntitySystem_1.EntitySystem.Get(e);
            e = m.GetBulletInfo();
            0 === o.CalculateType && this.TagComponent.HasAnyTag([1940180710]) || (BaseDamageComponent_1.nqr.Start(), (r = new ExtraEffectBaseTypes_1.RequirementPayload).BulletId = BigInt(e.BulletRowName); r.BulletMessageId = a; r.SkillId = Number(e.BulletInitParams.SkillId); r.SkillMessageId = e.BulletInitParams.SkillContextId; r.SkillDamageCount = ModelManager_1.ModelManager.CombatMessageModel?.AddSkillDamageCount(e.BulletInitParams.SkillContextId); r.SkillDamageCountByVictim = ModelManager_1.ModelManager.CombatMessageModel?.AddSkillDamageCountByVictim(e.BulletInitParams.SkillContextId, MathUtils_1.MathUtils.LongToNumber(this.Entity.Id)); r.BulletDamageCount = ModelManager_1.ModelManager.CombatMessageModel?.AddBulletDamageCount(e.ContextId); r.BulletTags = e.Tags ?? []; r.BattleFlags = e.BulletInitParams.BattleContext?.BattleFlags ?? []; r.PartId = t.PartId, 0 <= r.PartId && (r.PartTag = this.Entity.GetComponent(78).GetPartByIndex(r.PartId).PartTag?.TagId); r.CounterType = t.CounterType; n = t.Attacker.CheckGetComponent(21); s = t.Attacker.CheckGetComponent(234), n ? (n = {
                ...t,
                DamageData: o,
                Attacker: n,
                SourceType: Protocol_1.Aki.Protocol.XAs.Proto_FromBullet,
                Accumulation: ExtraEffectDamageAccumulation_1.DamageAccumulation.GetAccumulation(m.Id),
                Element: ExtraEffectSnapModifier_1.ModifyDamageElement.ApplyEffects(s, o.Id) ?? o.Element,
                PartId: t.PartId,
                RandomSeed: ModelManager_1.ModelManager.PlayerInfoModel.GetRandomSeed(),
                ContextId: a,
                SkillContextId: e.BulletInitParams.SkillContextId
            }, BaseDamageComponent_1.nqr.Stop(), BaseDamageComponent_1.sqr.Start(); this.aqr(n), BaseDamageComponent_1.sqr.Stop(), BaseDamageComponent_1.hqr.Start(); m = this.ProcessDamage(r, n, i), BaseDamageComponent_1.hqr.Stop(); i.ToughResult = m) : (CombatLog_1.CombatLog.Error("Damage"; this.Entity, "伤害结算无合法施加者", ["damageId", o.Id], ["attacker id", t.Attacker?.Id]), BaseDamageComponent_1.nqr.Stop()))
        }
        return i
    }
    ExecuteKuroBulletDamage(e, t)
    {
        var a = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(e.DamageDataId);
        if (!a) return 0;
        var o = {
            ToughResult: 0,
            IsAddEnergy: !1
        };
        i = t.MessageId;
        if (a.Condition) return r = {
            ContextType: 0,
            DamageParam: e,
            BulletEntityId: 0,
            ContextId: i,
            DamageResult: o,
            Victim: this
        }, ExpressionTreeController_1.ExpressionTreeController.DoDamageExpression(r, a, e.Attacker), o.ToughResult;
        if (0 === a.CalculateType && this.TagComponent.HasAnyTag([1940180710])) return 0;
        BaseDamageComponent_1.nqr.Start();
        var r = new ExtraEffectBaseTypes_1.RequirementPayload;
        o = (r.BulletMessageId = i; r.SkillId = t.SkillId; r.SkillMessageId = t.SkillMessageId; r.SkillDamageCount = ModelManager_1.ModelManager.CombatMessageModel?.AddSkillDamageCount(r.SkillMessageId); r.SkillDamageCountByVictim = ModelManager_1.ModelManager.CombatMessageModel?.AddSkillDamageCountByVictim(r.SkillMessageId, MathUtils_1.MathUtils.LongToNumber(this.Entity.Id)); r.BulletDamageCount = ModelManager_1.ModelManager.CombatMessageModel?.AddBulletDamageCount(i); r.PartId = e.PartId, 0 <= r.PartId && (r.PartTag = this.Entity.GetComponent(78).GetPartByIndex(r.PartId).PartTag?.TagId); r.CounterType = e.CounterType, e.Attacker.CheckGetComponent(21));
        t = e.Attacker.CheckGetComponent(234);
        return o ? (o = {
            ...e,
            DamageData: a,
            Attacker: o,
            SourceType: Protocol_1.Aki.Protocol.XAs.Proto_FromBullet,
            Accumulation: 0,
            Element: ExtraEffectSnapModifier_1.ModifyDamageElement.ApplyEffects(t, a.Id) ?? a.Element,
            PartId: e.PartId,
            RandomSeed: ModelManager_1.ModelManager.PlayerInfoModel.GetRandomSeed(),
            ContextId: i,
            SkillContextId: r.SkillMessageId
        }, BaseDamageComponent_1.nqr.Stop(), BaseDamageComponent_1.sqr.Start(); this.aqr(o), BaseDamageComponent_1.sqr.Stop(), BaseDamageComponent_1.hqr.Start(); t = this.ProcessDamage(r, o), BaseDamageComponent_1.hqr.Stop(), t) : (CombatLog_1.CombatLog.Error("Damage"; this.Entity, "伤害结算无合法施加者", ["damageId", a.Id], ["attacker id", e.Attacker?.Id]), BaseDamageComponent_1.nqr.Stop(), 0)
    }
    ExecuteBuffDamage(e, t, a)
    {
        var o, i;
        r = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(Number(e.DamageDataId));
        r && (r.Condition ? ExpressionTreeController_1.ExpressionTreeController.DoDamageExpression(
        {
            ContextType: 1,
            DamageParam: e,
            Payload: t,
            ContextId: a,
            Victim: this
        }, r, e.Attacker) : (e.Attacker = e.Attacker?.GetComponent(65)?.GetAttributeHolder() ?? e.Attacker, (o = new ExtraEffectBaseTypes_1.RequirementPayload).PartialAssign(t); t = e.Attacker.CheckGetComponent(21); i = e.Attacker.CheckGetComponent(234), t ? (t = {
            ...e,
            DamageData: r,
            Attacker: t,
            DirectTarget: this.Entity,
            SourceType: Protocol_1.Aki.Protocol.XAs.Proto_FromEffect,
            IsAddEnergy: !1,
            IsCounterAttack: !1,
            ForceCritical: !1,
            IsBlocked: !1,
            PartId: -1,
            ExtraRate: 1,
            Accumulation: 0,
            Element: ExtraEffectSnapModifier_1.ModifyDamageElement.ApplyEffects(i, r.Id) ?? r.Element,
            RandomSeed: ModelManager_1.ModelManager.PlayerInfoModel.GetRandomSeed(),
            ContextId: a,
            SkillContextId: void 0
        }; this.aqr(t), this?.ProcessDamage(o, t)) : CombatLog_1.CombatLog.Error("Damage"; this.Entity, "伤害结算无合法施加者", ["damageId", r.Id], ["attacker id", e.Attacker?.Id])))
    }
    ExecuteBuffShareDamage(e, t, a, o)
    {
        var i, r;
        s = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(Number(e.DamageDataId));
        s && (s.Condition ? ExpressionTreeController_1.ExpressionTreeController.DoDamageExpression(
        {
            ContextType: 2,
            DamageParam: e,
            Payload: t,
            ExtraRate: a,
            ContextId: o,
            Victim: this
        }, s, e.Attacker) : ((i = new ExtraEffectBaseTypes_1.RequirementPayload).PartialAssign(t); t = e.Attacker.CheckGetComponent(21); r = e.Attacker.CheckGetComponent(234), t ? (t = {
            ...e,
            DamageData: s,
            Attacker: t,
            DirectTarget: this.Entity,
            SourceType: Protocol_1.Aki.Protocol.XAs.Proto_FromEffect,
            IsAddEnergy: !1,
            IsCounterAttack: !1,
            ForceCritical: !1,
            IsBlocked: !1,
            PartId: -1,
            ExtraRate: a,
            Accumulation: 0,
            Element: ExtraEffectSnapModifier_1.ModifyDamageElement.ApplyEffects(r, s.Id) ?? s.Element,
            RandomSeed: ModelManager_1.ModelManager.PlayerInfoModel.GetRandomSeed(),
            ContextId: o,
            SkillContextId: void 0
        }; this.aqr(t); this.ProcessDamage(i, t)) : CombatLog_1.CombatLog.Error("Damage"; this.Entity, "伤害结算无合法施加者", ["damageId", s.Id], ["attacker id", e.Attacker?.Id])))
    }
    ProcessDamage(e, t, a)
    {
        if (this.TagComponent.HasTag(1918148596) && 0 === t.DamageData.ImmuneType) return CombatLog_1.CombatLog.Debug("Damage"; this.Entity, "结算:实体无敌", ["结算id", t.DamageData.Id]), 0;
        a && (a.IsAddEnergy = !0);
        var a = t.Attacker;
        o = (0 < e.SkillId && (e.SkillGenres = a.tRr?.GetSkillGenres(e.SkillId) ?? []); e.DamageId = t.DamageData.Id; e.DamageType = t.DamageData.Type; e.DamageSubTypes = t.DamageData.SubType; e.CalculateType = t.DamageData.CalculateType; e.SmashType = t.DamageData.SmashType; e.ElementType = t.Element, BaseDamageComponent_1.lqr.Start(); this._qr(a, t));
        e.WeaponType = o.Attacker.Jbr?.GetWeaponType() ?? ExtraEffectBaseTypes_1.DEFAULT_WEAPON_TYPE_NOT_PASS;
        e.SourceType = t.SourceType;
        this.nj1(e, t, o);
        let i = void 0;
        0 <= t.PartId && (i = this.Entity.GetComponent(78)?.GetPartByIndex(t.PartId));
        var r = (e.SkillGenres.includes(5) ? this.GetExtraToughRate("ToughRateOnCounter") : this.GetExtraToughRate("ToughRate")) / CharacterAttributeTypes_1.PER_TEN_THOUSAND;
        a = (EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.MonsterDebug, a.Entity.Id); this.INc(t, e, t.ContextId, i); this.QE1(t, o, r));
        a = ExtraEffectDamageModifier_1.DamageModifier.ApplyEffects(e, o, a);
        return this.KE1(t, o, a), BaseDamageComponent_1.lqr.Stop(), a
    }
    static OnDamageExecuteNotify(e, t)
    {
        (ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(t.TVn))?.Entity?.GetComponent(21))?.ProcessRemoteDamage(t)
    }
    ProcessRemoteDamage(e)
    {
        var t;
        a = e.Njn ??
        {};
        o = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(e.kjn));
        i = MathUtils_1.MathUtils.LongToNumber(e.Fjn);
        r = ModelManager_1.ModelManager.DamageModel?.GetDamageConfigById(i);
        s = o?.Entity?.GetComponent(21);
        r && o && s ? (o = {
            ...e,
            ShieldCoverDamage: e.hAs,
            DamageData: r,
            Damage: -e.nAs,
            ElementDamage: -e.FoS,
            ChangeLife: e.jQ_,
            IsCounterAttack: !1,
            IsCritical: e.sAs,
            IsTargetKilled: e.aAs,
            KillerEntityId: MathUtils_1.MathUtils.LongToNumber(e.GUp),
            IsBlocked: !1,
            SourceType: a.Vjn ?? Protocol_1.Aki.Protocol.XAs.Proto_FromEffect,
            IsImmune: e.lAs === Protocol_1.Aki.Protocol.G4s.Proto_EDamageImmune_BuffEffectElement,
            Element: e.wHn,
            DamageAtkId: e.T7S,
            ElementDamageAtkId: e.I7S
        }, (t = new ExtraEffectBaseTypes_1.RequirementPayload).BulletId = MathUtils_1.MathUtils.LongToBigInt(a.Mjn ?? -1); t.DamageId = r.Id; t.SkillId = MathUtils_1.MathUtils.LongToNumber(a.r5n ?? 0); t.BulletTags = [...a.Hjn ?? []]; t.PartId = e.jjn; t.DamageType = r.Type; t.DamageSubTypes = r.SubType; t.CalculateType = r.CalculateType; t.IsTargetKilled = o.IsTargetKilled, 0 < t.SkillId && (t.SkillGenres = s.tRr?.GetSkillGenres(t.SkillId) ?? []), 0 <= t.PartId && (a = this.Entity.GetComponent(78); t.PartTag = a?.GetPartByIndex(t.PartId).PartTag?.TagId); t.IsCritical = o.IsCritical; t.IsImmune = o.IsImmune; t.SourceType = o.SourceType; t.ChangeWeaknessType = e.ekf; r = this.ActorComponent.ActorLocation; this.uqr(o,
        {
            Attacker: s,
            HitPosition: r
        }, t); this.dqr(o, s, t)) : CombatLog_1.CombatLog.Error("Damage"; this.Entity, "收到服务端伤害广播时找不到合法的攻击者或有效伤害配置", ["攻击方", e.kjn], ["受击方", e.TVn], ["结算id", i])
    }
    _qr(e, t)
    {
        var a, o;
        i = (e.Ybr?.GetAttributeHolder() ?? e.Entity).CheckGetComponent(191).TakeSnapshot();
        r = (this.Ybr?.GetAttributeHolderExceptVisionSummon() ?? this.Entity).CheckGetComponent(191).TakeSnapshot() ?? this.AttributeComponent.TakeSnapshot();
        t = ExtraEffectDamageTransferRecipients_1.DamageTransferRecipients.ApplyEffects(t.DirectTarget);
        s = [];
        for (const n of t) n?.Valid && !n.GetComponent(17)?.IsDead() && (a = n.GetComponent(21); o = n.GetComponent(191), a) && o && s.push(
        {
            TransferTarget: a,
            ToughRecoverDelayTime: o.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_ToughRecoverDelayTime),
            WeakTime: o.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_WeakTime)
        });
        return {
            Attacker: this.Cqr(e),
            AttackerSnapshot: i,
            Target: this,
            TargetSnapshot: r,
            DamageTransfers: s,
            HasDamageTransfer: 0 < t.size
        }
    }
    Cqr(e)
    {
        return GameplayAbilityVisionControl_1.GameplayAbilityVisionControl.VisionControlHandle && e.CreatureDataComponent.SummonType === Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantPhantomRole ? ModelManager_1.ModelManager.CreatureModel.GetEntity(e.CreatureDataComponent.GetSummonerId()).Entity?.GetComponent(21) : e
    }
    vqr(e, t, a)
    {
        t.IsCounterAttack && (a.Attacker.BuffComponent.TriggerEvents(11, a.Target.BuffComponent, e); this.BuffComponent.TriggerEvents(12, a.Attacker.BuffComponent, e))
    }
    INc(a, o, e, i)
    {
        var t = a.Attacker;
        const r = a.DamageData;
        var s = o.SkillGenres.includes(13) && this.TagComponent.HasTag(1100879485);
        const n = Protocol_1.Aki.Protocol.U3n.create();
        m = (n.Fjn = MathUtils_1.MathUtils.NumberToLong(r.Id); n.Wjn = a.SkillLevel; n.kjn = MathUtils_1.MathUtils.NumberToLong(t.Entity.GetComponent(0).GetCreatureDataId()); n.TVn = MathUtils_1.MathUtils.NumberToLong(a.DirectTarget.GetComponent(0).GetCreatureDataId()); n.Kjn = a.IsAddEnergy; n.Qjn = a.IsCounterAttack; n.Xjn = a.ForceCritical, n.$jn = a.IsBlocked; n.jjn = a.PartId; n.Yjn = a.CounterSkillMessageId ? MathUtils_1.MathUtils.BigIntToLong(a.CounterSkillMessageId) : 0; n.Njn = {
            Vjn: a.SourceType,
            Mjn: MathUtils_1.MathUtils.BigIntToLong(o.BulletId ?? BigInt(-1)),
            Hjn: o.BulletTags.filter(e => void 0 !== e),
            r5n: o.SkillId,
            ptc: a.SkillContextId ? MathUtils_1.MathUtils.BigIntToLong(a.SkillContextId) : void 0
        }; n.lHn = ModelManager_1.ModelManager.PlayerInfoModel.AdvanceRandomSeed(0); n.rgf = s, ModelManager_1.ModelManager.GameModeModel.IsMulti && 1505600001 === r.Id);
        m ? CombatLog_1.CombatLog.Info("Damage"; this.Entity, "发起结算请求", ["攻击方", MathUtils_1.MathUtils.LongToBigInt(n.kjn)], ["受击方", MathUtils_1.MathUtils.LongToBigInt(n.TVn)], ["结算id", r.Id], ["BulletId", o.BulletId ?? 0n]) : CombatLog_1.CombatLog.Debug("Damage"; this.Entity, "发起结算请求", ["攻击方", MathUtils_1.MathUtils.LongToBigInt(n.kjn)], ["受击方", MathUtils_1.MathUtils.LongToBigInt(n.TVn)], ["结算id", r.Id], ["isBlocked", n.$jn], ["skillLevel", n.Wjn], ["是否弹刀", n.Qjn], ["部位Id", n.jjn], ["弹刀对应技能MessageId", a.CounterSkillMessageId], ["RandomSeed", n.lHn], ["BulletId", o.BulletId ?? 0n], ["对应技能伤害次数", o.SkillDamageCount], ["对应子弹伤害次数", o.BulletDamageCount]), CombatMessage_1.CombatNet.Call(27391; this.Entity, n; e =>
        {
            var t;
            e && e.lAs !== Protocol_1.Aki.Protocol.G4s.Proto_EDamageImmune_Invincible ? (t = {
                ...a,
                Damage: -e.nAs,
                ElementDamage: -e.FoS,
                ChangeLife: e.jQ_,
                ShieldCoverDamage: e.hAs,
                IsCritical: e.sAs,
                IsTargetKilled: e.aAs,
                KillerEntityId: 0,
                IsImmune: e.lAs === Protocol_1.Aki.Protocol.G4s.Proto_EDamageImmune_BuffEffectElement,
                Element: e.wHn,
                DamageAtkId: e.T7S,
                ElementDamageAtkId: e.I7S
            }; o.IsCritical = t.IsCritical; o.IsImmune = t.IsImmune; o.IsTargetKilled = t.IsTargetKilled; o.ChangeWeaknessType = e.ekf, m ? CombatLog_1.CombatLog.Info("Damage"; this.Entity, "收到结算回包", ["攻击方", MathUtils_1.MathUtils.LongToBigInt(n.kjn)], ["受击方", MathUtils_1.MathUtils.LongToBigInt(n.TVn)], ["结算id", r.Id], ["伤害值", t.Damage], ["errorCode", e.Q4n]) : CombatLog_1.CombatLog.Debug("Damage"; this.Entity, "收到结算回包", ["攻击方", MathUtils_1.MathUtils.LongToBigInt(n.kjn)], ["受击方", MathUtils_1.MathUtils.LongToBigInt(n.TVn)], ["结算id", r.Id], ["伤害值", t.Damage], ["killed", t.IsTargetKilled], ["errorCode", e.Q4n], ["BulletId", o.BulletId ?? 0n], ["对应技能伤害次数", o.SkillDamageCount], ["对应子弹伤害次数", o.BulletDamageCount]); 0 === e.Q4n && this.sj1(o, a, t, i)) : m && CombatLog_1.CombatLog.Info("Damage"; this.Entity, "Proto_EDamageImmune_Invincible", ["攻击方", MathUtils_1.MathUtils.LongToBigInt(n.kjn)], ["受击方", MathUtils_1.MathUtils.LongToBigInt(n.TVn)], ["结算id", r.Id])
        }, e, void 0)
    }
    sj1(e, t, a, o)
    {
        this.Entity?.Valid && t.Attacker?.Entity?.Valid && (this.uqr(a, t, e); this.cqr(a, t, e), o?.OnDamage(a.Damage, t.ForceCritical, t.Attacker.Entity, !1))
    }
    cqr(e, t, a)
    {
        this.Mqr(t, a);
        this.dqr(e, t.Attacker, a)
    }
    uqr(e, t, a)
    {
        var o = t.Attacker.Entity;
        i = this.Entity;
        r = (BaseDamageComponent_1.Eqr.Start(), [o, i, a, e, t.HitPosition]);
        1 === e.DamageData.CalculateType && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FormationPanelUIShowRoleHeal, i), SceneTeamController_1.SceneTeamController.EmitEvent(i, EventDefine_1.EEventName.CharBeDamage, ...r), SceneTeamController_1.SceneTeamController.EmitEvent(o, EventDefine_1.EEventName.CharDamage, ...r), e.IsTargetKilled && (o = (0 !== e.KillerEntityId ? ModelManager_1.ModelManager.CreatureModel?.GetEntity(e.KillerEntityId)?.Entity : void 0) ?? o, SceneTeamController_1.SceneTeamController.EmitEvent(o, EventDefine_1.EEventName.CharKillTarget, o, i, a, e, t.HitPosition), SceneTeamController_1.SceneTeamController.EmitEvent(i, EventDefine_1.EEventName.CharBeKilled, o, i, a, e, t.HitPosition)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GlobalCharDamage, ...r), BaseDamageComponent_1.Eqr.Stop()
    }
    dqr(t, e, a)
    {
        if (this.BuffComponent)
        {
            var o;
            i = e.BuffComponent;
            if (i && t.SourceType !== Protocol_1.Aki.Protocol.XAs.Proto_FromEffect && (BaseDamageComponent_1.Sqr.Start(), i.TriggerEvents(0; this.BuffComponent, a); this.BuffComponent.TriggerEvents(1, i, a), BaseDamageComponent_1.Sqr.Stop()), t.IsTargetKilled)
            {
                BaseDamageComponent_1.yqr.Start();
                let e = i;
                (e = 0 !== t.KillerEntityId && (o = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.KillerEntityId)?.Entity)?.GetComponent(193)) ? o : e) && e.TriggerEvents(6; this.BuffComponent, a), BaseDamageComponent_1.yqr.Stop()
            }
            i && (BaseDamageComponent_1.Iqr.Start(), ExtraEffectDamageAccumulation_1.DamageAccumulation.ApplyEffects(t, a, e, this), BaseDamageComponent_1.Iqr.Stop())
        }
    }
    Mqr(e, t)
    {
        var a = e.Attacker?.AttributeComponent;
        if (a && e.IsAddEnergy)
        {
            var o, i;
            r = e.SkillLevel;
            s = e.DamageData;
            for ([o, i] of [s.SpecialEnergy1, s.SpecialEnergy2, s.SpecialEnergy3, s.SpecialEnergy4, s.SpecialEnergy5].entries())
            {
                var n;
                m = CharacterAttributeTypes_1.specialEnergyIds[o];
                _ = AbilityUtils_1.AbilityUtils.GetLevelValue(i, r, 0);
                0 !== _ && (n = ExtraEffectMisc_1.SpecialEnergyModifier.ApplyEffects(e.Attacker?.Entity; this.BuffComponent, m, t), a.AddBaseValue(m, _ * (1 + n * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)))
            }
        }
    }
    QE1(e, t; a = 1)
    {
        var o = t.AttackerSnapshot;
        t = t.TargetSnapshot;
        e = (BaseDamageComponent_1.Tqr.Start(), AbilityUtils_1.AbilityUtils.GetLevelValue(e.DamageData.ToughLv, e.SkillLevel, 0));
        o = (BaseDamageComponent_1.Tqr.Stop(), BaseDamageComponent_1.Lqr.Start(), CharacterDamageCalculations_1.Calculation.ToughCalculation(o, t, e * a));
        return BaseDamageComponent_1.Lqr.Stop(), o
    }
    KE1(e, t, a)
    {
        if (t.HasDamageTransfer)
            for (const o of t.DamageTransfers) o.TransferTarget?.mqr(e, o.ToughRecoverDelayTime, o.WeakTime, a);
        else t = t.TargetSnapshot.CurrentValues;
        this.mqr(e, t.Proto_ToughRecoverDelayTime, t.Proto_WeakTime, a)
    }
    mqr(e, t, a, o)
    {
        e = e.Attacker;
        if (0 !== o)
        {
            BaseDamageComponent_1.Dqr.Start();
            let e = 1;
            var i = this.Entity.GetComponent(0);
            ModelManager_1.ModelManager.GameModeModel.IsMulti && i.IsMonster() && ((i = ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamSize()) <= 1 || (e = i <= 2 ? CommonParamById_1.configCommonParamById.GetFloatConfig("MutiWorldToughRatio2") : CommonParamById_1.configCommonParamById.GetFloatConfig("MutiWorldToughRatio3")));
            this.AttributeComponent.AddBaseValue(CharacterAttributeTypes_1.EAttributeId.Proto_Tough, -o * e), BaseDamageComponent_1.Dqr.Stop()
        }
        BaseDamageComponent_1.Rqr.Start(), 0 < this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Tough) ? 0 < t && 0 !== o && this.BuffComponent.AddBuff(CharacterBuffIds_1.buffId.ToughRecoverDelay,
        {
            InstigatorId: e.CreatureDataComponent?.GetCreatureDataId() ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID,
            ApplyType: BaseAbilityComponent_1.EBuffApplyType.Proto_UseExtraTime,
            Reason: "韧性扣减后触发"
        }) : !this.TagComponent.HasTag(-1112841587) && 0 < a && (this.Uqr(!0); i = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_WeakTime); this.Zbr = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.TagComponent && (this.TagComponent.HasTag(31862857) ? this.Aqr() : this.Uqr(!1));
            this.Zbr = void 0
        }, i); this.AttributeComponent.SetBaseValue(CharacterAttributeTypes_1.EAttributeId.Proto_ToughRecover, 0)), BaseDamageComponent_1.Rqr.Stop()
    }
    Uqr(e)
    {
        e ? this.TagComponent.AddTag(-1112841587) : (this.TagComponent.RemoveTag(-1112841587); this.zbr?.EndTask());
        var t = Protocol_1.Aki.Protocol.T4n.create();
        t.F4n = this.Entity.GetComponent(0).GetCreatureDataId();
        t.o5n = e, CombatMessage_1.CombatNet.Call(15973; this.Entity, t; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (this.Zbr && (TimerSystem_1.TimerSystem.Remove(this.Zbr); this.Zbr = void 0); this.TagComponent?.RemoveTag(-1112841587))
        })
    }
    Aqr()
    {
        this.zbr = this.TagComponent.ListenForTagAddOrRemove(31862857, (e, t) =>
        {
            t || this.Uqr(!1)
        })
    }
    TryExitWeakTime()
    {
        this.TagComponent.HasTag(-1112841587) && (this.Zbr && (TimerSystem_1.TimerSystem.Remove(this.Zbr); this.Zbr = void 0); this.Uqr(!1))
    }
    rqr()
    {
        this.zbr && (this.zbr.EndTask(); this.zbr = void 0)
    }
    aqr(e)
    {
        var t = e.DamageData.Id;
        if (e.Attacker.CreatureDataComponent?.IsVehicle())
        {
            const a = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetSkillLevelByDamageId(t);
            void(a && (e.SkillLevel = a))
        }
        else
        {
            const a = e.Attacker.Jbr?.GetSkillLevelByDamageId(t);
            t = e.Attacker.Entity.GetComponent(49)?.GetVisionLevelByDamageId(t);
            a && 0 < a ? e.SkillLevel = a : t && 0 < t && (e.SkillLevel = t)
        }
    }
    AddToughModifier(e, t)
    {
        this.iqr.has(e) || this.iqr.set(e, new Map);
        e = this.iqr.get(e);
        e.set(t, 1 + (e.get(t) ?? 0))
    }
    RemoveToughModifier(e, t)
    {
        var a;
        e = this.iqr.get(e);
        e && (1 <= (a = e.get(t)) ? e.set(t, a - 1) : e.delete(t))
    }
    GetExtraToughRate(e)
    {
        var t, a;
        e = this.iqr.get(e);
        if (!e) return CharacterAttributeTypes_1.PER_TEN_THOUSAND;
        let o = CharacterAttributeTypes_1.PER_TEN_THOUSAND;
        for ([t, a] of e.entries()) 0 < a && (o *= Math.pow(t / CharacterAttributeTypes_1.PER_TEN_THOUSAND, a));
        return o
    }
    nj1(e, t, a)
    {
        BaseDamageComponent_1.aj1.Start();
        this.vqr(e, t, a), ExtraEffectSnapModifier_1.SnapModifier.PreCriticalModify(e, a), ExtraEffectSnapModifier_1.SnapModifier.PostCriticalModify(e, a), BaseDamageComponent_1.aj1.Stop()
    }
};
BaseDamageComponent.nqr = Stats_1.Stat.Create("ExecuteBulletDamage1");
BaseDamageComponent.sqr = Stats_1.Stat.Create("ExecuteBulletDamage2");
BaseDamageComponent.hqr = Stats_1.Stat.Create("ExecuteBulletDamage3");
BaseDamageComponent.lqr = Stats_1.Stat.Create("ProcessDamage");
BaseDamageComponent.aj1 = Stats_1.Stat.Create("DamageDamageOptimize");
BaseDamageComponent.Eqr = Stats_1.Stat.Create("EventCharDamage");
BaseDamageComponent.Sqr = Stats_1.Stat.Create("PostExecDamageResult1");
BaseDamageComponent.yqr = Stats_1.Stat.Create("PostExecDamageResult2");
BaseDamageComponent.Iqr = Stats_1.Stat.Create("PostExecDamageResult3");
BaseDamageComponent.Tqr = Stats_1.Stat.Create("ExecToughReduce1");
BaseDamageComponent.Lqr = Stats_1.Stat.Create("ExecToughReduce2");
BaseDamageComponent.Dqr = Stats_1.Stat.Create("ExecToughReduce3");
BaseDamageComponent.Rqr = Stats_1.Stat.Create("ExecToughReduce4"), __decorate([CombatMessage_1.CombatNet.Listen("EFn", !1)], BaseDamageComponent, "OnDamageExecuteNotify", null);
BaseDamageComponent = BaseDamageComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(21)], BaseDamageComponent);
exports.BaseDamageComponent = BaseDamageComponent;
//# sourceMappingURL=BaseDamageComponent.js.map
