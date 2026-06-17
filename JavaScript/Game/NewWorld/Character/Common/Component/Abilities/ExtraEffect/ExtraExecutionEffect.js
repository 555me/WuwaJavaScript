"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AdjacentBuffStackToAttribute = exports.BuffMapper = exports.ModifyTeamMemberBuff = exports.RemoveBuffByFilter = exports.ModifySlotSpecialEnergy = exports.ModifyFuLuoLuoSpecialEnergy = exports.ChangeBuffStackCount = exports.StartBattleQte = exports.InvokePeriod = exports.ConvertBuffToAnother = exports.PeriodAddBuffToAdjacentEntity = exports.QteExecution = exports.ExecuteAddBulletByTagStackCount = exports.ExecuteAddBulletByStackCount = exports.ExecuteAddBuffByStackCount = exports.ExecuteBulletOrBuff = exports.PhantomAssistExecution = exports.AddBuffToAdjacentRoleExecution = exports.ExtendBuffDurationExecution = exports.CdReduceExecution = exports.DamageExecution = exports.AddEnergyExecution = exports.ModifyFormationAttributeExecution = exports.ReviveExecution = exports.InitExecution = exports.PeriodExecution = exports.BuffExecution = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
RegisterComponent_1 = require("../../../../../../../Core/Entity/RegisterComponent");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../../../Common/TimeUtil");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
FormationAttributeController_1 = require("../../../../../../Module/Abilities/FormationAttributeController");
CooperationController_1 = require("../../../../../../Module/Battle/Cooperation/CooperationController");
CombatMessage_1 = require("../../../../../../Module/CombatMessage/CombatMessage");
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CampUtils_1 = require("../../../Blueprint/Utils/CampUtils");
AbilityUtils_1 = require("../AbilityUtils");
ActiveBuffConfigs_1 = require("../Buff/ActiveBuffConfigs");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
CharacterDamageCalculations_1 = require("../CharacterDamageCalculations");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class BuffExecution extends ExtraEffectBase_1.BuffEffectBase
{

    constructor()
    {

        super(...arguments);
        this.Buff = void 0;
        this.Index = 0;
        this.TargetType = 0
    }
    static Create(t, e, s, i)
    {

        s = new this(s);
        return s.BuffId = t;
        s.Index = e, i && s.InitParameters(i), s
    }
    CheckExecutable()
    {

        return !!this.OwnerBuffComponent?.HasBuffAuthority()
    }
    Check(t)
    {

        return !!this.CheckExecutable() && (this.OpponentEntityId = this.OwnerBuffComponent.GetEntity()?.Id ?? 0, !!this.CheckRequirements(t))
    }
    SetExecuteContext(t)
    {

        this.Level = t.Level;
        var e;
        s = (this.Buff = t).GetOwnerBuffComponent();
        return s ? (e = t.GetInstigatorBuffComponent(); this.OwnerBuffComponent = s, e && (this.InstigatorEntityId = t.GetInstigator().Id), !0) : (CombatLog_1.CombatLog.Warn("Buff", void 0, "设置执行效果上下文失败", ["handle", t?.Handle], ["buffId", t?.Id]), !1)
    }
    ClearExecuteContext()
    {

        this.OwnerBuffComponent = void 0;
        this.Buff = void 0
    }
    TryExecute(t, ...e)
    {

        return !(!this.CheckLoop() || !this.SetExecuteContext(t) || !this.Check(
        {}) || (this.LoopLock = Time_1.Time.Frame; this.OnExecute(...e); this.LoopLock = -1; this.ClearExecuteContext(), 0))
    }
    GetEffectTarget()
    {

        switch (this.TargetType)
        {

            case 0:
                return this.OwnerBuffComponent;
            case 1:
                return this.InstigatorBuffComponent;
            default:
                return
        }
    }
    OnBuffAddedCallback(t, e)
    {}
    OnPeriodCallback(t)
    {}
    OnBuffStackOverflow(t, e, s, i)
    {

        this.SetExecuteContext(t) && (this.DoBuffStackOverflow(e, s, i); this.ClearExecuteContext())
    }
    BuffEffectExecutePush()
    {

        var t;
        e = this.ExactOwnerEntity;
        e ? ((t = Protocol_1.Aki.Protocol.Vzd.create()).cVn = this.Buff.Handle; t.c5n = this.Index, CombatMessage_1.CombatNet.Send(15781, e, t)) : CombatLog_1.CombatLog.Warn("Buff", void 0, "[Buff]EffectExecutePush失败", ["buffId";
this.BuffId])
    }
}
class PeriodExecution extends(exports.BuffExecution = BuffExecution)
{

    OnPeriodCallback(t)
    {

        this.TryExecute(t)
    }
}
exports.PeriodExecution = PeriodExecution;
class InitExecution extends BuffExecution
{

