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
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CampUtils_1 = require("../../../Blueprint/Utils/CampUtils");
ActiveBuffConfigs_1 = require("../Buff/ActiveBuffConfigs");
class BuffEffectBase
{

    constructor(e)
    {

        this.RequireAndLimits = e;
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

        return this.InstigatorEntity?.Entity?.CheckGetComponent(187)
    }
    get OpponentEntity()
    {

        return EntitySystem_1.EntitySystem.Get(this.OpponentEntityId)
    }
    get OpponentBuffComponent()
    {

        return this.OpponentEntity?.CheckGetComponent(187)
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

        return (0, RegisterComponent_1.isComponentInstance)(this.OwnerBuffComponent, 214)
    }
    InitParameters(e)
    {}
    OnBuffStackOverflow(e, t, r, s)
    {

        this.DoBuffStackOverflow(t, r, s)
    }
    DoBuffStackOverflow(e, t, r)
    {}
    CheckLoop()
    {

        return this.LoopLock !== Time_1.Time.Frame
    }
    CheckRequirements(e)
    {

        if (0 === this.RequireAndLimits.Requirements.length) return !0;
        switch (this.RequireAndLimits.CheckType)
        {

            case 0:
                for (const t of this.RequireAndLimits.Requirements)
                    if (!this.ZQo(t, e)) return !1;
                return !0;
            case 1:
                for (const r of this.RequireAndLimits.Requirements)
                    if (this.ZQo(r, e)) return !0;
                return !1;
            default:
                return !0
        }
    }
    ZQo(e, t)
    {

        switch (e.Type)
        {

            case 1:
                return Number.isInteger(t.SkillId) && e.SkillIds.includes(BigInt(t.SkillId ?? -1));
            case 2:
                return Number.isInteger(t.SkillGenre) && e.SkillGenres.includes(t.SkillGenre ?? -1);
            case 3:
                return e.RequireInterval.CheckActiveness(this.eXo(e.RequireTargetType).GetAttributeComponent());
            case 4:
                return Number.isInteger(t.SmashType) && e.SmashTypes.includes(t.SmashType ?? -1);
            case 5:
                return void 0 !== t.BulletId && e.BulletIds.includes(t.BulletId);
            case 6:
                return e.IsCritical === t.IsCritical;
            case 7:
                return Number.isInteger(t.ElementType) && e.ElementTypes.includes(t.ElementType);
            case 8:
                return Number.isInteger(t.WeaponType) && e.WeaponTypes.includes(t.WeaponType);
            case 9:
                return this.eXo(e.RequireTargetType).GetTagComponent()?.HasAnyTag(e.RequireTagContainer) === e.IsExist;
            case 10:
                return GameplayTagUtils_1.GameplayTagUtils.Contains(e.RequirePartTags, t.PartTag);
            case 11:
                return GameplayTagUtils_1.GameplayTagUtils.HasAny(e.RequireBulletTags, t.BulletTags);
            case 12:
                return e.DamageTypes.includes(t.DamageType ?? -1);
            case 17:
            {

                const i = t.DamageSubTypes ?? [];
                switch (e.IncludeType)
                {

                    case 1:
                        return e.DamageSubTypes.every(e => i.includes(e));
                    case 3:
                        return e.DamageSubTypes.every(e => !i.includes(e));
                    case 2:
                        return e.DamageSubTypes.some(e => !i.includes(e));
                    default:
                        return e.DamageSubTypes.some(e => i.includes(e))
                }
            }
            case 13:
                var r = this.eXo(e.RequireTargetType)?.GetEntity()?.GetComponent(0)?.GetMonsterMatchType();
                return Number.isInteger(r) && e.MonsterGenres.includes(r);
            case 14:
                r = this.eXo(e.RequireTargetType);
                return (r && r.GetBuffTotalStackById(e.BuffId) >= e.MinStack && r.GetBuffTotalStackById(e.BuffId) <= e.MaxStack) ?? !1;
            case 15:
                return (PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.eXo(e.RequireTargetType).GetEntity(), e.SummonType, e.SummonIndex)?.Entity?.CheckGetComponent(220))?.HasAnyTag(e.RequireTagContainer) === e.IsExist;
            case 16:
                return e.CalculationTypes.includes(t.CalculateType ?? -1);
            case 18:
                return e.BattleFlags.some(e => t.BattleFlags?.includes(e));
            case 19:
                r = Number.isInteger(t.SourceType) && e.DamageSourceTypes.includes(t.SourceType);
                return e.CheckInclude ? r : !r;
            case 20:
                return e.ChangeWeaknessType === t.ChangeWeaknessType;
            case 21:
                var r = this.eXo(e.RequireTargetType1)?.GetEntity()?.GetComponent(0)?.GetEntityCamp();
                s = this.eXo(e.RequireTargetType2)?.GetEntity()?.GetComponent(0)?.GetEntityCamp();
                return e.Relationship === CampUtils_1.CampUtils.GetCampRelationship(r, s);
            default:
                return !0
        }
        return !0
    }
    eXo(e)
    {

        switch (e)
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

    constructor(e, t, r, s, i)
    {

        super(r);
        this.ActiveHandleId = e;
        this.Index = t;
        this.Timeout = 0;
        this.ExecuteContext = void 0;
        r = (this.OwnerBuffComponent = s).GetBuffByHandle(e);
        r && (this.Level = r.Level; this.ServerId = r.ServerId; this.BuffId = r.Id, i) && (this.InstigatorEntityId = i.Entity.Id)
    }
    get RemainCd()
    {

        return this.OwnerBuffComponent?.GetBuffEffectCd(this.BuffId; this.Index) ?? 0
    }
    get Buff()
    {

        return this.OwnerBuffComponent.GetBuffByHandle(this.ActiveHandleId)
    }
    get PendingBuff()
    {

        return this.OwnerBuffComponent.GetPendingBuffByHandle(this.ActiveHandleId)
    }
    static Create(e, t, r, s, i, n)
    {

        e = new this(e, t, r, s, i);
        return n && e.InitParameters(n), e
    }
    OnCreated()
    {}
    OnRemoved(e)
    {}
    OnStackDecreased(e, t, r)
    {}
    OnStackIncreased(e, t, r)
    {}
    OnPeriodCallback()
    {}
    TryExecute(e, t, ...r)
    {

        return !(!this.Check(e, t) || (this.ExecuteContext = e; this.Execute(...r); this.ExecuteContext = void 0))
    }
    Check(e, t)
    {

        return !!this.CheckExecutable() && (this.OpponentEntityId = t.GetEntity()?.Id ?? 0, !!this.CheckLoop()) && !!this.CheckRequirements(e) && (this.ActiveHandleId < 0 || !(0 < this.RemainCd || RandomSystem_1.default.GetRandomPercent() > this.RequireAndLimits.Limits.ExtraEffectProbability))
    }
    Execute(...e)
    {

        this.LoopLock = Time_1.Time.Frame;
        e = this.OnExecute(...e);
        return this.PostExecuted();
        this.LoopLock = -1, e
    }
    PostExecuted()
    {

        var e;
        this.ActiveHandleId < 0 || !this.OwnerBuffComponent || (e = this.RequireAndLimits.Limits.ExtraEffectCd * CommonDefine_1.MILLIONSECOND_PER_SECOND; this.CheckAuthority() && this.OwnerBuffComponent.SetBuffEffectCd(this.BuffId; this.Index, e); e = this.RequireAndLimits.Limits.ExtraEffectRemoveStackNum; this.CheckAuthority() && 0 < e && this.OwnerBuffComponent.RemoveBuffByHandle(this.ActiveHandleId, e, "buff额外效果触发后移除"))
    }
}
exports.BuffEffect = BuffEffect;
//# sourceMappingURL=ExtraEffectBase.js.map
