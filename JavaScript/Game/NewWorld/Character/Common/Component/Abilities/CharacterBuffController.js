"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../../Core/Common/Stats"),
    BuffById_1 = require("../../../../../../Core/Define/ConfigQuery/BuffById"),
    BuffGetAll_1 = require("../../../../../../Core/Define/ConfigQuery/BuffGetAll"),
    ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase"),
    TimeLimit_1 = require("../../../../../../Core/Performance/TimeLimit"),
    Macro_1 = require("../../../../../../Core/Preprocessor/Macro"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    ActiveBuffConfigs_1 = require("./Buff/ActiveBuffConfigs"),
    BuffTypes_1 = require("./Buff/BuffTypes"),
    CharacterAttributeTypes_1 = require("./CharacterAttributeTypes"),
    ExtraEffectBaseTypes_1 = require("./ExtraEffect/ExtraEffectBaseTypes"),
    ExtraEffectDefine_1 = require("./ExtraEffect/ExtraEffectDefine"),
    ExtraEffectLibrary_1 = require("./ExtraEffect/ExtraEffectLibrary"),
    TIME_LIMIT_MICRO_SECOND = 1e3;
class BuffController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        if (BuffController.uoh && !UE.KuroStaticLibrary.IsLowMemoryDevice()) {
            var e = BuffGetAll_1.configBuffGetAll.GetConfigList(!1);
            if (e)
                for (const f of e) BuffController.AddBuffRef(f)
        }
        return super.OnInit()
    }
    static OnClear() {
        return this.j8g.clear(), super.OnClear()
    }
    static RegisterBuffComponent(e) {
        this.j8g.add(e)
    }
    static UnregisterBuffComponent(e) {
        this.j8g.delete(e)
    }
    static OnTick(e) {
        this.CueTimeLimit.ResetCost();
        for (const f of this.j8g)
            if (f.ProcessPendingCues(), this.CueTimeLimit.IsTimeLimitExceeded()) break
    }
    static SetHandlePrefix(e, f) {
        var t = (1 << ActiveBuffConfigs_1.BUFF_HANDLE_PREFIX_BYTE) - 1,
            t = ((e < 0 || t < e) && (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "Invalid Buff Handle prefix.", ["prefix", e], ["handleStart", f]), e &= t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 19, "Set GameplayEffect Handle prefix.", ["prefix", e], ["handleStart", f]), ModelManager_1.ModelManager.BuffModel);
        t.HandlePrefix = Math.floor(e) << ActiveBuffConfigs_1.BUFF_HANDLE_ID_BYTE, t.LastHandle = Math.max(f, t.LastHandle)
    }
    static GenerateHandle() {
        var e = ModelManager_1.ModelManager.BuffModel;
        return (++e.LastHandle & ActiveBuffConfigs_1.HANDLE_MASK) + (e.HandlePrefix & ~ActiveBuffConfigs_1.HANDLE_MASK)
    }
    static GetBuffDefinition(e, f) {
        var t = ModelManager_1.ModelManager.BuffModel.Get(e);
        return t || ((t = BuffById_1.configBuffById.GetConfig(e)) ? BuffController.AddBuffRef(t) : void CombatLog_1.CombatLog.Error("Buff", void 0, "无法查找到对应编号的Buff。", ["BuffId", e], ["原因", f]))
    }
    static ParseExtraEffect(e, f) {
        var t, a, r;
        if (e && e.ExtraEffectID) return (t = new ExtraEffectBaseTypes_1.ExtraEffectParameters).ExtraEffectId = e.ExtraEffectID, t.ExtraEffectParameters = e.ExtraEffectParameters, t.ExtraEffectGrowParameters1 = e.ExtraEffectParametersGrow1, t.ExtraEffectGrowParameters2 = e.ExtraEffectParametersGrow2, t.ExtraEffectRequirement = e.ExtraEffectRequirements, t.ExtraEffectRequirementPara = e.ExtraEffectReqPara, t.ExtraEffectRequirementSetting = e.ExtraEffectReqSetting, t.ExtraEffectCd = e.ExtraEffectCD, t.ExtraEffectRemoveStackNum = e.ExtraEffectRemoveStackNum, t.ExtraEffectProbability = e.ExtraEffectProbability, a = ExtraEffectLibrary_1.BuffExtraEffectLibrary.ResolveRequireAndLimits(e.Id, t, 1), (r = (0, ExtraEffectDefine_1.getBuffExecutionClass)(e.ExtraEffectID)) && (r = r.Create(e.Id, f, a, t), t.ExecutionEffect = r), t
    }
    static vQo(e) {
        var f = [e];
        for (const a of e.RelatedExtraEffectBuffId) {
            var t = BuffById_1.configBuffById.GetConfig(a);
            t && f.push(t)
        }
        return f
    }
    static AddBuffRef(e) {
        this.MQo.Start();
        var f, t, a = new BuffTypes_1.BuffDefinition;
        a.Id = e.Id, Info_1.Info.IsBuildShipping || (a.Desc = ""), a.StackLimitCount = e.StackLimitCount, a.FormationPolicy = e.FormationPolicy, a.StackingType = e.StackingType, a.DefaultStackCount = e.DefaultStackCount, a.StackAppendCount = e.StackAppendCount, a.Probability = e.Probability, a.DurationMagnitude = e.DurationMagnitude, a.DurationPolicy = e.DurationPolicy, a.DurationMagnitude2 = e.DurationMagnitude2, a.DurationCalculationPolicy = e.DurationCalculationPolicy, a.DurationAffectedByBulletTime = e.bDurationAffectedByBulletTime, a.Period = e.Period, a.PeriodicInhibitionPolicy = e.PeriodicInhibitionPolicy, a.ExecutePeriodicOnAdd = e.bExecutePeriodicEffectOnApplication, a.StackDurationRefreshPolicy = e.StackDurationRefreshPolicy, a.StackPeriodResetPolicy = e.StackPeriodResetPolicy, a.StackExpirationRemoveNumber = e.StackExpirationRemoveNumber, a.DenyOverflowAdd = e.bDenyOverflowApplication, a.ClearStackOnOverflow = e.bClearStackOnOverflow, e.bOnlyLocalAdd && (0 === e.GameAttributeID && 0 === e.GrantedTags.length && 0 === e.OverflowEffects.length && 0 === e.RoutineExpirationEffects.length && 0 === e.PrematureExpirationEffects.length && 0 === e.RelatedExtraEffectBuffId.length && 0 === e.ExtraEffectID && 0 === e.BuffAction.length ? a.OnlyLocalAdd = e.bOnlyLocalAdd : CombatLog_1.CombatLog.Error("Buff", void 0, '非"纯特效"Buff，被标记为"仅本地添加"，请检查Buff配置', ["BuffId", e.Id], ["BuffDesc", e.GeDesc])), 0 < e.GameAttributeID && a.Modifiers.push({
            AttributeId: e.GameAttributeID,
            Value1: e.ModifierMagnitude,
            Value2: e.ModifierMagnitude2,
            CalculationPolicy: e.CalculationPolicy
        }), a.PrematureExpirationEffects = e.PrematureExpirationEffects, a.RoutineExpirationEffects = e.RoutineExpirationEffects, a.OverflowEffects = e.OverflowEffects, a.GameplayCueIds = e.GameplayCueIds, a.DeadRemove = e.DeadRemove, 0 < e.RemoveBuffWithTags.length && (a.RemoveBuffWithTags = e.RemoveBuffWithTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.GrantedTags.length && (a.GrantedTags = e.GrantedTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationSourceTagRequirements.length && (a.AddInstigatorTagRequirements = e.ApplicationSourceTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationSourceTagIgnores.length && (a.AddInstigatorTagIgnores = e.ApplicationSourceTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationTagRequirements.length && (a.AddTagRequirements = e.ApplicationTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationTagIgnores.length && (a.AddTagIgnores = e.ApplicationTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.OngoingTagRequirements.length && (a.ActivateTagRequirements = e.OngoingTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.OngoingTagIgnores.length && (a.ActivateTagIgnores = e.OngoingTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.RemovalTagRequirements.length && (a.RemoveTagExistAll = e.RemovalTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.RemovalTagIgnores.length && (a.RemoveTagIgnores = e.RemovalTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.GrantedApplicationImmunityTags.length && (a.ImmuneTags = e.GrantedApplicationImmunityTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.GrantedApplicationImmunityTagIgnores.length && (a.ImmuneTagIgnores = e.GrantedApplicationImmunityTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e));
        for ([f, t] of this.vQo(e).entries())
            if (t && this.EQo(t)) {
                switch (t.ExtraEffectID) {
                    case 43:
                        a.RemoveTagExistAny = a.RemoveTagExistAny ?? [];
                        for (const s of t.ExtraEffectParameters[0].split("#").map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e?.trim())).filter(e => void 0 !== e)) a.RemoveTagExistAny.push(s);
                        continue;
                    case 57:
                        a.BuffsAddedByStackCountOnRemoved = a.BuffsAddedByStackCountOnRemoved ?? [];
                        for (const u of t.ExtraEffectParameters[0].split("#").map(e => Number(e)) ?? []) a.BuffsAddedByStackCountOnRemoved.push(u);
                        continue
                }
                var r = this.ParseExtraEffect(t, f);
                r && a.EffectInfos.push(r)
            } if (e.BuffAction) {
            a.BuffAction = [];
            for (const c of e.BuffAction ?? []) {
                var i = c.split("#").map(e => e.trim());
                const n = [
                    ["BuffId", e.Id],
                    ["Action", c]
                ];
                if (i.length < 2) CombatLog_1.CombatLog.Error("Buff", void 0, "BuffAction参数过少", ...n);
                else {
                    var o = Number(i[0]);
                    switch (o) {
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
                            try {
                                a.BuffAction.push({
                                    Type: o,
                                    Buffs: i.slice(1).map(e => Number(e))
                                })
                            } catch (e) {
                                CombatLog_1.CombatLog.ErrorWithStack("Buff", void 0, "BuffAction参数解析失败", e, ...n)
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
                            a.BuffAction.push({
                                Type: o,
                                Tags: i.slice(1).map(e => {
                                    e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e);
                                    return void 0 === e && CombatLog_1.CombatLog.Error("Buff", void 0, "BuffAction找不到对应的Tag", ...n), e
                                }).filter(e => void 0 !== e)
                            });
                            continue;
                        default:
                            CombatLog_1.CombatLog.Error("Buff", void 0, "BuffAction参数不合法", ...n);
                            continue
                    }
                }
            }
        }
        return a.HasBuffEffect = this.HasBuffEffects(a.EffectInfos), a.HasBuffPeriodExecution = this.HasBuffPeriodExecutions(a.EffectInfos), ModelManager_1.ModelManager.BuffModel.Add(e.Id, a), this.MQo.Stop(), a
    }
    static CreateDynamicBuffRef() {
        var e = new BuffTypes_1.BuffDefinition;
        return e.Id = ActiveBuffConfigs_1.DYNAMIC_BUFF_ID, e.DurationPolicy = 1, e
    }
    static EQo(e) {
        switch (e.ExtraEffectID) {
            case 14:
                if (2 <= e.ExtraEffectParameters.length) {
                    var f = Number(e.ExtraEffectParameters[0]);
                    if (CharacterAttributeTypes_1.stateAttributeIds.has(f)) break;
                    CombatLog_1.CombatLog.Error("Buff", void 0, "带有锁定属性额外效果14的Buff配置的属性Id不是状态属性（生命、能量等），此效果无效(如锁定生命，应该填生命属性的Id而不是上限属性的Id)", ["BuffId", e.Id], ["AttributeId", f])
                } else CombatLog_1.CombatLog.Error("Buff", void 0, "带有锁定属性额外效果14的Buff配置的效果参数过少 < 2，此效果无效", ["BuffId", e.Id]);
                return !1;
            case 15:
            case 16:
                if (1 <= e.ExtraEffectParameters.length) {
                    f = Number(e.ExtraEffectParameters[0]);
                    if (CharacterAttributeTypes_1.stateAttributeIds.has(f)) break;
                    CombatLog_1.CombatLog.Error("Buff", void 0, "带有锁定属性上下限额外效果的Buff配置的属性Id不是状态属性（生命、能量等），此效果无效(如锁定生命，应该填生命属性的Id而不是上限属性的Id)", ["BuffId", e.Id], ["AttributeId", f])
                } else CombatLog_1.CombatLog.Error("Buff", void 0, "带有锁定上下限属性额外效果15或16的Buff配置的效果参数过少 < 1，此效果无效", ["BuffId", e.Id]);
                return !1
        }
        return !0
    }
    static HasBuffEffects(e) {
        for (const f of e)
            if ((0, ExtraEffectDefine_1.getBuffEffectClass)(f.ExtraEffectId)) return !0;
        return !1
    }
    static HasBuffPeriodExecutions(e) {
        for (const f of e)
            if (ExtraEffectBaseTypes_1.periodExecutionIds.has(f.ExtraEffectId)) return !0;
        return !1
    }
}
BuffController.uoh = !0, BuffController.j8g = new Set, BuffController.CueTimeLimit = new TimeLimit_1.TimeLimit(TIME_LIMIT_MICRO_SECOND), BuffController.MQo = Stats_1.Stat.Create("BuffController.AddBuffRef"), exports.default = BuffController;
//# sourceMappingURL=CharacterBuffController.js.map