    OnBuffAddedCallback(t, e)
    {

        this.TryExecute(t, e)
    }
}
exports.InitExecution = InitExecution;
class ReviveExecution extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.HealRate = -0;
        this.HealValue = 0
    }
    InitParameters(t)
    {

        this.HealRate = Number(t.ExtraEffectParameters[0] ?? 0) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
        this.HealValue = Number(t.ExtraEffectParameters[1] ?? 0)
    }
    OnExecute()
    {

        var t = this.OwnerBuffComponent?.GetEntity();
        e = t?.GetComponent(0).GetPlayerId() ?? 0;
        2 !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentGroupLivingState(e) && (t?.CheckGetComponent(206))?.ExecuteRevive()
    }
}
exports.ReviveExecution = ReviveExecution;
class ModifyFormationAttributeExecution extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.AttributeId = 0;
        this.Rate = -0;
        this.Value = 0;
        this.Overlay = !1
    }
    InitParameters(t)
    {

        this.AttributeId = Number(t.ExtraEffectParameters[0]);
        this.Rate = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
        this.Value = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters2; this.Level, 0);
        this.Overlay = 1 === Number(t.ExtraEffectParameters[1] ?? 0)
    }
    OnExecute()
    {

        var t = FormationAttributeController_1.FormationAttributeController.GetMax(this.AttributeId);
        this.Overlay ? FormationAttributeController_1.FormationAttributeController.SetValue(this.AttributeId, t * this.Rate + this.Value) : FormationAttributeController_1.FormationAttributeController.AddValue(this.AttributeId, t * this.Rate + this.Value)
    }
}
exports.ModifyFormationAttributeExecution = ModifyFormationAttributeExecution;
class AddEnergyExecution extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.AddValue = 0
    }
    InitParameters(t)
    {

        this.AddValue = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0)
    }
    OnExecute()
    {

        var t = this.OwnerBuffComponent?.GetAttributeComponent();
        if (t)
        {

            const h = t.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyEfficiency) / CharacterAttributeTypes_1.PER_TEN_THOUSAND;
            var e = CharacterAttributeTypes_1.EAttributeId.Proto_Energy;
            s = this.AddValue;
            const u = s * h;
            if (t.AddBaseValue(e, u), t.Entity?.CheckGetComponent(188)?.IsInGame)
            {

                var i = CharacterDamageCalculations_1.ENERGY_SHARE_RATE / CharacterAttributeTypes_1.PER_TEN_THOUSAND;
                for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0))
                {

                    var r = a?.Entity?.CheckGetComponent(188);
                    o = a?.Entity?.CheckGetComponent(185);
                    if (r && !r.IsInGame && o)
                    {

                        const h = o.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyEfficiency) / CharacterAttributeTypes_1.PER_TEN_THOUSAND;
                        u = s * h;
                        o.AddBaseValue(e, u * i)
                    }
                }
            }
        }
    }
}
exports.AddEnergyExecution = AddEnergyExecution;
class DamageExecution extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.DamageIdList = void 0
    }
    InitParameters(e)
    {

        this.DamageIdList = new Array(e.ExtraEffectParameters.length);
        for (let t = 0; t < e.ExtraEffectParameters.length; t++)
        {

            var s = [];
            for (const i of e.ExtraEffectParameters[t].split("|")) s.push(BigInt(i.split("#")[0]));
            this.DamageIdList[t] = s
        }
    }
    OnExecute()
    {

        var t = this.Buff.StackCount;
        t = AbilityUtils_1.AbilityUtils.GetLevelValue(this.DamageIdList, t, []);
        if (this.OwnerBuffComponent)
        {

            var e = this.OwnerBuffComponent.GetEntity()?.CheckGetComponent(21);
            s = this.OwnerBuffComponent.GetActorComponent()?.ActorLocation;
            i = this.InstigatorEntity?.Valid ? this.InstigatorEntity.Entity : this.OwnerEntity;
            if (e && s && i && i.IsInit)
                for (const r of t) e.ExecuteBuffDamage(
                {

                    DamageDataId: r,
                    SkillLevel: this.Level,
                    Attacker: i,
                    HitPosition: s,
                    BuffId: this.BuffId
                },
                {}; this.Buff.MessageId);
            else CombatLog_1.CombatLog.Warn("Buff"; this.OwnerEntity, "结算触发异常", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId], ["damageComponent", !e], ["hitPosition", !s], ["attacker", !i], ["IsInit", i?.IsInit])
        }
        else CombatLog_1.CombatLog.Warn("Buff"; this.OwnerEntity, "触发结算异常,OwnerBuffComponent为空", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId])
    }
}
exports.DamageExecution = DamageExecution;
class CdReduceExecution extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.KXo = void 0;
        this.QXo = 0;
        this.XXo = void 0;
        this.$Xo = void 0
    }
    InitParameters(t)
    {

        var e = t.ExtraEffectParameters;
        this.KXo = e[0]?.split("#") ?? [];
        this.QXo = Number(e[1] ?? 0);
        this.XXo = t.ExtraEffectGrowParameters1;
        this.$Xo = t.ExtraEffectGrowParameters2
    }
    OnExecute()
    {

        var t = this.ExactOwnerEntity.GetComponent(225)?.GetTargetComponents(223) ?? [];
        e = AbilityUtils_1.AbilityUtils.GetLevelValue(this.XXo; this.Level, 0) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
        s = AbilityUtils_1.AbilityUtils.GetLevelValue(this.$Xo; this.Level, 0);
        for (const i of t)
            if (i) switch (this.QXo)
            {

                case 0:
                    i.ModifyCdTime(this.KXo, -s, -e);
                    break;
                case 1:
                    i.ModifyCdTimeBySkillGenres(this.KXo, -s, -e)
            }
    }
}
exports.CdReduceExecution = CdReduceExecution;
class ExtendBuffDurationExecution extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.jQo = [];
        this.YXo = void 0;
        this.JXo = void 0;
        this.zXo = void 0
    }
    InitParameters(t)
    {

        var e = t.ExtraEffectParameters;
        this.TargetType = Number(e[0]);
        this.jQo = e[1].split("#").map(t => Number(t));
        this.zXo = e[2]?.split("#").map(t => Number(t));
        this.YXo = t.ExtraEffectGrowParameters1;
        this.JXo = t.ExtraEffectGrowParameters2
    }
    OnExecute()
    {

        var t = this.GetEffectTarget();
        if (t?.HasBuffAuthority())
        {

            var e = AbilityUtils_1.AbilityUtils.GetLevelValue(this.YXo; this.Level, 0) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
            s = AbilityUtils_1.AbilityUtils.GetLevelValue(this.JXo; this.Level, 0) * TimeUtil_1.TimeUtil.Millisecond;
            for (const o of this.jQo)
            {

                var i = t.GetBuffById(o);
                if (i)
                {

                    var r = i.GetRemainDuration();
                    if (0 < r)
                    {

                        let t = Math.max(r * (1 + e) + s, ActiveBuffConfigs_1.MIN_BUFF_REMAIN_DURATION);
                        this.zXo?.[0] && (t = Math.max(t; this.zXo[0] * TimeUtil_1.TimeUtil.Millisecond));
                        this.zXo?.[1] && (t = Math.min(t; this.zXo[1] * TimeUtil_1.TimeUtil.Millisecond));
                        i.SetDuration(t)
                    }
                }
            }
        }
    }
}
exports.ExtendBuffDurationExecution = ExtendBuffDurationExecution;
class AddBuffToAdjacentRoleExecution extends InitExecution
{

