"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BuffEffect = exports.BuffEffectBase = void 0;
const Time_1 = require("../../../../../../../Core/Common/Time");
CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
RandomSystem_1 = require("../../../../../../../Core/Random/RandomSystem");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
SummonedEntityUtil_1 = require("../../../../../../Module/Phantom/SummonedEntityUtil");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CampUtils_1 = require("../../../Blueprint/Utils/CampUtils");
ActiveBuffConfigs_1 = require("../Buff/ActiveBuffConfigs");
class BuffEffectBase
{
    constructor(t)
    {
        this.RequireAndLimits = t;
        this.BuffId = -1;
        this.LoopLock = -1;
        this.Level = 0;
        this.ServerId = -1;
        this.InstigatorEntityId = 0;
        this.OpponentEntityId = 0;
        this.OwnerBuffComponent = void 0
    }
    get InstigatorEntity()
    {
        return ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.InstigatorEntityId)
    }
    get InstigatorCreatureId()
    {
        return this.InstigatorEntity?.Entity?.GetComponent(0)?.GetCreatureDataId() ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID
    }
    get InstigatorBuffComponent()
    {
        return this.InstigatorEntity?.Entity?.CheckGetComponent(193)
    }
    get OpponentEntity()
    {
        return EntitySystem_1.EntitySystem.Get(this.OpponentEntityId)
    }
    get OpponentBuffComponent()
    {
        return this.OpponentEntity?.CheckGetComponent(193)
    }
    get OwnerEntity()
    {
        return this.OwnerBuffComponent?.GetEntity()
    }
    get ExactOwnerEntity()
    {
        return this.OwnerBuffComponent?.GetExactEntity()
    }
    get OwnerEffectManager()
    {
        return this.OwnerBuffComponent.BuffEffectManager
    }
    CheckExecutable()
    {
        return !0
    }
    CheckAuthority()
    {
        return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
    }
    IsPlayerBuff()
    {
        return (0, RegisterComponent_1.isComponentInstance)(this.OwnerBuffComponent, 221)
    }
    InitParameters(t)
    {}
    OnBuffStackOverflow(t, e, r, i)
    {
        this.DoBuffStackOverflow(e, r, i)
    }
    DoBuffStackOverflow(t, e, r)
    {}
    CheckLoop()
    {
        return this.LoopLock !== Time_1.Time.Frame
    }
    CheckRequirements(t)
    {
        if (0 === this.RequireAndLimits.Requirements.length) return !0;
        switch (this.RequireAndLimits.CheckType)
        {
            case 0:
                for (const e of this.RequireAndLimits.Requirements)
                    if (!this.ZQo(e, t)) return !1;
                return !0;
            case 1:
                for (const r of this.RequireAndLimits.Requirements)
                    if (this.ZQo(r, t)) return !0;
                return !1;
            default:
                return !0
        }
    }
    ZQo(e, r)
    {
        switch (e.Type)
        {
            case 1:
                return Number.isInteger(r.SkillId) && e.SkillIds.includes(BigInt(r.SkillId ?? -1));
            case 2:
                return !!r.SkillGenres?.some(t => e.SkillGenres.includes(t));
            case 3:
                return e.RequireInterval.CheckActiveness(this.eXo(e.RequireTargetType).GetAttributeComponent());
            case 4:
                return Number.isInteger(r.SmashType) && e.SmashTypes.includes(r.SmashType ?? -1);
            case 5:
                return void 0 !== r.BulletId && e.BulletIds.includes(r.BulletId);
            case 22:
                return void 0 !== r.DamageId && e.DamageIds.includes(r.DamageId);
            case 6:
                return e.IsCritical === r.IsCritical;
            case 7:
                return Number.isInteger(r.ElementType) && e.ElementTypes.includes(r.ElementType);
            case 8:
                return Number.isInteger(r.WeaponType) && e.WeaponTypes.includes(r.WeaponType);
            case 9:
                return this.eXo(e.RequireTargetType).GetTagComponent()?.HasAnyTag(e.RequireTagContainer) === e.IsExist;
            case 10:
                return GameplayTagUtils_1.GameplayTagUtils.Contains(e.RequirePartTags, r.PartTag);
            case 11:
                return GameplayTagUtils_1.GameplayTagUtils.HasAny(e.RequireBulletTags, r.BulletTags);
            case 12:
                return e.DamageTypes.includes(r.DamageType ?? -1);
            case 17:
            {
                const s = r.DamageSubTypes ?? [];
                switch (e.IncludeType)
                {
                    case 1:
                        return e.DamageSubTypes.every(t => s.includes(t));
                    case 3:
                        return e.DamageSubTypes.every(t => !s.includes(t));
                    case 2:
                        return e.DamageSubTypes.some(t => !s.includes(t));
                    default:
                        return e.DamageSubTypes.some(t => s.includes(t))
                }
            }
            case 13:
                var t = this.eXo(e.RequireTargetType)?.GetEntity()?.GetComponent(0)?.GetMonsterMatchType();
                return Number.isInteger(t) && e.MonsterGenres.includes(t);
            case 14:
                t = this.eXo(e.RequireTargetType);
                return (t && t.GetBuffTotalStackById(e.BuffId) >= e.MinStack && t.GetBuffTotalStackById(e.BuffId) <= e.MaxStack) ?? !1;
            case 15:
                return ((0, SummonedEntityUtil_1.getSummonedEntity)(this.eXo(e.RequireTargetType).GetEntity(), e.SummonType, e.SummonIndex)?.Entity?.CheckGetComponent(227))?.HasAnyTag(e.RequireTagContainer) === e.IsExist;
            case 16:
                return e.CalculationTypes.includes(r.CalculateType ?? -1);
            case 18:
                return e.BattleFlags.some(t => r.BattleFlags?.includes(t));
            case 19:
                t = Number.isInteger(r.SourceType) && e.DamageSourceTypes.includes(r.SourceType);
                return e.CheckInclude ? t : !t;
            case 20:
                return e.ChangeWeaknessType === r.ChangeWeaknessType;
            case 21:
                var t = this.eXo(e.RequireTargetType1)?.GetEntity()?.GetComponent(0)?.GetEntityCamp();
                i = this.eXo(e.RequireTargetType2)?.GetEntity()?.GetComponent(0)?.GetEntityCamp();
                return e.Relationship === CampUtils_1.CampUtils.GetCampRelationship(t, i);
            default:
                return !0
        }
        return !0
    }
    eXo(t)
    {
        switch (t)
        {
            case 0:
                return this.OwnerBuffComponent;
            case 1:
                return this.OpponentBuffComponent;
            case 2:
                return this.InstigatorBuffComponent;
            default:
                return
        }
    }
}
class BuffEffect extends(exports.BuffEffectBase = BuffEffectBase)
{
    constructor(t, e, r, i, s)
    {
        super(r);
        this.ActiveHandleId = t;
        this.Index = e;
        this.Timeout = 0;
        this.ExecuteContext = void 0;
        r = (this.OwnerBuffComponent = i).GetBuffByHandle(t);
        r && (this.Level = r.Level; this.ServerId = r.ServerId; this.BuffId = r.Id, s) && (this.InstigatorEntityId = s.Entity.Id)
    }
    get RemainCd()
    {
        return this.OwnerBuffComponent?.GetBuffEffectCd(this.BuffId; this.Index) ?? 0
    }
    get RemainCdForTarget()
    {
        return this.RequireAndLimits.Limits.ExtraEffectCdForTarget <= 0 ? 0 : this.OwnerBuffComponent?.GetBuffEffectCdForTarget(this.BuffId; this.Index; this.OpponentEntityId) ?? 0
    }
    get Buff()
    {
        return this.OwnerBuffComponent.GetBuffByHandle(this.ActiveHandleId)
    }
    get PendingBuff()
    {
        return this.OwnerBuffComponent.GetPendingBuffByHandle(this.ActiveHandleId)
    }
    static Create(t, e, r, i, s, n)
    {
        t = new this(t, e, r, i, s);
        return n && t.InitParameters(n), t
    }
    OnCreated()
    {}
    OnRemoved(t)
    {}
    OnStackDecreased(t, e, r)
    {}
    OnStackIncreased(t, e, r)
    {}
    OnPeriodCallback()
    {}
    TryExecute(t, e, ...r)
    {
        return !(!this.Check(t, e) || (this.ExecuteContext = t; this.Execute(...r); this.ExecuteContext = void 0))
    }
    Check(t, e)
    {
        return !!this.CheckExecutable() && (this.OpponentEntityId = e.GetEntity()?.Id ?? 0, !!this.CheckLoop()) && !!this.CheckRequirements(t) && (this.ActiveHandleId < 0 || !(0 < this.RemainCd || 0 < this.RemainCdForTarget || RandomSystem_1.default.GetRandomPercent() > this.RequireAndLimits.Limits.ExtraEffectProbability))
    }
    Execute(...t)
    {
        this.LoopLock = Time_1.Time.Frame;
        t = this.OnExecute(...t);
        return this.PostExecuted();
        this.LoopLock = -1, t
    }
    PostExecuted()
    {
        var t;
        this.ActiveHandleId < 0 || !this.OwnerBuffComponent || (this.CheckAuthority() && (t = this.RequireAndLimits.Limits.ExtraEffectCd * CommonDefine_1.MILLIONSECOND_PER_SECOND; this.OwnerBuffComponent.SetBuffEffectCd(this.BuffId; this.Index, t), 0 < (t = this.RequireAndLimits.Limits.ExtraEffectCdForTarget * CommonDefine_1.MILLIONSECOND_PER_SECOND)) && this.OwnerBuffComponent.SetBuffEffectCdForTarget(this.BuffId; this.Index; this.OpponentEntityId, t); t = this.RequireAndLimits.Limits.ExtraEffectRemoveStackNum; this.CheckAuthority() && 0 < t && this.OwnerBuffComponent.RemoveBuffByHandle(this.ActiveHandleId, t, "buff额外效果触发后移除"))
    }
}
exports.BuffEffect = BuffEffect;
//# sourceMappingURL=ExtraEffectBase.js.map
