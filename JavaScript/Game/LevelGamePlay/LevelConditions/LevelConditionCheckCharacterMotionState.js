"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckCharacterMotionState = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckCharacterMotionState extends LevelGeneralBase_1.LevelConditionBase
{
    constructor()
    {
        super(...arguments);
        this.jYv = new Map
    }
    $Yv(e)
    {
        return e ? e.replace(/^\[/, "").replace(/\]$/, "").split(",").map(String) : []
    }
    WYv(e)
    {
        let t = this.jYv.get(e.Id);
        return t || (t = this.$Yv(e.LimitParams?.get("MotionState")); this.jYv.set(e.Id, t)), t
    }
    Check(e, t)
    {
        var a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (!a) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckPlayerMotionState]无法获取当前角色"), !1;
        var r = a.Entity.GetComponent(190);
        if (!r) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckPlayerMotionState]无法获取当前角色UnifiedState组件"), !1;
        var i = this.WYv(e);
        if (0 === i.length) return !1;
        let n = !1;
        s = !1;
        for (const c of i)
        {
            switch (c)
            {
                case "Ground":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && r.PositionSubState === CharacterUnifiedStateTypes_1.ECharPositionSubState.None;
                    break;
                case "Air":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air;
                    break;
                case "Climb":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb;
                    break;
                case "OnClimbing":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb && (r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Other || r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.NormalClimb || r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.FastClimb);
                    break;
                case "Water":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Water;
                    break;
                case "WalkOnWater":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && r.PositionSubState === CharacterUnifiedStateTypes_1.ECharPositionSubState.WaterSurface;
                    break;
                case "GlideInAir":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air && r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Glide;
                    break;
                case "FallInAir":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air && r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Other;
                    break;
                case "Soaring":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air && r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Soar;
                    break;
                case "Gongduola":
                    n = r.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ride && r.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Gongduola;
                    break;
                default:
                    s = !0
            }
            if (s)
            {
                var o = a.Entity.GetComponent(222);
                if (!o) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckPlayerMotionState]无法获取当前角色CharacterGameplayTag组件"), !1;
                switch (c)
                {
                    case "SwitchSkill":
                        n = o.HasTag(1674960297);
                        break;
                    case "UltimateDodge":
                        n = o.HasTag(-1221493771);
                        break;
                    case "UltimateSkill":
                        n = o.HasTag(1733479717)
                }
            }
            if (n) break
        }
        switch (e.LimitParamsOpe?.get("MotionState") ?? "")
        {
            case "!=":
                return !n;
            case "=":
            case "":
                return n;
            default:
                return !1
        }
    }
    static RegisterEvents(e)
    {
        0 === this.KYv.size && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.QYv = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity);
        this.KYv.add(e);
        this.XYv(e)
    }
    static UnRegisterEvents(e)
    {
        this.KYv.delete(e) && (this.YYv(e); 0 === this.KYv.size) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie); this.QYv = void 0)
    }
    static XYv(e)
    {
        var t = this.QYv;
        t && (EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, e), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnPositionStateChanged, e), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnPositionSubStateChanged, e))
    }
    static YYv(e)
    {
        var t = this.QYv;
        t && (EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, e), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnPositionStateChanged, e), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnPositionSubStateChanged, e))
    }
}
exports.LevelConditionCheckCharacterMotionState = LevelConditionCheckCharacterMotionState, (_a = LevelConditionCheckCharacterMotionState).KYv = new Set;
LevelConditionCheckCharacterMotionState.QYv = void 0;
LevelConditionCheckCharacterMotionState.xie = e =>
{
    for (const t of _a.KYv) _a.YYv(t);
    _a.QYv = e?.Entity;
    for (const a of _a.KYv) _a.XYv(a)
};
//# sourceMappingURL=LevelConditionCheckCharacterMotionState.js.map