    constructor()
    {

        super(...arguments);
        this.ApplyBuffId = [];
        this.Distance = 0;
        this.ApplyRoleFormationType = void 0
    }
    CheckExecutable()
    {

        return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
    }
    InitParameters(t)
    {

        this.Distance = Number(t.ExtraEffectParameters[0]);
        this.ApplyRoleFormationType = 1 < t.ExtraEffectParameters.length ? t.ExtraEffectParameters[1].split("#").map(t => Number(t)) : [0, 1, 2];
        this.ApplyBuffId = 2 < t.ExtraEffectParameters.length ? t.ExtraEffectParameters[2].split("#").map(t => Number(t)) : [this.BuffId]
    }
    OnExecute(t)
    {

        if (t)
        {

            var e = this.OwnerBuffComponent?.GetEntity();
            s = e?.GetComponent(0).GetPlayerId() ?? 0;
            t = ModelManager_1.ModelManager.CreatureModel.GetScenePlayerData(s)?.GetLocation();
            if (e && t)
                for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItemsInRange(t; this.Distance))
                    if (r.GetPlayerId() !== s)
                    {

                        var i = r.EntityHandle;
                        if (i && i.Entity.GetComponent(0).IsRole() && i.Id !== e.Id)
                            for (const o of this.ApplyBuffId) i.Entity.GetComponent(187).AddIterativeBuff(o; this.Buff, void 0, !1, `Buff${

this.BuffId
}的额外效果导致的共享添加`)
                    }
        }
    }
}
exports.AddBuffToAdjacentRoleExecution = AddBuffToAdjacentRoleExecution;
class PhantomAssistExecution extends InitExecution
{

