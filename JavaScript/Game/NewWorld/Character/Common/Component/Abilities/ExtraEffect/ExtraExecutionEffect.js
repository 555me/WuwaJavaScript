"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AdjacentBuffStackToEffect = exports.BuffMapper = exports.ModifyTeamMemberBuff = exports.RemoveBuffByFilter = exports.ModifySlotSpecialEnergy = exports.ModifyFuLuoLuoSpecialEnergy = exports.ChangeBuffStackCount = exports.StartBattleQte = exports.InvokePeriod = exports.ConvertBuffToAnother = exports.PeriodAddBuffToAdjacentEntity = exports.QteExecution = exports.ExecuteAddBulletByTagStackCount = exports.ExecuteAddBulletByStackCount = exports.ExecuteAddBuffByStackCount = exports.ExecuteBulletOrBuff = exports.PhantomAssistExecution = exports.AddBuffToAdjacentRoleExecution = exports.ConvertBuffByGroupExecution = exports.ExtendBuffDurationExecution = exports.CdReduceExecution = exports.DamageExecution = exports.AddEnergyExecution = exports.ModifyFormationAttributeExecution = exports.ReviveExecution = exports.InitExecution = exports.PeriodExecution = exports.BuffExecution = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
TransBuffGroupByGroupId_1 = require("../../../../../../../Core/Define/ConfigQuery/TransBuffGroupByGroupId");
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
BuffUtils_1 = require("../Buff/BuffUtils");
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
    static Create(t, e, i, s)
    {
        i = new this(i);
        return i.BuffId = t;
        i.Index = e, s && i.InitParameters(s), i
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
        i = (this.Buff = t).GetOwnerBuffComponent();
        return i ? (e = t.GetInstigatorBuffComponent(); this.OwnerBuffComponent = i, e && (this.InstigatorEntityId = t.GetInstigator().Id), !0) : (CombatLog_1.CombatLog.Warn("Buff", void 0, "设置执行效果上下文失败", ["handle", t?.Handle], ["buffId", t?.Id]), !1)
    }
    ClearExecuteContext()
    {
        this.OwnerBuffComponent = void 0;
        this.Buff = void 0
    }
    TryExecute(t, ...e)
    {
        return !(!this.CheckLoop() || !this.SetExecuteContext(t) || !this.Check(
        {}) || (this.LoopLock = Time_1.Time.Frame; this.OnExecute(...e); this.PostExecuted(); this.LoopLock = -1; this.ClearExecuteContext(), 0))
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
    OnBuffRemovedCallback(t)
    {}
    OnBuffActiveChangedCallback(t, e)
    {}
    OnBuffStackOverflow(t, e, i, s)
    {
        this.SetExecuteContext(t) && (this.DoBuffStackOverflow(e, i, s); this.ClearExecuteContext())
    }
    BuffEffectExecutePush()
    {
        var t;
        e = this.ExactOwnerEntity;
        e ? (CombatLog_1.CombatLog.Debug("Buff", void 0, "[Buff]EffectExecutePush", ["buffId";
this.BuffId], ["handle";
this.Buff.Handle], ["index";
this.Index]), (t = Protocol_1.Aki.Protocol.Vzd.create()).cVn = this.Buff.Handle; t.c5n = this.Index, CombatMessage_1.CombatNet.Send(22857, e, t)) : CombatLog_1.CombatLog.Warn("Buff", void 0, "[Buff]EffectExecutePush失败", ["buffId";
this.BuffId])
    }
    PostExecuted()
    {
        var t;
        this.Buff.Handle < 0 || !this.OwnerBuffComponent || (t = this.RequireAndLimits.Limits.ExtraEffectRemoveStackNum; this.CheckAuthority() && 0 < t && this.OwnerBuffComponent.RemoveBuffByHandle(this.Buff.Handle, t, "buff额外效果触发后移除"))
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
        2 !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentGroupLivingState(e) && (t?.CheckGetComponent(215))?.ExecuteRevive()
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
            var e = CharacterAttributeTypes_1.EAttributeId.qQS;
            i = this.AddValue;
            const u = i * h;
            if (t.AddBaseValue(e, u), t.Entity?.CheckGetComponent(194)?.IsInGame)
            {
                var s = CharacterDamageCalculations_1.ENERGY_SHARE_RATE / CharacterAttributeTypes_1.PER_TEN_THOUSAND;
                for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0))
                {
                    var r = a?.Entity?.CheckGetComponent(194);
                    o = a?.Entity?.CheckGetComponent(191);
                    if (r && !r.IsInGame && o)
                    {
                        const h = o.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyEfficiency) / CharacterAttributeTypes_1.PER_TEN_THOUSAND;
                        u = i * h;
                        o.AddBaseValue(e, u * s)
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
            var i = [];
            for (const s of e.ExtraEffectParameters[t].split("|")) i.push(BigInt(s.split("#")[0]));
            this.DamageIdList[t] = i
        }
    }
    OnExecute()
    {
        var t = this.Buff.StackCount;
        t = AbilityUtils_1.AbilityUtils.GetLevelValue(this.DamageIdList, t, []);
        if (this.OwnerBuffComponent)
        {
            var e = this.OwnerBuffComponent.GetEntity()?.CheckGetComponent(21);
            i = this.OwnerBuffComponent.GetActorComponent()?.ActorLocation;
            s = this.InstigatorEntity?.Valid ? this.InstigatorEntity.Entity : this.OwnerEntity;
            if (e && i && s && s.IsInit)
                for (const r of t) e.ExecuteBuffDamage(
                {
                    DamageDataId: r,
                    SkillLevel: this.Level,
                    Attacker: s,
                    HitPosition: i,
                    BuffId: this.BuffId
                },
                {}; this.Buff.MessageId);
            else CombatLog_1.CombatLog.Warn("Buff"; this.OwnerEntity, "结算触发异常", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId], ["damageComponent", !e], ["hitPosition", !i], ["attacker", !s], ["IsInit", s?.IsInit])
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
        var t = this.ExactOwnerEntity.GetComponent(234)?.GetTargetComponents(232) ?? [];
        e = AbilityUtils_1.AbilityUtils.GetLevelValue(this.XXo; this.Level, 0) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND;
        i = AbilityUtils_1.AbilityUtils.GetLevelValue(this.$Xo; this.Level, 0);
        for (const s of t)
            if (s) switch (this.QXo)
            {
                case 0:
                    s.ModifyCdTime(this.KXo, -i, -e);
                    break;
                case 1:
                    s.ModifyCdTimeBySkillGenres(this.KXo, -i, -e)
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
            i = AbilityUtils_1.AbilityUtils.GetLevelValue(this.JXo; this.Level, 0) * TimeUtil_1.TimeUtil.Millisecond;
            for (const o of this.jQo)
            {
                var s = t.GetBuffById(o);
                if (s)
                {
                    var r = s.GetRemainDuration();
                    if (0 < r)
                    {
                        let t = Math.max(r * (1 + e) + i, ActiveBuffConfigs_1.MIN_BUFF_REMAIN_DURATION);
                        this.zXo?.[0] && (t = Math.max(t; this.zXo[0] * TimeUtil_1.TimeUtil.Millisecond));
                        this.zXo?.[1] && (t = Math.min(t; this.zXo[1] * TimeUtil_1.TimeUtil.Millisecond));
                        s.SetDuration(t)
                    }
                }
            }
        }
    }
}
exports.ExtendBuffDurationExecution = ExtendBuffDurationExecution;
class ConvertBuffByGroupExecution extends PeriodExecution
{
    constructor()
    {
        super(...arguments);
        this._Dt = 0;
        this.Q5M = [];
        this.X5M = !1
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters ?? [];
        this._Dt = Number(t[0] ?? 0);
        this.TargetType = 1 === Number(t[1] ?? 0) ? 1 : 0
    }
    OnExecute()
    {
        if (this.Y5M(), 0 !== this.Q5M.length)
        {
            var t = this.GetEffectTarget();
            if (t)
                for (var
                    {
                        Src: e,
                        Dst: i
                    }
                    of this.Q5M)
                {
                    var s = t.GetBuffTotalStackById(e);
                    s <= 0 || (t.RemoveBuff(e, -1, "按Buff组转换Buff效果"), t.AddIterativeBuff(i; this.Buff, s, !0, "按Buff组转换Buff效果"))
                }
        }
    }
    Y5M()
    {
        if (!this.X5M)
        {
            this.X5M = !0;
            var t = TransBuffGroupByGroupId_1.configTransBuffGroupByGroupId.GetConfigList(this._Dt);
            if (t)
                for (const s of t)
                {
                    var e = Number(s.SrcBuff);
                    i = Number(s.DstBuff);
                    e <= 0 || i <= 0 || this.Q5M.push(
                    {
                        Src: e,
                        Dst: i
                    })
                }
        }
    }
}
exports.ConvertBuffByGroupExecution = ConvertBuffByGroupExecution;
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
            i = e?.GetComponent(0).GetPlayerId() ?? 0;
            t = ModelManager_1.ModelManager.CreatureModel.GetScenePlayerData(i)?.GetLocation();
            if (e && t)
                for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItemsInRange(t; this.Distance))
                    if (r.GetPlayerId() !== i)
                    {
                        var s = r.EntityHandle;
                        if (s && s.Entity.GetComponent(0).IsRole() && s.Id !== e.Id)
                            for (const o of this.ApplyBuffId) s.Entity.GetComponent(193).AddIterativeBuff(o; this.Buff, void 0, !1, `Buff${this.BuffId}的额外效果导致的共享添加`)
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
        e && e.Entity.GetComponent(46).BeginSkillAsync(this.wmo,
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
        this.UseCustomTimes = !1;
        this.F5v = void 0;
        this.BulletPosType = 0;
        this.ProcessBulletId = (e, i, t) =>
        {
            var s = this.GetBulletTarget().GetActorComponent().ActorTransform;
            r = this.InstigatorEntity?.Entity?.GetComponent(3)?.Actor;
            if (r)
            {
                var o = this.Buff.MessageId;
                for (let t = 0; t < i; t++) ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(r, String(e), s,
                {
                    SyncType: 1,
                    CreateOnAuthority: !1
                }, o)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 20, "尝试执行添加子弹的额外效果时找不到对应的buff施加者", ["buffId";
this.BuffId], ["持有者";
this.OwnerBuffComponent?.GetDebugName()])
        };
        this.o$o = (t, e, i) =>
        {
            i.AddIterativeBuff(t; this.Buff, e, !0, `瞬间型额外效果迭代添加（前置buff Id=${this.BuffId}）`)
        };
        this.r$o = (t, e, i) =>
        {
            i.RemoveBuff(t, e, `瞬间型额外效果移除（前置buff Id=${this.BuffId}）`, void 0, void 0; this.Buff?.InstigatorId)
        }
    }
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        this.TargetType = 0;
        this.GoalType = Number(e[0]);
        this.Ids = e[1].split("#").map(t => Number(t));
        this.Times = e[2]?.split("#").map(t => Number(t)) ?? [];
        this.UseCustomTimes = 1 === Number(e[3] ?? 0);
        this.BulletPosType = Number(e[4] ?? 0);
        this.UseCustomTimes && (this.F5v = BuffUtils_1.CustomTimesConfigParser.ParseConfigs(t.ExtraEffectGrowParameters3; this.BuffId))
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
        var t = this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(46)?.SkillTarget;
        return t ? t.Entity.CheckGetComponent(234) : this.OwnerBuffComponent
    }
    ExecutePerId(i)
    {
        for (let e = 0; e < this.Ids.length; e++)
        {
            let t = this.GetEffectTarget();
            var s;
            (t = (0, RegisterComponent_1.isComponentInstance)(t, 223) ? t.GetCurrentBuffComponent() : t) && (s = this.n$o(e); this.UseCustomTimes && 0 === s || i(this.Ids[e], s, t))
        }
    }
    n$o(t)
    {
        if (this.UseCustomTimes)
        {
            var e = this.N5v();
            if (void 0 !== e) return e
        }
        var i = this.Times;
        switch (this.GoalType)
        {
            case 0:
                return AbilityUtils_1.AbilityUtils.GetArrayValue(i, t, DEFAULT_PASSIVE_BUFF_ADD_TIMES);
            case 1:
                return AbilityUtils_1.AbilityUtils.GetArrayValue(i, t, DEFAULT_PASSIVE_BULLET_TIMES);
            case 2:
                return AbilityUtils_1.AbilityUtils.GetArrayValue(i, t, DEFAULT_PASSIVE_BUFF_REMOVE_TIMES)
        }
        return 0
    }
    N5v()
    {
        var t = this.F5v?.find(t => 1 === t?.CalcType);
        if (t)
        {
            var e = this.V5v(t.ValueTarget);
            if (e) return BuffUtils_1.CustomTimesConfigParser.CalcCustomTimes(t, e)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "自定义Times已开启(UseCustomTimes)，但未找到有效的依赖属性(DependAttribute)配置，将回退到默认Times", ["buffId";
this.BuffId])
    }
    V5v(t)
    {
        switch (t)
        {
            case 0:
                return this.OwnerBuffComponent?.GetAttributeComponent();
            case 1:
                return this.InstigatorBuffComponent?.GetAttributeComponent();
            default:
                return
        }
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
            for (const i of t) e.AddIterativeBuff(i; this.Buff, 1, !0, `因为其它瞬间型buff额外效果迭代添加（前置buff Id=${this.BuffId}）`);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 20, "尝试执行添加buff的额外效果时找不到对应的buff接收者", ["buffId";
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
        i = this.InstigatorBuffComponent?.GetActorComponent()?.Entity;
        if (i && e)
        {
            var s = this.Buff.MessageId;
            for (const r of t) ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(i, r, e,
            {
                SyncType: 1,
                CreateOnAuthority: !1
            }, s)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 20, "尝试执行添加子弹的额外效果时找不到对应的buff施加者或接收者", ["buffId";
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
        var t = this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(46)?.SkillTarget;
        return t ? t.Entity.CheckGetComponent(234) : this.OwnerBuffComponent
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
            var i = e[t].split("#").map(t => t.trim());
            i.length < 3 ? Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "ExecuteAddBulletByTagStackCount的参数个数错误", ["BuffId";
this.BuffId], ["参数", e]) : this.BulletCreateInfos[t - 2] = i
        }
    }
    OnExecute()
    {
        var t = (this.OwnerEntity?.GetComponent(229))?.GetTagCount(this.TagIdGetStackCount);
        if (!t || t < 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 21, "ExecuteAddBulletByTagStackCount指定的Tag在持有者身上不存在", ["BuffId";
this.BuffId], ["持有者";
this.Buff.GetOwnerDebugName()], ["Tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.TagIdGetStackCount)], ["StackCount", t]);
        else
        {
            var e = this.GetBulletTarget()?.GetActorComponent()?.ActorTransform;
            if (e && this.BulletCreateInfos)
            {
                var i = this.Buff.MessageId;
                for (const h of this.BulletCreateInfos)
                {
                    var s = Number(h[0]);
                    r = h[1];
                    if (this.CompareStackCount(r, t, s))
                        for (let t = 2; t < h.length; t++)
                        {
                            var o = h[t];
                            ControllerHolder_1.ControllerHolder.BulletController.CreateBulletCustomTarget(this.OwnerEntity, o, e,
                            {
                                SyncType: 1,
                                CreateOnAuthority: !1
                            }, i)
                        }
                }
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "ExecuteAddBulletByTagStackCount尝试执行添加子弹的额外效果时找不到对应的buff施加者或接收者", ["BuffId";
this.BuffId], ["持有者";
this.Buff?.GetOwnerDebugName()], ["BulletCreateInfos";
this.BulletCreateInfos])
        }
    }
    CompareStackCount(t, e, i)
    {
        switch (t)
        {
            case ">":
                return i < e;
            case ">=":
                return i <= e;
            case "<":
                return e < i;
            case "<=":
                return e <= i;
            case "==":
                return e === i;
            case "!=":
                return e !== i;
            default:
                return Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "ExecuteAddBulletByTagStackCount的比较运算符错误", ["buffId";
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
        var t = this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(46)?.SkillTarget;
        return t ? t.Entity.CheckGetComponent(234) : this.OwnerBuffComponent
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
            var i = e.Id;
            s = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(i,
            {
                ParamType: 1
            });
            if (s?.IsMyRole())
            {
                var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
                if (r?.Valid && r?.IsInit)
                {
                    if (i !== r.Id)
                    {
                        i = e.GetComponent(111)?.GetQteTagData();
                        if (i)
                        {
                            if (this.xtc || !i.ChangeRole && !i.ChangeRoleOnQte)
                            {
                                e = 0 < this.$fa;
                                i = r.GetComponent(229);
                                e || i.TagContainer.UpdateExactTag(2, 2014048239, 1);
                                try
                                {
                                    CooperationController_1.CooperationController.TryCooperate(s.GetCreatureDataId())
                                }
                                catch (t)
                                {
                                    t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Battle", 49, "执行Qte额外效果出现异常", t, ["CreatureDataId";
s.GetCreatureDataId()], ["Error", t.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 49, "执行Qte额外效果出现异常", ["CreatureDataId";
s.GetCreatureDataId()], ["Error", t])
                                }
                                e || i.TagContainer.UpdateExactTag(2, 2014048239, -1)
                            }
                        }
                        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 49, "执行Qte额外效果时，Buff持有者无Qte配置", ["buffId";
this.BuffId], ["持有者";
this.OwnerBuffComponent?.GetDebugName()])
                    }
                }
                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 49, "执行Qte额外效果时，编队当前角色不合法", ["buffId";
this.BuffId], ["持有者";
this.OwnerBuffComponent?.GetDebugName()])
            }
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 49, "执行Qte额外效果时，Buff持有者不合法", ["buffId";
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
        this.YMp = !1;
        this.Cm0 = !1
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters;
        !t || t.length < 2 || (this.nJo = Number(t[0]); this.jQo = t[1].split("#").map(t => Number(t.trim())); this.axl = t[2] ? t[2].split("#").map(t => Number(t.trim())) : [0, 2]; this.ilg = 1 === Number(t[3] ?? 0); this.YMp = 1 === Number(t[4] ?? 0); this.Cm0 = 1 === Number(t[5] ?? 0); this.hxl = this.axl.some(t => 0 === t || 3 === t || 2 === t); this.lxl = `Buff${this.BuffId}的光环额外效果导致的共享添加`)
    }
    CheckExecutable()
    {
        return !ModelManager_1.ModelManager.GameModeModel?.IsMulti || !!this.OwnerBuffComponent?.HasBuffAuthority()
    }
    OnExecute()
    {
        var t = this.OwnerEntity;
        e = t?.GetComponent(1)?.ActorLocationProxy;
        i = t?.GetComponent(0);
        if (e && i)
        {
            var s = this.InstigatorEntity?.Entity;
            r = s?.CheckGetComponent(0);
            if (this.hxl && !r) this.otc || (CombatLog_1.CombatLog.Warn("Buff", t, "光环效果指定了施加者阵营判断，但施加者不合法", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId]); this.otc = !0);
            else
            {
                var o = r?.GetEntityCamp();
                h = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(e; this.nJo, 496; this.eue); i.GetEntityCamp());
                u = this.Buff?.InstigatorId;
                a = [];
                for (const E of this.eue)
                {
                    var f = E.Entity;
                    if (f && f.Valid && f.IsInit)
                    {
                        var n = f?.GetComponent(0);
                        c = f?.GetComponent(193);
                        if (f && n && c)
                        {
                            var l = n.GetEntityType() === Protocol_1.Aki.Protocol.kks.X4S ? 0 : n.GetEntityCamp();
                            for (const v of this.axl)
                                if (this.CheckCamp(v, f.Id, l, s?.Id, o, t.Id, h))
                                {
                                    a.push(c);
                                    break
                                }
                        }
                    }
                }
                if (this.Cm0)
                {
                    var d = this.Buff.GetOrCreateExecutionState(this.Index);
                    b = new Set;
                    for (const B of a)
                    {
                        var x = B.GetEntity()?.Id;
                        void 0 !== x && b.add(x)
                    }
                    for (const C of d)
                        if (!b.has(C))
                        {
                            var m = ModelManager_1.ModelManager.CharacterModel?.GetHandle(C)?.Entity?.GetComponent(193);
                            if (m)
                                for (const g of this.jQo) m.GetBuffApplyTarget(g, u)?.Valid && m.RemoveBuff(g, -1, `Buff${this.BuffId}光环效果：实体离开范围，移除buff`)
                        } d.clear();
                    for (const A of b) d.add(A)
                }
                var _ = this.ilg ? this.Buff?.StackCount : void 0;
                for (const y of a)
                    for (const T of this.jQo)
                    {
                        var p = y.GetBuffApplyTarget(T, u);
                        !p || this.YMp && p.HasBuff(T) || y.AddIterativeBuff(T; this.Buff, _, !1; this.lxl)
                    }
            }
        }
    }
    OnBuffRemovedCallback(t)
    {
        this.pm0(t)
    }
    OnBuffActiveChangedCallback(t, e)
    {
        e || this.pm0(t)
    }
    pm0(t)
    {
        if (this.Cm0)
        {
            var e = t.GetOrCreateExecutionState(this.Index);
            if (0 !== e.size)
            {
                var i = t.InstigatorId;
                for (const r of e)
                {
                    var s = ModelManager_1.ModelManager.CharacterModel?.GetHandle(r)?.Entity?.GetComponent(193);
                    if (s)
                        for (const o of this.jQo) s.GetBuffApplyTarget(o, i)?.Valid && s.RemoveBuff(o, -1, `Buff${this.BuffId}光环效果：光环buff被移除或失活，清除所有受影响实体的buff`)
                }
                e.clear()
            }
        }
    }
    CheckCamp(t, e, i, s, r, o, h)
    {
        switch (t)
        {
            case 0:
                return e === s;
            case 1:
                return e === o;
            case 2:
                return e !== s && 1 === CampUtils_1.CampUtils.GetCampRelationship(r, i);
            case 3:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(r, i);
            case 4:
                return e !== o && 1 === CampUtils_1.CampUtils.GetCampRelationship(h, i);
            case 5:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(h, i)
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
        i = this.YMp ? "（不重复添加）" : "";
        s = this.Cm0 ? "（离开移除）" : "";
        return `为${(this.nJo/100).toFixed(1)}m内的${t.join("、")}附加Buff` + this.jQo.join(",") + e + i + s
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
            for (const i of this.sK_) t += e.GetBuffTotalStackById(i);
            if (!this.t3g)
                for (const s of this.sK_) e.RemoveBuff(s, -1, "Buff转换效果");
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
        for (const e of this.ExactOwnerEntity.CheckGetComponent(234)?.GetTargetComponents(234) ?? [])
            if (e)
                for (const i of this.sK_)
                {
                    var t = e.GetBuffById(i);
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
        return `buff${this.BuffId} 触发战斗QTE` + this.BattleQteId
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
        for (let t = 0; t < this.BuffIds.length; t++) this.OwnerBuffComponent?.ChangeBuffStack(this.BuffIds[t]; this.StackDurationRefreshPolicy[t]; this.StackPeriodResetPolicy[t]; this.StackChange[t], "buff 79号额外效果"; this.Buff?.InstigatorId)
    }
    GetDebugEffectString()
    {
        var e = [];
        for (let t = 0; t < this.BuffIds.length; t++)
        {
            var i = `buff${this.BuffIds[t]} 层数更改${this.StackChange[t]} 持续时间是否刷新:${this.StackDurationRefreshPolicy[t]?"不刷新":"读取buff配置"} 周期是否刷新: ` + (this.StackPeriodResetPolicy[t] ? "不刷新" : "读取buff配置");
            e.push(i)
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
        return `buff${this.BuffId} 修改弗洛洛特殊能量 ` + this.mwu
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
        this.OwnerEntity && (void 0 === (t = this.mwu[0]) || t <= -1 || 1 <= t ? CombatLog_1.CombatLog.Debug("Buff"; this.OwnerEntity, "槽位型特殊能量类型不合法", ["slotSpecialEnergyType", t]) : (t = this.OwnerEntity.GetComponent(296)?.SpecialSkill) && t.ModifySlotSpecialEnergy?.(this.mwu))
    }
    GetDebugEffectString()
    {
        return `buff${this.BuffId} 修改槽位型特殊能量 ` + this.mwu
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
        return `buff${this.BuffId} 移除列表外的其他buff` + this.PUd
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
                for (const e of this.jQo) t.GetComponent(234)?.AddIterativeBuff(e; this.Buff, void 0, !0, `Buff${this.BuffId}的额外效果ModifyTeamMemberBuff导致的添加`);
            else
                for (const i of this.jQo) t.GetComponent(234)?.RemoveBuff(i, -1, `Buff${this.BuffId}的额外效果ModifyTeamMemberBuff`)
    }
    GetDebugEffectString()
    {
        let t = "自己";
        return 1 === this.Xcf ? t = "小队" : 2 === this.Xcf && (t = "队伍"), `buff${this.BuffId} ${this.NEn?"添加":"移除"}${t}的buff` + this.jQo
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
            for (var [e, i] of this.zcf.entries())
                if (this.OwnerBuffComponent.HasBuff(i))
                {
                    i = this.Jcf[e];
                    i = (i && 0 < i && this.OwnerBuffComponent.RemoveBuff(i, -1; this.BuffId + "BuffMapper"); this.Zcf[e]);
                    i && 0 < i && this.OwnerBuffComponent.AddIterativeBuff(i; this.Buff, void 0, !0, `Buff${this.BuffId}的额外效果BuffMapper导致的添加`);
                    t = !0;
                    break
                }! t && this.edf && 0 < this.edf && this.OwnerBuffComponent.AddIterativeBuff(this.edf; this.Buff, void 0, !0, `Buff${this.BuffId}的额外效果BuffMapper导致的添加`)
        }
        else CombatLog_1.CombatLog.Error("Buff"; this.OwnerEntity, "buff:BuffMapper失败")
    }
    GetDebugEffectString()
    {
        return `buff${this.BuffId} buff映射 检查buff${this.zcf} 移除buff${this.Jcf} 添加buff${this.Zcf} 默认buff` + this.edf
    }
}
exports.BuffMapper = BuffMapper;
class AdjacentBuffStackToEffect extends PeriodExecution
{
    constructor()
    {
        super(...arguments);
        this.nJo = 0;
        this.axl = [];
        this.jQo = [];
        this.ine = 0;
        this.rlg = 0;
        this.Pjv = [];
        this.Djv = [];
        this.Ajv = 0;
        this.otc = !1;
        this.eue = [];
        this.hxl = !1
    }
    InitParameters(t)
    {
        var e;
        t = t.ExtraEffectParameters;
        !t || t.length < 5 || (this.nJo = Number(t[0]); this.axl = t[1] ? t[1].split("#").map(t => Number(t.trim())) : [5]; this.jQo = t[2] ? t[2].split("#").map(t => Number(t.trim())) : []; this.ine = Number(t[3]); this.rlg = Number(t[4]); e = t[5]?.trim(); this.Pjv = e && "0" !== e ? e.split("#").map(t => Number(t.trim())).filter(t => Number.isFinite(t) && 0 < t) : []; this.Djv = t[6] ? t[6].split("#").map(t => Number(t.trim())).filter(t => Number.isFinite(t)) : []; this.Ajv = Number(t[7] ?? 0); this.hxl = this.axl.some(t => 0 === t || 3 === t || 2 === t))
    }
    CheckExecutable()
    {
        return !ModelManager_1.ModelManager.GameModeModel?.IsMulti || !!this.OwnerBuffComponent?.HasBuffAuthority()
    }
    OnExecute()
    {
        var i = this.OwnerEntity;
        t = i?.GetComponent(1)?.ActorLocationProxy;
        s = i?.GetComponent(0);
        r = this.OwnerBuffComponent?.GetAttributeComponent();
        if (t && s)
        {
            var o = this.InstigatorEntity?.Entity;
            h = o?.CheckGetComponent(0);
            if (this.hxl && !h) this.otc || (CombatLog_1.CombatLog.Warn("Buff", i, "范围buff层数转换效果指定了施加者阵营判断，但施加者不合法", ["handle";
this.Buff?.Handle], ["buffId";
this.BuffId]); this.otc = !0);
            else
            {
                var u = h?.GetEntityCamp();
                a = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(t; this.nJo, 496; this.eue); s.GetEntityCamp());
                let e = 0;
                for (const m of this.eue)
                {
                    let t = !1;
                    var f = m.Entity;
                    if (f && f.Valid && f.IsInit)
                    {
                        var n = f?.GetComponent(0);
                        c = f?.GetComponent(193);
                        if (f && n && c)
                        {
                            var l = n.GetEntityType() === Protocol_1.Aki.Protocol.kks.X4S ? 0 : n.GetEntityCamp();
                            for (const _ of this.axl)
                                if (this.CheckCamp(_, f.Id, l, o?.Id, u, i.Id, a))
                                {
                                    t = !0;
                                    break
                                } if (t)
                                for (const p of this.jQo)
                                {
                                    var d = c.GetBuffById(p);
                                    d && (e = this.Ujv(e, d.StackCount))
                                }
                        }
                    }
                }
                if (!(e <= 0))
                    if (0 !== this.ine && r && (h = this.rlg * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND * e, r.AddBaseValue(this.ine, h)), 0 !== this.Pjv.length && this.OwnerBuffComponent)
                        for (var [b, x] of this.Pjv.entries())
                        {
                            var b = this.Djv[b];
                            !b || b <= 0 || (b = Math.floor(e * b * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND)) <= 0 || this.OwnerBuffComponent.AddIterativeBuff(x; this.Buff, b, !0, `Buff${this.BuffId}范围Buff层数转换添加Buff`)
                        }
            }
        }
    }
    Ujv(t, e)
    {
        return 1 !== this.Ajv ? t + e : Math.max(t, e)
    }
    CheckCamp(t, e, i, s, r, o, h)
    {
        switch (t)
        {
            case 0:
                return e === s;
            case 1:
                return e === o;
            case 2:
                return e !== s && 1 === CampUtils_1.CampUtils.GetCampRelationship(r, i);
            case 3:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(r, i);
            case 4:
                return e !== o && 1 === CampUtils_1.CampUtils.GetCampRelationship(h, i);
            case 5:
                return 2 === CampUtils_1.CampUtils.GetCampRelationship(h, i)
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
        e = this.xjv();
        e = 0 < this.Pjv.length ? `，按${e}层数以倍率${this.Djv.join(",")}转换添加Buff` + this.Pjv.join(",") : "";
        i = 0 !== this.ine ? `，以万分之${this.rlg}比例提升属性` + this.ine : "";
        return `根据${(this.nJo/100).toFixed(1)}m内的${t.join("、")}的Buff${this.jQo.join(",")}层数总和` + i + e
    }
    xjv()
    {
        switch (this.Ajv)
        {
            case 1:
                return "最大值";
            case 0:
                return "加法";
            default:
                return `未知(${this.Ajv})`
        }
    }
}
exports.AdjacentBuffStackToEffect = AdjacentBuffStackToEffect;
//# sourceMappingURL=ExtraExecutionEffect.js.map
