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
    Macro_1 = require("../../../../../../Core/Preprocessor/Macro"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../../../Utils/CombatLog"),
    ActiveBuffConfigs_1 = require("./Buff/ActiveBuffConfigs"),
    BuffTypes_1 = require("./Buff/BuffTypes"),
    CharacterAttributeTypes_1 = require("./CharacterAttributeTypes"),
    ExtraEffectBaseTypes_1 = require("./ExtraEffect/ExtraEffectBaseTypes"),
    ExtraEffectDefine_1 = require("./ExtraEffect/ExtraEffectDefine"),
    ExtraEffectLibrary_1 = require("./ExtraEffect/ExtraEffectLibrary");
class BuffController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        if (BuffController.uoh && !UE.KuroStaticLibrary.IsLowMemoryDevice()) {
            var e = BuffGetAll_1.configBuffGetAll.GetConfigList(!1);
            if (e)
                for (const f of e) BuffController.AddBuffRef(f)
        }
        return super.OnInit()
    }
    static SetHandlePrefix(e, f) {
        var a = (1 << ActiveBuffConfigs_1.BUFF_HANDLE_PREFIX_BYTE) - 1,
            a = ((e < 0 || a < e) && (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "Invalid Buff Handle prefix.", ["prefix", e], ["handleStart", f]), e &= a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 19, "Set GameplayEffect Handle prefix.", ["prefix", e], ["handleStart", f]), ModelManager_1.ModelManager.BuffModel);
        a.HandlePrefix = Math.floor(e) << ActiveBuffConfigs_1.BUFF_HANDLE_ID_BYTE, a.LastHandle = Math.max(f, a.LastHandle)
    }
    static GenerateHandle() {
        var e = ModelManager_1.ModelManager.BuffModel;
        return (++e.LastHandle & ActiveBuffConfigs_1.HANDLE_MASK) + (e.HandlePrefix & ~ActiveBuffConfigs_1.HANDLE_MASK)
    }
    static GetBuffDefinition(e) {
        var f = ModelManager_1.ModelManager.BuffModel.Get(e);
        return f || ((f = BuffById_1.configBuffById.GetConfig(e)) ? BuffController.AddBuffRef(f) : void CombatLog_1.CombatLog.Error("Buff", void 0, "无法查找到对应编号的Buff。", ["BuffId", e]))
    }
    static ParseExtraEffect(e, f) {
        var a, t, r;
        if (e && e.ExtraEffectID) return (a = new ExtraEffectBaseTypes_1.ExtraEffectParameters).ExtraEffectId = e.ExtraEffectID, a.ExtraEffectParameters = e.ExtraEffectParameters, a.ExtraEffectGrowParameters1 = e.ExtraEffectParametersGrow1, a.ExtraEffectGrowParameters2 = e.ExtraEffectParametersGrow2, a.ExtraEffectRequirement = e.ExtraEffectRequirements, a.ExtraEffectRequirementPara = e.ExtraEffectReqPara, a.ExtraEffectRequirementSetting = e.ExtraEffectReqSetting, a.ExtraEffectCd = e.ExtraEffectCD, a.ExtraEffectRemoveStackNum = e.ExtraEffectRemoveStackNum, a.ExtraEffectProbability = e.ExtraEffectProbability, t = ExtraEffectLibrary_1.BuffExtraEffectLibrary.ResolveRequireAndLimits(e.Id, a, 1), (r = (0, ExtraEffectDefine_1.getBuffExecutionClass)(e.ExtraEffectID)) && (r = r.Create(e.Id, f, t, a), a.ExecutionEffect = r), a
    }
    static vQo(e) {
        var f = [e];
        for (const t of e.RelatedExtraEffectBuffId) {
            var a = BuffById_1.configBuffById.GetConfig(t);
            a && f.push(a)
        }
        return f
    }
    static AddBuffRef(e) {
        this.MQo.Start();
        var f, a, t = new BuffTypes_1.BuffDefinition;
        t.Id = e.Id, Info_1.Info.IsBuildShipping || (t.Desc = ""), t.StackLimitCount = e.StackLimitCount, t.FormationPolicy = e.FormationPolicy, t.StackingType = e.StackingType, t.DefaultStackCount = e.DefaultStackCount, t.StackAppendCount = e.StackAppendCount, t.Probability = e.Probability, t.DurationMagnitude = e.DurationMagnitude, t.DurationPolicy = e.DurationPolicy, t.DurationMagnitude2 = e.DurationMagnitude2, t.DurationCalculationPolicy = e.DurationCalculationPolicy, t.DurationAffectedByBulletTime = e.bDurationAffectedByBulletTime, t.Period = e.Period, t.PeriodicInhibitionPolicy = e.PeriodicInhibitionPolicy, t.ExecutePeriodicOnAdd = e.bExecutePeriodicEffectOnApplication, t.StackDurationRefreshPolicy = e.StackDurationRefreshPolicy, t.StackPeriodResetPolicy = e.StackPeriodResetPolicy, t.StackExpirationRemoveNumber = e.StackExpirationRemoveNumber, t.DenyOverflowAdd = e.bDenyOverflowApplication, t.ClearStackOnOverflow = e.bClearStackOnOverflow, 0 < e.GameAttributeID && t.Modifiers.push({
            AttributeId: e.GameAttributeID,
            Value1: e.ModifierMagnitude,
            Value2: e.ModifierMagnitude2,
            CalculationPolicy: e.CalculationPolicy
        }), t.PrematureExpirationEffects = e.PrematureExpirationEffects, t.RoutineExpirationEffects = e.RoutineExpirationEffects, t.OverflowEffects = e.OverflowEffects, t.GameplayCueIds = e.GameplayCueIds, t.DeadRemove = e.DeadRemove, 0 < e.RemoveBuffWithTags.length && (t.RemoveBuffWithTags = e.RemoveBuffWithTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.GrantedTags.length && (t.GrantedTags = e.GrantedTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationSourceTagRequirements.length && (t.AddInstigatorTagRequirements = e.ApplicationSourceTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationSourceTagIgnores.length && (t.AddInstigatorTagIgnores = e.ApplicationSourceTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationTagRequirements.length && (t.AddTagRequirements = e.ApplicationTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.ApplicationTagIgnores.length && (t.AddTagIgnores = e.ApplicationTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.OngoingTagRequirements.length && (t.ActivateTagRequirements = e.OngoingTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.OngoingTagIgnores.length && (t.ActivateTagIgnores = e.OngoingTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.RemovalTagRequirements.length && (t.RemoveTagExistAll = e.RemovalTagRequirements.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.RemovalTagIgnores.length && (t.RemoveTagIgnores = e.RemovalTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.GrantedApplicationImmunityTags.length && (t.ImmuneTags = e.GrantedApplicationImmunityTags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e)), 0 < e.GrantedApplicationImmunityTagIgnores.length && (t.ImmuneTagIgnores = e.GrantedApplicationImmunityTagIgnores.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)).filter(e => void 0 !== e));
        for ([f, a] of this.vQo(e).entries())
            if (a && this.EQo(a)) {
                switch (a.ExtraEffectID) {
                    case 43:
                        t.RemoveTagExistAny = t.RemoveTagExistAny ?? [];
                        for (const s of a.ExtraEffectParameters[0].split("#").map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e?.trim())).filter(e => void 0 !== e)) t.RemoveTagExistAny.push(s);
                        continue;
                    case 57:
                        t.BuffsAddedByStackCountOnRemoved = t.BuffsAddedByStackCountOnRemoved ?? [];
                        for (const u of a.ExtraEffectParameters[0].split("#").map(e => Number(e)) ?? []) t.BuffsAddedByStackCountOnRemoved.push(u);
                        continue
                }
                var r = this.ParseExtraEffect(a, f);
                r && t.EffectInfos.push(r)
            } if (e.BuffAction) {
            t.BuffAction = [];
            for (const c of e.BuffAction ?? []) {
                var o = c.split("#").map(e => e.trim());
                const n = [
                    ["BuffId", e.Id],
                    ["Action", c]
                ];
                if (o.length < 2) CombatLog_1.CombatLog.Error("Buff", void 0, "BuffAction参数过少", ...n);
                else {
                    var i = Number(o[0]);
                    switch (i) {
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
                                t.BuffAction.push({
                                    Type: i,
                                    Buffs: o.slice(1).map(e => Number(e))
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
                            t.BuffAction.push({
                                Type: i,
                                Tags: o.slice(1).map(e => {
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
        return t.HasBuffEffect = this.HasBuffEffects(t.EffectInfos), t.HasBuffPeriodExecution = this.HasBuffPeriodExecutions(t.EffectInfos), ModelManager_1.ModelManager.BuffModel.Add(e.Id, t), this.MQo.Stop(), t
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
BuffController.uoh = !0, BuffController.MQo = Stats_1.Stat.Create("BuffController.AddBuffRef"), exports.default = BuffController;
//# sourceMappingURL=CharacterBuffController.js.map