    constructor()
    {

        super(...arguments);
        this.ZXo = Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeDefault;
        this.e$o = 0;
        this.wmo = 0;
        this.t$o = 2
    }
    CheckExecutable()
    {

        return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
    }
    InitParameters(t)
    {

        t = t.ExtraEffectParameters;
        this.ZXo = Number(t[0]);
        this.e$o = Number(t[1]);
        this.wmo = Number(t[2]);
        this.t$o = Number(t[3])
    }
    OnExecute(t)
    {

        var e = this.OwnerBuffComponent.GetEntity();
        e = e ? PhantomUtil_1.PhantomUtil.GetSummonedEntity(e; this.ZXo; this.e$o) : void 0;
        e && e.Entity.GetComponent(45).BeginSkillAsync(this.wmo,
        {

            Target: this.i$o()?.Entity,
            Reason: "PhantomAssistExecution.OnExecute"
        })
    }
    i$o()
    {

        let t = void 0;
        switch (this.t$o)
        {

            case 0:
                var e = this.OwnerBuffComponent?.GetSkillComponent();
                t = e?.SkillTarget;
                break;
            case 1:
                t = this.OwnerBuffComponent?.GetEntity()?.GetComponent(36)?.GetCurrentTarget();
                break;
            case 2:
                t = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.OwnerBuffComponent?.GetEntity())
        }
        return t
    }
}
exports.PhantomAssistExecution = PhantomAssistExecution;
const DEFAULT_PASSIVE_BULLET_TIMES = 1;
DEFAULT_PASSIVE_BUFF_ADD_TIMES = 0;
DEFAULT_PASSIVE_BUFF_REMOVE_TIMES = -1;
class ExecuteBulletOrBuff extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.GoalType = 0;
        this.Ids = [];
        this.Times = void 0;
        this.BulletPosType = 0;
        this.ProcessBulletId = (e, s, t) =>
        {

            var i = this.GetBulletTarget().GetActorComponent().ActorTransform;
            r = this.InstigatorEntity?.Entity?.GetComponent(3)?.Actor;
            if (r)
            {

                var o = this.Buff.MessageId;
                for (let t = 0; t < s; t++) ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(r, String(e), i,
                {

                    SyncType: 1,
                    CreateOnAuthority: !1
                }, o)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 19, "尝试执行添加子弹的额外效果时找不到对应的buff施加者", ["buffId";
this.BuffId], ["持有者";
this.OwnerBuffComponent?.GetDebugName()])
        };
        this.o$o = (t, e, s) =>
        {

            s.AddIterativeBuff(t; this.Buff, e, !0, `瞬间型额外效果迭代添加（前置buff Id=${

this.BuffId
}）`)
        };
        this.r$o = (t, e, s) =>
        {

            s.RemoveBuff(t, e, `瞬间型额外效果移除（前置buff Id=${

this.BuffId
}）`)
        }
    }
    InitParameters(t)
    {

        t = t.ExtraEffectParameters;
        this.TargetType = 0;
        this.GoalType = Number(t[0]);
        this.Ids = t[1].split("#").map(t => Number(t));
        this.Times = t[2]?.split("#").map(t => Number(t)) ?? [];
        this.BulletPosType = Number(t[3] ?? 0)
    }
    OnExecute()
    {

        switch (this.GoalType)
        {

            case 0:
                this.ExecutePerId(this.o$o);
                break;
            case 1:
                this.ExecutePerId(this.ProcessBulletId);
                break;
            case 2:
                this.ExecutePerId(this.r$o)
        }
    }
    GetBulletTarget()
    {

        switch (this.BulletPosType)
        {

            case 0:
                return this.OwnerBuffComponent;
            case 1:
                return this.OpponentBuffComponent;
            case 2:
                return this.InstigatorBuffComponent;
            case 3:
                return this.GetBuffHolderSkillTarget();
            default:
                return
        }
    }
    GetBuffHolderSkillTarget()
    {

        var t = this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(45)?.SkillTarget;
        return t ? t.Entity.CheckGetComponent(225) : this.OwnerBuffComponent
    }
    ExecutePerId(s)
    {

        for (let e = 0; e < this.Ids.length; e++)
        {

            let t = this.GetEffectTarget();
            (t = (0, RegisterComponent_1.isComponentInstance)(t, 214) ? t.GetCurrentBuffComponent() : t) && s(this.Ids[e]; this.n$o(e), t)
        }
    }
    n$o(t)
    {

        var e = this.Times;
        switch (this.GoalType)
        {

            case 0:
                return AbilityUtils_1.AbilityUtils.GetArrayValue(e, t, DEFAULT_PASSIVE_BUFF_ADD_TIMES);
            case 1:
                return AbilityUtils_1.AbilityUtils.GetArrayValue(e, t, DEFAULT_PASSIVE_BULLET_TIMES);
            case 2:
                return AbilityUtils_1.AbilityUtils.GetArrayValue(e, t, DEFAULT_PASSIVE_BUFF_REMOVE_TIMES)
        }
        return 0
    }
}
exports.ExecuteBulletOrBuff = ExecuteBulletOrBuff;
class ExecuteAddBuffByStackCount extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.Ids = void 0
    }
    InitParameters(t)
    {

        this.TargetType = 0;
        var e = t.ExtraEffectParameters;
        this.Ids = new Array(e.length);
        for (let t = 0; t < e.length; t++) this.Ids[t] = e[t].split("#").map(t => Number(t))
    }
    OnExecute()
    {

        var t = this.Buff.StackCount;
        t = AbilityUtils_1.AbilityUtils.GetLevelValue(this.Ids, t, []);
        e = this.OwnerBuffComponent;
        if (e)
            for (const s of t) e.AddIterativeBuff(s; this.Buff, 1, !0, `因为其它瞬间型buff额外效果迭代添加（前置buff Id=${

this.BuffId
}）`);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 19, "尝试执行添加buff的额外效果时找不到对应的buff接收者", ["buffId";
this.BuffId], ["持有者";
this.Buff?.GetOwnerDebugName()], ["施加者";
this.Buff.InstigatorId])
    }
}
exports.ExecuteAddBuffByStackCount = ExecuteAddBuffByStackCount;
class ExecuteAddBulletByStackCount extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.Ids = void 0;
        this.BulletPosType = 0
    }
    InitParameters(t)
    {

        this.TargetType = 0;
        var e = t.ExtraEffectParameters;
        this.BulletPosType = Number(e[0]);
        this.Ids = new Array(e.length - 1);
        for (let t = 1; t < e.length; t++) this.Ids[t - 1] = e[t].split("#").map(t => t.trim())
    }
    OnExecute()
    {

        var t = this.Buff.StackCount;
        t = AbilityUtils_1.AbilityUtils.GetLevelValue(this.Ids, t, []);
        e = this.GetBulletTarget()?.GetActorComponent()?.ActorTransform;
        s = this.InstigatorBuffComponent?.GetActorComponent()?.Entity;
        if (s && e)
        {

            var i = this.Buff.MessageId;
            for (const r of t) ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(s, r, e,
            {

                SyncType: 1,
                CreateOnAuthority: !1
            }, i)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 19, "尝试执行添加子弹的额外效果时找不到对应的buff施加者或接收者", ["buffId";
this.BuffId], ["持有者";
this.Buff?.GetOwnerDebugName()], ["施加者";
this.Buff.InstigatorId])
    }
    GetBulletTarget()
    {

        switch (this.BulletPosType)
        {

            case 0:
                return this.OwnerBuffComponent;
            case 1:
                return this.OpponentBuffComponent;
            case 2:
                return this.InstigatorBuffComponent;
            case 3:
                return this.GetBuffHolderSkillTarget();
            default:
                return
        }
    }
    GetBuffHolderSkillTarget()
    {

        var t = this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(45)?.SkillTarget;
        return t ? t.Entity.CheckGetComponent(225) : this.OwnerBuffComponent
    }
}
exports.ExecuteAddBulletByStackCount = ExecuteAddBulletByStackCount;
class ExecuteAddBulletByTagStackCount extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.BulletCreateInfos = void 0;
        this.BulletPosType = 0;
        this.TagIdGetStackCount = 0
    }
    InitParameters(t)
    {

        this.TargetType = 0;
        var e = t.ExtraEffectParameters;
        this.BulletPosType = Number(e[0]);
        this.TagIdGetStackCount = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e[1]);
        this.BulletCreateInfos = new Array(e.length - 2);
        for (let t = 2; t < e.length; t++)
        {

            var s = e[t].split("#").map(t => t.trim());
            s.length < 3 ? Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 20, "ExecuteAddBulletByTagStackCount的参数个数错误", ["BuffId";
this.BuffId], ["参数", e]) : this.BulletCreateInfos[t - 2] = s
        }
    }
    OnExecute()
    {

        var t = (this.OwnerEntity?.GetComponent(220))?.GetTagCount(this.TagIdGetStackCount);
        if (!t || t < 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 20, "ExecuteAddBulletByTagStackCount指定的Tag在持有者身上不存在", ["BuffId";
this.BuffId], ["持有者";
this.Buff.GetOwnerDebugName()], ["Tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.TagIdGetStackCount)], ["StackCount", t]);
        else
        {

            var e = this.GetBulletTarget()?.GetActorComponent()?.ActorTransform;
            if (e && this.BulletCreateInfos)
            {

                var s = this.Buff.MessageId;
                for (const h of this.BulletCreateInfos)
                {

                    var i = Number(h[0]);
                    r = h[1];
                    if (this.CompareStackCount(r, t, i))
                        for (let t = 2; t < h.length; t++)
                        {

                            var o = h[t];
                            ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(this.OwnerEntity, o, e,
                            {

                                SyncType: 1,
                                CreateOnAuthority: !1
                            }, s)
                        }
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 20, "ExecuteAddBulletByTagStackCount尝试执行添加子弹的额外效果时找不到对应的buff施加者或接收者", ["BuffId";
this.BuffId], ["持有者";
this.Buff?.GetOwnerDebugName()], ["BulletCreateInfos";
this.BulletCreateInfos])
        }
    }
    CompareStackCount(t, e, s)
    {

        switch (t)
        {

            case ">":
                return s < e;
            case ">=":
                return s <= e;
            case "<":
                return e < s;
            case "<=":
                return e <= s;
            case "==":
                return e === s;
            case "!=":
                return e !== s;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 20, "ExecuteAddBulletByTagStackCount的比较运算符错误", ["buffId";
this.BuffId], ["operator", t]), !1
        }
    }
    GetBulletTarget()
    {

        switch (this.BulletPosType)
        {

            case 0:
                return this.OwnerBuffComponent;
            case 1:
                return this.OpponentBuffComponent;
            case 2:
                return this.InstigatorBuffComponent;
            case 3:
                return this.GetBuffHolderSkillTarget();
            default:
                return
        }
    }
    GetBuffHolderSkillTarget()
    {

        var t = this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(45)?.SkillTarget;
        return t ? t.Entity.CheckGetComponent(225) : this.OwnerBuffComponent
    }
}
exports.ExecuteAddBulletByTagStackCount = ExecuteAddBulletByTagStackCount;
class QteExecution extends InitExecution
{

    constructor()
    {

        super(...arguments);
        this.$fa = 0;
        this.xtc = !1
    }
    InitParameters(t)
    {

        this.$fa = Number(t.ExtraEffectParameters?.[0] ?? 0), t.ExtraEffectParameters && !StringUtils_1.StringUtils.IsEmpty(t.ExtraEffectParameters[1]) && (this.xtc = 0 < Number(t.ExtraEffectParameters[1]))
    }
    OnExecute(t)
    {

        var e = this.OwnerEntity;
        if (e?.Valid && e?.IsInit)
        {

            var s = e.Id;
            i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(s,
            {

                ParamType: 1
            });
            if (i?.IsMyRole())
            {

                var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
                if (r?.Valid && r?.IsInit)
                {

                    if (s !== r.Id)
                    {

                        s = e.GetComponent(108)?.GetQteTagData();
                        if (s)
                        {

                            if (this.xtc || !s.ChangeRole && !s.ChangeRoleOnQte)
                            {

                                e = 0 < this.$fa;
                                s = r.GetComponent(220);
                                e || s.TagContainer.UpdateExactTag(2, 2014048239, 1);
                                try
                                {

                                    CooperationController_1.CooperationController.TryCooperate(i.GetCreatureDataId())
                                }
                                catch (t)
                                {

                                    t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 48, "执行Qte额外效果出现异常", t, ["CreatureDataId";
i.GetCreatureDataId()], ["Error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 48, "执行Qte额外效果出现异常", ["CreatureDataId";
i.GetCreatureDataId()], ["Error", t])
                                }
                                e || s.TagContainer.UpdateExactTag(2, 2014048239, -1)
                            }
                        }
                        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 48, "执行Qte额外效果时，Buff持有者无Qte配置", ["buffId";
this.BuffId], ["持有者";
this.OwnerBuffComponent?.GetDebugName()])
                    }
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 48, "执行Qte额外效果时，编队当前角色不合法", ["buffId";
this.BuffId], ["持有者";
this.OwnerBuffComponent?.GetDebugName()])
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 48, "执行Qte额外效果时，Buff持有者不合法", ["buffId";
this.BuffId], ["持有者";
this.OwnerBuffComponent?.GetDebugName()])
    }
}
exports.QteExecution = QteExecution;
class PeriodAddBuffToAdjacentEntity extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.nJo = 0;
        this.axl = [];
        this.jQo = [];
        this.otc = !1;
        this.eue = [];
        this.lxl = "";
        this.hxl = !1;
        this.ilg = !1;
        this.aSp = !1
    }
    InitParameters(t)
    {

        t = t.ExtraEffectParameters;
        !t || t.length < 2 || (this.nJo = Number(t[0]); this.jQo = t[1].split("#").map(t => Number(t.trim())); this.axl = t[2] ? t[2].split("#").map(t => Number(t.trim())) : [0, 2]; this.ilg = 1 === Number(t[3] ?? 0); this.aSp = 1 === Number(t[4] ?? 0); this.hxl = this.axl.some(t => 0 === t || 3 === t || 2 === t); this.lxl = `Buff${

this.BuffId
}的光环额外效果导致的共享添加`)
    }
    CheckExecutable()
    {

        return !ModelManager_1.ModelManager.GameModeModel?.IsMulti || !!this.OwnerBuffComponent?.HasBuffAuthority()
    }
    OnExecute()
    {

        var e = this.OwnerEntity;
        t = e?.GetComponent(1)?.ActorLocationProxy;
        s = e?.GetComponent(0);
        if (t && s)
        {

            var i = this.InstigatorEntity?.Entity;
            r = i?.CheckGetComponent(0);
            if (this.hxl && !r) this.otc || (CombatLog_1.CombatLog.Warn("Buff", e, "光环效果指定了施加者阵营判断，但施加者不合法", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId]); this.otc = !0);
            else
            {

                var o = r?.GetEntityCamp();
                h = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(t; this.nJo, 496; this.eue); s.GetEntityCamp());
                for (const x of this.eue)
                {

                    let t = !1;
                    var u = x.Entity;
                    if (u && u.Valid && u.IsInit)
                    {

                        var a = u?.GetComponent(0);
                        n = u?.GetComponent(187);
                        if (u && a && n)
                        {

                            var f = a.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Player ? 0 : a.GetEntityCamp();
                            for (const b of this.axl)
                                if (this.CheckCamp(b, u.Id, f, i?.Id, o, e.Id, h))
                                {

                                    t = !0;
                                    break
                                } if (t)
                            {

                                var c = this.ilg ? this.Buff?.StackCount : void 0;
                                l = this.Buff?.InstigatorId;
                                for (const m of this.jQo)
                                {

                                    var d = n.GetBuffApplyTarget(m, l);
                                    !d || this.aSp && d.HasBuff(m) || n.AddIterativeBuff(m; this.Buff, c, !1; this.lxl)
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    CheckCamp(t, e, s, i, r, o, h)
    {

        switch (t)
        {

            case 0:
                return e === i;
            case 1:
                return e === o;
            case 2:
                return e !== i && 1 === CampUtils_1.CampUtils.GetCampRelationship(r, s);
            case 3:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(r, s);
            case 4:
                return e !== o && 1 === CampUtils_1.CampUtils.GetCampRelationship(h, s);
            case 5:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(h, s)
        }
        return !1
    }
    GetDebugEffectString()
    {

        var t = this.axl.map(t =>
        {

            switch (t)
            {

                case 0:
                    return "施加者";
                case 1:
                    return "持有者";
                case 2:
                    return "施加者的友方";
                case 3:
                    return "施加者的敌方";
                case 4:
                    return "持有者的友方";
                case 5:
                    return "持有者的敌方";
                default:
                    return "Unknown"
            }
        });
        e = this.ilg ? "（传递层数）" : "";
        s = this.aSp ? "（不重复添加）" : "";
        return `为${

(this.nJo/100).toFixed(1)
}m内的${

t.join("、")
}附加Buff` + this.jQo.join(",") + e + s
    }
}
exports.PeriodAddBuffToAdjacentEntity = PeriodAddBuffToAdjacentEntity;
class ConvertBuffToAnother extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.sK_ = [];
        this.aK_ = 0;
        this.t3g = !1
    }
    InitParameters(t)
    {

        t = t.ExtraEffectParameters ?? [];
        this.sK_ = t[0]?.split("#").map(t => Number(t)) ?? [];
        this.aK_ = Number(t[1] ?? 0);
        this.t3g = 1 === Number(t[2] ?? 0)
    }
    OnExecute()
    {

        var e = this.OwnerBuffComponent;
        if (e)
        {

            let t = 0;
            for (const s of this.sK_) t += e.GetBuffTotalStackById(s);
            if (!this.t3g)
                for (const i of this.sK_) e.RemoveBuff(i, -1, "Buff转换效果");
            0 !== t && 0 < this.aK_ && e.AddIterativeBuff(this.aK_; this.Buff, t, !0, "Buff转换效果")
        }
    }
}
exports.ConvertBuffToAnother = ConvertBuffToAnother;
class InvokePeriod extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.sK_ = []
    }
    InitParameters(t)
    {

        t = t.ExtraEffectParameters ?? [];
        this.sK_ = t[0]?.split("#").map(t => Number(t)) ?? []
    }
    OnExecute()
    {

        for (const e of this.ExactOwnerEntity.CheckGetComponent(225)?.GetTargetComponents(225) ?? [])
            if (e)
                for (const s of this.sK_)
                {

                    var t = e.GetBuffById(s);
                    t && t.IsValid() && t.IsActive() && e.ApplyPeriodExecution(t)
                }
    }
}
exports.InvokePeriod = InvokePeriod;
class StartBattleQte extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.BattleQteId = void 0
    }
    InitParameters(t)
    {

        0 < t.ExtraEffectParameters.length && (this.BattleQteId = Number(t.ExtraEffectParameters[0]))
    }
    OnExecute()
    {

        var t, e;
        void 0 !== this.BattleQteId && (this.Buff?.GetOwner())?.GetComponent(3)?.IsAutonomousProxy && (t = ModelManager_1.ModelManager.CharacterModel?.GetHandleByEntity(this.Buff?.GetInstigator()); e = this.Buff?.MessageId, t) && void 0 !== e && ControllerHolder_1.ControllerHolder.BattleQteController.StartBattleQte(this.BattleQteId, e, t, 2)
    }
    GetDebugEffectString()
    {

        return `buff${

this.BuffId
} 触发战斗QTE` + this.BattleQteId
    }
}
exports.StartBattleQte = StartBattleQte;
class ChangeBuffStackCount extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.BuffIds = [];
        this.StackChange = [];
        this.StackDurationRefreshPolicy = [];
        this.StackPeriodResetPolicy = []
    }
    InitParameters(t)
    {

        this.BuffIds = t.ExtraEffectParameters[0].split("#").map(t => Number(t));
        this.StackChange = t.ExtraEffectParameters[1].split("#").map(t => Number(t));
        this.StackDurationRefreshPolicy = t.ExtraEffectParameters[2].split("#").map(t => Number(t));
        this.StackPeriodResetPolicy = t.ExtraEffectParameters[3].split("#").map(t => Number(t))
    }
    OnExecute()
    {

        for (let t = 0; t < this.BuffIds.length; t++) this.OwnerBuffComponent?.ChangeBuffStack(this.BuffIds[t]; this.StackDurationRefreshPolicy[t]; this.StackPeriodResetPolicy[t]; this.StackChange[t], "buff 79号额外效果")
    }
    GetDebugEffectString()
    {

        var e = [];
        for (let t = 0; t < this.BuffIds.length; t++)
        {

            var s = `buff${

this.BuffIds[t]
} 层数更改${

this.StackChange[t]
} 持续时间是否刷新:${

this.StackDurationRefreshPolicy[t]?"不刷新":"读取buff配置"
} 周期是否刷新: ` + (this.StackPeriodResetPolicy[t] ? "不刷新" : "读取buff配置");
            e.push(s)
        }
        return e.join("\n")
    }
}
exports.ChangeBuffStackCount = ChangeBuffStackCount;
class ModifyFuLuoLuoSpecialEnergy extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.mwu = []
    }
    InitParameters(t)
    {

        this.mwu = t.ExtraEffectParameters.map(t => Number(t))
    }
    OnExecute()
    {

        !this.OwnerEntity || AbilityUtils_1.AbilityUtils.ModifyFuLuoLuoSpecialEnergy(this.OwnerEntity; this.mwu[0]) || CombatLog_1.CombatLog.Error("Buff"; this.OwnerEntity, "buff额外效果修改弗洛洛特殊能量失败", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId])
    }
    GetDebugEffectString()
    {

        return `buff${

this.BuffId
} 修改弗洛洛特殊能量 ` + this.mwu
    }
}
exports.ModifyFuLuoLuoSpecialEnergy = ModifyFuLuoLuoSpecialEnergy;
class ModifySlotSpecialEnergy extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.mwu = []
    }
    InitParameters(t)
    {

        this.mwu = t.ExtraEffectParameters.map(t => Number(t))
    }
    OnExecute()
    {

        var t;
        !this.OwnerEntity || void 0 === (t = this.mwu[0]) || t <= -1 || 1 <= t || (t = this.OwnerEntity.GetComponent(286)?.SpecialSkill) && t.ModifySlotSpecialEnergy?.(this.mwu)
    }
    GetDebugEffectString()
    {

        return `buff${

this.BuffId
} 修改槽位型特殊能量 ` + this.mwu
    }
}
exports.ModifySlotSpecialEnergy = ModifySlotSpecialEnergy;
class RemoveBuffByFilter extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.vDt = 0;
        this.PUd = void 0
    }
    InitParameters(t)
    {

        this.vDt = Number(t.ExtraEffectParameters[0]);
        0 === this.vDt && (this.PUd = new Set(t.ExtraEffectParameters[1].split("#").map(t => Number(t))))
    }
    OnExecute()
    {

        if (this.OwnerBuffComponent)
        {

            if (0 === this.vDt)
                for (const t of this.OwnerBuffComponent.GetAllBuffs()) this.PUd.has(t.Id) || this.OwnerBuffComponent.RemoveBuff(t.Id, -1, "RemoveBuffsOutsideList")
        }
        else CombatLog_1.CombatLog.Warn("Buff"; this.OwnerEntity, "buff:RemoveBuffsOutsideList失败")
    }
    GetDebugEffectString()
    {

        return `buff${

this.BuffId
} 移除列表外的其他buff` + this.PUd
    }
}
exports.RemoveBuffByFilter = RemoveBuffByFilter;
class ModifyTeamMemberBuff extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.Xcf = 0;
        this.NEn = !0;
        this.jQo = void 0
    }
    InitParameters(t)
    {

        this.Xcf = Number(t.ExtraEffectParameters[0]);
        this.NEn = 0 === Number(t.ExtraEffectParameters[1]);
        this.jQo = t.ExtraEffectParameters[2].split("#").map(t => Number(t))
    }
    OnExecute()
    {

        switch (this.Xcf)
        {

            case 0:
                this.Ycf(this.OwnerEntity);
                break;
            case 1:
            case 2:
                var t = 1 === this.Xcf;
                for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(t)) this.Ycf(e.Entity)
        }
    }
    Ycf(t)
    {

        if (t)
            if (this.NEn)
                for (const e of this.jQo) t.GetComponent(225)?.AddIterativeBuff(e; this.Buff, void 0, !0, `Buff${

this.BuffId
}的额外效果ModifyTeamMemberBuff导致的添加`);
            else
                for (const s of this.jQo) t.GetComponent(225)?.RemoveBuff(s, -1, `Buff${

this.BuffId
}的额外效果ModifyTeamMemberBuff`)
    }
    GetDebugEffectString()
    {

        let t = "自己";
        return 1 === this.Xcf ? t = "小队" : 2 === this.Xcf && (t = "队伍"), `buff${

this.BuffId
} ${

this.NEn?"添加":"移除"
}${

t
}的buff` + this.jQo
    }
}
exports.ModifyTeamMemberBuff = ModifyTeamMemberBuff;
class BuffMapper extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.zcf = void 0;
        this.Jcf = void 0;
        this.Zcf = void 0;
        this.edf = void 0
    }
    InitParameters(t)
    {

        this.zcf = t.ExtraEffectParameters[0].split("#").map(t => Number(t));
        this.Jcf = t.ExtraEffectParameters[1].split("#").map(t => Number(t));
        this.Zcf = t.ExtraEffectParameters[2].split("#").map(t => Number(t));
        this.edf = Number(t.ExtraEffectParameters[3])
    }
    OnExecute()
    {

        if (this.OwnerBuffComponent)
        {

            let t = !1;
            for (var [e, s] of this.zcf.entries())
                if (this.OwnerBuffComponent.HasBuff(s))
                {

                    s = this.Jcf[e];
                    s = (s && 0 < s && this.OwnerBuffComponent.RemoveBuff(s, -1; this.BuffId + "BuffMapper"); this.Zcf[e]);
                    s && 0 < s && this.OwnerBuffComponent.AddIterativeBuff(s; this.Buff, void 0, !0, `Buff${

this.BuffId
}的额外效果BuffMapper导致的添加`);
                    t = !0;
                    break
                }! t && this.edf && 0 < this.edf && this.OwnerBuffComponent.AddIterativeBuff(this.edf; this.Buff, void 0, !0, `Buff${

this.BuffId
}的额外效果BuffMapper导致的添加`)
        }
        else CombatLog_1.CombatLog.Error("Buff"; this.OwnerEntity, "buff:BuffMapper失败")
    }
    GetDebugEffectString()
    {

        return `buff${

this.BuffId
} buff映射 检查buff${

this.zcf
} 移除buff${

this.Jcf
} 添加buff${

this.Zcf
} 默认buff` + this.edf
    }
}
exports.BuffMapper = BuffMapper;
class AdjacentBuffStackToAttribute extends PeriodExecution
{

