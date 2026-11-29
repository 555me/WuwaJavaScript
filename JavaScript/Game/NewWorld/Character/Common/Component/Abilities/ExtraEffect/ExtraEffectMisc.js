"use strict";
var __decorate = this && this.__decorate || function (t, e, s, i)
{
    var r;
    h = arguments.length;
    f = h < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, s) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) f = Reflect.decorate(t, e, s, i);
    else
        for (var o = t.length - 1; 0 <= o; o--)(r = t[o]) && (f = (h < 3 ? r(f) : 3 < h ? r(e, s, f) : r(e, s)) || f);
    return 3 < h && f && Object.defineProperty(e, s, f), f
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecordAndReplayExitSkillEffect = exports.RecordAndRestoreStateEffect = exports.ReplaceAbnormalCueEffect = exports.SyncMaxStackFromAnotherBuffEffect = exports.ReplaceBuffOnAddEffect = exports.AddSkillLevelEffect = exports.BindBuffToVehicleEffect = exports.DynamicModifyBuffStackEffect = exports.SpecialEnergyModifier = exports.SyncTimeScaleEffect = exports.ForeverTimeScaleEffect = exports.ModifyBuffTimeScale = exports.BuffOverStackCompensation = exports.AdditionBulletInterval = exports.AdditionBulletDuration = exports.AdditionBulletSize = exports.ExtraEffectModifyBuffMaxStack = exports.ModifyBuffDurationOrPeriodByInstigator = exports.ModifyBuffDurationOrPeriod = exports.PreventReduceStack = exports.ModifyToughReduce = exports.AddBuffToVision = exports.FrozenEffect = exports.AddPassiveSkill = exports.TimeScaleEffect = exports.LockLowerBound = exports.LockUpperBound = exports.LockValue = exports.ShieldEffect = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../../../Core/Define/ConfigCommon/CommonParamById");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../../../Core/Utils/DataTableUtil");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
FormationAttributeController_1 = require("../../../../../../Module/Abilities/FormationAttributeController");
PanelQteController_1 = require("../../../../../../Module/PanelQte/PanelQteController");
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
SceneTeamEvent_1 = require("../../../../../../Module/SceneTeam/SceneTeamEvent");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
AbilityEvent_1 = require("../AbilityEvent");
AbilityUtils_1 = require("../AbilityUtils");
BaseBuffComponent_1 = require("../BaseBuffComponent");
ActiveBuffConfigs_1 = require("../Buff/ActiveBuffConfigs");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class ShieldEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.ShieldTemplateId = 0
    }
    InitParameters(t)
    {
        this.ShieldTemplateId = Number(t.ExtraEffectParameters[0])
    }
    OnExecute()
    {}
    GetDebugEffectString()
    {
        return `${this.ExactOwnerEntity.CheckGetComponent(234)?.IsTeamBuffComponent()?"编队buff":"非编队buff"}添加护盾${this.ShieldTemplateId}(纯服务端逻辑)`
    }
}
exports.ShieldEffect = ShieldEffect;
class LockValue extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.AttributeId = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.Offset = 0;
        this.Percent = -0
    }
    InitParameters(t)
    {
        this.AttributeId = Number(t.ExtraEffectParameters[0]);
        this.Offset = Number(t.ExtraEffectParameters[1]);
        this.Percent = 0, 2 < t.ExtraEffectParameters.length && (this.Percent = Number(t.ExtraEffectParameters[2]))
    }
    OnCreated()
    {
        var t = this.OwnerEntity?.CheckGetComponent(191);
        t && t.AddAttributeValueLock(this.ActiveHandleId; this.AttributeId; this.Percent; this.Offset)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = this.OwnerEntity?.CheckGetComponent(191);
        t && t.RemoveAttributeValueLock(this.ActiveHandleId; this.AttributeId)
    }
    GetDebugEffectString()
    {
        return CharacterAttributeTypes_1.stateAttributeIds.has(this.AttributeId) ? `锁定状态属性${this.AttributeId}为${this.Percent}% + ` + this.Offset : `锁定非状态属性${this.AttributeId}为固定值` + this.Offset
    }
}
exports.LockValue = LockValue;
class LockUpperBound extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.AttributeId = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.Offset = 0;
        this.Percent = -0
    }
    InitParameters(t)
    {
        this.AttributeId = Number(t.ExtraEffectParameters[0]);
        this.Percent = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0);
        this.Offset = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters2; this.Level, 0), 2 < t.ExtraEffectParameters.length && (this.Percent = Number(t.ExtraEffectParameters[2]))
    }
    OnCreated()
    {
        this.OwnerEntity?.CheckGetComponent(191)?.AddIntervalLock(0; this.ActiveHandleId; this.AttributeId; this.Percent; this.Offset)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        this.OwnerEntity?.CheckGetComponent(191)?.RemoveIntervalLock(0; this.ActiveHandleId; this.AttributeId)
    }
    GetDebugEffectString()
    {
        return `锁定属性${this.AttributeId}的上限为${(this.Percent/100).toFixed(1)}% + ` + this.Offset
    }
}
exports.LockUpperBound = LockUpperBound;
class LockLowerBound extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.AttributeId = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.Offset = 0;
        this.Percent = -0
    }
    InitParameters(t)
    {
        this.AttributeId = Number(t.ExtraEffectParameters[0]);
        this.Percent = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0);
        this.Offset = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters2; this.Level, 0), 2 < t.ExtraEffectParameters.length && (this.Percent = Number(t.ExtraEffectParameters[2]))
    }
    OnCreated()
    {
        this.OwnerEntity?.CheckGetComponent(191)?.AddIntervalLock(1; this.ActiveHandleId; this.AttributeId; this.Percent; this.Offset)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        this.OwnerEntity?.CheckGetComponent(191)?.RemoveIntervalLock(1; this.ActiveHandleId; this.AttributeId)
    }
    GetDebugEffectString()
    {
        return `锁定属性${this.AttributeId}的下限为${(this.Percent/100).toFixed(1)}% + ` + this.Offset
    }
}
exports.LockLowerBound = LockLowerBound;
class TimeScaleEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.Priority = 0;
        this.Dilation = 0;
        this.CurveId = -1;
        this.CurveDt = void 0;
        this.Active = !0;
        this.WQo = [];
        this.yvi = () =>
        {
            var t = BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !0);
            let e = void 0;
            0 < t.length && (e = this.CurveDt ? DataTableUtil_1.DataTableUtil.GetDataTableRow(this.CurveDt; this.CurveId.toString()) : void 0);
            for (const s of t)(ModelManager_1.ModelManager.CharacterModel?.GetHandle(s)?.Entity?.CheckGetComponent(18))?.AddTimeScaleByBuff(this.ActiveHandleId; this.Priority; this.Dilation, e?.时间膨胀时长, e?.时间膨胀变化曲线), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 36, "AddTimeScaleByBuff", ["curve?.时间膨胀时长", e?.时间膨胀时长], ["curve?.时间膨胀变化曲线", e?.时间膨胀变化曲线]);
            for (const i of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !1))(ModelManager_1.ModelManager.CharacterModel?.GetHandle(i)?.Entity?.CheckGetComponent(18))?.RemoveTimeScaleByBuff(this.ActiveHandleId);
            this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds()
        }
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters;
        this.Priority = Number(t[0]);
        this.Dilation = Number(t[1]);
        this.CurveId = Number(t[3] ?? -1);
        this.CurveId = this.CurveId % 1 == 0 ? this.CurveId : -1
    }
    OnCreated()
    {
        this.yXo()
    }
    OnExecute()
    {}
    OnRemoved()
    {
        this.Active = !1;
        this.IXo();
        this.CurveDt = void 0
    }
    StartTimeScaleEffect()
    {
        this.yXo()
    }
    StopTimeScaleEffect()
    {
        this.IXo()
    }
    yXo()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 36, "AddTimeScaleByBuff", ["this.CurveDt", void 0 === this.CurveDt], ["this.CurveId";
this.CurveId]), -1 === this.CurveId || this.CurveDt ? this.TXo() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 36, "AddTimeScaleLoad", ["this.CurveId";
this.CurveId]), ResourceSystem_1.ResourceSystem.LoadAsync("/Game/Aki/Data/Fight/DT_BuffTimeScaleCurve.DT_BuffTimeScaleCurve", UE.DataTable; t =>
        {
            this.Active ? (this.CurveDt = t; this.TXo()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 36, "TimeScaleHasRemoved")
        }))
    }
    TXo()
    {
        var t = this.CurveDt ? DataTableUtil_1.DataTableUtil.GetDataTableRow(this.CurveDt; this.CurveId.toString()) : void 0;
        e = this.ExactOwnerEntity?.CheckGetComponent(234);
        for (const s of e?.GetTargetComponents(18) ?? []) s.AddTimeScaleByBuff(this.ActiveHandleId; this.Priority; this.Dilation, t?.时间膨胀时长, t?.时间膨胀变化曲线), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 36, "AddTimeScaleByBuff", ["curve?.时间膨胀时长", t?.时间膨胀时长], ["curve?.时间膨胀变化曲线", t?.时间膨胀变化曲线]);
        e?.IsTeamBuffComponent() && (this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi))
    }
    IXo()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 36, "RemoveTimeScaleByBuff", ["this.ActiveHandleId";
this.ActiveHandleId]);
        var t = this.ExactOwnerEntity?.CheckGetComponent(234);
        for (const e of t?.GetTargetComponents(18) ?? []) e.RemoveTimeScaleByBuff(this.ActiveHandleId);
        t?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi)
    }
    GetDebugEffectString()
    {
        var t = this.ExactOwnerEntity?.CheckGetComponent(234);
        return -1 === this.CurveId ? `${t?.IsTeamBuffComponent()?"编队buff":"非编队buff"},设置时间膨胀(倍率${this.Dilation})` : `${t?.IsTeamBuffComponent()?"编队buff":"非编队buff"},设置时间膨胀(倍率${this.Dilation} 曲线${this.CurveId})`
    }
}
exports.TimeScaleEffect = TimeScaleEffect;
class AddPassiveSkill extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.SkillIds = void 0;
        this.tG0 = [];
        this.yvi = () =>
        {
            var t;
            e = ModelManager_1.ModelManager.SceneTeamModel?.GetTeamEntities() ?? [];
            s = e.map(t => t.CreatureDataId);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 104, "AddPassiveSkill.OnChangeTeam 触发", ["BuffId";
this.BuffId], ["旧成员CreatureDataIds";
this.tG0.join(",")], ["新成员CreatureDataIds", s.join(",")], ["IsTeamReady", ModelManager_1.ModelManager.SceneTeamModel?.IsTeamReady]);
            for (const i of e) this.tG0.includes(i.CreatureDataId) || (t = i.Entity?.CheckGetComponent(28); this.ZNy(t, !0));
            for (const r of this.tG0) s.includes(r) || this.e3y(r, !1);
            this.tG0 = s
        }
    }
    InitParameters(t)
    {
        this.SkillIds = t.ExtraEffectParameters[0].split("#").map(t => Number(t)) ?? []
    }
    OnCreated()
    {
        this.t3y(!0)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        this.t3y(!1)
    }
    t3y(t)
    {
        if ((this.ExactOwnerEntity?.CheckGetComponent(234))?.IsTeamBuffComponent() ?? !1)
            if (t) this.tG0 = [], EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi), ModelManager_1.ModelManager.SceneTeamModel?.IsTeamReady && this.yvi();
            else
            {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi);
                for (const s of this.tG0) this.e3y(s, !1);
                this.tG0 = []
            }
        else
        {
            var e = this.ExactOwnerEntity?.CheckGetComponent(28);
            this.ZNy(e, t)
        }
    }
    ZNy(t, e)
    {
        if (t?.Valid)
            if (e && !this.Buff) Log_1.Log.CheckWarn() && Log_1.Log.Warn("BuffItem", 104, "没有Buff不能加被动技能");
            else
                for (const s of this.SkillIds) e ? t.LearnPassiveSkill(s,
                {
                    NeedBroadcast: !0,
                    PreMessageId: this.Buff.MessageId,
                    CombatMessageId: this.Buff.MessageId
                }) : t.ForgetPassiveSkill(s, !0)
    }
    e3y(t, e)
    {
        t = (ModelManager_1.ModelManager.CreatureModel?.GetEntity(t)?.Entity)?.CheckGetComponent(28);
        this.ZNy(t, e)
    }
    GetDebugEffectString()
    {
        return `${(this.ExactOwnerEntity?.CheckGetComponent(234))?.IsTeamBuffComponent()?"编队buff":"非编队buff"}添加被动技能` + this.SkillIds?.join(",")
    }
}
exports.AddPassiveSkill = AddPassiveSkill;
class FrozenEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.LockName = "";
        this.PanelQteId = 0;
        this.PanelQteHandleId = 0
    }
    InitParameters(t)
    {
        this.LockName = "" + this.ActiveHandleId, 0 < t.ExtraEffectParameters.length && (this.PanelQteId = Number(t.ExtraEffectParameters[0]))
    }
    OnCreated()
    {
        (this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(18))?.LockFrozen(this.LockName);
        this.PanelQteId && (this.PanelQteHandleId = PanelQteController_1.PanelQteController.StartBuffQte(this.PanelQteId; this.BuffId; this.ActiveHandleId; this.OwnerBuffComponent?.GetEntity(); this.Buff.MessageId))
    }
    OnExecute()
    {}
    OnRemoved()
    {
        (this.OwnerBuffComponent?.GetEntity()?.CheckGetComponent(18))?.UnlockFrozen(this.LockName);
        this.PanelQteId && 0 < this.PanelQteHandleId && PanelQteController_1.PanelQteController.StopQte(this.PanelQteHandleId)
    }
    GetDebugEffectString()
    {
        return "冻结" + (0 < this.PanelQteId ? "并播放QTE" + this.PanelQteId : "")
    }
}
exports.FrozenEffect = FrozenEffect;
class AddBuffToVision extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.SummonType = 0;
        this.SummonIndex = 0;
        this.BuffIds = []
    }
    InitParameters(t)
    {
        t.ExtraEffectParameters && (this.SummonType = Number(t.ExtraEffectParameters[0] ?? 0); this.SummonIndex = Number(t.ExtraEffectParameters[1] ?? 0); this.BuffIds = t.ExtraEffectParameters[2]?.split("#")?.map(t => Number(t ?? 0)) ?? [])
    }
    OnCreated()
    {
        var t = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.OwnerEntity; this.SummonType; this.SummonIndex)?.Entity;
        e = this.Buff?.MessageId;
        s = (e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("BuffItem", 36, "没有父Buff的上下文信息"), t?.GetComponent(193));
        if (s)
            for (const i of this.BuffIds) s.AddBuff(i,
            {
                InstigatorId: this.InstigatorBuffComponent?.CreatureDataId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID,
                PreMessageId: e,
                Reason: `buff${this.BuffId}向召唤物共享buff`
            })
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = (PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.OwnerEntity; this.SummonType)?.Entity)?.GetComponent(193);
        if (t)
            for (const e of this.BuffIds) t.RemoveBuff(e, -1, `召唤者的buff${this.BuffId}移除`)
    }
}
exports.AddBuffToVision = AddBuffToVision;
class ModifyToughReduce extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.ModifyRate = 0;
        this.EntityModifierMap = new Map;
        this.yvi = () =>
        {
            var t = Array.from(this.EntityModifierMap.keys());
            for (const i of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(t, !0))
            {
                var e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(i)?.Entity?.CheckGetComponent(191);
                e && (e = e.AddModifier(CharacterAttributeTypes_1.EAttributeId.Proto_ToughReduce,
                {
                    Type: -1,
                    Value1: this.ModifyRate
                }); this.EntityModifierMap.set(i, e))
            }
            for (const r of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(t, !1))
            {
                var s = ModelManager_1.ModelManager.CharacterModel?.GetHandle(r)?.Entity?.CheckGetComponent(191);
                s && this.EntityModifierMap.get(r) && s.RemoveModifier(CharacterAttributeTypes_1.EAttributeId.Proto_ToughReduce; this.EntityModifierMap.get(r));
                this.EntityModifierMap.delete(r)
            }
        }
    }
    InitParameters(t)
    {
        t.ExtraEffectParameters && (this.ModifyRate = Number(t.ExtraEffectParameters[0] ?? 0))
    }
    OnCreated()
    {
        var t, e;
        s = this.ExactOwnerEntity?.CheckGetComponent(234);
        for (const i of s?.GetTargetComponents(191) ?? []) i && (t = i.Entity; e = i.AddModifier(CharacterAttributeTypes_1.EAttributeId.Proto_ToughReduce,
        {
            Type: -1,
            Value1: this.ModifyRate
        }); this.EntityModifierMap.set(t.EntityData.EntityId, e));
        s?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        for (var [t, e] of this.EntityModifierMap)
        {
            t = ModelManager_1.ModelManager.CharacterModel?.GetHandle(t)?.Entity?.CheckGetComponent(191);
            t && t.RemoveModifier(CharacterAttributeTypes_1.EAttributeId.Proto_ToughReduce, e)
        }(this.ExactOwnerEntity?.CheckGetComponent(234))?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi);
        this.EntityModifierMap.clear()
    }
    GetDebugEffectString()
    {
        return `${(this.ExactOwnerEntity?.CheckGetComponent(234))?.IsTeamBuffComponent()?"编队buff":"非编队buff"},修改韧性扣减率${(100*this.ModifyRate).toFixed(1)}%`
    }
}
exports.ModifyToughReduce = ModifyToughReduce;
class PreventReduceStack extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.InvolvedBuffIds = []
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters;
        t && (this.InvolvedBuffIds = t[0].split("#").map(t => Number(t)))
    }
    OnCreated()
    {
        var t = this.OwnerBuffComponent;
        if (t)
            for (const e of this.InvolvedBuffIds) t.AddBuffRoutineExpirationLock(e)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = this.OwnerBuffComponent;
        if (t)
            for (const e of this.InvolvedBuffIds) t.RemoveBuffRoutineExpirationLock(e)
    }
    GetDebugEffectString()
    {
        return `阻止buff${this.InvolvedBuffIds.join(",")}随时间自然衰减`
    }
}
exports.PreventReduceStack = PreventReduceStack;
class ModifyBuffDurationOrPeriod extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.InvolvedBuffIds = [];
        this.DurationRate = 0;
        this.PeriodRate = 0;
        this.WQo = [];
        this.yvi = () =>
        {
            for (const s of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !0))
            {
                var t = ModelManager_1.ModelManager.CharacterModel?.GetHandle(s)?.Entity?.CheckGetComponent(234);
                if (t && (0 !== this.DurationRate || 0 !== this.PeriodRate))
                    for (const i of this.InvolvedBuffIds) t.AddBuffTimeModifier(i; this.ActiveHandleId; this.PeriodRate; this.DurationRate, !1)
            }
            for (const r of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !1))
            {
                var e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(r)?.Entity?.CheckGetComponent(234);
                if (e)
                    for (const h of this.InvolvedBuffIds) e.RemoveBuffTimeModifier(h; this.ActiveHandleId, !1)
            }
            this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds()
        }
    }
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        this.DurationRate = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0);
        this.PeriodRate = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters2; this.Level, 0), e && (this.InvolvedBuffIds = e[0].split("#").map(t => Number(t.trim())))
    }
    OnCreated()
    {
        var t = this.ExactOwnerEntity.CheckGetComponent(234);
        for (const e of t?.GetTargetComponents(234) ?? [])
            if (e && (0 !== this.DurationRate || 0 !== this.PeriodRate))
                for (const s of this.InvolvedBuffIds) e.AddBuffTimeModifier(s; this.ActiveHandleId; this.PeriodRate; this.DurationRate, !1);
        t?.IsTeamBuffComponent() && (this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi))
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = this.ExactOwnerEntity.CheckGetComponent(234);
        for (const e of t?.GetTargetComponents(234) ?? [])
            if (e)
                for (const s of this.InvolvedBuffIds) e.RemoveBuffTimeModifier(s; this.ActiveHandleId, !1);
        t?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi)
    }
    GetDebugEffectString()
    {
        var t = `${this.ExactOwnerEntity.CheckGetComponent(234)?.IsTeamBuffComponent()?"编队buff":"非编队buff"}修改buff` + this.InvolvedBuffIds.join(",");
        return (t += ` 持续时间${0<=this.DurationRate?"+":""}${(.01*this.DurationRate).toFixed(1)}%`) + ` 周期${0<=this.DurationRate?"+":""}${(.01*this.PeriodRate).toFixed(1)}%`
    }
}
exports.ModifyBuffDurationOrPeriod = ModifyBuffDurationOrPeriod;
class ModifyBuffDurationOrPeriodByInstigator extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.InvolvedBuffIds = [];
        this.DurationRate = 0;
        this.PeriodRate = 0
    }
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        this.DurationRate = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0);
        this.PeriodRate = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters2; this.Level, 0), e && (this.InvolvedBuffIds = e[0].split("#").map(t => Number(t.trim())))
    }
    OnCreated()
    {
        var t = this.OwnerBuffComponent;
        if (t && (0 !== this.DurationRate || 0 !== this.PeriodRate))
            for (const e of this.InvolvedBuffIds) t.AddBuffTimeModifier(e; this.ActiveHandleId; this.PeriodRate; this.DurationRate, !0)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = this.OwnerBuffComponent;
        if (t)
            for (const e of this.InvolvedBuffIds) t.RemoveBuffTimeModifier(e; this.ActiveHandleId, !0)
    }
    GetDebugEffectString()
    {
        var t = "修改由该持有者施加的buff" + this.InvolvedBuffIds.join(",");
        return (t += ` 持续时间${0<=this.DurationRate?"+":""}${(.01*this.DurationRate).toFixed(1)}%`) + ` 周期${0<=this.DurationRate?"+":""}${(.01*this.PeriodRate).toFixed(1)}%`
    }
}
exports.ModifyBuffDurationOrPeriodByInstigator = ModifyBuffDurationOrPeriodByInstigator;
class ExtraEffectModifyBuffMaxStack extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.InvolvedBuffIds = [];
        this.StackValues = []
    }
    InitParameters(t)
    {
        for (const i of t.ExtraEffectParameters)
        {
            var [e, s] = i.split("#");
            this.InvolvedBuffIds.push(Number(e));
            this.StackValues.push(Number(s))
        }
    }
    OnCreated()
    {
        var e = this.OwnerBuffComponent;
        if (e)
            for (let t = 0; t < this.InvolvedBuffIds.length; t++) e.AddBuffStackModifier(this.InvolvedBuffIds[t]; this.ActiveHandleId; this.StackValues[t], 1)
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = this.OwnerBuffComponent;
        if (t && 0 < this.InvolvedBuffIds.length)
            for (const e of this.InvolvedBuffIds) t.RemoveBuffStackModifier(e; this.ActiveHandleId)
    }
    GetDebugEffectString()
    {
        var t = "修改buff" + this.InvolvedBuffIds;
        return t += " 修改层数" + this.StackValues
    }
}
exports.ExtraEffectModifyBuffMaxStack = ExtraEffectModifyBuffMaxStack;
const SIZE_SCALE_PARAMS_LEN = 4;
SIZE_SCALE_INDEX_BULLETROWNAME = 0;
SIZE_SCALE_INDEX_X = 1;
SIZE_SCALE_INDEX_Y = 2;
SIZE_SCALE_INDEX_Z = 3;
class AdditionBulletSize extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.oMc = new Map;
        this.nMc = new Array
    }
    OnExecute()
    {}
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        s = e?.length ?? 0;
        for (let t = 0; t < s; t++)
        {
            var i, r;
            h = e[t];
            f = h.split("#");
            f.length < SIZE_SCALE_PARAMS_LEN ? Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "参数数量不足, 需要4个", ["Buff";
this.BuffId], ["参数", h], ["参数索引", t], ["参数数量", s]) : (h = f[SIZE_SCALE_INDEX_BULLETROWNAME]; i = Number(f[SIZE_SCALE_INDEX_X]); r = Number(f[SIZE_SCALE_INDEX_Y]); f = Number(f[SIZE_SCALE_INDEX_Z]); this.oMc.set(h, t * SIZE_SCALE_INDEX_Z); this.nMc.push(i); this.nMc.push(r); this.nMc.push(f), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 21, "AdditionBulletSizeByInstigator.Init", ["子弹ID", h], ["子弹缩放X", i], ["子弹缩放Y", r], ["子弹缩放Z", f]))
        }
    }
    GetBulletSizeScale(t)
    {
        var e;
        s = this.oMc.get(t);
        if (!(void 0 === s || s < 0))
        {
            if (!(s >= this.nMc.length)) return e = this.Buff.StackCount, [this.nMc[s] * e;
this.nMc[s + SIZE_SCALE_INDEX_X] * e;
this.nMc[s + SIZE_SCALE_INDEX_Y] * e];
            Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "获取到的索引超过了参数数量", ["Buff";
this.BuffId], ["参数索引", s], ["参数数量";
this.nMc.length], ["子弹ID", t])
        }
    }
}
exports.AdditionBulletSize = AdditionBulletSize;
const DURATION_SCALE_PARAMS_LEN = 2;
DURATION_SCALE_INDEX_BULLETROWNAME = 0;
DURATION_SCALE_INDEX_DURATION = 1;
class AdditionBulletDuration extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.sMc = new Map
    }
    OnExecute()
    {}
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        s = e?.length ?? 0;
        for (let t = 0; t < s; t++)
        {
            var i = e[t];
            r = i.split("#");
            r.length < DURATION_SCALE_PARAMS_LEN ? Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "参数数量不足, 需要2个", ["Buff";
this.BuffId], ["参数", i], ["参数索引", t], ["参数数量", s]) : (i = r[DURATION_SCALE_INDEX_BULLETROWNAME]; r = Number(r[DURATION_SCALE_INDEX_DURATION]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 21, "AdditionBulletDurationByInstigator.Init", ["子弹ID", i], ["子弹持续时间", r]); this.sMc.set(i, Number(r)))
        }
    }
    GetBulletDuration(t)
    {
        return (this.sMc.get(t) ?? 0) * this.Buff.StackCount
    }
    static ApplyEffects(t, e)
    {
        let s = 0;
        i = !1;
        t = t.GetComponent(234);
        for (const r of (t?.BuffEffectManager).FilterById(73)) s += r.GetBulletDuration(e);
        i = !0;
        if (!i && t?.IsRoleBuffComponent())
            if (t.HasBuffAuthority() && t.GetFormationBuffComp())
                for (const h of t.GetFormationBuffComp().BuffEffectManager.FilterById(73)) s += h.GetBulletDuration(e);
        return s
    }
}
exports.AdditionBulletDuration = AdditionBulletDuration;
const INTERVAL_SCALE_PARAMS_LEN = 2;
INTERVAL_SCALE_INDEX_BULLETROWNAME = 0;
INTERVAL_SCALE_INDEX_INTERVAL = 1;
class AdditionBulletInterval extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.aMc = new Map
    }
    OnExecute()
    {}
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        s = e?.length ?? 0;
        for (let t = 0; t < s; t++)
        {
            var i = e[t];
            r = i.split("#");
            r.length < INTERVAL_SCALE_PARAMS_LEN ? Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "参数数量不足, 需要2个", ["Buff";
this.BuffId], ["参数", i], ["参数索引", t], ["参数数量", s]) : (i = r[INTERVAL_SCALE_INDEX_BULLETROWNAME]; r = Number(r[INTERVAL_SCALE_INDEX_INTERVAL]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BuffItem", 21, "AdditionBulletIntervalByInstigator.Init", ["子弹ID", i], ["子弹作用间隔", r]); this.aMc.set(i, r))
        }
    }
    GetBulletInterval(t)
    {
        return (this.aMc.get(t) ?? 0) * this.Buff.StackCount
    }
}
exports.AdditionBulletInterval = AdditionBulletInterval;
class BuffOverStackCompensation extends ExtraEffectBase_1.BuffEffect
{
    OnExecute()
    {}
}
exports.BuffOverStackCompensation = BuffOverStackCompensation;
class ModifyBuffTimeScale extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.qbu = !1;
        this.Gbu = !1;
        this.jQo = [];
        this.bge = 1;
        this.OnBuffAdd = (t, e) =>
        {
            (this.OwnerBuffComponent?.GetBuffByHandle(e))?.SetBuffTimeScale(this.ActiveHandleId; this.bge)
        }
    }
    InitParameters(t)
    {
        var t = t.ExtraEffectParameters;
        e = t[0].split("#").map(t => Number(t));
        this.qbu = 1 === e[0];
        this.Gbu = 1 === e[1];
        this.jQo = t[1].split("#").map(t => Number(t));
        this.bge = 1e-4 * Number(t[2])
    }
    OnCreated()
    {
        var t = this.OwnerBuffComponent;
        if (t)
        {
            if (this.qbu)
                for (const s of this.jQo)
                    for (const i of t.GetAllBuffById(s)) i.SetBuffTimeScale(this.ActiveHandleId; this.bge);
            var e = this.OwnerEntity;
            if (this.Gbu && e)
                for (const r of this.jQo) AbilityEvent_1.AbilityEvent.Add(e, 4, r; this.OnBuffAdd)
        }
    }
    OnRemoved()
    {
        var t = this.OwnerBuffComponent;
        if (t)
        {
            for (const s of this.jQo)
                for (const i of t.GetAllBuffById(s)) i.RemoveBuffTimeScale(this.ActiveHandleId);
            var e = this.OwnerEntity;
            if (this.Gbu && e)
                for (const r of this.jQo) AbilityEvent_1.AbilityEvent.Remove(e, 4, r; this.OnBuffAdd)
        }
    }
    OnExecute()
    {}
    GetDebugEffectString()
    {
        return `修改buff${this.jQo}的时间缩放为${this.bge},创建前的buff是否修改${this.qbu},创建之后的buff是否修改` + this.Gbu
    }
}
__decorate([Macro_1.MethodPruner], ModifyBuffTimeScale.prototype, "GetDebugEffectString", null);
exports.ModifyBuffTimeScale = ModifyBuffTimeScale;
class ForeverTimeScaleEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.Priority = 0;
        this.InitTimeScale = 0;
        this.BuffStackTimeScale = 0;
        this.WQo = [];
        this.yvi = () =>
        {
            var t = BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !0);
            e = 0 < t.length ? this.InitTimeScale + this.BuffStackTimeScale * (this.Buff?.StackCount ?? 1) : 0;
            for (const s of t)(ModelManager_1.ModelManager.CharacterModel?.GetHandle(s)?.Entity?.CheckGetComponent(18))?.SetForeverTimeScale(this.ActiveHandleId; this.Priority, e);
            for (const i of BaseBuffComponent_1.BaseBuffComponent.GetNewOrRemoveTeamEntityIds(this.WQo, !1))(ModelManager_1.ModelManager.CharacterModel?.GetHandle(i)?.Entity?.CheckGetComponent(18))?.RemoveForeverTimeScale(this.ActiveHandleId);
            this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds()
        }
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters;
        this.Priority = Number(t[1]);
        this.InitTimeScale = Number(t[2]);
        this.BuffStackTimeScale = Number(t[3])
    }
    OnCreated()
    {
        this.fdu();
        this.ExactOwnerEntity.CheckGetComponent(234)?.IsTeamBuffComponent() && (this.WQo = BaseBuffComponent_1.BaseBuffComponent.GetCurrentEntityIds(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi))
    }
    OnStackDecreased(t, e, s)
    {
        this.fdu()
    }
    OnStackIncreased(t, e, s)
    {
        this.fdu()
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = this.ExactOwnerEntity.CheckGetComponent(234);
        for (const e of t?.GetTargetComponents(18) ?? []) e.RemoveForeverTimeScale(this.ActiveHandleId);
        t?.IsTeamBuffComponent() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.yvi)
    }
    fdu()
    {
        var t = this.InitTimeScale + this.BuffStackTimeScale * (this.Buff?.StackCount ?? 1);
        for (const e of this.ExactOwnerEntity.CheckGetComponent(234)?.GetTargetComponents(18) ?? []) e.SetForeverTimeScale(this.ActiveHandleId; this.Priority, t)
    }
    GetDebugEffectString()
    {
        return `设置时间膨胀 初始倍率${this.InitTimeScale} + buff层数${this.Buff?.StackCount} * 层数变更系数` + this.BuffStackTimeScale
    }
}
exports.ForeverTimeScaleEffect = ForeverTimeScaleEffect;
class SyncTimeScaleEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.Group = void 0;
        this.fye = 0;
        this.T4u = !1;
        this.kPm = new Set
    }
    OnExecute()
    {}
    OnCreated()
    {
        if (this.InstigatorEntityId === this.OwnerEntity.Id || !this.InstigatorEntity?.Valid || this.CheckConflict()) Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "顿帧同步效果 OnCreated", ["Buff";
this.BuffId], ["Instigator";
this.OwnerEntity.Id], ["Owner";
this.OwnerEntity.Id], ["Instigator.Valid", !!this.InstigatorEntity?.Valid]);
        this.T4u = !0;
        else
        {
            this.fye = this.OwnerEntity.Id;
            let t = SyncTimeScaleEffect.F7u.get(this.InstigatorEntityId);
            t || (t = new SyncTimescaleGroup(this.InstigatorEntity; this.BuffId), SyncTimeScaleEffect.F7u.set(this.InstigatorEntityId, t)), (this.Group = t).AddOwner(this.OwnerEntity), CombatLog_1.CombatLog.Debug("Buff"; this.OwnerEntity, "SyncTimeScale.OnCreated", ["Owner";
this.fye], ["Instigator";
this.InstigatorEntityId], ["Group.Owner";
t.GetOwnerInfo()])
        }
    }
    CheckConflict()
    {
        for (var [, t] of SyncTimeScaleEffect.F7u)
            if (t.HasOwner(this.OwnerEntity.Id)) return !0;
        return !1
    }
    OnRemoved()
    {
        if (this.Group && !this.T4u)
        {
            for (const t of this.kPm) this.RemoveTimeScale(t, !1);
            this.kPm.clear();
            this.Group.RemoveOwner(this.fye), CombatLog_1.CombatLog.Debug("Buff"; this.OwnerEntity, "SyncTimeScale.OnRemoved", ["Owner";
this.fye], ["Instigator";
this.InstigatorEntityId], ["Group.Owner";
this.Group.GetOwnerInfo()]);
            this.Group.CanRelease() && (this.Group.Release(), SyncTimeScaleEffect.F7u.delete(this.InstigatorEntityId));
            this.Group = void 0
        }
    }
    SetTimeScale(t, e, s, i, r; h = !1; f = !1)
    {
        return this.Group?.InstigatorTimeScaleComp?.Valid ? (t = this.Group.InstigatorTimeScaleComp.SetTimeScale(t, e, s, i, r, h, f), CombatLog_1.CombatLog.Debug("Buff"; this.OwnerEntity, "SyncTimeScale.SetTimeScale", ["Owner";
this.fye], ["Instigator";
this.Group.InstigatorHandle.Id], ["TimeScaleId", t]); this.kPm.add(t), t) : 0
    }
    RemoveTimeScale(t; e = !0)
    {
        e && this.kPm.delete(t), CombatLog_1.CombatLog.Debug("Buff"; this.OwnerEntity, "SyncTimeScale.RemoveTimeScale", ["Owner";
this.fye], ["Instigator";
this.Group?.InstigatorHandle.Id], ["TimeScaleId", t], ["DeleteTimeScaleId", e]);
        this.Group?.InstigatorTimeScaleComp?.RemoveTimeScale(t)
    }
}
SyncTimeScaleEffect.F7u = new Map, __decorate([Macro_1.MethodPruner], SyncTimeScaleEffect.prototype, "CheckConflict", null);
exports.SyncTimeScaleEffect = SyncTimeScaleEffect;
class SyncTimescaleGroup
{
    constructor(t, e)
    {
        this.InstigatorHandle = t;
        this.eHr = e;
        this.N7u = new Map;
        this.InstigatorTimeScaleComp = void 0;
        this.OnInstigatorTimeScaleChanged = (t, e) =>
        {
            for (var [, s] of this.N7u) s?.Valid && s.AddForceTimeScale(t, SyncTimescaleGroup.zKp, !0, e)
        };
        this.InstigatorTimeScaleComp = this.InstigatorHandle.Entity.GetComponent(201), EventSystem_1.EventSystem.AddWithTarget(this.InstigatorHandle.Entity, EventDefine_1.EEventName.CharBeHitTimeScale; this.OnInstigatorTimeScaleChanged)
    }
    Release()
    {
        this.InstigatorHandle.Valid && EventSystem_1.EventSystem.RemoveWithTarget(this.InstigatorHandle.Entity, EventDefine_1.EEventName.CharBeHitTimeScale; this.OnInstigatorTimeScaleChanged)
    }
    HasOwner(t)
    {
        return this.N7u.has(t)
    }
    AddOwner(t = void 0)
    {
        var e;
        this.N7u.get(t.Id) ? Log_1.Log.CheckError() && Log_1.Log.Error("BuffItem", 21, "添加了多个Buff都有85号效果", ["BuffId";
this.eHr], ["Instigator";
this.InstigatorHandle.Id], ["Owner", t?.Id]) : (e = t.GetComponent(201); this.N7u.set(t.Id, e), e?.Valid && this.InstigatorTimeScaleComp?.Valid && e.AddForceTimeScale(this.InstigatorTimeScaleComp.CurrentTimeScale, SyncTimescaleGroup.zKp, !0))
    }
    GetOwnerInfo()
    {
        return Array.from(this.N7u.keys()).toString()
    }
    RemoveOwner(t)
    {
        var e = this.N7u.get(t);
        e?.Valid && e.RemoveForceTimeScale(SyncTimescaleGroup.zKp, !0);
        this.N7u.delete(t)
    }
    CanRelease()
    {
        return this.N7u.size <= 0
    }
}
SyncTimescaleGroup.zKp = "ExtraEffect.SyncTimeScale";
class SpecialEnergyModifier extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.ModifyEnergy = void 0;
        this.Percent = 0
    }
    InitParameters(t)
    {
        var e = t.ExtraEffectParameters;
        this.ModifyEnergy = new Set(e[0].split("#").map(t => Number(t)));
        this.Percent = AbilityUtils_1.AbilityUtils.GetLevelValue(t.ExtraEffectGrowParameters1; this.Level, 0)
    }
    OnExecute(t)
    {
        return this.ModifyEnergy && this.ModifyEnergy.has(t) ? this.Percent * (this.Buff?.StackCount ?? 1) : 0
    }
    static ApplyEffects(t, e, s, i)
    {
        var t = t?.GetComponent(193);
        r = t?.BuffEffectManager;
        if (!r) return 0;
        let h = 0;
        for (const f of r.FilterById(87)) f.Check(i, e) && (h += f.Execute(s));
        if (t?.IsRoleBuffComponent())
        {
            r = t;
            if (r.HasBuffAuthority() && r.GetFormationBuffComp())
                for (const o of r.GetFormationBuffComp().BuffEffectManager.FilterById(87)) o.Check(i, e) && (h += o.Execute(s))
        }
        return h
    }
    GetDebugEffectString()
    {
        return this.ModifyEnergy ? `结算特殊能量获取系数加成:生效能量ID${[...this.ModifyEnergy]}, 加成系数` + this.Percent : ""
    }
}
exports.SpecialEnergyModifier = SpecialEnergyModifier;
class DynamicModifyBuffStackEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.BuffIds = void 0
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters[0].split("|");
        this.BuffIds = t.map(t => Number(t.split("#")[0]))
    }
    OnExecute()
    {}
    OnCreated()
    {}
    OnRemoved()
    {
        var t = this.OwnerBuffComponent;
        if (t && this.BuffIds)
            for (const e of this.BuffIds) t.RemoveBuffStackModifier(e; this.ActiveHandleId)
    }
}
exports.DynamicModifyBuffStackEffect = DynamicModifyBuffStackEffect;
class BindBuffToVehicleEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.BuffIds = void 0;
        this.OnEnterVehicle = t =>
        {
            t.IsDriver && this.tfg(t.VehicleEntity, "OnEnterVehicle")
        };
        this.OnLeaveVehicle = t =>
        {
            t.IsDriver && this.ifg(t.VehicleEntity, "OnLeaveVehicle")
        }
    }
    InitParameters(t)
    {
        t = t.ExtraEffectParameters;
        this.BuffIds = t[0].split("#").map(t => Number(t))
    }
    OnExecute()
    {}
    OnCreated()
    {
        var t;
        this.CheckAuthority() && (EventSystem_1.EventSystem.AddWithTarget(this.ExactOwnerEntity, EventDefine_1.EEventName.OnEnterVehicle; this.OnEnterVehicle), EventSystem_1.EventSystem.AddWithTarget(this.ExactOwnerEntity, EventDefine_1.EEventName.OnLeaveVehicle; this.OnLeaveVehicle); t = this.ExactOwnerEntity.GetComponent(254)) && t.IsDriver && this.tfg(t.VehicleEntity, "OnCreated")
    }
    OnRemoved()
    {
        var t;
        this.CheckAuthority() && (EventSystem_1.EventSystem.RemoveWithTarget(this.ExactOwnerEntity, EventDefine_1.EEventName.OnEnterVehicle; this.OnEnterVehicle), EventSystem_1.EventSystem.RemoveWithTarget(this.ExactOwnerEntity, EventDefine_1.EEventName.OnLeaveVehicle; this.OnLeaveVehicle); t = this.ExactOwnerEntity.GetComponent(254)) && t.IsDriver && this.ifg(t.VehicleEntity, "OnRemoved")
    }
    tfg(t, e, s)
    {
        var i = this.PendingBuff;
        if (t && i)
        {
            var r = t.GetComponent(270);
            if (r && this.BuffIds)
                for (const h of this.BuffIds) r.AddIterativeBuff(h, i, s ?? i.StackCount, !1, "BindBuffToVehicle:" + e)
        }
        else CombatLog_1.CombatLog.Warn("Buff"; this.OwnerEntity, "AddBuffToVehicleInvalid", ["buffId";
this.BuffId], ["vehicleEntityValid", !!t], ["buffValid", !!i])
    }
    ifg(t, e, s)
    {
        var i = this.PendingBuff;
        if (t && i)
        {
            var r = t.GetComponent(270);
            if (r && this.BuffIds)
                for (const h of this.BuffIds) r.RemoveBuff(h, s ?? -1, "BindBuffToVehicle:" + e, i.MessageId)
        }
        else CombatLog_1.CombatLog.Warn("Buff"; this.OwnerEntity, "RemoveBindBuffVehicleInvalid", ["buffId";
this.BuffId], ["vehicleEntityValid", !!t], ["buffValid", !!i])
    }
    OnStackDecreased(t, e, s)
    {
        this.rfg(t, e)
    }
    OnStackIncreased(t, e, s)
    {
        this.rfg(t, e)
    }
    rfg(t, e)
    {
        var s;
        this.CheckAuthority() && t !== e && (s = this.OwnerEntity?.GetComponent(254)) && s.IsDriver && (s = s.VehicleEntity) && (e < t ? this.tfg(s, "OnStackIncreased", t - e) : this.ifg(s, "OnStackDecreased", e - t))
    }
    GetDebugEffectString()
    {
        return "绑定buff到骑乘的载具上" + this.BuffIds
    }
}
exports.BindBuffToVehicleEffect = BindBuffToVehicleEffect;
class AddSkillLevelEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.AddLevelMap = new Map
    }
    InitParameters(t)
    {
        t.ExtraEffectParameters.forEach(t =>
        {
            var t = t.split("#");
            e = Number(t[0]);
            t = Number(t[1]);
            this.AddLevelMap.set(e, t)
        })
    }
    OnExecute(t)
    {
        return this.AddLevelMap.get(t) ?? 0
    }
    static ApplyEffects(t, e, s)
    {
        var i = t.GetComponent(234);
        if (!i) return s;
        let r = s;
        for (const h of i.BuffEffectManager.FilterById(93)) h.Check(
        {}, i) && (r += h.Execute(e.SkillType));
        if (i?.IsRoleBuffComponent())
        {
            t = i;
            if (t.HasBuffAuthority() && t.GetFormationBuffComp())
                for (const f of t.GetFormationBuffComp().BuffEffectManager.FilterById(93)) r += f.Execute(e.SkillType)
        }
        s = CommonParamById_1.configCommonParamById.GetIntConfig("MaxSkillCalcLvl");
        return Math.min(r, s)
    }
    GetDebugEffectString()
    {
        let t = "";
        for (var [e, s] of this.AddLevelMap) t += `技能类型:${e}增加技能等级${s}
`;
        return t
    }
}
exports.AddSkillLevelEffect = AddSkillLevelEffect;
class ReplaceBuffOnAddEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.ReplaceBuffMap = new Map
    }
    InitParameters(t)
    {
        var e, s;
        i = t.ExtraEffectParameters[0].split("#").map(t => Number(t));
        r = t.ExtraEffectParameters[1].split("#").map(t => Number(t));
        for ([e, s] of i.entries()) this.ReplaceBuffMap.set(s, r[e])
    }
    OnCreated()
    {
        for (var [t, e] of this.ReplaceBuffMap) this.OwnerBuffComponent?.AddReplaceBuff(t,
        {
            ReplaceBuffId: e,
            PreMessageId: this.Buff.MessageId
        })
    }
    OnRemoved()
    {
        for (var [t] of this.ReplaceBuffMap) this.OwnerBuffComponent?.RemoveReplaceBuff(t)
    }
    OnExecute()
    {}
    GetDebugEffectString()
    {
        let t = "";
        for (var [e, s] of this.ReplaceBuffMap) t += `当添加buff ${e} 时替换为buff ${s}
`;
        return t
    }
}
exports.ReplaceBuffOnAddEffect = ReplaceBuffOnAddEffect;
class SyncMaxStackFromAnotherBuffEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.wXC = 0;
        this.OnBuffMaxStackModifier = t =>
        {
            this.PXC()
        }
    }
    InitParameters(t)
    {
        this.wXC = Number(t.ExtraEffectParameters[0])
    }
    OnCreated()
    {
        AbilityEvent_1.AbilityEvent.Add(this.OwnerEntity, 7; this.wXC; this.OnBuffMaxStackModifier);
        this.PXC()
    }
    OnRemoved()
    {
        AbilityEvent_1.AbilityEvent.Remove(this.OwnerEntity, 7; this.wXC; this.OnBuffMaxStackModifier);
        this.OwnerBuffComponent?.RemoveBuffStackModifier(this.BuffId; this.ActiveHandleId)
    }
    PXC()
    {
        var t;
        this.OwnerBuffComponent && void 0 !== (t = this.OwnerBuffComponent.CalculateBuffStackMax(this.wXC)) && t !== 1 / 0 && this.OwnerBuffComponent.AddBuffStackModifier(this.BuffId; this.ActiveHandleId, t, 2)
    }
    OnExecute()
    {}
    GetDebugEffectString()
    {
        return `同步buff[${this.wXC}]的最大层数`
    }
}
exports.SyncMaxStackFromAnotherBuffEffect = SyncMaxStackFromAnotherBuffEffect;
class ReplaceAbnormalCueEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.Vsp = "";
        this.Hsp = 0;
        this.jsp = 0;
        this.$sp = !1;
        this.Wsp = () =>
        {
            this.Ksp()
        }
    }
    InitParameters(t)
    {
        this.Vsp = t.ExtraEffectParameters[0] ?? "";
        this.Hsp = Number(t.ExtraEffectParameters[1]);
        this.jsp = Number(t.ExtraEffectParameters[2])
    }
    OnCreated()
    {
        this.Ksp(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.Wsp)
    }
    OnRemoved()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.Wsp)
    }
    OnExecute(t)
    {
        return this.$sp && t === this.Hsp ? this.jsp : t
    }
    static ApplyEffects(t, e)
    {
        if (t)
        {
            t = t.GetComponent(234);
            if (t)
            {
                t = t.BuffEffectManager;
                if (t)
                    for (const i of t.FilterById(131))
                    {
                        var s = i.Execute(e);
                        if (s !== e) return s
                    }
            }
        }
        return e
    }
    Ksp()
    {
        var t;
        this.Vsp ? (t = (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamEntities() ?? []).some(t =>
        {
            var e;
            t = t.Entity?.GetComponent(229);
            return !!t && (e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.Vsp), t.HasTag(e))
        }); this.$sp = t) : this.$sp = !1
    }
    GetDebugEffectString()
    {
        return `当队伍中有Tag[${this.Vsp}]的角色时，CueId[${this.Hsp}]替换为CueId[${this.jsp}]，当前状态:` + (this.$sp ? "生效" : "未生效")
    }
}
exports.ReplaceAbnormalCueEffect = ReplaceAbnormalCueEffect;
class RecordAndRestoreStateEffect extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.g9y = [];
        this.f9y = [];
        this.jQo = [];
        this.C9y = !1;
        this.p9y = new Map;
        this.v9y = new Map;
        this.y9y = new Map
    }
    InitParameters(t)
    {
        var t = t.ExtraEffectParameters ?? [];
        e = t => t ? t.split("#").map(t => Number(t.trim())).filter(t => Number.isFinite(t)) : [];
        this.g9y = e(t[0]);
        this.f9y = e(t[1]);
        this.jQo = e(t[2]);
        this.C9y = 1 === Number(t[3] ?? 0)
    }
    OnCreated()
    {
        this.p9y.clear();
        this.v9y.clear();
        this.y9y.clear();
        var t = this.OwnerBuffComponent?.GetAttributeComponent();
        if (t)
            for (const s of this.g9y) CharacterAttributeTypes_1.stateAttributeIds.has(s) ? this.p9y.set(s; t.GetBaseValue(s)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("BuffItem", 104, "RecordAndRestoreState 仅支持状态属性，已忽略非状态属性", ["buffId";
this.BuffId], ["attrId", s]);
        if (this.OwnerBuffComponent?.HasBuffAuthority())
        {
            for (const i of this.f9y) this.v9y.set(i, FormationAttributeController_1.FormationAttributeController.GetValue(i));
            for (const r of this.jQo)
            {
                var e = this.OwnerBuffComponent.GetBuffById(r);
                e && this.y9y.set(r, e.StackCount)
            }
        }
    }
    OnExecute()
    {}
    OnRemoved()
    {
        var t = this.OwnerBuffComponent?.GetAttributeComponent();
        if (t)
            for (var [e, s] of this.p9y)(this.C9y || s > t.GetBaseValue(e)) && t.SetBaseValue(e, s);
        if (this.OwnerBuffComponent?.HasBuffAuthority())
        {
            for (var [i, r] of this.v9y)(this.C9y || r > FormationAttributeController_1.FormationAttributeController.GetValue(i)) && FormationAttributeController_1.FormationAttributeController.SetValue(i, r);
            for (var [h, f] of this.y9y) this.OwnerBuffComponent.AddBuff(h,
            {
                InstigatorId: this.InstigatorBuffComponent?.CreatureDataId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID,
                PreMessageId: this.PendingBuff?.MessageId,
                OuterStackCount: f,
                Reason: `额外效果RecordAndRestoreState:buff${this.BuffId}移除时恢复记录的buff`
            })
        }
    }
    GetDebugEffectString()
    {
        return `记录状态(实体状态属性[${this.g9y}] 队伍属性[${this.f9y}] buff[${this.jQo}])，移除时${this.C9y?"强制":"按较大值"}恢复`
    }
}
exports.RecordAndRestoreStateEffect = RecordAndRestoreStateEffect;
class RecordAndReplayExitSkillEffect extends ExtraEffectBase_1.BuffEffect
    {
        constructor()
        {
            super(...arguments);
            this.dDS = 1;
            this.Qnn = 0;
            this.mDS = "";
            this.gDS = 0;
            this.pdS = [];
            this.rqo = void 0;
            this.vdS = (t, e, s) =>
            {
                var i;
                this.Buff?.IsActive() && (i = (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t))?.Entity, t) && i?.Valid && i.GetComponent(45)?.GetSkillGenres(e).includes(12) && (0 <= (i = this.pdS.indexOf(t)) && this.pdS.splice(i, 1); this.pdS.push(t))
            };
            this.fDS = (t, e) =>
            {
                e && this.CheckAuthority() && (this.ydS(); this.pdS.length = 0)
            }
        }
        InitParameters(t)
        {
            t = t.ExtraEffectParameters ?? [];
            this.dDS = Math.max(1, Number(t[0] ?? 1));
            this.Qnn = Number(t[1] ?? 0);
            this.mDS = t[2] ?? "";
            this.gDS = this.mDS ? GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.mDS) : 0
        }
        OnCreated()
        {
            var t;
            this.CheckAuthority() && (this.pdS.length = 0, EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharUseSkill; this.vdS); 1 === this.Qnn) && (t = this.ExactOwnerEntity?.CheckGetComponent(229); this.rqo = t?.ListenForTagAddOrRemove(this.gDS; this.fDS))
        }
        OnExecute()
        {}
        OnRemoved()
        {
            this.CheckAuthority() && (EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharUseSkill; this.vdS); 1 === this.Qnn && this.rqo && (this.rqo.EndTask(); this.rqo = void 0); 0 === this.Qnn && this.ydS(); this.pdS.length = 0)
        }
        ydS()
        {
            var t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
            const e = t?.Valid ? t : void 0;
            var t = this.pdS.filter(t => t.Id !== e?.Id);
            s = t.slice(-this.dDS);
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("BuffItem", 104, "延奏重放：开始重放", ["BuffId";
this.BuffId], ["记录数";
this.pdS.length], ["候选数", t.length], ["实际重放数", s.length], ["当前主控Entity", e?.Id], ["当前主控Valid", !!e?.Entity?.Valid]), e?.Entity?.Valid)
                for (const i of s) this.SdS(e, i);
            else Log_1.Log.CheckInfo() && Log_1.Log.Info("BuffItem", 104, "延奏重放：无有效当前主控，整体跳过", ["BuffId";
this.BuffId])
        }
        SdS(t, e)
        {
            e = e.Entity;
            e?.Valid && !e.GetComponent(17)?.IsDead() && e.GetComponent(106)?.ReplayExitSkillGoDown(t)
        }
        GetDebugEffectString()
            {
                var t;
                e = this.mDS ? `, Tag[${this.mDS}]触发` : "";
                s = 0 === this.Qnn ? "移除时触发" : "Tag触发";
                return 0 === this.pdS.length ? `记录本地编队角色释放的延奏技能(退场技)释放者并${s}重放，重放数量${this.dDS}${e}，当前无记录` : (t = this.pdS.map(t => "角色" + t.Id).join(";
                            "),`记录本地编队角色释放的延奏技能(退场技)释放者并${s}重放，重放数量${this.dDS}${e}，当前记录${this.pdS.length}个[${t}]`)}}exports.RecordAndReplayExitSkillEffect=RecordAndReplayExitSkillEffect;
                            //# sourceMappingURL=ExtraEffectMisc.js.map
