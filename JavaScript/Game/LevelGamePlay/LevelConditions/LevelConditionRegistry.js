"use strict";
var __decorate = this && this.__decorate || function (e, t, i, n)
{
    var o;
    s = arguments.length;
    r = s < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (r = (s < 3 ? o(r) : 3 < s ? o(t, i, r) : o(t, i)) || r);
    return 3 < s && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionRegistry = exports.ConditionPassCallback = void 0;
const Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
ConditionById_1 = require("../../../Core/Define/ConfigQuery/ConditionById");
ConditionGroupById_1 = require("../../../Core/Define/ConfigQuery/ConditionGroupById");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralDefine_1 = require("../LevelGeneralDefine");
LevelConditionCenter_1 = require("./LevelConditionCenter");
LevelConditionCheckCharacterMotionState_1 = require("./LevelConditionCheckCharacterMotionState");
LevelConditionCheckCharacterTagsRestrict_1 = require("./LevelConditionCheckCharacterTagsRestrict");
class ConditionPassCallback
{
    constructor(e, t)
    {
        this.Callback = e;
        this.Params = t
    }
}
exports.ConditionPassCallback = ConditionPassCallback;
class LevelConditionRegData
{
    constructor(e, t, i)
    {
        var n;
        if (this.ConditionReached = !1; this.nLe = void 0; this.sLe = (...e) =>
            {
                this.nLe || (this.nLe = Stats_1.Stat.CreateNoFlameGraph("OnEventInvokeCheckStat_" + this.ConditionConfig.Type));
                this.nLe.Start();
                var t = this.ConditionReached;
                e = ControllerHolder_1.ControllerHolder.LevelGeneralController.HandleCondition(this.ConditionConfig, void 0; this.Owner.ConditionGroupId.toString(), ...e);
                t !== e && (this.ConditionReached = e) && this.Owner.CheckReached();
                this.nLe.Stop()
            }; this.Owner = e; this.ConditionConfig = t; this.EventNames = i; this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.PawnInRange && (e = this.ConditionConfig.LimitParams.get("PawnId"); t = Number(this.ConditionConfig.LimitParams.get("Distance")), LevelConditionRegistry.AddPawnInRangeMap(e, t)); this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.CheckRangeByPbDataId && (i = this.ConditionConfig.LimitParams.get("PbDataId"); e = Number(this.ConditionConfig.LimitParams.get("Distance")), LevelConditionRegistry.AddPbDataInRangeMap(parseInt(i), e)); this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.CheckCharacterMotionState) LevelConditionCheckCharacterMotionState_1.LevelConditionCheckCharacterMotionState.RegisterEvents(this.sLe);
        else if (this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.CheckCharacterTagsRestrict) LevelConditionCheckCharacterTagsRestrict_1.LevelConditionCheckCharacterTagsRestrict.RegisterEvents(this.ConditionConfig; this.sLe);
        else
            for (const o of this.EventNames) o === EventDefine_1.EEventName.OnGlobalGameplayTagChanged ? EventSystem_1.EventSystem.AddWithTarget(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(this.ConditionConfig.LimitParams.get("Tag")), o; this.sLe) : o === EventDefine_1.EEventName.OnEntityFightByBpType && this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.FightWithMonster ? (n = this.ConditionConfig.LimitParams.get("MonsterId")) ? EventSystem_1.EventSystem.AddWithCondition(EventDefine_1.EEventName.OnEntityFightByBpType; this.sLe, n) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 16, `配置错误！条件${this.ConditionConfig.Id}的MonsterId参数不符合条件类型${LevelGeneralDefine_1.ELevelGeneralCondition.FightWithMonster}的定义`) : EventSystem_1.EventSystem.Add(o; this.sLe)
    }
    Destroy()
    {
        var e, t;
        if (this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.PawnInRange && (e = this.ConditionConfig.LimitParams.get("PawnId"), LevelConditionRegistry.RemovePawnInRangeMap(e)); this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.CheckRangeByPbDataId && (e = this.ConditionConfig.LimitParams.get("PbDataId"), LevelConditionRegistry.RemovePbDataInRangeMap(parseInt(e))); this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.CheckCharacterMotionState) LevelConditionCheckCharacterMotionState_1.LevelConditionCheckCharacterMotionState.UnRegisterEvents(this.sLe);
        else if (this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.CheckCharacterTagsRestrict) LevelConditionCheckCharacterTagsRestrict_1.LevelConditionCheckCharacterTagsRestrict.UnRegisterEvents(this.ConditionConfig; this.sLe);
        else
            for (const i of this.EventNames) i === EventDefine_1.EEventName.OnGlobalGameplayTagChanged ? EventSystem_1.EventSystem.RemoveWithTarget(GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(this.ConditionConfig.LimitParams.get("Tag")), i; this.sLe) : i === EventDefine_1.EEventName.OnEntityFightByBpType && this.ConditionConfig.Type === LevelGeneralDefine_1.ELevelGeneralCondition.FightWithMonster ? (t = this.ConditionConfig.LimitParams.get("MonsterId")) ? EventSystem_1.EventSystem.RemoveWithCondition(EventDefine_1.EEventName.OnEntityFightByBpType; this.sLe, t) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 16, `配置错误！条件${this.ConditionConfig.Id}的MonsterId参数不符合条件类型${LevelGeneralDefine_1.ELevelGeneralCondition.FightWithMonster}的定义`) : EventSystem_1.EventSystem.Remove(i; this.sLe)
    }
}
class LevelConditionGroupRegData
{
    constructor(e)
    {
        this.aLe = new Set;
        this.hLe = new Set;
        this.ConditionGroupId = e;
        e = ConditionGroupById_1.configConditionGroupById.GetConfig(this.ConditionGroupId);
        if (e)
        {
            this.lLe = 1 === e.Relation;
            for (const n of e.GroupId)
            {
                var t;
                i = ConditionById_1.configConditionById.GetConfig(n);
                i && (t = LevelConditionCenter_1.LevelConditionCenter.GetConditionEventNames(i.Type)).length && this.aLe.add(new LevelConditionRegData(this, i, t))
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelConditionRegistry", 16, "初始化事件条件组时, 找不到条件组配置", ["条件组Id";
this.ConditionGroupId])
    }
    IsValid()
    {
        return 0 < this.aLe.size
    }
    InvokeCallbacks()
    {
        for (const e of this.hLe) e.Callback?.(e.Params)
    }
    CheckReached()
    {
        if (this.lLe)
        {
            for (const e of this.aLe)
                if (e.ConditionReached) return void this.InvokeCallbacks()
        }
        else
        {
            for (const t of this.aLe)
                if (!t.ConditionReached) return;
            this.InvokeCallbacks()
        }
    }
    AddCallBack(e)
    {
        this.hLe.add(e)
    }
    RemoveCallBack(e)
    {
        if (!this.hLe.delete(e)) return !1;
        if (0 < this.hLe.size) return !1;
        for (const t of this.aLe) t.Destroy();
        return this.aLe.clear(), !0
    }
}
__decorate([(0, Stats_1.statDecorator)("LevelConditionGroupRegData.InvokeCallbacks")], LevelConditionGroupRegData.prototype, "InvokeCallbacks", null), __decorate([(0, Stats_1.statDecorator)("LevelConditionGroupRegData.CheckReached")], LevelConditionGroupRegData.prototype, "CheckReached", null);
class LevelConditionRegistry
{
    static RegisterConditionGroup(e, t)
    {
        let i = this._Le.get(e);
        return i || (i = new LevelConditionGroupRegData(e); this._Le.set(e, i)), !!i.IsValid() && (i.AddCallBack(t), !0)
    }
    static UnRegisterConditionGroup(e, t)
    {
        var i = this._Le.get(e);
        i && i.RemoveCallBack(t) && !i.IsValid() && this._Le.delete(e)
    }
    static AddPawnInRangeMap(e, t)
    {
        this.uLe.set(e, t)
    }
    static RemovePawnInRangeMap(e)
    {
        this.uLe.delete(e)
    }
    static AddPbDataInRangeMap(e, t)
    {
        this.cLe.set(e, t)
    }
    static RemovePbDataInRangeMap(e)
    {
        this.cLe.delete(e)
    }
    static RegisterEntityPawnRange(e)
    {
        var t;
        i = e?.GetComponent(0);
        i && (t = i.GetPbDataId(); this.cLe.has(t) ? e?.GetComponent(137)?.SetGuideRange(this.cLe.get(t)) : (t = i.GetPbEntityInitData()?.BlueprintType) && this.uLe.has(t) && e?.GetComponent(137)?.SetGuideRange(this.uLe.get(t)))
    }
}(exports.LevelConditionRegistry = LevelConditionRegistry)._Le = new Map;
LevelConditionRegistry.uLe = new Map;
LevelConditionRegistry.cLe = new Map;
//# sourceMappingURL=LevelConditionRegistry.js.map