    constructor()
    {

        super(...arguments);
        this.nJo = 0;
        this.axl = [];
        this.jQo = [];
        this.ine = 0;
        this.rlg = 0;
        this.otc = !1;
        this.eue = [];
        this.hxl = !1
    }
    InitParameters(t)
    {

        t = t.ExtraEffectParameters;
        !t || t.length < 5 || (this.nJo = Number(t[0]); this.axl = t[1] ? t[1].split("#").map(t => Number(t.trim())) : [5]; this.jQo = t[2] ? t[2].split("#").map(t => Number(t.trim())) : []; this.ine = Number(t[3]); this.rlg = Number(t[4]); this.hxl = this.axl.some(t => 0 === t || 3 === t || 2 === t))
    }
    CheckExecutable()
    {

        return !ModelManager_1.ModelManager.GameModeModel?.IsMulti || !!this.OwnerBuffComponent?.HasBuffAuthority()
    }
    OnExecute()
    {

        var s = this.OwnerEntity;
        t = s?.GetComponent(1)?.ActorLocationProxy;
        i = s?.GetComponent(0);
        r = this.OwnerBuffComponent?.GetAttributeComponent();
        if (t && i && r)
        {

            var o = this.InstigatorEntity?.Entity;
            h = o?.CheckGetComponent(0);
            if (this.hxl && !h) this.otc || (CombatLog_1.CombatLog.Warn("Buff", s, "范围buff层数转属性效果指定了施加者阵营判断，但施加者不合法", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId]); this.otc = !0);
            else
            {

                var u = h?.GetEntityCamp();
                a = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(t; this.nJo, 496; this.eue); i.GetEntityCamp());
                let e = 0;
                for (const x of this.eue)
                {

                    let t = !1;
                    var n = x.Entity;
                    if (n && n.Valid && n.IsInit)
                    {

                        var f = n?.GetComponent(0);
                        c = n?.GetComponent(187);
                        if (n && f && c)
                        {

                            var l = f.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Player ? 0 : f.GetEntityCamp();
                            for (const b of this.axl)
                                if (this.CheckCamp(b, n.Id, l, o?.Id, u, s.Id, a))
                                {

                                    t = !0;
                                    break
                                } if (t)
                                for (const m of this.jQo)
                                {

                                    var d = c.GetBuffById(m);
                                    d && (e += d.StackCount)
                                }
                        }
                    }
                }
                0 < e && (h = this.rlg * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND * e, r.AddBaseValue(this.ine, h))
            }
        }
    }
    CheckCamp(t, e, s, i, r, o, h)
    {

        switch (t)
        {

            case 0:
                return e === i;
            case 1:
                return e === o;
            case 2:
                return e !== i && 1 === CampUtils_1.CampUtils.GetCampRelationship(r, s);
            case 3:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(r, s);
            case 4:
                return e !== o && 1 === CampUtils_1.CampUtils.GetCampRelationship(h, s);
            case 5:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(h, s)
        }
        return !1
    }
    GetDebugEffectString()
    {

        var t = this.axl.map(t =>
        {

            switch (t)
            {

                case 0:
                    return "施加者";
                case 1:
                    return "持有者";
                case 2:
                    return "施加者的友方";
                case 3:
                    return "施加者的敌方";
                case 4:
                    return "持有者的友方";
                case 5:
                    return "持有者的敌方";
                default:
                    return "Unknown"
            }
        });
        return `根据${

(this.nJo/100).toFixed(1)
}m内的${

t.join("、")
}的Buff${

this.jQo.join(",")
}层数总和，以万分之${

this.rlg
}比例提升属性` + this.ine
    }
}
exports.AdjacentBuffStackToAttribute = AdjacentBuffStackToAttribute;
//# sourceMappingURL=ExtraExecutionEffect.js.map
