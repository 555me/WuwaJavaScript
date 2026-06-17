"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Trigger = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../../../Core/Common/Time"),
    EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem"),
    Macro_1 = require("../../../../../../../Core/Preprocessor/Macro"),
    GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../../../../../Module/Abilities/FormationAttributeController"),
    FormationDataController_1 = require("../../../../../../Module/Abilities/FormationDataController"),
    SceneTeamEvent_1 = require("../../../../../../Module/SceneTeam/SceneTeamEvent"),
    ActorUtils_1 = require("../../../../../../Utils/ActorUtils"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    ConditionFormula_1 = require("../../../../../../Utils/Trigger/ConditionFormula"),
    CampUtils_1 = require("../../../Blueprint/Utils/CampUtils"),
    AbilityEvent_1 = require("../AbilityEvent"),
    CharacterAttributeTypes_1 = require("../CharacterAttributeTypes"),
    FollowUtils_1 = require("../Follow/FollowUtils"),
    TriggerEventHelper_1 = require("./TriggerEventHelper"),
    TriggerType_1 = require("./TriggerType");

function getTarget(t, e) {
    switch (e) {
        case 0:
            return t;
        case 1:
            return SceneTeamEvent_1.SceneTeam.Local;
        case 2:
            return SceneTeamEvent_1.SceneTeam.All;
        case 3:
            return
    }
}
class Trigger {
    constructor(t, e, i, s, r, n) {
        if (this.Config = t, this.Handle = e, this.OwnerTriggerComp = i, this.Callback = r, this.Checker = n, this
            .Rgr = void 0, this.TriggerType = void 0, this.dce = !1, this.ExecuteType = TriggerType_1.EExecuteType
            .Default, this.KdC = !1, this.fYo = 0, this.DebugName = void 0, this.IterationLock = -1, !t)
        throw new Error("找不到对应的Trigger配置");
        if (this.TriggerType = TriggerType_1.ETriggerEvent[t.Type], void 0 === this.TriggerType) throw new Error(
            "找不到对应的Trigger触发器类型");
        this.ExecuteType = t.ExecuteType ?? TriggerType_1.EExecuteType.Default, this.KdC = !1;
        e = t.Formula;
        this.Rgr = new ConditionFormula_1.Formula(e)
            .SetBuiltinFunctions(s)
            .AddBuiltinFunction("Accumulate", (t, e, i = !0) => !!i && (this.fYo += t, this.fYo >= e) && !(this
                .fYo = 0))
            .SetDefaultParams(t.Params)
            .SetDefaultParam("Owner", i?.Entity)
    }
    OnInitParams(t) {}
    SetActive(t) {
        this.dce !== t && ((this.dce = t) ? this.OnActive() : this.OnInactive())
    }
    Destroy() {
        this.SetActive(!1), this.Rgr?.Dispose(), this.OwnerTriggerComp = void 0, this.Config = void 0, this
            .ExecuteType = TriggerType_1.EExecuteType.Default, this.KdC = !1, this.Callback = void 0
    }
    static GetClass(t) {
        switch (t) {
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
                return ClearShowTargetTrigger
        }
    }
    CanContinuousTrigger() {
        return this.ExecuteType !== TriggerType_1.EExecuteType.DisableContinuousTrigger
    }
    EvaluateAndExecute(t) {
        if (this.Rgr.Evaluate(t)) {
            if (this.CanContinuousTrigger() || !this.KdC) {
                this.KdC = !0;
                try {
                    this.TryLock() ? (this.Callback?.(this.Rgr.Params, t), this.Unlock()) : CombatLog_1.CombatLog
                        .Error("PassiveSkill", this.OwnerTriggerComp?.Entity, "被动技能不能在同一个调用栈中递归触发", ["触发器", ""], [
                            "Formula", ""
                        ])
                } catch (t) {
                    this.Unlock(), t instanceof Error ? CombatLog_1.CombatLog.ErrorWithStack("PassiveSkill", this
                        .OwnerTriggerComp?.Entity, "触发器回调函数执行错误", t, ["触发器", ""], ["Formula", ""], ["错误信息", t
                            .message
                        ]) : CombatLog_1.CombatLog.Error("PassiveSkill", this.OwnerTriggerComp?.Entity,
                        "触发器回调函数执行错误", ["触发器", ""], ["Formula", ""], ["错误信息", t])
                }
            }
        } else this.KdC = !1
    }
    TryLock() {
        return this.IterationLock !== Time_1.Time.Frame && (this.IterationLock = Time_1.Time.Frame, !0)
    }
    Unlock() {
        this.IterationLock = -1
    }
}
exports.Trigger = Trigger;
const INVALID_HIT_COUNT = 9999;
class BeHitTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnHitLocal = (t, e) => {
            this.OnEvent(e)
        }, this.OnHitRemote = t => {
            this.OnEvent(t)
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal, this
            .OnHitLocal) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal,
                this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
                .CharBeHitRemote, this.OnHitRemote) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1
                .EEventName.CharBeHitRemote, this.OnHitRemote))
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal, this
            .OnHitLocal) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
                .CharBeHitLocal, this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1
                .EEventName.CharBeHitRemote, this.OnHitRemote)) && EventSystem_1.EventSystem.RemoveWithTarget(t,
            EventDefine_1.EEventName.CharBeHitRemote, this.OnHitRemote)
    }
    OnEvent(t) {
        this.Checker && !this.Checker() || (t = {
            Attacker: t.Attacker,
            Victim: t.Target,
            SkillID: t.SkillId,
            SkillType: t.SkillGenre,
            BulletID: Number(t.BulletId),
            CounterType: t.CounterAttackType,
            SkillHitCount: t.SkillHitCount ?? INVALID_HIT_COUNT,
            BulletHitCount: t.BulletHitCount ?? INVALID_HIT_COUNT,
            BattleFlags: t.BattleFlags
        }, this.EvaluateAndExecute(t))
    }
}
class HitTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnHitLocal = (t, e) => {
            this.OnEvent(e)
        }, this.OnHitRemote = t => {
            this.OnEvent(t)
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharHitLocal, this
                .OnHitLocal) || TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(t, EventDefine_1
                .EEventName.CharHitLocal, this.OnHitLocal), TriggerEventHelper_1.TriggerEventHelper
            .HasWithTarget(t, EventDefine_1.EEventName.CharHitRemote, this.OnHitRemote) || TriggerEventHelper_1
            .TriggerEventHelper.AddWithTarget(t, EventDefine_1.EEventName.CharHitRemote, this.OnHitRemote))
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharHitLocal, this
                    .OnHitLocal) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(t, EventDefine_1
                    .EEventName.CharHitLocal, this.OnHitLocal), TriggerEventHelper_1.TriggerEventHelper
                .HasWithTarget(t, EventDefine_1.EEventName.CharHitRemote, this.OnHitRemote)) && TriggerEventHelper_1
            .TriggerEventHelper.RemoveWithTarget(t, EventDefine_1.EEventName.CharHitRemote, this.OnHitRemote)
    }
    OnEvent(e) {
        if (!this.Checker || this.Checker()) {
            let t = e.Attacker;
            e = {
                Attacker: t = FollowUtils_1.FollowUtils.IsFollowShooterByEntity(t) ? FollowUtils_1.FollowUtils
                    .ShouldForwardToFrontChar(t) : t,
                Victim: e.Target,
                SkillID: e.SkillId,
                SkillType: e.SkillGenre,
                BulletID: Number(e.BulletId),
                CounterType: e.CounterAttackType,
                SkillHitCount: e.SkillHitCount ?? INVALID_HIT_COUNT,
                SkillHitCountByVictim: e.SkillHitCountByVictim ?? INVALID_HIT_COUNT,
                BulletHitCount: e.BulletHitCount ?? INVALID_HIT_COUNT,
                BulletHitCountByVictim: e.BulletHitCountByVictim ?? INVALID_HIT_COUNT,
                BattleFlags: e.BattleFlags
            };
            this.EvaluateAndExecute(e)
        }
    }
}
class HitTriggerIncludingVision extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e) => {
            this.Checker && !this.Checker() || (e = {
                Attacker: e.Attacker,
                Victim: e.Target,
                SkillID: e.SkillId,
                SkillType: e.SkillGenre,
                BulletID: Number(e.BulletId),
                CounterType: e.CounterAttackType
            }, this.EvaluateAndExecute(e))
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharHitIncludingVision, this
            .OnEvent) && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
            .CharHitIncludingVision, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharHitIncludingVision, this
            .OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
            .CharHitIncludingVision, this.OnEvent)
    }
}
class AttributeChangedTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.AttributeId = CharacterAttributeTypes_1.EAttributeId
            .Proto_EAttributeType_None, this.OnEvent = (t, e, i, s) => {
                this.Checker && !this.Checker() || this.EvaluateAndExecute({
                    NewValue: i,
                    OldValue: s,
                    Target: e
                })
            }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0), this.AttributeId = Number(t[1] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        switch (t && AbilityEvent_1.AbilityEvent.Add(t, 6, this.AttributeId, this.OnEvent), this.TargetType) {
            case 0:
                this.BPm(this.OwnerTriggerComp?.Entity);
                break;
            case 1:
            case 2:
                var e = 1 === this.TargetType;
                for (const i of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(e)) this.BPm(i.Entity)
        }
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && AbilityEvent_1.AbilityEvent.Remove(t, 6, this.AttributeId, this.OnEvent)
    }
    BPm(t) {
        var e = t?.GetComponent(186);
        e && (e = e.GetCurrentValue(this.AttributeId), this.OnEvent(this.AttributeId, t, e, e))
    }
}
class TeamAttributeChangedTrigger extends Trigger {
    constructor() {
        super(...arguments), this.AttributeId = 1, this.OnEvent = (t, e, i) => {
            this.Checker && !this.Checker() || (e = {
                NewValue: e,
                OldValue: i,
                MaxValue: FormationAttributeController_1.FormationAttributeController.GetMax(t)
            }, this.EvaluateAndExecute(e))
        }
    }
    OnInitParams(t) {
        this.AttributeId = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = FormationAttributeController_1.FormationAttributeController.GetValue(this.AttributeId);
        this.OnEvent(this.AttributeId, t, t), FormationAttributeController_1.FormationAttributeController
            .AddValueListener(this.AttributeId, this.OnEvent)
    }
    OnInactive() {
        FormationAttributeController_1.FormationAttributeController.RemoveValueListener(this.AttributeId, this
            .OnEvent)
    }
}
class TagTrigger extends Trigger {
    constructor() {
        super(...arguments), this.CheckRemove = !1, this.TargetType = 0, this.InitBehavior = 0, this.TagIds = [],
            this.LogicRelation = 0, this.OnEvent = (t, e) => {
                this.CheckRemove === e || this.Checker && !this.Checker() || (e = this.OwnerTriggerComp?.Entity
                    .GetComponent(221)) && this.CheckTagCondition(e, !1) && this.EvaluateAndExecute({})
            }
    }
    OnInitParams(t) {
        var e = t[0].split("#")
            .map(t => t.trim());
        this.TagIds = [];
        for (const s of e) {
            var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(s);
            void 0 === i ? CombatLog_1.CombatLog.Error("PassiveSkill", this.OwnerTriggerComp?.Entity,
                "被动技能的tag找不到对应的tagId", ["tag", s]) : this.TagIds.push(i)
        }
        this.CheckRemove = !!Number(t[1] ?? 0), this.TargetType = Number(t[2] ?? 0), this.InitBehavior = Number(t[
            3] ?? 0), this.LogicRelation = Number(t[4] ?? 0)
    }
    CheckTagCondition(t, e) {
        return 0 !== this.TagIds.length && (1 === this.LogicRelation || 0 === this.LogicRelation) && (1 === this
            .LogicRelation ? !e || (this.CheckRemove ? !t.HasAllTag(this.TagIds) : t.HasAnyTag(this.TagIds)) :
            this.CheckRemove ? !t.HasAnyTag(this.TagIds) : t.HasAllTag(this.TagIds))
    }
    OnActive() {
        if (0 !== this.TagIds.length) {
            var e = this.OwnerTriggerComp?.Entity.GetComponent(221);
            if (e) {
                let t = !1;
                switch (this.InitBehavior) {
                    case 1:
                        t = 1 === this.LogicRelation ? e.HasAnyTag(this.TagIds) : e.HasAllTag(this.TagIds);
                        break;
                    case 2:
                        t = 1 === this.LogicRelation ? !e.HasAllTag(this.TagIds) : !e.HasAnyTag(this.TagIds)
                }
                if (t) {
                    if (this.Checker && !this.Checker()) return;
                    this.CheckTagCondition(e, !0) && this.EvaluateAndExecute({})
                }
                for (const i of this.TagIds) e.AddTagAddOrRemoveListener(i, this.OnEvent)
            }
        }
    }
    OnInactive() {
        if (0 !== this.TagIds.length) {
            var t = this.OwnerTriggerComp?.Entity.GetComponent(221);
            if (t)
                for (const e of this.TagIds) t.RemoveTagAddOrRemoveListener(e, this.OnEvent)
        }
    }
}
class TagStackTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TagId = 0, this.OldCount = 0, this.InitBehavior = 0, this.OnEvent = (t, e) => {
            var i;
            this.Checker && !this.Checker() || (i = {
                NewStack: t,
                OldStack: this.OldCount
            }, this.OldCount = t, this.EvaluateAndExecute(i))
        }
    }
    OnInitParams(t) {
        this.TagId = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t[0].trim()), void 0 === this.TagId &&
            CombatLog_1.CombatLog.Error("PassiveSkill", this.OwnerTriggerComp?.Entity, "被动技能的tag找不到对应的tagId", [
                "tag", t[0]
            ]), this.InitBehavior = Number(t[1] ?? 0)
    }
    OnActive() {
        if (void 0 !== this.TagId) {
            var t = this.OwnerTriggerComp?.Entity.GetComponent(221);
            if (t) {
                var e = t.GetTagCount(this.TagId);
                switch (this.InitBehavior) {
                    case 1:
                        0 < e && this.OnEvent(e, this.TagId);
                        break;
                    case 2:
                        e <= 0 && this.OnEvent(e, this.TagId)
                }
                this.OldCount = e, t.AddTagChangedListener(this.TagId, this.OnEvent)
            }
        }
    }
    OnInactive() {
        void 0 !== this.TagId && (this.OwnerTriggerComp?.Entity.GetComponent(221))
            ?.RemoveTagChangedListener(this.TagId, this.OnEvent)
    }
}
class LimitDodgeTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.D_C = 0, this.OnEvent = (t, e, i, s) => {
            this.U_C(t, e, i, s)
        }, this.OnHitLocal = (t, e) => {
            this.x_C(e.Attacker, e.Target, e.SkillId, BigInt(e.BulletId))
        }, this.OnHitRemote = t => {
            this.x_C(t.Attacker, t.Target, t.SkillId, BigInt(t.BulletId))
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0), this.D_C = Number(t[1] ?? 1)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        0 < (1 & this.D_C) && t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
            .CharLimitDodge, this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1
            .EEventName.CharLimitDodge, this.OnEvent), 0 < (2 & this.D_C) && t && (EventSystem_1.EventSystem
            .HasWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal, this.OnHitLocal) || EventSystem_1
            .EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal, this.OnHitLocal),
            EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharBeHitRemote, this
                .OnHitRemote) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                .CharBeHitRemote, this.OnHitRemote))
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        0 < (1 & this.D_C) && t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
            .CharLimitDodge, this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1
            .EEventName.CharLimitDodge, this.OnEvent), 0 < (2 & this.D_C) && t && (EventSystem_1.EventSystem
            .HasWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal, this.OnHitLocal) && EventSystem_1
            .EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal, this.OnHitLocal),
            EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharBeHitRemote, this
                .OnHitRemote)) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
            .CharBeHitRemote, this.OnHitRemote)
    }
    U_C(t, e, i, s) {
        this.Checker && !this.Checker() || (e = {
            Attacker: t,
            Victim: e,
            SkillID: i,
            SkillType: (EntitySystem_1.EntitySystem.Get(t.Id)
                    ?.GetComponent(45)
                    ?.GetSkillInfo(i))
                ?.SkillGenre,
            BulletID: s
        }, this.EvaluateAndExecute(e))
    }
    x_C(t, e, i, s) {
        e.GetComponent(221)
            ?.HasTag(-1221493771) && this.U_C(t, e, i, s)
    }
}
class SkillTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.SkillIds = [], this.AllSKill = !1, this.CheckEnd = !1, this
            .OnSelfEvent = (e, i) => {
                if ((!this.Checker || this.Checker()) && (this.AllSKill || this.SkillIds.includes(i))) {
                    let t = EntitySystem_1.EntitySystem.Get(e);
                    var e = (t = FollowUtils_1.FollowUtils.IsFollowShooterByEntity(t) ? FollowUtils_1.FollowUtils
                            .ShouldForwardToFrontChar(t) : t)
                        ?.GetComponent(45),
                        s = e?.GetSkillInfo(i);
                    if (e && s) {
                        var r = [];
                        for (let t = 0; t < s.SkillTag.Num(); t++) {
                            var n = s?.SkillTag.Get(t)
                                ?.TagName;
                            void 0 !== n && r.push(n)
                        }
                        e = e.GetSkill(i);
                        e && (i = {
                            SkillType: s?.SkillGenre,
                            SkillTags: r,
                            SkillID: i,
                            BattleFlags: e.BattleContext?.BattleFlags ?? [],
                            Attacker: t
                        }, this.EvaluateAndExecute(i))
                    }
                }
            }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0), t[1] ? (this.SkillIds = t[1].split("#")
                .map(t => Number(t)), this.AllSKill = this.SkillIds.includes(-1)) : this.AllSKill = !0, this
            .CheckEnd = !!Number(t[2] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (this.CheckEnd ? TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName
            .OnSkillEnd, this.OnSelfEvent) || TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(t,
            EventDefine_1.EEventName.OnSkillEnd, this.OnSelfEvent) : (TriggerEventHelper_1
            .TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharUseSkill, this.OnSelfEvent) ||
            TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(t, EventDefine_1.EEventName.CharUseSkill,
                this.OnSelfEvent), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
                .CharUseSkillRemote, this.OnSelfEvent) || EventSystem_1.EventSystem.AddWithTarget(t,
                EventDefine_1.EEventName.CharUseSkillRemote, this.OnSelfEvent)))
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (this.CheckEnd ? TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName
            .OnSkillEnd, this.OnSelfEvent) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(t,
            EventDefine_1.EEventName.OnSkillEnd, this.OnSelfEvent) : (TriggerEventHelper_1
            .TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharUseSkill, this.OnSelfEvent) &&
            TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(t, EventDefine_1.EEventName
                .CharUseSkill, this.OnSelfEvent), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1
                .EEventName.CharUseSkillRemote, this.OnSelfEvent) && EventSystem_1.EventSystem
            .RemoveWithTarget(t, EventDefine_1.EEventName.CharUseSkillRemote, this.OnSelfEvent)))
    }
}
class DamageTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.CalculateType = 0, this.OnEvent = (e, i, s, r) => {
            if (!this.Checker || this.Checker()) {
                var n = r.Damage,
                    h = r.DamageData;
                if (h.CalculateType === this.CalculateType) {
                    let t = e;
                    e = {
                        Attacker: t = FollowUtils_1.FollowUtils.IsFollowShooterByEntity(t) ? FollowUtils_1
                            .FollowUtils.ShouldForwardToFrontChar(t) : t,
                        Victim: i,
                        DamageID: h.Id,
                        SkillID: s?.SkillId ?? 0,
                        SkillType: s?.SkillGenre,
                        DamageType: h.Type,
                        DamageSubType: h.SubType,
                        ElementType: r.Element,
                        DamageValue: -n,
                        IsCritical: s.IsCritical,
                        SkillDamageCount: s?.SkillDamageCount ?? INVALID_HIT_COUNT,
                        SkillDamageCountByVictim: s?.SkillDamageCountByVictim ?? INVALID_HIT_COUNT,
                        BattleFlags: s.BattleFlags,
                        CounterType: s.CounterType ?? 0
                    };
                    this.EvaluateAndExecute(e)
                }
            }
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0), this.CalculateType = Number(t[1] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && !TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharDamage, this
            .OnEvent) && TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(t, EventDefine_1.EEventName
            .CharDamage, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharDamage, this
            .OnEvent) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(t, EventDefine_1.EEventName
            .CharDamage, this.OnEvent)
    }
}
class GlobalDamageTrigger extends Trigger {
    constructor() {
        super(...arguments), this.CalculateType = 0, this.DistSquared = 0, this.OnEvent = (t, e, i, s) => {
            var r, n, h, a;
            this.Checker && !this.Checker() || (r = s.Damage, (n = s.DamageData)
                .CalculateType === this.CalculateType && this.OwnerTriggerComp?.Entity.Valid && (a = this
                    .OwnerTriggerComp?.Entity.GetComponent(3)
                    ?.ActorLocationProxy, h = e.GetComponent(3)
                    ?.ActorLocationProxy, a) && h && (Vector_1.Vector.DistSquared(a, h) > this
                    .DistSquared || (a = {
                        Attacker: t,
                        Victim: e,
                        DamageID: n.Id,
                        SkillID: i?.SkillId ?? 0,
                        SkillType: i?.SkillGenre,
                        DamageType: n.Type,
                        DamageSubType: n.SubType,
                        ElementType: s.Element,
                        DamageValue: -r,
                        IsCritical: i.IsCritical,
                        SkillDamageCount: i?.SkillDamageCount ?? INVALID_HIT_COUNT,
                        BulletDamageCount: i?.BulletDamageCount ?? INVALID_HIT_COUNT,
                        BattleFlags: i.BattleFlags,
                        CounterType: i.CounterType ?? 0
                    }, this.EvaluateAndExecute(a))))
        }
    }
    OnInitParams(t) {
        this.CalculateType = Number(t[0] ?? 0);
        t = Number(t[1] ?? 0);
        this.DistSquared = t * t
    }
    OnActive() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GlobalCharDamage, this.OnEvent)
    }
    OnInactive() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GlobalCharDamage, this.OnEvent)
    }
}
class BeDamageTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.CalculateType = 0, this.OnEvent = (t, e, i, s) => {
            var r, n;
            this.Checker && !this.Checker() || (r = s.Damage, (n = s.DamageData)
                .CalculateType === this.CalculateType && (t = {
                    Attacker: t,
                    Victim: e,
                    DamageID: n.Id,
                    SkillID: i?.SkillId ?? 0,
                    SkillType: i?.SkillGenre,
                    DamageType: n.Type,
                    DamageSubType: n.SubType,
                    ElementType: s.Element,
                    DamageValue: -r,
                    IsCritical: i.IsCritical,
                    SkillDamageCount: i?.SkillDamageCount ?? INVALID_HIT_COUNT,
                    BulletDamageCount: i?.BulletDamageCount ?? INVALID_HIT_COUNT,
                    BattleFlags: i.BattleFlags,
                    CounterType: i.CounterType ?? 0
                }, this.EvaluateAndExecute(t)))
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0), this.CalculateType = Number(t[1] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && !TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharBeDamage, this
            .OnEvent) && TriggerEventHelper_1.TriggerEventHelper.AddWithTarget(t, EventDefine_1.EEventName
            .CharBeDamage, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && TriggerEventHelper_1.TriggerEventHelper.HasWithTarget(t, EventDefine_1.EEventName.CharBeDamage, this
            .OnEvent) && TriggerEventHelper_1.TriggerEventHelper.RemoveWithTarget(t, EventDefine_1.EEventName
            .CharBeDamage, this.OnEvent)
    }
}
class DeathTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.ListenDeathType = 0, this.OnEvent = (t, e, i, s) => {
            var r;
            this.Checker && !this.Checker() || (r = s.Damage, e = {
                Attacker: t,
                Victim: e,
                DamageID: (t = s.DamageData)
                    .Id,
                SkillID: i?.SkillId ?? 0,
                SkillType: i?.SkillGenre,
                DamageType: t.Type,
                DamageSubType: t.SubType,
                ElementType: s.Element,
                DamageValue: -r,
                IsCritical: i.IsCritical
            }, this.EvaluateAndExecute(e))
        }, this.OnDeathBefore = () => {
            this.Checker && !this.Checker() || this.EvaluateAndExecute({})
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0), this.ListenDeathType = Number(t[1] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (0 !== this.ListenDeathType || EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
                .CharBeKilled, this.OnEvent) ? 1 !== this.ListenDeathType || EventSystem_1.EventSystem
            .HasWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadBefore, this.OnDeathBefore) ||
            EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadBefore, this
                .OnDeathBefore) : EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                .CharBeKilled, this.OnEvent))
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && (0 === this.ListenDeathType && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
                .CharBeKilled, this.OnEvent) ? EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1
                .EEventName.CharBeKilled, this.OnEvent) : 1 === this.ListenDeathType && EventSystem_1
            .EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadBefore, this.OnDeathBefore) &&
            EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadBefore, this
                .OnDeathBefore))
    }
}
class KillTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e, i, s) => {
            var r;
            this.Checker && !this.Checker() || (r = s.Damage, e = {
                Attacker: t,
                Victim: e,
                DamageID: (t = s.DamageData)
                    .Id,
                SkillID: i?.SkillId ?? 0,
                SkillType: i?.SkillGenre,
                DamageType: t.Type,
                DamageSubType: t.SubType,
                ElementType: s.Element,
                DamageValue: -r,
                IsCritical: i.IsCritical
            }, this.EvaluateAndExecute(e))
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharKillTarget, this.OnEvent) &&
            EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharKillTarget, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharKillTarget, this.OnEvent) &&
            EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharKillTarget, this.OnEvent)
    }
}
class GameplayEventTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TagId = 0, this.OnEvent = (t, e) => {
            this.Checker && !this.Checker() || (e = {
                Target: e.Target ? ActorUtils_1.ActorUtils.GetEntityByActor(e.Target)
                    ?.Entity : void 0
            }, this.EvaluateAndExecute(e))
        }
    }
    OnInitParams(t) {
        this.TagId = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t[0].trim()), void 0 === this.TagId &&
            CombatLog_1.CombatLog.Error("PassiveSkill", this.OwnerTriggerComp?.Entity,
                "被动技能的GameplayEvent找不到对应的tagId", ["GameplayEvent", t[1]])
    }
    OnActive() {
        void 0 !== this.TagId && (this.OwnerTriggerComp?.Entity.GetComponent(19))
            ?.AddGameplayEventListener(this.TagId, this.OnEvent)
    }
    OnInactive() {
        void 0 !== this.TagId && (this.OwnerTriggerComp?.Entity.GetComponent(19))
            ?.RemoveGameplayEventListener(this.TagId, this.OnEvent)
    }
}
class QteGoBattleTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e) => {
            if (!this.Checker || this.Checker()) {
                switch (this.TargetType) {
                    case 0:
                        if (t !== this.OwnerTriggerComp?.Entity.Id) return;
                        break;
                    case 1:
                        var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(t, {
                            ParamType: 1
                        });
                        if (i && i.IsMyRole()) break;
                        return
                }
                var s = EntitySystem_1.EntitySystem.Get(t),
                    e = EntitySystem_1.EntitySystem.Get(e);
                this.EvaluateAndExecute({
                    GoBattleEntity: s,
                    GoDownEntity: e
                })
            }
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent) || EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent) || EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent)
    }
    OnInactive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent), EventSystem_1.EventSystem
            .Has(EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent)
    }
}
class QteGoDownTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e) => {
            if (!this.Checker || this.Checker()) {
                switch (this.TargetType) {
                    case 0:
                        if (e !== this.OwnerTriggerComp?.Entity.Id) return;
                        break;
                    case 1:
                        var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e, {
                            ParamType: 1
                        });
                        if (i && i.IsMyRole()) break;
                        return
                }
                var t = EntitySystem_1.EntitySystem.Get(t),
                    s = EntitySystem_1.EntitySystem.Get(e);
                this.EvaluateAndExecute({
                    GoBattleEntity: t,
                    GoDownEntity: s
                })
            }
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent) || EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent) || EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent)
    }
    OnInactive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CharExecuteQte, this.OnEvent), EventSystem_1.EventSystem
            .Has(EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CharExecuteMultiQte, this.OnEvent)
    }
}
class BuffInstigatorTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.ListenBuffIds = new Set, this.NotIncludeBornBuff = !1, this
            .OnEvent = (t, e, i, s) => {
                this.Checker && !this.Checker() || this.NotIncludeBornBuff && s || this.EvaluateAndExecute({
                    BuffId: t,
                    Victim: e,
                    Attacker: i
                })
            }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0);
        var e = t[1]?.split("#");
        if (e)
            for (const r of e) {
                var i = Number(r);
                Number.isInteger(i) && 0 < i && this.ListenBuffIds.add(i)
            }
        this.NotIncludeBornBuff = "1" === t[2];
        e = t[3]?.split("#");
        if (e)
            for (const n of e) {
                var s = Number(n);
                if (Number.isInteger(s) && 0 < s)
                    for (const h of ControllerHolder_1.ControllerHolder.BuffController.GetBuffIdsByGroup(s)) this
                        .ListenBuffIds.add(h)
            }
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        if (t)
            for (const e of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Add(t, 2, e, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        if (t)
            for (const e of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Remove(t, 2, e, this.OnEvent)
    }
}
class BuffStackInstigatorTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.ListenBuffIds = new Set, this.HasValidConfig = !0, this
            .OnEvent = (t, e, i, s, r) => {
                this.Checker && !this.Checker() || this.EvaluateAndExecute({
                    BuffId: t,
                    OldStack: e,
                    NewStack: i,
                    Victim: s,
                    Attacker: r
                })
            }
    }
    OnInitParams(t) {
        var e = Number(t[0] ?? 0);
        if (0 !== e && 1 !== e && 2 !== e) this.Sz0(t);
        else {
            this.TargetType = e;
            e = t[1]?.split("#");
            if (!e || e.length <= 0) this.Sz0(t);
            else {
                for (const s of e) {
                    var i = Number(s);
                    if (!Number.isInteger(i) || i <= 0) return void this.Sz0(t);
                    this.ListenBuffIds.add(i)
                }
                this.ListenBuffIds.size <= 0 && this.Sz0(t)
            }
        }
    }
    Sz0(t) {
        this.HasValidConfig = !1, this.ListenBuffIds.clear(), CombatLog_1.CombatLog.Error("PassiveSkill", this
            .OwnerTriggerComp?.Entity, "BuffStackInstigatorTrigger参数错误", ["triggerName", ""], ["params", t])
    }
    OnActive() {
        if (this.HasValidConfig) {
            var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
            if (t)
                for (const e of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Add(t, 1, e, this.OnEvent)
        }
    }
    OnInactive() {
        if (this.HasValidConfig) {
            var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
            if (t)
                for (const e of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Remove(t, 1, e, this.OnEvent)
        }
    }
}
class BuffVictimTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.ListenBuffIds = new Map, this.OnEvent = (e, i, s, r) => {
            if (!this.Checker || this.Checker()) {
                let t = !1;
                var n = this.ListenBuffIds.get(e);
                if (n) {
                    for (var [h, a] of n)
                        if (0 === h && s >= a && i < a || 1 === h && s <= a && i > a || 2 === h && s >= a ||
                            3 === h && s <= a) {
                            t = !0;
                            break
                        } t && this.EvaluateAndExecute({
                        BuffId: e,
                        OldStack: i,
                        NewStack: s,
                        Victim: r
                    })
                }
            }
        }
    }
    OnInitParams(e) {
        this.TargetType = Number(e[0] ?? 0);
        for (let t = 1; t < e.length; t++) {
            var i = e[t]?.split("#");
            if (i) {
                var s = Number(i[0]),
                    r = Number(i[1]),
                    n = Number(i[2]),
                    i = Number(i[3] ?? 0);
                if (!Number.isInteger(r) || !Number.isInteger(n) || !Number.isInteger(s)) return void CombatLog_1
                    .CombatLog.Error("PassiveSkill", this.OwnerTriggerComp?.Entity, "BuffVictimTrigger参数错误", [
                        "triggerName", ""
                    ], ["params", e]);
                if (0 === i) this.AXC(r, s, n);
                else
                    for (const h of ControllerHolder_1.ControllerHolder.BuffController.GetBuffIdsByGroup(r)) this
                        .AXC(h, s, n)
            }
        }
    }
    AXC(t, e, i) {
        let s = this.ListenBuffIds.get(t);
        s || this.ListenBuffIds.set(t, s = []), s.push([e, i])
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        if (t)
            for (const e of this.ListenBuffIds.keys()) AbilityEvent_1.AbilityEvent.Add(t, 0, e, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        if (t)
            for (const e of this.ListenBuffIds.keys()) AbilityEvent_1.AbilityEvent.Remove(t, 0, e, this.OnEvent)
    }
}
class VisionTrigger extends Trigger {
    constructor() {
        super(...arguments), this.kXo = 0, this.Au1 = [], this.Pu1 = !1, this.KCc = 0, this.XCc = -1, this.YCc =
            new Map, this.OnEvent = t => {
                var e;
                this.Checker && !this.Checker() || (this.Pu1 || this.Au1.includes(t)) && (e = this.YCc.get(t) ?? 0,
                    this.YCc.set(t, e + 1), this.XCc < 0 || e < this.XCc) && (this.KCc++, t = {
                    TriggerCount: this.KCc
                }, this.EvaluateAndExecute(t))
            }
    }
    OnInitParams(t) {
        this.kXo = Number(t[0] ?? 0), this.Au1 = t[1].split("#")
            .map(t => Number(t)), this.Pu1 = this.Au1.includes(-1), this.XCc = Number(t[2] ?? -1)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.kXo);
        t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.ActivateAbilityVision, this
            .OnEvent) && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
            .ActivateAbilityVision, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.kXo);
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.ActivateAbilityVision, this
            .OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
            .ActivateAbilityVision, this.OnEvent)
    }
}
class DamageIdTrigger extends Trigger {
    constructor() {
        super(...arguments), this.kXo = 0, this.qpi = 0, this.ListenDamageIds = [], this.OnEvent = (t, e, i, s) => {
            if (this.ListenDamageIds.includes(s.DamageData.Id) && (!this.Checker || this.Checker()) && this
                .OwnerTriggerComp?.Entity.Valid) {
                if (3 === this.kXo) {
                    var s = this.OwnerTriggerComp?.Entity.GetComponent(3)
                        ?.Actor.Camp,
                        r = e.GetComponent(3)
                        ?.Actor.Camp;
                    if (2 !== CampUtils_1.CampUtils.GetCampRelationship(s, r)) return
                }
                s = this.OwnerTriggerComp?.Entity.GetComponent(3)
                    ?.ActorLocationProxy, r = e.GetComponent(3)
                    ?.ActorLocationProxy;
                s && r && (Vector_1.Vector.DistSquared(s, r) > this.qpi || this.EvaluateAndExecute())
            }
        }
    }
    OnInitParams(t) {
        this.kXo = Number(t[0] ?? 0);
        var e = Number(t[1] ?? 0);
        this.qpi = e * e, this.ListenDamageIds = t[2]?.split("#")
            .map(t => Number(t))
    }
    OnActive() {
        var t;
        3 === this.kXo ? EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GlobalCharDamage, this.OnEvent) ||
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GlobalCharDamage, this.OnEvent) : (t = getTarget(
                this.OwnerTriggerComp?.Entity, this.kXo)) && !EventSystem_1.EventSystem.HasWithTarget(t,
                EventDefine_1.EEventName.CharBeDamage, this.OnEvent) && EventSystem_1.EventSystem.AddWithTarget(t,
                EventDefine_1.EEventName.CharBeDamage, this.OnEvent)
    }
    OnInactive() {
        var t;
        3 === this.kXo ? EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GlobalCharDamage, this.OnEvent) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GlobalCharDamage, this.OnEvent) : (t =
                getTarget(this.OwnerTriggerComp?.Entity, this.kXo)) && EventSystem_1.EventSystem.HasWithTarget(t,
                EventDefine_1.EEventName.CharBeDamage, this.OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(
                t, EventDefine_1.EEventName.CharBeDamage, this.OnEvent)
    }
}
class BuffAddFailureTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.ListenBuffIds = [], this.ContextIds = [], this
        .VicTimIds = [], this.TriggerOncePerContext = !1, this.OnEvent = (t, e, i, s, r) => {
                if (!this.Checker || this.Checker()) {
                    if (this.TriggerOncePerContext) {
                        const n = r ?? 0n;
                        r = this.ContextIds.findIndex(t => t === n);
                        if (-1 === r) this.ContextIds.push(n), this.VicTimIds.push(e.Id), this.ContextIds.length >
                            BuffAddFailureTrigger.ContextCapacity && (this.ContextIds.shift(), this.VicTimIds
                            .shift());
                        else if (this.VicTimIds[r] !== e.Id) return
                    }
                    r = {
                        BuffId: t,
                        Victim: e,
                        Attacker: i,
                        StackCount: s,
                        Listener: this.OwnerTriggerComp?.Entity
                    };
                    this.EvaluateAndExecute(r)
                }
            }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0), this.ListenBuffIds = t[1]?.split("#")
            .map(t => Number(t)), this.TriggerOncePerContext = 1 === Number(t[2] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        if (t)
            for (const e of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Add(t, 3, e, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        if (t)
            for (const e of this.ListenBuffIds) AbilityEvent_1.AbilityEvent.Remove(t, 3, e, this.OnEvent)
    }
}
BuffAddFailureTrigger.ContextCapacity = 15;
class ShieldTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e, i, s, r) => {
            this.Checker && !this.Checker() || this.EvaluateAndExecute({
                Victim: t,
                OldShieldValue: e,
                NewShieldValue: i,
                UpdateType: s,
                ShieldId: r
            })
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && AbilityEvent_1.AbilityEvent.Add(t, 5, AbilityEvent_1.DEFAULT_KEY, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && AbilityEvent_1.AbilityEvent.Remove(t, 5, AbilityEvent_1.DEFAULT_KEY, this.OnEvent)
    }
}
class ShowTargetTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e, i) => {
            this.Checker && !this.Checker() || (t = EntitySystem_1.EntitySystem.Get(t), this
        .EvaluateAndExecute({
                ShowTarget: t,
                TargetSocket: e,
                IsHardLock: i
            }))
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharSetShowTarget, this
            .OnEvent) && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharSetShowTarget, this
                .OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharSetShowTarget, this.OnEvent) &&
            EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharSetShowTarget, this.OnEvent)
    }
}
class ClearShowTargetTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e, i) => {
            this.Checker && !this.Checker() || (t = EntitySystem_1.EntitySystem.Get(t), this
        .EvaluateAndExecute({
                ShowTarget: t,
                TargetSocket: e,
                IsHardLock: i
            }))
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharEndShowTarget, this
            .OnEvent) && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharEndShowTarget, this
                .OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharEndShowTarget, this.OnEvent) &&
            EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharEndShowTarget, this.OnEvent)
    }
}
class RegionDetectTrigger extends Trigger {
    constructor() {
        super(...arguments), this.$1m = new Set, this.W1m = 0, this.Q1m = new Map, this.K1m = void 0, this
            .RefreshDetectRoles = () => {
                if (this.X1m) {
                    var t = UE.NewArray(UE.Actor);
                    for (const s of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems()) {
                        var e, i = s.EntityHandle;
                        i?.Valid && (e = ControllerHolder_1.ControllerHolder.CharacterController.GetActor(i)) && (
                            this.Q1m.set(e, i.Id), t.Add(e))
                    }
                    this.X1m.SetEventTargets(t, this.W1m)
                }
            }
    }
    get X1m() {
        var t;
        return this.K1m || (t = (this.OwnerTriggerComp?.Entity.GetComponent(2)
                ?.Actor)
            ?.GetComponentByClass(UE.KuroRegionDetectComponent.StaticClass()), this.K1m = t)
    }
    OnInitParams(t) {
        this.$1m = new Set(t[0].split("#"))
    }
    OnActive() {
        this.mSe();
        var t = this.X1m;
        if (t) {
            this.W1m = t.GetRegionDetectId(), this.RefreshDetectRoles();
            for (const i of this.$1m) {
                var e = t.GetRegionEvent(i, this.W1m);
                e && e.Callback.Add((t, e) => {
                    e && (e = this.Q1m.get(e)) && this.OnEvent(e, i, t)
                })
            }
        } else CombatLog_1.CombatLog.Error("PassiveSkill", this.OwnerTriggerComp?.Entity,
            "[被动]RegionDetectTrigger regionDetect为空")
    }
    OnInactive() {
        this.dSe();
        var t = this.X1m;
        t ? 0 < this.W1m && t.RemoveRegionDetect(this.W1m) : CombatLog_1.CombatLog.Error("PassiveSkill", this
            .OwnerTriggerComp?.Entity, "[被动]RegionDetectTrigger regionDetect为空")
    }
    mSe() {
        var t = this.OwnerTriggerComp?.Entity;
        t && (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnChangeRole, this
                .RefreshDetectRoles) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                .OnChangeRole, this.RefreshDetectRoles), EventSystem_1.EventSystem.HasWithTarget(t,
                EventDefine_1.EEventName.OnOtherChangeRole, this.RefreshDetectRoles) || EventSystem_1
            .EventSystem.AddWithTarget(t, EventDefine_1.EEventName.OnOtherChangeRole, this.RefreshDetectRoles),
            EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnUpdateSceneTeam, this
                .RefreshDetectRoles) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
                .OnUpdateSceneTeam, this.RefreshDetectRoles))
    }
    dSe() {
        var t = this.OwnerTriggerComp?.Entity;
        t && (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.OnChangeRole, this
                .RefreshDetectRoles) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
                .OnChangeRole, this.RefreshDetectRoles), EventSystem_1.EventSystem.HasWithTarget(t,
                EventDefine_1.EEventName.OnOtherChangeRole, this.RefreshDetectRoles) && EventSystem_1
            .EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.OnOtherChangeRole, this
                .RefreshDetectRoles), EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName
                .OnUpdateSceneTeam, this.RefreshDetectRoles)) && EventSystem_1.EventSystem.RemoveWithTarget(t,
            EventDefine_1.EEventName.OnUpdateSceneTeam, this.RefreshDetectRoles)
    }
    OnEvent(t, e, i) {
        this.Checker && !this.Checker() || (t = EntitySystem_1.EntitySystem.Get(t), this.EvaluateAndExecute({
            Target: t,
            IsInRegion: i,
            RegionName: e
        }))
    }
}
class BreakWeaknessTrigger extends Trigger {
    constructor() {
        super(...arguments), this.TargetType = 0, this.OnEvent = (t, e, i) => {
            this.Checker && !this.Checker() || this.EvaluateAndExecute({
                Attacker: t,
                Target: e,
                TargetSocket: i
            })
        }
    }
    OnInitParams(t) {
        this.TargetType = Number(t[0] ?? 0)
    }
    OnActive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && !EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.TriggerBreakWeakness, this
            .OnEvent) && EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName
            .TriggerBreakWeakness, this.OnEvent)
    }
    OnInactive() {
        var t = getTarget(this.OwnerTriggerComp?.Entity, this.TargetType);
        t && EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.TriggerBreakWeakness, this
            .OnEvent) && EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
                .TriggerBreakWeakness, this.OnEvent)
    }
}
class EnterBattleTrigger extends Trigger {
    constructor() {
        super(...arguments), this.iEp = !1, this.OnEvent = t => {
            this.Checker && !this.Checker() || t && this.EvaluateAndExecute({})
        }
    }
    OnInitParams(t) {
        this.iEp = 1 === Number(t[1] ?? 0)
    }
    OnActive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent) || EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent), !this.iEp &&
            FormationDataController_1.FormationDataController.GlobalIsInFight && this.OnEvent(!0)
    }
    OnInactive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent)
    }
}
class LeaveBattleTrigger extends Trigger {
    constructor() {
        super(...arguments), this.iEp = !1, this.OnEvent = t => {
            this.Checker && !this.Checker() || t || this.EvaluateAndExecute({})
        }
    }
    OnInitParams(t) {
        this.iEp = 1 === Number(t[1] ?? 0)
    }
    OnActive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent) || EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent), this.iEp ||
            FormationDataController_1.FormationDataController.GlobalIsInFight || this.OnEvent(!1)
    }
    OnInactive() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnBattleStateChanged, this.OnEvent)
    }
}
//# sourceMappingURL=Trigger.js.map
