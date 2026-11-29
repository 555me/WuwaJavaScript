"use strict";
var __decorate = this && this.__decorate || function (e, f, t, r)
{
    var o;
    a = arguments.length;
    i = a < 3 ? f : null === r ? r = Object.getOwnPropertyDescriptor(f, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, f, t, r);
    else
        for (var u = e.length - 1; 0 <= u; u--)(o = e[u]) && (i = (a < 3 ? o(i) : 3 < a ? o(f, t, i) : o(f, t)) || i);
    return 3 < a && i && Object.defineProperty(f, t, i), i
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../Core/Common/Log");
Stats_1 = require("../../../../../../Core/Common/Stats");
ConfigReloadHub_1 = require("../../../../../../Core/Config/ConfigReloadHub");
BuffById_1 = require("../../../../../../Core/Define/ConfigQuery/BuffById");
BuffGetAll_1 = require("../../../../../../Core/Define/ConfigQuery/BuffGetAll");
BuffGroupById_1 = require("../../../../../../Core/Define/ConfigQuery/BuffGroupById");
ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase");
TimeLimit_1 = require("../../../../../../Core/Performance/TimeLimit");
Macro_1 = require("../../../../../../Core/Preprocessor/Macro");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../Utils/CombatLog");
ActiveBuffConfigs_1 = require("./Buff/ActiveBuffConfigs");
BuffTypes_1 = require("./Buff/BuffTypes");
CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
ExtraEffectBaseTypes_1 = require("./ExtraEffect/ExtraEffectBaseTypes");
ExtraEffectDefine_1 = require("./ExtraEffect/ExtraEffectDefine");
ExtraEffectLibrary_1 = require("./ExtraEffect/ExtraEffectLibrary");
TIME_LIMIT_MICRO_SECOND = 1e3;
class BuffController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return BuffController.q2v(), Info_1.Info.IsPlayInEditor && (BuffController.O2v = () =>
        {
            BuffController.OnConfigReload()
        }, ConfigReloadHub_1.ConfigReloadHub.RegisterReloadCallback(BuffController.F2v, BuffController.O2v)), super.OnInit()
    }
    static q2v()
    {
        if (BuffController.uoh && !UE.KuroStaticLibrary.IsLowMemoryDevice())
        {
            var e = BuffGetAll_1.configBuffGetAll.GetConfigList(!1);
            if (e)
            {
                for (const f of e) BuffController.AddBuffRef(f);
                Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 104, `[热更][${BuffController.F2v}] 全量预热完成`, ["预热条数", e.length])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 104, "[Buff] 预热全表失败：GetConfigList 返回空，解析后缓存未重建，将依赖运行时懒加载")
        }
    }
    static OnConfigReload()
    {
        var e = ModelManager_1.ModelManager.BuffModel;
        e ? (e.ClearAllDefs(), BuffController.q2v(), Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 104, `[热更][${BuffController.F2v}] 配置热更回调：已清空并重建解析后缓存`)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("CombatInfo", 104, `[热更][${BuffController.F2v}] 配置热更回调：BuffModel 不存在，已跳过重建`)
    }
    static OnClear()
    {
        return this.C8g.clear(), BuffController.O2v && (ConfigReloadHub_1.ConfigReloadHub.UnregisterReloadCallback(BuffController.F2v, BuffController.O2v); BuffController.O2v = void 0), super.OnClear()
    }
    static RegisterBuffComponent(e)
    {
        this.C8g.add(e)
    }
    static UnregisterBuffComponent(e)
    {
        this.C8g.delete(e)
    }
    static OnTick(e)
    {
        this.CueTimeLimit.ResetCost();
        for (const f of this.C8g)
            if (f.ProcessPendingCues(); this.CueTimeLimit.IsTimeLimitExceeded()) break
    }
    static SetHandlePrefix(e, f)
    {
        var t = (1 << ActiveBuffConfigs_1.BUFF_HANDLE_PREFIX_BYTE) - 1;
        t = ((e < 0 || t < e) && (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "Invalid Buff Handle prefix.", ["prefix", e], ["handleStart", f]), e &= t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 20, "Set GameplayEffect Handle prefix.", ["prefix", e], ["handleStart", f]), ModelManager_1.ModelManager.BuffModel);
        t.HandlePrefix = Math.floor(e) << ActiveBuffConfigs_1.BUFF_HANDLE_ID_BYTE;
        t.LastHandle = Math.max(f, t.LastHandle)
    }
    static GenerateHandle()
    {
        var e = ModelManager_1.ModelManager.BuffModel;
        return (++e.LastHandle & ActiveBuffConfigs_1.HANDLE_MASK) + (e.HandlePrefix & ~ActiveBuffConfigs_1.HANDLE_MASK)
    }
    static GetBuffDefinition(e, f)
    {
        var t = ModelManager_1.ModelManager.BuffModel.Get(e);
        if (t) return t;
        if (e !== ActiveBuffConfigs_1.DYNAMIC_BUFF_ID)
        {
            t = BuffById_1.configBuffById.GetConfig(e);
            if (t) return BuffController.AddBuffRef(t);
            CombatLog_1.CombatLog.Error("Buff", void 0, "无法查找到对应编号的Buff。", ["BuffId", e], ["原因", f])
        }
    }
    static ParseExtraEffect(e, f)
    {
        var t, r, o;
        if (e && e.ExtraEffectID) return (t = new ExtraEffectBaseTypes_1.ExtraEffectParameters).ExtraEffectId = e.ExtraEffectID;
        t.ExtraEffectParameters = e.ExtraEffectParameters;
        t.ExtraEffectGrowParameters1 = e.ExtraEffectParametersGrow1;
        t.ExtraEffectGrowParameters2 = e.ExtraEffectParametersGrow2;
        t.ExtraEffectGrowParameters3 = e.ExtraEffectParametersGrow3;
        t.ExtraEffectRequirement = e.ExtraEffectRequirements;
        t.ExtraEffectRequirementPara = e.ExtraEffectReqPara;
        t.ExtraEffectRequirementSetting = e.ExtraEffectReqSetting;
        t.ExtraEffectCd = e.ExtraEffectCD;
        t.ExtraEffectCdForTarget = e.ExtraEffectCdForTarget;
        t.ExtraEffectRemoveStackNum = e.ExtraEffectRemoveStackNum;
        t.ExtraEffectProbability = e.ExtraEffectProbability;
        r = ExtraEffectLibrary_1.BuffExtraEffectLibrary.ResolveRequireAndLimits(e.Id, t, 1), (o = (0, ExtraEffectDefine_1.getBuffExecutionClass)(e.ExtraEffectID)) && (o = o.Create(e.Id, f, r, t); t.ExecutionEffect = o), t
    }
    static vQo(e)
    {
        var f = [e];
        for (const r of e.RelatedExtraEffectBuffId)
        {
            var t = BuffById_1.configBuffById.GetConfig(r);
            t && f.push(t)
        }
        return f
    }
    static WCC(e)
    {
        var f = [e];
        for (const r of e.RelatedAttributeBuffId)
        {
            var t = BuffById_1.configBuffById.GetConfig(r);
            t && f.push(t)
        }
        return f
    }
    static AssignDesc(e, f)
    {
        e.Desc = f
    }
    static AddBuffRef(f)
    {
        this.MQo.Start();
        var e, t;
        r = new BuffTypes_1.BuffDefinition;
        o = (r.Id = f.Id, Info_1.Info.IsBuildShipping || (r.Desc = ""; this.AssignDesc(r, f.GeDesc)); r.StackLimitCount = f.StackLimitCount; r.FormationPolicy = f.FormationPolicy; r.StackingType = f.StackingType; r.DefaultStackCount = f.DefaultStackCount; r.StackAppendCount = f.StackAppendCount; r.Probability = f.Probability; r.DurationMagnitude = f.DurationMagnitude; r.DurationPolicy = f.DurationPolicy; r.DurationMagnitude2 = f.DurationMagnitude2; r.DurationCalculationPolicy = f.DurationCalculationPolicy; r.DurationAffectedByBulletTime = f.bDurationAffectedByBulletTime; r.Period = f.Period; r.PeriodicInhibitionPolicy = f.PeriodicInhibitionPolicy; r.ExecutePeriodicOnAdd = f.bExecutePeriodicEffectOnApplication; r.StackDurationRefreshPolicy = f.StackDurationRefreshPolicy; r.StackPeriodResetPolicy = f.StackPeriodResetPolicy; r.StackExpirationRemoveNumber = f.StackExpirationRemoveNumber; r.DenyOverflowAdd = f.bDenyOverflowApplication; r.ClearStackOnOverflow = f.bClearStackOnOverflow, f.bOnlyLocalAdd && (0 === f.GameAttributeID && 0 === f.RelatedAttributeBuffId.length && 0 === f.GrantedTags.length && 0 === f.RemoveBuffWithTags.length && 0 === f.RemoveBuffWithTags2.length && 0 === f.OverflowEffects.length && 0 === f.RoutineExpirationEffects.length && 0 === f.PrematureExpirationEffects.length && 0 === f.RelatedExtraEffectBuffId.length && 0 === f.ExtraEffectID && 0 === f.BuffAction.length ? r.OnlyLocalAdd = f.bOnlyLocalAdd : CombatLog_1.CombatLog.Error("Buff", void 0, '非"纯特效"Buff，被标记为"仅本地添加"，请检查Buff配置', ["BuffId", f.Id], ["BuffDesc", f.GeDesc])); this.WCC(f));
        for (const C of o) C && 0 < C.GameAttributeID && r.Modifiers.push(
        {
            AttributeId: C.GameAttributeID,
            Value1: C.ModifierMagnitude,
            Value2: C.ModifierMagnitude2,
            CalculationPolicy: C.CalculationPolicy
        });
        r.PrematureExpirationEffects = f.PrematureExpirationEffects;
        r.RoutineExpirationEffects = f.RoutineExpirationEffects;
        r.OverflowEffects = f.OverflowEffects;
        r.GameplayCueIds = f.GameplayCueIds;
        r.DeadRemove = f.DeadRemove, 0 < f.RemoveBuffWithTags.length && (r.RemoveBuffWithTags = f.RemoveBuffWithTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.RemoveBuffWithTags2.length && (r.RemoveBuffWithTags2 = f.RemoveBuffWithTags2.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.GrantedTags.length && (r.GrantedTags = f.GrantedTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.ApplicationSourceTagRequirements.length && (r.AddInstigatorTagRequirements = f.ApplicationSourceTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.ApplicationSourceTagIgnores.length && (r.AddInstigatorTagIgnores = f.ApplicationSourceTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.ApplicationTagRequirements.length && (r.AddTagRequirements = f.ApplicationTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.ApplicationTagIgnores.length && (r.AddTagIgnores = f.ApplicationTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.OngoingTagRequirements.length && (r.ActivateTagRequirements = f.OngoingTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.OngoingTagIgnores.length && (r.ActivateTagIgnores = f.OngoingTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.RemovalTagRequirements.length && (r.RemoveTagExistAll = f.RemovalTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.RemovalTagIgnores.length && (r.RemoveTagIgnores = f.RemovalTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.GrantedApplicationImmunityTags.length && (r.ImmuneTags = f.GrantedApplicationImmunityTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < f.GrantedApplicationImmunityTagIgnores.length && (r.ImmuneTagIgnores = f.GrantedApplicationImmunityTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e));
        for ([e, t] of this.vQo(f).entries())
            if (t && this.EQo(t))
            {
                switch (t.ExtraEffectID)
                {
                    case 43:
                        r.RemoveTagExistAny = r.RemoveTagExistAny ?? [];
                        for (const d of t.ExtraEffectParameters[0].split("#").map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e?.trim())).filter(e => void 0 !== e)) r.RemoveTagExistAny.push(d);
                        continue;
                    case 57:
                        r.BuffsAddedByStackCountOnRemoved = r.BuffsAddedByStackCountOnRemoved ?? [];
                        for (const g of t.ExtraEffectParameters[0].split("#").map(e => Number(e)) ?? []) r.BuffsAddedByStackCountOnRemoved.push(g);
                        continue
                }
                var a = this.ParseExtraEffect(t, e);
                a && r.EffectInfos.push(a)
            } if (f.BuffAction)
        {
            r.BuffAction = [];
            for (const v of f.BuffAction ?? [])
            {
                var i = v.split("#").map(e => e.trim());
                const m = [["BuffId", f.Id], ["Action", v]];
                if (i.length < 2) CombatLog_1.CombatLog.Error("Buff", void 0, "BuffAction参数过少", ...m);
                else
                {
                    var u = Number(i[0]);
                    switch (u)
                    {
                        case 9:
                        case 10:
                        case 11:
                        case 12:
                        case 13:
                        case 14:
                        case 15:
                        case 16:
                        case 109:
                        case 110:
                        case 111:
                        case 112:
                        case 113:
                        case 114:
                        case 115:
                        case 116:
                            try
                            {
                                r.BuffAction.push(
                                {
                                    Type: u,
                                    Buffs: i.slice(1).map(e => Number(e))
                                })
                            }
                            catch (e)
                            {
                                CombatLog_1.CombatLog.ErrorWithStack("Buff", void 0, "BuffAction参数BuffId解析失败", e, ...m)
                            }
                            continue;
                        case 1:
                        case 2:
                        case 3:
                        case 4:
                        case 5:
                        case 6:
                        case 7:
                        case 8:
                        case 101:
                        case 102:
                        case 103:
                        case 104:
                        case 105:
                        case 106:
                        case 107:
                        case 108:
                            r.BuffAction.push(
                            {
                                Type: u,
                                Tags: i.slice(1).map(e =>
                                {
                                    e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e);
                                    return void 0 === e && CombatLog_1.CombatLog.Error("Buff", void 0, "BuffAction找不到对应的Tag", ...m), e
                                }).filter(e => void 0 !== e)
                            });
                            continue;
                        case 117:
                            try
                            {
                                r.BuffAction.push(
                                {
                                    Type: u,
                                    CustomParams: i.slice(1).map(e => Number(e))
                                })
                            }
                            catch (e)
                            {
                                CombatLog_1.CombatLog.ErrorWithStack("Buff", void 0, "BuffAction自定义参数解析失败", e, ...m)
                            }
                            continue;
                        default:
                            CombatLog_1.CombatLog.Error("Buff", void 0, "BuffAction参数不合法", ...m);
                            continue
                    }
                }
            }
        }
        r.HasBuffEffect = this.HasBuffEffects(r.EffectInfos);
        r.HasBuffPeriodExecution = this.HasBuffPeriodExecutions(r.EffectInfos);
        var s = f.ReplaceBuffIds;
        n = f.ReplaceConditions;
        if (0 < s.length)
            if (n.length !== s.length) CombatLog_1.CombatLog.Error("Buff", void 0, "ConfigOverride配置错误：ReplaceBuffIds和ReplaceConditions长度不一致", ["BuffId", f.Id], ["ReplaceBuffIds长度", s.length], ["ReplaceConditions长度", n.length]);
            else
            {
                var c = [];
                for (let e = 0; e < s.length; e++)
                {
                    var l = s[e];
                    B = n[e];
                    _ = B.split("#");
                    _.length < 1 ? CombatLog_1.CombatLog.Error("Buff", void 0, "ConfigOverride条件字符串格式错误", ["BuffId", f.Id], ["Condition", B]) : 0 !== (_ = Number(_[0])) && c.push(
                    {
                        OverrideConfigId: l,
                        ConditionType: _,
                        ConditionString: B
                    })
                }
                r.ConfigOverrides = c
            } return ModelManager_1.ModelManager.BuffModel.Add(f.Id, r);
        this.MQo.Stop(), r
    }
    static CreateDynamicBuffRef()
    {
        var e = new BuffTypes_1.BuffDefinition;
        return e.Id = ActiveBuffConfigs_1.DYNAMIC_BUFF_ID;
        e.DurationPolicy = 1, e
    }
    static EQo(e)
    {
        switch (e.ExtraEffectID)
        {
            case 14:
                if (e.ExtraEffectParameters.length < 2) return CombatLog_1.CombatLog.Error("Buff", void 0, "带有锁定属性额外效果14的Buff配置的效果参数过少 < 2，此效果无效", ["BuffId", e.Id]), !1;
                break;
            case 15:
            case 16:
                if (1 <= e.ExtraEffectParameters.length)
                {
                    var f = Number(e.ExtraEffectParameters[0]);
                    if (CharacterAttributeTypes_1.stateAttributeIds.has(f)) break;
                    CombatLog_1.CombatLog.Error("Buff", void 0, "带有锁定属性上下限额外效果的Buff配置的属性Id不是状态属性（生命、能量等），此效果无效(如锁定生命，应该填生命属性的Id而不是上限属性的Id)", ["BuffId", e.Id], ["AttributeId", f])
                }
                else CombatLog_1.CombatLog.Error("Buff", void 0, "带有锁定上下限属性额外效果15或16的Buff配置的效果参数过少 < 1，此效果无效", ["BuffId", e.Id]);
                return !1
        }
        return !0
    }
    static HasBuffEffects(e)
    {
        for (const f of e)
            if ((0, ExtraEffectDefine_1.getBuffEffectClass)(f.ExtraEffectId)) return !0;
        return !1
    }
    static HasBuffPeriodExecutions(e)
    {
        for (const f of e)
            if (ExtraEffectBaseTypes_1.periodExecutionIds.has(f.ExtraEffectId)) return !0;
        return !1
    }
    static GetBuffIdsByGroup(e)
    {
        e = BuffGroupById_1.configBuffGroupById.GetConfig(e);
        return e ? e.Buffs.map(e => Number(e)) : []
    }
}
BuffController.uoh = !0;
BuffController.C8g = new Set;
BuffController.CueTimeLimit = new TimeLimit_1.TimeLimit(TIME_LIMIT_MICRO_SECOND);
BuffController.F2v = "db_buff.db";
BuffController.O2v = void 0;
BuffController.MQo = Stats_1.Stat.Create("BuffController.AddBuffRef"), __decorate([Macro_1.MethodPruner], BuffController, "AssignDesc", null);
exports.default = BuffController;
//# sourceMappingURL=CharacterBuffController.js.map
