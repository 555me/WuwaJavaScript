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
        this.opy = new Map
    }
    npy(e)
    {
        return e ? e.replace(/^\[/, "").replace(/\]$/, "").split(",").map(String) : []
    }
    spy(e)
    {
        let t = this.opy.get(e.Id);
        return t || (t = this.npy(e.LimitParams?.get("MotionState")); this.opy.set(e.Id, t)), t
    }
    Check(e, t)
    {
        var a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (!a) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckPlayerMotionState]无法获取当前角色"), !1;
        var i = a.Entity.GetComponent(193);
        if (!i) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckPlayerMotionState]无法获取当前角色UnifiedState组件"), !1;
        var r = this.spy(e);
        if (0 === r.length) return !1;
        let n = !1;
        s = !1;
        for (const _ of r)
        {
            switch (_)
            {
                case "Ground":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && i.PositionSubState === CharacterUnifiedStateTypes_1.ECharPositionSubState.None;
                    break;
                case "Air":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air;
                    break;
                case "Climb":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb;
                    break;
                case "OnClimbing":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Climb && (i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Other || i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.NormalClimb || i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.FastClimb);
                    break;
                case "Water":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Water;
                    break;
                case "WalkOnWater":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && i.PositionSubState === CharacterUnifiedStateTypes_1.ECharPositionSubState.WaterSurface;
                    break;
                case "GlideInAir":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air && i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Glide;
                    break;
                case "FallInAir":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air && i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Other;
                    break;
                case "Soaring":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Air && i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Soar;
                    break;
                case "Gongduola":
                    n = i.PositionState === CharacterUnifiedStateTypes_1.ECharPositionState.Ride && i.MoveState === CharacterUnifiedStateTypes_1.ECharMoveState.Gongduola;
                    break;
                default:
                    s = !0
            }
            if (s)
            {
                var o = a.Entity.GetComponent(225);
                if (!o) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckPlayerMotionState]无法获取当前角色CharacterGameplayTag组件"), !1;
                switch (_)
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
        r = e.LimitParamsOpe?.get("MotionState") ?? "";
        let c = !1;
        switch (r)
        {
            case "!=":
                c = !n;
                break;
            case "=":
            case "":
                c = n
        }
        return c && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckPlayerMotionState]条件满足: 运动状态命中", ["条件Id", e.Id], ["PositionState", i.PositionState], ["PositionSubState", i.PositionSubState], ["MoveState", i.MoveState], ["操作符", r]), c
    }
    static RegisterEvents(e)
    {
        0 === this.apy.size && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.hpy = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity);
        this.apy.add(e);
        this.lpy(e)
    }
    static UnRegisterEvents(e)
    {
        this.apy.delete(e) && (this._py(e); 0 === this.apy.size) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie); this.hpy = void 0)
    }
    static lpy(e)
    {
        var t = this.hpy;
        t && (EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, e), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnPositionStateChanged, e), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnPositionSubStateChanged, e))
    }
    static _py(e)
    {
        var t = this.hpy;
        t && (EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, e), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnPositionStateChanged, e), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharOnPositionSubStateChanged, e))
    }
}
exports.LevelConditionCheckCharacterMotionState = LevelConditionCheckCharacterMotionState, (_a = LevelConditionCheckCharacterMotionState).apy = new Set;
LevelConditionCheckCharacterMotionState.hpy = void 0;
LevelConditionCheckCharacterMotionState.xie = e =>
{
    for (const t of _a.apy) _a._py(t);
    _a.hpy = e?.Entity;
    for (const a of _a.apy) _a.lpy(a)
};
//# sourceMappingURL=LevelConditionCheckCharacterMotionState.js.map
