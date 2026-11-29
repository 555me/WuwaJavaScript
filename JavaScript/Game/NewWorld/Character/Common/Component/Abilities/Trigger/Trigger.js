"use strict";
var __decorate = this && this.__decorate || function (e, t, i, r)
{
    var s;
    n = arguments.length;
    a = n < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, i, r);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (a = (n < 3 ? s(a) : 3 < n ? s(t, i, a) : s(t, i)) || a);
    return 3 < n && a && Object.defineProperty(t, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Trigger = void 0;
const UE = require("ue");
Time_1 = require("../../../../../../../Core/Common/Time");
EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
FormationAttributeController_1 = require("../../../../../../Module/Abilities/FormationAttributeController");
FormationDataController_1 = require("../../../../../../Module/Abilities/FormationDataController");
SceneTeamEvent_1 = require("../../../../../../Module/SceneTeam/SceneTeamEvent");
ActorUtils_1 = require("../../../../../../Utils/ActorUtils");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
ConditionFormula_1 = require("../../../../../../Utils/Trigger/ConditionFormula");
SquadAttributeTypes_1 = require("../../../../../Player/Component/SquadAttributeTypes");
CampUtils_1 = require("../../../Blueprint/Utils/CampUtils");
AbilityEvent_1 = require("../AbilityEvent");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
FollowUtils_1 = require("../Follow/FollowUtils");
TriggerEventHelper_1 = require("./TriggerEventHelper");
TriggerType_1 = require("./TriggerType");

function getTarget(e, t)
{
    switch (t)
    {
        case 0:
            return e;
        case 1:
            return SceneTeamEvent_1.SceneTeam.Local;
        case 2:
            return SceneTeamEvent_1.SceneTeam.All;
        case 3:
            return
    }
}
class Trigger
{
    constructor(e, t, i, r, s, n)
    {
        if (this.Config = e; this.Handle = t; this.OwnerTriggerComp = i; this.Callback = s; this.Checker = n; this.Rgr = void 0; this.TriggerType = void 0; this.dce = !1; this.ExecuteType = TriggerType_1.EExecuteType.Default; this.KdC = !1; this.fYo = 0; this.DebugName = void 0; this.IterationLock = -1, !e) throw new Error("找不到对应的Trigger配置");
        if (this.TriggerType = TriggerType_1.ETriggerEvent[e.Type], void 0 === this.TriggerType) throw new Error("找不到对应的Trigger触发器类型");
        this.ExecuteType = e.ExecuteType ?? TriggerType_1.EExecuteType.Default;
        this.KdC = !1;
        t = e.Formula;
        this.Rgr = new ConditionFormula_1.Formula(t).SetBuiltinFunctions(r).AddBuiltinFunction("Accumulate", (e, t; i = !0) => !!i && (this.fYo += e; this.fYo >= t) && !(this.fYo = 0)).SetDefaultParams(e.Params).SetDefaultParam("Owner", i?.Entity)
    }
    OnInitParams(e)
    {}
    SetActive(e)
    {
        this.dce !== e && ((this.dce = e) ? this.OnActive() : this.OnInactive())
    }
    Destroy()
    {
        this.SetActive(!1);
        this.Rgr?.Dispose();
        this.OwnerTriggerComp = void 0;
        this.Config = void 0;
        this.ExecuteType = TriggerType_1.EExecuteType.Default;
        this.KdC = !1;
        this.Callback = void 0
    }
    GetLastFormulaResult()
    {
        return this.Rgr.GetLastResult()
    }
    SetDebugName(e)
    {
        this.DebugName = e
    }
    GetDebugName()
    {
        return this.DebugName ?? TriggerType_1.ETriggerEvent[this.TriggerType]
    }
    GetDebugTriggerType()
    {
        return TriggerType_1.ETriggerEvent[this.TriggerType]
    }
    GetDebugFormulaString()
    {
        return this.Rgr.GetTotalFormulaString()
    }
    static GetClass(e)
    {
        switch (e)
        {
            case TriggerType_1.ETriggerEvent.HitTrigger:
                return HitTrigger;
            case TriggerType_1.ETriggerEvent["temp_hittrigger1.0"]:
                return HitTriggerIncludingVision;
            case TriggerType_1.ETriggerEvent.BeHitTrigger:
                return BeHitTrigger;
            case TriggerType_1.ETriggerEvent.AttributeChangedTrigger:
                return AttributeChangedTrigger;
            case TriggerType_1.ETriggerEvent.TeamAttributeChangeTrigger:
                return TeamAttributeChangedTrigger;
            case TriggerType_1.ETriggerEvent.TagTrigger:
                return TagTrigger;
            case TriggerType_1.ETriggerEvent.TagStackTrigger:
                return TagStackTrigger;
            case TriggerType_1.ETriggerEvent.LimitDodgeTrigger:
                return LimitDodgeTrigger;
            case TriggerType_1.ETriggerEvent.SkillTrigger:
                return SkillTrigger;
            case TriggerType_1.ETriggerEvent.DamageTrigger:
                return DamageTrigger;
            case TriggerType_1.ETriggerEvent.BeDamageTrigger:
                return BeDamageTrigger;
            case TriggerType_1.ETriggerEvent.GlobalDamageTrigger:
                return GlobalDamageTrigger;
            case TriggerType_1.ETriggerEvent.DeathTrigger:
                return DeathTrigger;
            case TriggerType_1.ETriggerEvent.KillTrigger:
                return KillTrigger;
            case TriggerType_1.ETriggerEvent.GameplayEventTrigger:
                return GameplayEventTrigger;
            case TriggerType_1.ETriggerEvent.QteGoBattleTrigger:
                return QteGoBattleTrigger;
            case TriggerType_1.ETriggerEvent.QteGoDownTrigger:
                return QteGoDownTrigger;
            case TriggerType_1.ETriggerEvent.BuffInstigatorTrigger:
                return BuffInstigatorTrigger;
            case TriggerType_1.ETriggerEvent.BuffVictimTrigger:
                return BuffVictimTrigger;
            case TriggerType_1.ETriggerEvent.BuffStackInstigatorTrigger:
                return BuffStackInstigatorTrigger;
            case TriggerType_1.ETriggerEvent.VisionTrigger:
                return VisionTrigger;
            case TriggerType_1.ETriggerEvent.DamageIdTrigger:
                return DamageIdTrigger;
            case TriggerType_1.ETriggerEvent.BuffAddFailureTrigger:
                return BuffAddFailureTrigger;
            case TriggerType_1.ETriggerEvent.ShieldTrigger:
                return ShieldTrigger;
            case TriggerType_1.ETriggerEvent.ShowTargetTrigger:
                return ShowTargetTrigger;
            case TriggerType_1.ETriggerEvent.RegionDetectTrigger:
                return RegionDetectTrigger;
            case TriggerType_1.ETriggerEvent.BreakWeaknessTrigger:
                return BreakWeaknessTrigger;
            case TriggerType_1.ETriggerEvent.EnterBattleTrigger:
                return EnterBattleTrigger;
            case TriggerType_1.ETriggerEvent.LeaveBattleTrigger:
                return LeaveBattleTrigger;
            case TriggerType_1.ETriggerEvent.ClearShowTargetTrigger:
                return ClearShowTargetTrigger;
            case TriggerType_1.ETriggerEvent.SquadAttributeChangeTrigger:
                return SquadAttributeChangeTrigger;
            case TriggerType_1.ETriggerEvent.BuffStackMaxTrigger:
                return BuffStackMaxTrigger
        }
    }
    CanContinuousTrigger()
    {
        return this.ExecuteType !== TriggerType_1.EExecuteType.DisableContinuousTrigger
    }
    EvaluateAndExecute(e)
    {
        if (this.Rgr.Evaluate(e))
        {
            if (this.CanContinuousTrigger() || !this.KdC)
            {
                this.KdC = !0;
                try
                {
                    this.TryLock() ? (this.Callback?.(this.Rgr.Params, e); this.Unlock()) : CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "被动技能不能在同一个调用栈中递归触发", ["触发器";
this.GetDebugName()], ["Formula";
this.Rgr.GetTotalFormulaString()])
                }
                catch (e)
                {
                    this.Unlock(), e instanceof Error ? CombatLog_1.CombatLog.ErrorWithStack("PassiveSkill"; this.OwnerTriggerComp?.Entity, "触发器回调函数执行错误", e, ["触发器";
this.GetDebugName()], ["Formula";
this.Rgr.GetTotalFormulaString()], ["错误信息", e.message]) : CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "触发器回调函数执行错误", ["触发器";
this.GetDebugName()], ["Formula";
this.Rgr.GetTotalFormulaString()], ["错误信息", e])
                }
            }
        }
        else
        {
            this.KdC = !1;
            e = this.Rgr.GetLastResultMap();
            CombatLog_1.CombatLog.DebugEx("PassiveSkill"; this.OwnerTriggerComp?.Entity, `尝试触发${this.GetDebugName()}，但执行条件不满足`, ["公式";
this.Rgr.GetTotalFormulaString()], ...e?.entries() ?? [])
        }
    }
    TryLock()
    {
        return this.IterationLock !== Time_1.Time.Frame && (this.IterationLock = Time_1.Time.Frame, !0)
    }
    Unlock()
    {
        this.IterationLock = -1
    }
}
__decorate([Macro_1.MethodPruner], Trigger.prototype, "GetLastFormulaResult", null), __decorate([Macro_1.MethodPruner], Trigger.prototype, "SetDebugName", null), __decorate([Macro_1.MethodPruner], Trigger.prototype, "GetDebugName", null), __decorate([Macro_1.MethodPruner], Trigger.prototype, "GetDebugTriggerType", null), __decorate([Macro_1.MethodPruner], Trigger.prototype, "GetDebugFormulaString", null);
exports.Trigger = Trigger;
const INVALID_HIT_COUNT = 9999;
class BeHitTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnHitLocal = (e, t) =>
        {
            this.OnEvent(t)
        };
        this.OnHitRemote = e =>
        {
            this.OnEvent(e)
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote))
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote)) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote)
    }
    OnEvent(e)
    {
        var t;
        this.Checker && !this.Checker() || (t = [...e.SkillGenres]; t = {
            Attacker: e.Attacker,
            Victim: e.Target,
            SkillID: e.SkillId,
            SkillTypes: t,
            BulletID: Number(e.BulletId),
            CounterType: e.CounterAttackType,
            SkillHitCount: e.SkillHitCount ?? INVALID_HIT_COUNT,
            BulletHitCount: e.BulletHitCount ?? INVALID_HIT_COUNT,
            BattleFlags: e.BattleFlags
        }; this.EvaluateAndExecute(t))
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身受击时触发";
            case 1:
                return "小队任意角色受击时触发";
            case 2:
                return "全队任意角色受击时触发";
            case 3:
                return "敌人角色触发，暂时不支持"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], BeHitTrigger.prototype, "GetDebugTriggerType", null);
class HitTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnHitLocal = (e, t) =>
        {
            this.OnEvent(t)
        };
        this.OnHitRemote = e =>
        {
            this.OnEvent(e)
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal) || TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal), TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote) || TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote))
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal), TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote)) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote)
    }
    OnEvent(t)
    {
        if (!this.Checker || this.Checker())
        {
            let e = t.Attacker;
            FollowUtils_1.FollowUtils.IsFollowShooterByEntity(e) && (e = FollowUtils_1.FollowUtils.ShouldForwardToFrontChar(e));
            var i = [...t.SkillGenres];
            i = {
                Attacker: e,
                Victim: t.Target,
                SkillID: t.SkillId,
                SkillTypes: i,
                BulletID: Number(t.BulletId),
                CounterType: t.CounterAttackType,
                SkillHitCount: t.SkillHitCount ?? INVALID_HIT_COUNT,
                SkillHitCountByVictim: t.SkillHitCountByVictim ?? INVALID_HIT_COUNT,
                BulletHitCount: t.BulletHitCount ?? INVALID_HIT_COUNT,
                BulletHitCountByVictim: t.BulletHitCountByVictim ?? INVALID_HIT_COUNT,
                BattleFlags: t.BattleFlags
            };
            this.EvaluateAndExecute(i)
        }
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身攻击时触发";
            case 1:
                return "小队任意角色攻击时触发";
            case 2:
                return "全队任意角色攻击时触发";
            case 3:
                return "敌人角色触发，暂时不支持"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], HitTrigger.prototype, "GetDebugTriggerType", null);
class HitTriggerIncludingVision extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t) =>
        {
            var i;
            this.Checker && !this.Checker() || (i = [...t.SkillGenres]; i = {
                Attacker: t.Attacker,
                Victim: t.Target,
                SkillID: t.SkillId,
                SkillTypes: i,
                BulletID: Number(t.BulletId),
                CounterType: t.CounterAttackType
            }; this.EvaluateAndExecute(i))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitIncludingVision; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharHitIncludingVision; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitIncludingVision; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharHitIncludingVision; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身攻击时触发(包括幻象)";
            case 1:
                return "小队任意角色攻击时触发(包括幻象)";
            case 2:
                return "全队任意角色攻击时触发(包括幻象)";
            case 3:
                return "敌人角色触发，暂时不支持"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], HitTriggerIncludingVision.prototype, "GetDebugTriggerType", null);
class AttributeChangedTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.AttributeId = CharacterAttributeTypes_1.EAttributeId.Proto_EAttributeType_None;
        this.OnEvent = (e, t, i, r) =>
        {
            this.Checker && !this.Checker() || this.EvaluateAndExecute(
            {
                NewValue: i,
                OldValue: r,
                Target: t
            })
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        this.AttributeId = Number(e[1] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        switch (e && AbilityEvent_1.AbilityEvent.Add(e, 6; this.AttributeId; this.OnEvent); this.TargetType)
        {
            case 0:
                this.BPm(this.OwnerTriggerComp?.Entity);
                break;
            case 1:
            case 2:
                var t = 1 === this.TargetType;
                for (const i of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(t)) this.BPm(i.Entity)
        }
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && AbilityEvent_1.AbilityEvent.Remove(e, 6; this.AttributeId; this.OnEvent)
    }
    BPm(e)
    {
        var t = e?.GetComponent(191);
        t && (t = t.GetCurrentValue(this.AttributeId); this.OnEvent(this.AttributeId, e, t, t))
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return `自身属性 #${this.AttributeId}变化时触发`;
            case 1:
                return `小队属性 #${this.AttributeId}变化时触发`;
            case 2:
                return `全队属性 #${this.AttributeId}变化时触发`;
            case 3:
                return `敌人属性 #${this.AttributeId}变化时触发(暂未实现)`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], AttributeChangedTrigger.prototype, "GetDebugTriggerType", null);
class TeamAttributeChangedTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.AttributeId = 1;
        this.OnEvent = (e, t, i) =>
        {
            this.Checker && !this.Checker() || (t = {
                NewValue: t,
                OldValue: i,
                MaxValue: FormationAttributeController_1.FormationAttributeController.GetMax(e)
            }; this.EvaluateAndExecute(t))
        }
    }
    OnInitParams(e)
    {
        this.AttributeId = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = FormationAttributeController_1.FormationAttributeController.GetValue(this.AttributeId);
        this.OnEvent(this.AttributeId, e, e), FormationAttributeController_1.FormationAttributeController.AddValueListener(this.AttributeId; this.OnEvent)
    }
    OnInactive()
    {
        FormationAttributeController_1.FormationAttributeController.RemoveValueListener(this.AttributeId; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        return `队伍属性 #${this.AttributeId}变化时触发`
    }
}
__decorate([Macro_1.MethodPruner], TeamAttributeChangedTrigger.prototype, "GetDebugTriggerType", null);
class TagTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.CheckRemove = !1;
        this.TargetType = 0;
        this.InitBehavior = 0;
        this.TagIds = [];
        this.LogicRelation = 0;
        this.T3M = new Map;
        this.R3M = () =>
        {
            var e = 1 === this.TargetType;
            e = ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(e);
            t = new Set;
            for (const s of e) t.add(s.CreatureDataId);
            for (const n of [...this.T3M.keys()]) t.has(n) || this.w3M(n);
            for (const a of e)
            {
                var i;
                r = a.Entity?.GetComponent(229);
                r && ((i = this.T3M.get(a.CreatureDataId)) ? i.EntityId === a.Id && i.Comp === r || (this.w3M(a.CreatureDataId); this.L3M(a.CreatureDataId, a.Id, r, !1)) : this.L3M(a.CreatureDataId, a.Id, r, !0))
            }
        }
    }
    OnInitParams(e)
    {
        var t = e[0].split("#").map(e => e.trim());
        this.TagIds = [];
        for (const r of t)
        {
            var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(r);
            void 0 === i ? CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "被动技能的tag找不到对应的tagId", ["tag", r]) : this.TagIds.push(i)
        }
        this.CheckRemove = !!Number(e[1] ?? 0);
        this.TargetType = Number(e[2] ?? 0);
        this.InitBehavior = Number(e[3] ?? 0);
        this.LogicRelation = Number(e[4] ?? 0)
    }
    P3M()
    {
        return 1 === this.TargetType || 2 === this.TargetType
    }
    b3M()
    {
        var e = [];
        switch (this.TargetType)
        {
            case 0:
                var t = this.OwnerTriggerComp?.Entity;
                i = t?.GetComponent(229);
                r = t?.GetComponent(0)?.GetCreatureDataId() ?? 0;
                i && e.push(
                {
                    CreatureDataId: r,
                    EntityId: t.Id,
                    Comp: i
                });
                break;
            case 1:
            case 2:
                r = 1 === this.TargetType;
                for (const n of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(r))
                {
                    var s = n.Entity?.GetComponent(229);
                    s && e.push(
                    {
                        CreatureDataId: n.CreatureDataId,
                        EntityId: n.Id,
                        Comp: s
                    })
                }
        }
        return e
    }
    D3M(e)
    {
        switch (this.InitBehavior)
        {
            case 1:
                return 1 === this.LogicRelation ? e.HasAnyTag(this.TagIds) : e.HasAllTag(this.TagIds);
            case 2:
                return 1 === this.LogicRelation ? !e.HasAllTag(this.TagIds) : !e.HasAnyTag(this.TagIds);
            default:
                return !1
        }
    }
    L3M(e, t, i, r)
    {
        if (i && !this.T3M.has(e))
        {
            r && this.D3M(i) && (!this.Checker || this.Checker()) && this.CheckTagCondition(i, !0) && this.EvaluateAndExecute(
            {});
            const n = i;
            var s = (e, t) => this.A3M(n, t);
            for (const a of this.TagIds) n.AddTagAddOrRemoveListener(a, s);
            this.T3M.set(e,
            {
                EntityId: t,
                Comp: n,
                Cb: s
            })
        }
    }
    w3M(e)
    {
        var t = this.T3M.get(e);
        if (t)
        {
            for (const i of this.TagIds) t.Comp.RemoveTagAddOrRemoveListener(i, t.Cb);
            this.T3M.delete(e)
        }
    }
    OnActive()
    {
        for (var
            {
                CreatureDataId: e,
                EntityId: t,
                Comp: i
            }
            of this.b3M()) this.L3M(e, t, i, !0);
        this.P3M() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.R3M)
    }
    OnInactive()
    {
        this.P3M() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.R3M);
        for (const e of [...this.T3M.keys()]) this.w3M(e);
        this.T3M.clear()
    }
    CheckTagCondition(e, t)
    {
        return 0 !== this.TagIds.length && (1 === this.LogicRelation || 0 === this.LogicRelation) && (1 === this.LogicRelation ? !t || (this.CheckRemove ? !e.HasAllTag(this.TagIds) : e.HasAnyTag(this.TagIds)) : this.CheckRemove ? !e.HasAnyTag(this.TagIds) : e.HasAllTag(this.TagIds))
    }
    A3M(e, t)
    {
        this.CheckRemove === t || this.Checker && !this.Checker() || this.CheckTagCondition(e, !1) && this.EvaluateAndExecute(
        {})
    }
    GetDebugTriggerType()
    {
        if (0 === this.TagIds.length) return "标签 未配置";
        var e = this.TagIds.map(e => GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)).join(0 === this.LogicRelation ? " 且 " : " 或 ");
        t = this.CheckRemove ? "移除" : "添加";
        i = this.CheckRemove ? "不存在" : "存在";
        let r;
        switch (this.TargetType)
        {
            case 0:
                r = "自身";
                break;
            case 1:
                r = "小队任意角色";
                break;
            case 2:
                r = "队伍任意角色";
                break;
            case 3:
                r = "敌人角色(暂不支持)";
                break;
            default:
                r = "自身"
        }
        return r + t + `下列标签，且标签[${e}]${i}时触发`
    }
}
__decorate([Macro_1.MethodPruner], TagTrigger.prototype, "GetDebugTriggerType", null);
class TagStackTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TagId = 0;
        this.OldCount = 0;
        this.InitBehavior = 0;
        this.OnEvent = (e, t) =>
        {
            var i;
            this.Checker && !this.Checker() || (i = {
                NewStack: e,
                OldStack: this.OldCount
            }; this.OldCount = e; this.EvaluateAndExecute(i))
        }
    }
    OnInitParams(e)
    {
        this.TagId = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e[0].trim()), void 0 === this.TagId && CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "被动技能的tag找不到对应的tagId", ["tag", e[0]]);
        this.InitBehavior = Number(e[1] ?? 0)
    }
    OnActive()
    {
        if (void 0 !== this.TagId)
        {
            var e = this.OwnerTriggerComp?.Entity.GetComponent(229);
            if (e)
            {
                var t = e.GetTagCount(this.TagId);
                switch (this.InitBehavior)
                {
                    case 1:
                        0 < t && this.OnEvent(t; this.TagId);
                        break;
                    case 2:
                        t <= 0 && this.OnEvent(t; this.TagId)
                }
                this.OldCount = t, e.AddTagChangedListener(this.TagId; this.OnEvent)
            }
        }
    }
    OnInactive()
    {
        void 0 !== this.TagId && (this.OwnerTriggerComp?.Entity.GetComponent(229))?.RemoveTagChangedListener(this.TagId; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        return `标签 [${GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.TagId??0)}] 层数变化时触发`
    }
}
__decorate([Macro_1.MethodPruner], TagStackTrigger.prototype, "GetDebugTriggerType", null);
class LimitDodgeTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.D_C = 0;
        this.OnEvent = (e, t, i, r) =>
        {
            CombatLog_1.CombatLog.Debug("Buff", e, "被动技能极限闪避,触发极限闪避", ["Bullet", r]);
            this.U_C(e, t, i, r)
        };
        this.OnHitLocal = (e, t) =>
        {
            this.x_C(t.Attacker, t.Target, t.SkillId, BigInt(t.BulletId))
        };
        this.OnHitRemote = e =>
        {
            this.x_C(e.Attacker, e.Target, e.SkillId, BigInt(e.BulletId))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        this.D_C = Number(e[1] ?? 1)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        0 < (1 & this.D_C) && e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharLimitDodge; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharLimitDodge; this.OnEvent), 0 < (2 & this.D_C) && e && (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote))
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        0 < (1 & this.D_C) && e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharLimitDodge; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharLimitDodge; this.OnEvent), 0 < (2 & this.D_C) && e && (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote)) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeHitRemote; this.OnHitRemote)
    }
    U_C(e, t, i, r)
    {
        var s;
        this.Checker && !this.Checker() || (s = (EntitySystem_1.EntitySystem.Get(e.Id)?.GetComponent(46))?.GetSkillGenres(i) ?? []; this.EvaluateAndExecute(
        {
            Attacker: e,
            Victim: t,
            SkillID: i,
            SkillTypes: s,
            BulletID: r
        }))
    }
    x_C(e, t, i, r)
    {
        t.GetComponent(229)?.HasTag(-1221493771) && (CombatLog_1.CombatLog.Debug("Buff", e, "被动技能极限闪避,命中闪避中角色", ["Bullet", r]); this.U_C(e, t, i, r))
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身极限闪避时触发";
            case 1:
                return "小队任意角色极限闪避时触发";
            case 2:
                return "全队任意角色极限闪避时触发";
            case 3:
                return "敌人极限闪避时触发,暂未实现"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], LimitDodgeTrigger.prototype, "GetDebugTriggerType", null);
class SkillTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.SkillIds = [];
        this.AllSKill = !1;
        this.CheckEnd = !1;
        this.OnSelfEvent = (t, i) =>
        {
            if ((!this.Checker || this.Checker()) && (this.AllSKill || this.SkillIds.includes(i)))
            {
                let e = EntitySystem_1.EntitySystem.Get(t);
                var t = (e = FollowUtils_1.FollowUtils.IsFollowShooterByEntity(e) ? FollowUtils_1.FollowUtils.ShouldForwardToFrontChar(e) : e)?.GetComponent(46);
                r = t?.GetSkillInfo(i);
                if (t && r)
                {
                    var s = [];
                    for (let e = 0; e < r.SkillTag.Num(); e++)
                    {
                        var n = r?.SkillTag.Get(e)?.TagName;
                        void 0 !== n && s.push(n)
                    }
                    t = t.GetSkill(i);
                    t && (i = {
                        SkillTypes: t.SkillGenres,
                        SkillTags: s,
                        SkillID: i,
                        BattleFlags: t.BattleContext?.BattleFlags ?? [],
                        Attacker: e
                    }; this.EvaluateAndExecute(i))
                }
            }
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0), e[1] ? (this.SkillIds = e[1].split("#").map(e => Number(e)); this.AllSKill = this.SkillIds.includes(-1)) : this.AllSKill = !0;
        this.CheckEnd = !!Number(e[2] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (this.CheckEnd ? TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.OnSelfEvent) || TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.OnSelfEvent) : (TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharUseSkill; this.OnSelfEvent) || TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(e, EventDefine_1.EEventName.CharUseSkill; this.OnSelfEvent), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharUseSkillRemote; this.OnSelfEvent) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharUseSkillRemote; this.OnSelfEvent)))
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (this.CheckEnd ? TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.OnSelfEvent) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(e, EventDefine_1.EEventName.OnSkillEnd; this.OnSelfEvent) : (TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharUseSkill; this.OnSelfEvent) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(e, EventDefine_1.EEventName.CharUseSkill; this.OnSelfEvent), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharUseSkillRemote; this.OnSelfEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharUseSkillRemote; this.OnSelfEvent)))
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return `自身技能${this.SkillIds}${this.CheckEnd?"结束":"开始"}时触发`;
            case 1:
                return `小队任意角色技能${this.SkillIds}${this.CheckEnd?"结束":"开始"}时触发`;
            case 2:
                return `全队任意角色技能${this.SkillIds}${this.CheckEnd?"结束":"开始"}时触发`;
            case 3:
                return `敌人技能${this.SkillIds}${this.CheckEnd?"结束":"开始"}时触发,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], SkillTrigger.prototype, "GetDebugTriggerType", null);
class DamageTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.CalculateType = 0;
        this.OnEvent = (t, i, r, s) =>
        {
            if (!this.Checker || this.Checker())
            {
                var n = s.Damage;
                a = s.DamageData;
                if (a.CalculateType === this.CalculateType)
                {
                    let e = t;
                    FollowUtils_1.FollowUtils.IsFollowShooterByEntity(e) && (e = FollowUtils_1.FollowUtils.ShouldForwardToFrontChar(e));
                    t = r?.SkillGenres ?? [];
                    i = {
                        Attacker: e,
                        Victim: i,
                        DamageID: a.Id,
                        SkillID: r?.SkillId ?? 0,
                        SkillTypes: t,
                        DamageType: a.Type,
                        DamageSubType: a.SubType,
                        ElementType: s.Element,
                        DamageValue: -n,
                        IsCritical: r.IsCritical,
                        SkillDamageCount: r?.SkillDamageCount ?? INVALID_HIT_COUNT,
                        SkillDamageCountByVictim: r?.SkillDamageCountByVictim ?? INVALID_HIT_COUNT,
                        BattleFlags: r.BattleFlags,
                        CounterType: r.CounterType ?? 0
                    };
                    this.EvaluateAndExecute(i)
                }
            }
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        this.CalculateType = Number(e[1] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && !TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharDamage; this.OnEvent) && TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(e, EventDefine_1.EEventName.CharDamage; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharDamage; this.OnEvent) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(e, EventDefine_1.EEventName.CharDamage; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        let e = String(this.CalculateType);
        switch (this.CalculateType)
        {
            case 1:
                e = "治疗";
                break;
            case 2:
                e = "Cost";
                break;
            case 0:
                e = "伤害"
        }
        switch (this.TargetType)
        {
            case 0:
                return `自身造成类型为${e}的结算时触发`;
            case 1:
                return `小队任意角色造成类型为${e}的结算时触发`;
            case 2:
                return `全队任意角色造成类型为${e}的结算时触发`;
            case 3:
                return `敌人角色造成类型为${e}的结算时触发,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], DamageTrigger.prototype, "GetDebugTriggerType", null);
class GlobalDamageTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.CalculateType = 0;
        this.DistSquared = 0;
        this.OnEvent = (e, t, i, r) =>
        {
            var s, n, a, h;
            this.Checker && !this.Checker() || (s = r.Damage, (n = r.DamageData).CalculateType === this.CalculateType && this.OwnerTriggerComp?.Entity.Valid && (a = this.OwnerTriggerComp?.Entity.GetComponent(3)?.ActorLocationProxy; h = t.GetComponent(3)?.ActorLocationProxy, a) && h && (Vector_1.Vector.DistSquared(a, h) > this.DistSquared || (a = i?.SkillGenres ?? []; h = {
                Attacker: e,
                Victim: t,
                DamageID: n.Id,
                SkillID: i?.SkillId ?? 0,
                SkillTypes: a,
                DamageType: n.Type,
                DamageSubType: n.SubType,
                ElementType: r.Element,
                DamageValue: -s,
                IsCritical: i.IsCritical,
                SkillDamageCount: i?.SkillDamageCount ?? INVALID_HIT_COUNT,
                BulletDamageCount: i?.BulletDamageCount ?? INVALID_HIT_COUNT,
                BattleFlags: i.BattleFlags,
                CounterType: i.CounterType ?? 0
            }; this.EvaluateAndExecute(h))))
        }
    }
    OnInitParams(e)
    {
        this.CalculateType = Number(e[0] ?? 0);
        e = Number(e[1] ?? 0);
        this.DistSquared = e * e
    }
    OnActive()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GlobalCharDamage; this.OnEvent)
    }
    OnInactive()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GlobalCharDamage; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        let e = String(this.CalculateType);
        switch (this.CalculateType)
        {
            case 1:
                e = "治疗";
                break;
            case 2:
                e = "Cost";
                break;
            case 0:
                e = "伤害"
        }
        return `全局监听类型为${e}的结算时触发`
    }
}
__decorate([Macro_1.MethodPruner], GlobalDamageTrigger.prototype, "GetDebugTriggerType", null);
class BeDamageTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.CalculateType = 0;
        this.OnEvent = (e, t, i, r) =>
        {
            var s, n, a;
            this.Checker && !this.Checker() || (s = r.Damage, (n = r.DamageData).CalculateType === this.CalculateType && (a = i?.SkillGenres ?? []; e = {
                Attacker: e,
                Victim: t,
                DamageID: n.Id,
                SkillID: i?.SkillId ?? 0,
                SkillTypes: a,
                DamageType: n.Type,
                DamageSubType: n.SubType,
                ElementType: r.Element,
                DamageValue: -s,
                IsCritical: i.IsCritical,
                SkillDamageCount: i?.SkillDamageCount ?? INVALID_HIT_COUNT,
                BulletDamageCount: i?.BulletDamageCount ?? INVALID_HIT_COUNT,
                BattleFlags: i.BattleFlags,
                CounterType: i.CounterType ?? 0
            }; this.EvaluateAndExecute(e)))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        this.CalculateType = Number(e[1] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && !TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent) && TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        let e = String(this.CalculateType);
        switch (this.CalculateType)
        {
            case 1:
                e = "治疗";
                break;
            case 2:
                e = "Cost";
                break;
            case 0:
                e = "伤害"
        }
        switch (this.TargetType)
        {
            case 0:
                return `自身受到类型为${e}的结算时触发`;
            case 1:
                return `小队任意角色受到类型为${e}的结算时触发`;
            case 2:
                return `全队任意角色受到类型为${e}的结算时触发`;
            case 3:
                return `敌人受到类型为${e}的结算时触发,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], BeDamageTrigger.prototype, "GetDebugTriggerType", null);
class DeathTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.ListenDeathType = 0;
        this.OnEvent = (e, t, i, r) =>
        {
            var s, n, a;
            this.Checker && !this.Checker() || (s = r.Damage; n = r.DamageData; a = i?.SkillGenres ?? []; e = {
                Attacker: e,
                Victim: t,
                DamageID: n.Id,
                SkillID: i?.SkillId ?? 0,
                SkillTypes: a,
                DamageType: n.Type,
                DamageSubType: n.SubType,
                ElementType: r.Element,
                DamageValue: -s,
                IsCritical: i.IsCritical
            }; this.EvaluateAndExecute(e))
        };
        this.OnDeathBefore = () =>
        {
            this.Checker && !this.Checker() || this.EvaluateAndExecute(
            {})
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        this.ListenDeathType = Number(e[1] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (0 !== this.ListenDeathType || EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeKilled; this.OnEvent) ? 1 !== this.ListenDeathType || EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadBefore; this.OnDeathBefore) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadBefore; this.OnDeathBefore) : EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeKilled; this.OnEvent))
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && (0 === this.ListenDeathType && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeKilled; this.OnEvent) ? EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeKilled; this.OnEvent) : 1 === this.ListenDeathType && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadBefore; this.OnDeathBefore) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnRoleDeadBefore; this.OnDeathBefore))
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身死亡时触发";
            case 1:
                return "小队任意角色死亡时触发";
            case 2:
                return "全队任意角色死亡时触发";
            case 3:
                return "敌人角色死亡时触发,暂未实现"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], DeathTrigger.prototype, "GetDebugTriggerType", null);
class KillTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t, i, r) =>
        {
            var s, n, a;
            this.Checker && !this.Checker() || (s = r.Damage; n = r.DamageData; a = i?.SkillGenres ?? []; e = {
                Attacker: e,
                Victim: t,
                DamageID: n.Id,
                SkillID: i?.SkillId ?? 0,
                SkillTypes: a,
                DamageType: n.Type,
                DamageSubType: n.SubType,
                ElementType: r.Element,
                DamageValue: -s,
                IsCritical: i.IsCritical
            }; this.EvaluateAndExecute(e))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharKillTarget; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharKillTarget; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharKillTarget; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharKillTarget; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身击杀单位时触发";
            case 1:
                return "小队任意角色击杀单位时触发";
            case 2:
                return "全队任意角色击杀单位时触发";
            case 3:
                return "敌人角色击杀单位时触发,暂未实现"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], KillTrigger.prototype, "GetDebugTriggerType", null);
class GameplayEventTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TagId = 0;
        this.OnEvent = (e, t) =>
        {
            this.Checker && !this.Checker() || (t = {
                Target: t.Target ? ActorUtils_1.ActorUtils.GetEntityByActor(t.Target)?.Entity : void 0
            }; this.EvaluateAndExecute(t))
        }
    }
    OnInitParams(e)
    {
        this.TagId = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e[0].trim()), void 0 === this.TagId && CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "被动技能的GameplayEvent找不到对应的tagId", ["GameplayEvent", e[1]])
    }
    OnActive()
    {
        void 0 !== this.TagId && (this.OwnerTriggerComp?.Entity.GetComponent(19))?.AddGameplayEventListener(this.TagId; this.OnEvent)
    }
    OnInactive()
    {
        void 0 !== this.TagId && (this.OwnerTriggerComp?.Entity.GetComponent(19))?.RemoveGameplayEventListener(this.TagId; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        return `GameplayEvent [${GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(this.TagId??0)}] 触发时触发`
    }
}
__decorate([Macro_1.MethodPruner], GameplayEventTrigger.prototype, "GetDebugTriggerType", null);
class QteGoBattleTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t, i) =>
        {
            if (!this.Checker || this.Checker())
            {
                switch (this.TargetType)
                {
                    case 0:
                        if (e !== this.OwnerTriggerComp?.Entity.Id) return;
                        break;
                    case 1:
                        var r = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e,
                        {
                            ParamType: 1
                        });
                        if (r && r.IsMyRole()) break;
                        return
                }
                var s = EntitySystem_1.EntitySystem.Get(e);
                t = EntitySystem_1.EntitySystem.Get(t);
                this.EvaluateAndExecute(
                {
                    GoBattleEntity: s,
                    GoDownEntity: t,
                    QteType: i
                })
            }
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent)
    }
    OnInactive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身QTE上场时触发";
            case 1:
                return "小队任意角色QTE上场时触发";
            case 2:
                return "全队任意角色QTE上场时触发";
            case 3:
                return "敌人角色QTE上场时触发,暂未实现"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], QteGoBattleTrigger.prototype, "GetDebugTriggerType", null);
class QteGoDownTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t, i) =>
        {
            if (!this.Checker || this.Checker())
            {
                switch (this.TargetType)
                {
                    case 0:
                        if (t !== this.OwnerTriggerComp?.Entity.Id) return;
                        break;
                    case 1:
                        var r = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(t,
                        {
                            ParamType: 1
                        });
                        if (r && r.IsMyRole()) break;
                        return
                }
                var e = EntitySystem_1.EntitySystem.Get(e);
                s = EntitySystem_1.EntitySystem.Get(t);
                this.EvaluateAndExecute(
                {
                    GoBattleEntity: e,
                    GoDownEntity: s
                })
            }
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent)
    }
    OnInactive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharExecuteQte; this.OnEvent), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharExecuteMultiQte; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身QTE下场时触发";
            case 1:
                return "小队任意角色QTE下场时触发";
            case 2:
                return "全队任意角色QTE下场时触发";
            case 3:
                return "敌人QTE下场时触发,未实现"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], QteGoDownTrigger.prototype, "GetDebugTriggerType", null);
class BuffInstigatorTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.ListenBuffIds = new Set;
        this.NotIncludeBornBuff = !1;
        this.OnEvent = (e, t, i, r) =>
        {
            this.Checker && !this.Checker() || (this.NotIncludeBornBuff && r ? CombatLog_1.CombatLog.Debug("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[buff事件]触发施加buff条件失败", ["BuffId", e], ["Target", t], ["Attacker", i]) : (CombatLog_1.CombatLog.Debug("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[buff事件]触发施加buff", ["BuffId", e], ["Target", t], ["Attacker", i]); this.EvaluateAndExecute(
            {
                BuffId: e,
                Victim: t,
                Attacker: i
            })))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        var t = e[1]?.split("#");
        if (t)
            for (const s of t)
            {
                var i = Number(s);
                Number.isInteger(i) && 0 < i && this.ListenBuffIds.add(i)
            }
        this.NotIncludeBornBuff = "1" === e[2];
        t = e[3]?.split("#");
        if (t)
            for (const n of t)
            {
                var r = Number(n);
                if (Number.isInteger(r) && 0 < r)
                    for (const a of ControllerHolder_1.ControllerHolder.BuffController.GetBuffIdsByGroup(r)) this.ListenBuffIds.add(a)
            }
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        if (e)
            for (const t of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Add(e, 2, t; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        if (e)
            for (const t of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Remove(e, 2, t; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        var e = this.NotIncludeBornBuff ? "不包含出生buff" : "包含出生buff";
        switch (this.TargetType)
        {
            case 0:
                return `自身施加buff${[...this.ListenBuffIds].join("、")}时触发 ` + e;
            case 1:
                return `小队任意角色施加buff${[...this.ListenBuffIds].join("、")}时触发 ` + e;
            case 2:
                return `全队任意角色施加buff${[...this.ListenBuffIds].join("、")}时触发 ` + e;
            case 3:
                return `敌人施加buff${[...this.ListenBuffIds].join("、")}时触发,暂未实现 ` + e
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], BuffInstigatorTrigger.prototype, "GetDebugTriggerType", null);
class BuffStackInstigatorTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.ListenBuffIds = new Set;
        this.HasValidConfig = !0;
        this.OnEvent = (e, t, i, r, s) =>
        {
            this.Checker && !this.Checker() || (CombatLog_1.CombatLog.Debug("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[buff事件]触发来源buff层数变化", ["triggerName";
this.GetDebugName()], ["BuffId", e], ["OldStack", t], ["NewStack", i], ["VictimId", r.Id], ["AttackerId", s.Id]); this.EvaluateAndExecute(
            {
                BuffId: e,
                OldStack: t,
                NewStack: i,
                Victim: r,
                Attacker: s
            }))
        }
    }
    OnInitParams(e)
    {
        var t = Number(e[0] ?? 0);
        if (0 !== t && 1 !== t && 2 !== t) this.fev(e);
        else
        {
            this.TargetType = t;
            t = e[1]?.split("#");
            if (!t || t.length <= 0) this.fev(e);
            else
            {
                for (const r of t)
                {
                    var i = Number(r);
                    if (!Number.isInteger(i) || i <= 0) return void this.fev(e);
                    this.ListenBuffIds.add(i)
                }
                this.ListenBuffIds.size <= 0 && this.fev(e)
            }
        }
    }
    fev(e)
    {
        this.HasValidConfig = !1;
        this.ListenBuffIds.clear(), CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "BuffStackInstigatorTrigger参数错误", ["triggerName";
this.GetDebugName()], ["params", e])
    }
    OnActive()
    {
        if (this.HasValidConfig)
        {
            var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
            if (e)
                for (const t of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Add(e, 1, t; this.OnEvent)
        }
    }
    OnInactive()
    {
        if (this.HasValidConfig)
        {
            var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
            if (e)
                for (const t of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Remove(e, 1, t; this.OnEvent)
        }
    }
    GetDebugTriggerType()
    {
        var e = [...this.ListenBuffIds].join("、");
        switch (this.TargetType)
        {
            case 0:
                return `自身来源buff${e}层数变化时触发`;
            case 1:
                return `小队任意角色来源buff${e}层数变化时触发`;
            case 2:
                return `全队任意角色来源buff${e}层数变化时触发`;
            case 3:
                return `敌人buff${e}层数变化时触发,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], BuffStackInstigatorTrigger.prototype, "GetDebugTriggerType", null);
class BuffVictimTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.ListenBuffIds = new Map;
        this.OnEvent = (t, i, r, s) =>
        {
            if (!this.Checker || this.Checker())
            {
                CombatLog_1.CombatLog.Debug("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[buff事件]触发buff层数变化", ["triggerName";
this.GetDebugName()], ["BuffId", t], ["OldStack", i], ["NewStack", r], ["EntityId", s.Id]);
                let e = !1;
                var n = this.ListenBuffIds.get(t);
                if (n)
                {
                    for (var [a, h] of n)
                        if (0 === a && r >= h && i < h || 1 === a && r <= h && i > h || 2 === a && r >= h || 3 === a && r <= h)
                        {
                            e = !0;
                            break
                        } e && (CombatLog_1.CombatLog.DebugEx("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[buff事件]触发buff层数变化并通过被动检测", ["BuffId", t], ["OldStack", i], ["NewStack", r], ["triggerName";
this.GetDebugName()]); this.EvaluateAndExecute(
                    {
                        BuffId: t,
                        OldStack: i,
                        NewStack: r,
                        Victim: s
                    }))
                }
            }
        }
    }
    OnInitParams(t)
    {
        this.TargetType = Number(t[0] ?? 0);
        for (let e = 1; e < t.length; e++)
        {
            var i = t[e]?.split("#");
            if (i)
            {
                var r = Number(i[0]);
                s = Number(i[1]);
                n = Number(i[2]);
                i = Number(i[3] ?? 0);
                if (!Number.isInteger(s) || !Number.isInteger(n) || !Number.isInteger(r)) return void CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "BuffVictimTrigger参数错误", ["triggerName";
this.GetDebugName()], ["params", t]);
                if (0 === i) this.AXC(s, r, n);
                else
                    for (const a of ControllerHolder_1.ControllerHolder.BuffController.GetBuffIdsByGroup(s)) this.AXC(a, r, n)
            }
        }
    }
    AXC(e, t, i)
    {
        let r = this.ListenBuffIds.get(e);
        r || this.ListenBuffIds.set(e; r = []), r.push([t, i])
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        if (e)
            for (const t of this.ListenBuffIds.keys()) AbilityEvent_1.AbilityEvent.Add(e, 0, t; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        if (e)
            for (const t of this.ListenBuffIds.keys()) AbilityEvent_1.AbilityEvent.Remove(e, 0, t; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        const i = ["增加到", "减少到", "大于等于", "小于等于"];
        var e = [...this.ListenBuffIds].map(([e, t]) => String(e) + t.map(([e, t]) => "" + i[e] + t + "层").join("或"));
        switch (this.TargetType)
        {
            case 0:
                return `自身buff${e.join("、")}时触发`;
            case 1:
                return `小队任意角色buff${e.join("、")}层数变化时触发`;
            case 2:
                return `全队任意角色buff${e.join("、")}层数变化时触发`;
            case 3:
                return `敌人buff${e.join("、")}层数变化时触发,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], BuffVictimTrigger.prototype, "GetDebugTriggerType", null);
class VisionTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.kXo = 0;
        this.Au1 = [];
        this.Pu1 = !1;
        this.KCc = 0;
        this.XCc = -1;
        this.YCc = new Map;
        this.OnEvent = e =>
        {
            var t;
            this.Checker && !this.Checker() || (this.Pu1 || this.Au1.includes(e)) && (t = this.YCc.get(e) ?? 0; this.YCc.set(e, t + 1); this.XCc < 0 || t < this.XCc) && (this.KCc++; e = {
                TriggerCount: this.KCc
            }; this.EvaluateAndExecute(e))
        }
    }
    OnInitParams(e)
    {
        this.kXo = Number(e[0] ?? 0);
        this.Au1 = e[1].split("#").map(e => Number(e));
        this.Pu1 = this.Au1.includes(-1);
        this.XCc = Number(e[2] ?? -1)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.kXo);
        e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.ActivateAbilityVision; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.ActivateAbilityVision; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.kXo);
        e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.ActivateAbilityVision; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.ActivateAbilityVision; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.kXo)
        {
            case 0:
                return `自身声骸${this.Au1}触发，每幻象最多触发${this.XCc}次`;
            case 1:
                return `小队任意角色声骸${this.Au1}触发，每幻象最多触发${this.XCc}次`;
            case 2:
                return `全队任意角色声骸${this.Au1}触发，每幻象最多触发${this.XCc}次`;
            case 3:
                return `敌人声骸${this.Au1}触发，每幻象最多触发${this.XCc}次,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], VisionTrigger.prototype, "GetDebugTriggerType", null);
class DamageIdTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.kXo = 0;
        this.qpi = 0;
        this.ListenDamageIds = [];
        this.OnEvent = (e, t, i, r) =>
        {
            if (this.ListenDamageIds.includes(r.DamageData.Id) && (!this.Checker || this.Checker()) && this.OwnerTriggerComp?.Entity.Valid)
            {
                if (3 === this.kXo)
                {
                    var r = this.OwnerTriggerComp?.Entity.GetComponent(3)?.Actor.Camp;
                    s = t.GetComponent(3)?.Actor.Camp;
                    if (2 !== CampUtils_1.CampUtils.GetCampRelationship(r, s)) return
                }
                r = this.OwnerTriggerComp?.Entity.GetComponent(3)?.ActorLocationProxy;
                s = t.GetComponent(3)?.ActorLocationProxy;
                r && s && (Vector_1.Vector.DistSquared(r, s) > this.qpi || this.EvaluateAndExecute())
            }
        }
    }
    OnInitParams(e)
    {
        this.kXo = Number(e[0] ?? 0);
        var t = Number(e[1] ?? 0);
        this.qpi = t * t;
        this.ListenDamageIds = e[2]?.split("#").map(e => Number(e))
    }
    OnActive()
    {
        var e;
        3 === this.kXo ? EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GlobalCharDamage; this.OnEvent) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GlobalCharDamage; this.OnEvent) : (e = getTarget(this.OwnerTriggerComp?.Entity; this.kXo)) && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent)
    }
    OnInactive()
    {
        var e;
        3 === this.kXo ? EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GlobalCharDamage; this.OnEvent) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GlobalCharDamage; this.OnEvent) : (e = getTarget(this.OwnerTriggerComp?.Entity; this.kXo)) && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeDamage; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.kXo)
        {
            case 0:
                return `自身受到伤害结算Id${this.ListenDamageIds}触发`;
            case 1:
                return `小队任意角色受到伤害结算Id${this.ListenDamageIds}触发`;
            case 2:
                return `全队任意角色受到伤害结算Id${this.ListenDamageIds}触发`;
            case 3:
                return `敌人触发受到伤害结算Id${this.ListenDamageIds}触发`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], DamageIdTrigger.prototype, "GetDebugTriggerType", null);
class BuffAddFailureTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.ListenBuffIds = [];
        this.ContextIds = [];
        this.VicTimIds = [];
        this.TriggerOncePerContext = !1;
        this.OnEvent = (e, t, i, r, s) =>
        {
            if (!this.Checker || this.Checker())
            {
                if (this.TriggerOncePerContext)
                {
                    const n = s ?? 0n;
                    s = this.ContextIds.findIndex(e => e === n);
                    if (-1 === s) this.ContextIds.push(n);
                    this.VicTimIds.push(t.Id);
                    this.ContextIds.length > BuffAddFailureTrigger.ContextCapacity && (this.ContextIds.shift(); this.VicTimIds.shift());
                    else if (this.VicTimIds[s] !== t.Id) return
                }
                s = {
                    BuffId: e,
                    Victim: t,
                    Attacker: i,
                    StackCount: r,
                    Listener: this.OwnerTriggerComp?.Entity
                };
                this.EvaluateAndExecute(s)
            }
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        this.ListenBuffIds = e[1]?.split("#").map(e => Number(e));
        this.TriggerOncePerContext = 1 === Number(e[2] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        if (e)
            for (const t of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Add(e, 3, t; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        if (e)
            for (const t of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Remove(e, 3, t; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return `自身施加buff${[...this.ListenBuffIds].join("、")}失败时触发`;
            case 1:
                return `小队任意角色施加buff${[...this.ListenBuffIds].join("、")}失败时触发`;
            case 2:
                return `全队任意角色施加buff${[...this.ListenBuffIds].join("、")}失败时触发`;
            case 3:
                return `敌人施加buff${[...this.ListenBuffIds].join("、")}失败时触发,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
BuffAddFailureTrigger.ContextCapacity = 15, __decorate([Macro_1.MethodPruner], BuffAddFailureTrigger.prototype, "GetDebugTriggerType", null);
class ShieldTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t, i, r, s) =>
        {
            this.Checker && !this.Checker() || (CombatLog_1.CombatLog.Debug("PassiveSkill"; this.OwnerTriggerComp?.Entity, "被动护盾触发器", ["entityId", e.Id], ["OldShieldValue", t], ["NewShieldValue", i], ["UpdateType", r], ["ShieldId", s]); this.EvaluateAndExecute(
            {
                Victim: e,
                OldShieldValue: t,
                NewShieldValue: i,
                UpdateType: r,
                ShieldId: s
            }))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && AbilityEvent_1.AbilityEvent.Add(e, 5, AbilityEvent_1.DEFAULT_KEY; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && AbilityEvent_1.AbilityEvent.Remove(e, 5, AbilityEvent_1.DEFAULT_KEY; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身护盾变更时触发";
            case 1:
                return "小队任意角色护盾变更时触发";
            case 2:
                return "全队任意角色护盾变更时触发";
            case 3:
                return "敌人监听,暂未实现"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], ShieldTrigger.prototype, "GetDebugTriggerType", null);
class ShowTargetTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t, i) =>
        {
            this.Checker && !this.Checker() || (e = EntitySystem_1.EntitySystem.Get(e); this.EvaluateAndExecute(
            {
                ShowTarget: e,
                TargetSocket: t,
                IsHardLock: i
            }))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharSetShowTarget; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharSetShowTarget; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharSetShowTarget; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharSetShowTarget; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身索敌时触发";
            case 1:
                return "小队任意角色索敌时触发";
            case 2:
                return "全队任意角色索敌时触发";
            case 3:
                return "敌人角色触发，暂时不支持"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], ShowTargetTrigger.prototype, "GetDebugTriggerType", null);
class ClearShowTargetTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t, i) =>
        {
            this.Checker && !this.Checker() || (e = EntitySystem_1.EntitySystem.Get(e); this.EvaluateAndExecute(
            {
                ShowTarget: e,
                TargetSocket: t,
                IsHardLock: i
            }))
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharEndShowTarget; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharEndShowTarget; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharEndShowTarget; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharEndShowTarget; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身取消锁定时触发";
            case 1:
                return "小队任意角色取消锁定时触发";
            case 2:
                return "全队任意角色取消锁定时触发";
            case 3:
                return "敌人角色触发，暂时不支持"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], ClearShowTargetTrigger.prototype, "GetDebugTriggerType", null);
class RegionDetectTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.$1m = new Set;
        this.W1m = 0;
        this.Q1m = new Map;
        this.K1m = void 0;
        this.RefreshDetectRoles = () =>
        {
            if (this.X1m)
            {
                var e = UE.NewArray(UE.Actor);
                for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems())
                {
                    var t;
                    i = r.EntityHandle;
                    i?.Valid && (t = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(i)) && (this.Q1m.set(t, i.Id), e.Add(t))
                }
                this.X1m.SetEventTargets(e; this.W1m)
            }
        }
    }
    get X1m()
    {
        var e;
        return this.K1m || (e = (this.OwnerTriggerComp?.Entity.GetComponent(2)?.Actor)?.GetComponentByClass(UE.KuroRegionDetectComponent.StaticClass()); this.K1m = e)
    }
    OnInitParams(e)
    {
        this.$1m = new Set(e[0].split("#"))
    }
    OnActive()
    {
        this.mSe();
        var e = this.X1m;
        if (e)
        {
            this.W1m = e.GetRegionDetectId();
            this.RefreshDetectRoles();
            for (const i of this.$1m)
            {
                var t = e.GetRegionEvent(i; this.W1m);
                t && t.Callback.Add((e, t) =>
                {
                    t && (t = this.Q1m.get(t)) && this.OnEvent(t, i, e)
                })
            }
        }
        else CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[被动]RegionDetectTrigger regionDetect为空")
    }
    OnInactive()
    {
        this.dSe();
        var e = this.X1m;
        e ? 0 < this.W1m && e.RemoveRegionDetect(this.W1m) : CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[被动]RegionDetectTrigger regionDetect为空")
    }
    mSe()
    {
        var e = this.OwnerTriggerComp?.Entity;
        e && (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnChangeRole; this.RefreshDetectRoles) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnChangeRole; this.RefreshDetectRoles), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnOtherChangeRole; this.RefreshDetectRoles) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnOtherChangeRole; this.RefreshDetectRoles), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnUpdateSceneTeam; this.RefreshDetectRoles) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnUpdateSceneTeam; this.RefreshDetectRoles))
    }
    dSe()
    {
        var e = this.OwnerTriggerComp?.Entity;
        e && (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnChangeRole; this.RefreshDetectRoles) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnChangeRole; this.RefreshDetectRoles), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnOtherChangeRole; this.RefreshDetectRoles) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnOtherChangeRole; this.RefreshDetectRoles), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.OnUpdateSceneTeam; this.RefreshDetectRoles)) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnUpdateSceneTeam; this.RefreshDetectRoles)
    }
    OnEvent(e, t, i)
    {
        CombatLog_1.CombatLog.Debug("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[被动]", ["触发器";
this.GetDebugName()], ["targetId", e], ["RegionName", t], ["IsInRegion", i]);
        this.Checker && !this.Checker() || (e = EntitySystem_1.EntitySystem.Get(e); this.EvaluateAndExecute(
        {
            Target: e,
            IsInRegion: i,
            RegionName: t
        }))
    }
    GetDebugTriggerType()
    {
        return `当角色${[...this.Q1m.keys()].map(e=>e.GetName())}进入指定区域${[...this.$1m]}时触发`
    }
}
__decorate([Macro_1.MethodPruner], RegionDetectTrigger.prototype, "GetDebugTriggerType", null);
class BreakWeaknessTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.OnEvent = (e, t, i) =>
        {
            this.Checker && !this.Checker() || this.EvaluateAndExecute(
            {
                Attacker: e,
                Target: t,
                TargetSocket: i
            })
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0)
    }
    OnActive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.TriggerBreakWeakness; this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.TriggerBreakWeakness; this.OnEvent)
    }
    OnInactive()
    {
        var e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType);
        e && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.TriggerBreakWeakness; this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.TriggerBreakWeakness; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        switch (this.TargetType)
        {
            case 0:
                return "自身触发破弱技能时触发";
            case 1:
                return "小队任意角色触发破弱技能时触发";
            case 2:
                return "全队任意角色触发破弱技能时触发";
            case 3:
                return "敌人触发破弱技能时触发,暂未实现"
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], BreakWeaknessTrigger.prototype, "GetDebugTriggerType", null);
class EnterBattleTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.iEp = !1;
        this.OnEvent = e =>
        {
            this.Checker && !this.Checker() || e && this.EvaluateAndExecute(
            {})
        }
    }
    OnInitParams(e)
    {
        this.iEp = 1 === Number(e[1] ?? 0)
    }
    OnActive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent), !this.iEp && FormationDataController_1.FormationDataController.GlobalIsInFight && this.OnEvent(!0)
    }
    OnInactive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        return "小队进战时触发" + (this.iEp ? "(添加时不尝试触发)" : "(添加时尝试触发)")
    }
}
__decorate([Macro_1.MethodPruner], EnterBattleTrigger.prototype, "GetDebugTriggerType", null);
class LeaveBattleTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.iEp = !1;
        this.OnEvent = e =>
        {
            this.Checker && !this.Checker() || e || this.EvaluateAndExecute(
            {})
        }
    }
    OnInitParams(e)
    {
        this.iEp = 1 === Number(e[1] ?? 0)
    }
    OnActive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent);
        this.iEp || FormationDataController_1.FormationDataController.GlobalIsInFight || this.OnEvent(!1)
    }
    OnInactive()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged; this.OnEvent)
    }
    GetDebugTriggerType()
    {
        return "小队脱战时触发" + (this.iEp ? "(添加时不尝试触发)" : "(添加时尝试触发)")
    }
}
__decorate([Macro_1.MethodPruner], LeaveBattleTrigger.prototype, "GetDebugTriggerType", null);
class SquadAttributeChangeTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.AttributeId = SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None;
        this.HasValidConfig = !0;
        this.bLS = void 0;
        this.OnEvent = (e, t, i) =>
        {
            this.Checker && !this.Checker() || this.EvaluateAndExecute(
            {
                NewValue: t,
                OldValue: i
            })
        }
    }
    OnInitParams(e)
    {
        this.TargetType = Number(e[0] ?? 0);
        this.AttributeId = Number(e[1] ?? 0);
        this.AttributeId <= SquadAttributeTypes_1.ESquadAttributeType.Proto_ESquadAttributeType_None || this.AttributeId >= SquadAttributeTypes_1.SQUAD_ATTRIBUTE_ID_MAX ? (this.HasValidConfig = !1, CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "SquadAttributeChangeTrigger 非法的小队属性 Id", ["triggerName";
this.GetDebugName()], ["attributeId";
this.AttributeId])) : 2 === this.TargetType && (this.HasValidConfig = !1, CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "SquadAttributeChangeTrigger 暂不支持 2-队伍(AllFormation) 监听对象", ["triggerName";
this.GetDebugName()], ["params", e]))
    }
    PLS()
    {
        return this.OwnerTriggerComp?.Entity?.CheckGetComponent(0)?.GetPlayerId() ?? 0
    }
    DLS(e)
    {
        if (!(e <= 0)) return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e)?.GetComponent(397)
    }
    OnActive()
    {
        var e;
        this.HasValidConfig && (this.bLS = this.DLS(this.PLS()); this.bLS) && (this.bLS.AddListener(this.AttributeId; this.OnEvent); e = this.bLS.GetCurrentValue(this.AttributeId); this.OnEvent(this.AttributeId, e, e))
    }
    OnInactive()
    {
        this.bLS?.RemoveListener(this.AttributeId; this.OnEvent);
        this.bLS = void 0
    }
    GetDebugTriggerType()
    {
        return 2 !== this.TargetType ? `小队共享属性 #${this.AttributeId}变化时触发` : `全部编队小队共享属性 #${this.AttributeId}变化时触发`
    }
}
__decorate([Macro_1.MethodPruner], SquadAttributeChangeTrigger.prototype, "GetDebugTriggerType", null);
class BuffStackMaxTrigger extends Trigger
{
    constructor()
    {
        super(...arguments);
        this.TargetType = 0;
        this.ListenBuffId = -1;
        this.TriggerOnAdd = !0;
        this.HasValidConfig = !0;
        this.OnEvent = (e, t, i, r) =>
        {
            this.Checker && !this.Checker() || (CombatLog_1.CombatLog.Debug("PassiveSkill"; this.OwnerTriggerComp?.Entity, "[buff事件]buff层数上限变化", ["triggerName";
this.GetDebugName()], ["BuffId", e], ["OldValue", t], ["NewValue", i], ["VictimId", r.Id]); this.EvaluateAndExecute(
            {
                BuffId: e,
                Victim: r,
                OldValue: t,
                NewValue: i
            }))
        }
    }
    OnInitParams(e)
    {
        this.HasValidConfig = !0;
        this.ListenBuffId = -1;
        var t = Number(e[0] ?? 0);
        0 !== t && 1 !== t && 2 !== t || (this.TargetType = t; t = Number(e[1]), !Number.isInteger(t)) || t <= 0 ? this.fev(e) : (this.ListenBuffId = t; this.TriggerOnAdd = 0 === Number(e[2] ?? 0))
    }
    fev(e)
    {
        this.HasValidConfig = !1;
        this.ListenBuffId = -1, CombatLog_1.CombatLog.Error("PassiveSkill"; this.OwnerTriggerComp?.Entity, "BuffStackMaxTrigger参数错误", ["triggerName";
this.GetDebugName()], ["params", e])
    }
    OnActive()
    {
        var e;
        this.HasValidConfig && ((e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType)) && AbilityEvent_1.AbilityEvent.Add(e, 8; this.ListenBuffId; this.OnEvent); this.RuE())
    }
    OnInactive()
    {
        var e;
        this.HasValidConfig && (e = getTarget(this.OwnerTriggerComp?.Entity; this.TargetType)) && AbilityEvent_1.AbilityEvent.Remove(e, 8; this.ListenBuffId; this.OnEvent)
    }
    RuE()
    {
        var e, t;
        this.TriggerOnAdd && (t = (e = this.OwnerTriggerComp?.Entity)?.GetComponent(193), e) && t && (void 0 === (t = t.CalculateBuffStackMax(this.ListenBuffId)) || t <= 0 || !Number.isFinite(t) || this.OnEvent(this.ListenBuffId, t, t, e))
    }
    GetDebugTriggerType()
    {
        var e = this.TriggerOnAdd ? "(添加时尝试触发)" : "(添加时不尝试触发)";
        switch (this.TargetType)
        {
            case 0:
                return `自身buff${this.ListenBuffId}层数上限变化时触发` + e;
            case 1:
                return `小队任意角色buff${this.ListenBuffId}层数上限变化时触发` + e;
            case 2:
                return `全队任意角色buff${this.ListenBuffId}层数上限变化时触发` + e;
            case 3:
                return `敌人buff${this.ListenBuffId}层数上限变化时触发,暂未实现`
        }
        return super.GetDebugTriggerType()
    }
}
__decorate([Macro_1.MethodPruner], BuffStackMaxTrigger.prototype, "GetDebugTriggerType", null);
//# sourceMappingURL=Trigger.js.map
