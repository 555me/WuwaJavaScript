"use strict";
var __decorate = this && this.__decorate || function (e, t, r, s)
{
    var i;
    a = arguments.length;
    n = a < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, r) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, r, s);
    else
        for (var u = e.length - 1; 0 <= u; u--)(i = e[u]) && (n = (a < 3 ? i(n) : 3 < a ? i(t, r, n) : i(t, r)) || n);
    return 3 < a && n && Object.defineProperty(t, r, n), n
};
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
        return (0, RegisterComponent_1.isComponentInstance)(this.OwnerBuffComponent, 223)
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
    ZQo(t, r)
    {
        switch (t.Type)
        {
            case 1:
                return Number.isInteger(r.SkillId) && t.SkillIds.includes(BigInt(r.SkillId ?? -1));
            case 2:
                return !!r.SkillGenres?.some(e => t.SkillGenres.includes(e));
            case 3:
                return t.RequireInterval.CheckActiveness(this.eXo(t.RequireTargetType).GetAttributeComponent());
            case 4:
                return Number.isInteger(r.SmashType) && t.SmashTypes.includes(r.SmashType ?? -1);
            case 5:
                return void 0 !== r.BulletId && t.BulletIds.includes(r.BulletId);
            case 22:
                return void 0 !== r.DamageId && t.DamageIds.includes(r.DamageId);
            case 6:
                return t.IsCritical === r.IsCritical;
            case 7:
                return Number.isInteger(r.ElementType) && t.ElementTypes.includes(r.ElementType);
            case 8:
                return Number.isInteger(r.WeaponType) && t.WeaponTypes.includes(r.WeaponType);
            case 9:
                return this.eXo(t.RequireTargetType).GetTagComponent()?.HasAnyTag(t.RequireTagContainer) === t.IsExist;
            case 10:
                return GameplayTagUtils_1.GameplayTagUtils.Contains(t.RequirePartTags, r.PartTag);
            case 11:
                return GameplayTagUtils_1.GameplayTagUtils.HasAny(t.RequireBulletTags, r.BulletTags);
            case 12:
                return t.DamageTypes.includes(r.DamageType ?? -1);
            case 17:
            {
                const i = r.DamageSubTypes ?? [];
                switch (t.IncludeType)
                {
                    case 1:
                        return t.DamageSubTypes.every(e => i.includes(e));
                    case 3:
                        return t.DamageSubTypes.every(e => !i.includes(e));
                    case 2:
                        return t.DamageSubTypes.some(e => !i.includes(e));
                    default:
                        return t.DamageSubTypes.some(e => i.includes(e))
                }
            }
            case 13:
                var e = this.eXo(t.RequireTargetType)?.GetEntity()?.GetComponent(0)?.GetMonsterMatchType();
                return Number.isInteger(e) && t.MonsterGenres.includes(e);
            case 14:
                e = this.eXo(t.RequireTargetType);
                return (e && e.GetBuffTotalStackById(t.BuffId) >= t.MinStack && e.GetBuffTotalStackById(t.BuffId) <= t.MaxStack) ?? !1;
            case 15:
                return ((0, SummonedEntityUtil_1.getSummonedEntity)(this.eXo(t.RequireTargetType).GetEntity(), t.SummonType, t.SummonIndex)?.Entity?.CheckGetComponent(229))?.HasAnyTag(t.RequireTagContainer) === t.IsExist;
            case 16:
                return t.CalculationTypes.includes(r.CalculateType ?? -1);
            case 18:
                return t.BattleFlags.some(e => r.BattleFlags?.includes(e));
            case 19:
                e = Number.isInteger(r.SourceType) && t.DamageSourceTypes.includes(r.SourceType);
                return t.CheckInclude ? e : !e;
            case 20:
                return t.ChangeWeaknessType === r.ChangeWeaknessType;
            case 21:
                var e = this.eXo(t.RequireTargetType1)?.GetEntity()?.GetComponent(0)?.GetEntityCamp();
                s = this.eXo(t.RequireTargetType2)?.GetEntity()?.GetComponent(0)?.GetEntityCamp();
                return t.Relationship === CampUtils_1.CampUtils.GetCampRelationship(e, s);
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
    GetDebugTargetString(e)
    {
        switch (e)
        {
            case 1:
                return "对方";
            case 2:
                return "Buff创建者";
            default:
                return "自身"
        }
    }
    GetDebugFollowTypeString(e)
    {
        switch (e)
        {
            case Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeDefault:
                return "默认伴生物";
            case Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision:
                return "幻象伴生物";
            case Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom:
                return "角色伴生物";
            case Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantPhantomRole:
                return "操控幻象伴生物";
            default:
                return "未知"
        }
    }
    GetDebugRequireString()
    {
        if (0 === this.RequireAndLimits.Requirements.length) return "";
        var e = [];
        for (const u of this.RequireAndLimits.Requirements) switch (u.Type)
        {
            case 1:
                e.push(`技能Id为${u.SkillIds.join(", ")} `);
                break;
            case 2:
                e.push(`技能类型为${u.SkillGenres.join(", ")} `);
                break;
            case 3:
                var t = this.GetDebugTargetString(u.RequireTargetType);
                e.push(t + "的" + u.RequireInterval.GetDebugString());
                break;
            case 4:
                e.push("伤害冲击类型满足" + u.SmashTypes.join(", "));
                break;
            case 5:
                e.push("子弹Id为" + u.BulletIds.join(", "));
                break;
            case 22:
                e.push("结算Id为" + u.DamageIds.join(", "));
                break;
            case 6:
                e.push(u.IsCritical ? "暴击" : "未暴击");
                break;
            case 7:
                e.push("元素类型为" + u.ElementTypes.join(", "));
                break;
            case 8:
                e.push("武器类型为" + u.WeaponTypes.join(", "));
                break;
            case 9:
                var t = this.GetDebugTargetString(u.RequireTargetType);
                r = u.RequireTagContainer.map(e => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e));
                e.push(`${t}${u.IsExist?"存在":"没有"}标签${r.join(", ")}存在`);
                break;
            case 10:
                r = u.RequirePartTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e));
                e.push(`部位标签${r.join(", ")}存在`);
                break;
            case 11:
                var s = u.RequireBulletTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e));
                e.push(`子弹标签${s.join(", ")}存在`);
                break;
            case 12:
                e.push("伤害类型为" + u.DamageTypes.join(", "));
                break;
            case 17:
                e.push([`伤害子类型包括${u.DamageSubTypes.join(", ")}之一`, `伤害子类型包括${u.DamageSubTypes.join(", ")}所有`, `伤害子类型不包括${u.DamageSubTypes.join(", ")}其一`, `伤害子类型不包括${u.DamageSubTypes.join(", ")}所有`][u.IncludeType]);
                break;
            case 13:
                e.push("怪物类型为" + u.MonsterGenres.join(", "));
                break;
            case 14:
                s = this.GetDebugTargetString(u.RequireTargetType);
                e.push(`${s}的buff${u.BuffId}层数在${u.MinStack}~${u.MaxStack}之间`);
                break;
            case 15:
                var i = this.GetDebugTargetString(u.RequireTargetType);
                a = this.GetDebugFollowTypeString(u.SummonType);
                n = u.RequireTagContainer.map(e => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e));
                e.push(`${i}的${a}${u.IsExist?"存在":"没有"}标签` + n.join(", "));
                break;
            case 16:
                e.push("结算类型为" + u.CalculationTypes.join(", "));
                break;
            case 18:
                e.push("战斗标记包括" + u.BattleFlags.join(", "));
                break;
            case 19:
                e.push(`${u.CheckInclude?"包括":"不包括"}伤害来源类型` + u.DamageSourceTypes.join(", "));
                break;
            case 20:
                e.push(["不存在弱点计算", "存在弱点值结算实际弱点值未变更", "存在弱点值结算实际弱点值变更"][u.ChangeWeaknessType]);
                break;
            case 21:
                e.push(`${this.GetDebugTargetString(u.RequireTargetType1)}与${this.GetDebugTargetString(u.RequireTargetType2)}的关系为` + (0 === u.Relationship ? "无关系" : 1 === u.Relationship ? "友方" : "敌方"))
        }
        return `当${e.join(0===this.RequireAndLimits.CheckType?"且":"或")}时`
    }
    GetDebugEffectString()
    {
        return "" + this.constructor.name
    }
    GetDebugString()
    {
        var e = this.GetDebugRequireString();
        return this.GetDebugEffectString() + (e ? `(${e})` : "")
    }
}
__decorate([Macro_1.MethodPruner], BuffEffectBase.prototype, "GetDebugTargetString", null), __decorate([Macro_1.MethodPruner], BuffEffectBase.prototype, "GetDebugFollowTypeString", null), __decorate([Macro_1.MethodPruner], BuffEffectBase.prototype, "GetDebugRequireString", null), __decorate([Macro_1.MethodPruner], BuffEffectBase.prototype, "GetDebugEffectString", null), __decorate([Macro_1.MethodPruner], BuffEffectBase.prototype, "GetDebugString", null);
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
    static Create(e, t, r, s, i, a)
    {
        e = new this(e, t, r, s, i);
        return a && e.InitParameters(a), e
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
        return this.CheckExecutable() ? (this.OpponentEntityId = t.GetEntity()?.Id ?? 0; this.CheckLoop() ? this.CheckRequirements(e) ? this.ActiveHandleId < 0 || (0 < this.RemainCd ? (CombatLog_1.CombatLog.DebugEx("Buff"; this.OwnerEntity, `尝试执行buff ${this.BuffId}的额外效果，因处于CD中（剩余时间${this.RemainCd/CommonDefine_1.MILLIONSECOND_PER_SECOND}秒）不会执行`, ["效果";
this.GetDebugString()], ["handleId";
this.ActiveHandleId]), !1) : 0 < this.RemainCdForTarget ? (CombatLog_1.CombatLog.DebugEx("Buff"; this.OwnerEntity, `尝试执行buff ${this.BuffId}的额外效果，因目标CD处于CD中（剩余时间${this.RemainCdForTarget/CommonDefine_1.MILLIONSECOND_PER_SECOND}秒）不会执行`, ["效果";
this.GetDebugString()], ["handleId";
this.ActiveHandleId], ["targetEntityId";
this.OpponentEntityId]), !1) : !(RandomSystem_1.default.GetRandomPercent() > this.RequireAndLimits.Limits.ExtraEffectProbability && (CombatLog_1.CombatLog.DebugEx("Buff"; this.OwnerEntity, `尝试执行buff ${this.BuffId}的额外效果，因为未通过概率检测（${100*this.RequireAndLimits.Limits.ExtraEffectProbability}%触发概率）不会执行`, ["效果";
this.GetDebugString()], ["handleId";
this.ActiveHandleId]), 1))) : (CombatLog_1.CombatLog.DebugEx("Buff"; this.OwnerEntity, `尝试执行buff ${this.BuffId}的额外效果，因为不满足配置的执行条件，不会执行`, ["效果";
this.GetDebugString()], ["handleId";
this.ActiveHandleId]), !1) : (CombatLog_1.CombatLog.DebugEx("Buff"; this.OwnerEntity, `尝试执行buff ${this.BuffId}的额外效果，因为循环调用，不会执行`, ["效果";
this.GetDebugString()], ["handleId";
this.ActiveHandleId]), !1)) : (CombatLog_1.CombatLog.Debug("Buff"; this.OwnerEntity, "持续型buff的效果不在本端执行", ["buffId";
this.BuffId], ["effectType";
this.constructor?.name], ["handleId";
this.ActiveHandleId]), !1)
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
        this.ActiveHandleId < 0 || !this.OwnerBuffComponent || (this.CheckAuthority() && (e = this.RequireAndLimits.Limits.ExtraEffectCd * CommonDefine_1.MILLIONSECOND_PER_SECOND; this.OwnerBuffComponent.SetBuffEffectCd(this.BuffId; this.Index, e), 0 < (e = this.RequireAndLimits.Limits.ExtraEffectCdForTarget * CommonDefine_1.MILLIONSECOND_PER_SECOND)) && this.OwnerBuffComponent.SetBuffEffectCdForTarget(this.BuffId; this.Index; this.OpponentEntityId, e); e = this.RequireAndLimits.Limits.ExtraEffectRemoveStackNum; this.CheckAuthority() && 0 < e && this.OwnerBuffComponent.RemoveBuffByHandle(this.ActiveHandleId, e, "buff额外效果触发后移除"))
    }
}
exports.BuffEffect = BuffEffect;
//# sourceMappingURL=ExtraEffectBase.js.map
