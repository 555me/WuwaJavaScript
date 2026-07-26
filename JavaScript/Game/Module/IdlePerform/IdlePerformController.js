"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.IdlePerformController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
class IdlePerformController extends ControllerBase_1.ControllerBase
{
    constructor()
    {
        super()
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), super.OnInit()
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie);
        this.yzv(this.Szv), !(this.Szv = void 0)
    }
    static OnTick(e)
    {
        var t = this.Szv;
        t?.Valid && (t = t.Entity.GetComponent(3))?.Valid && (t.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber ? ModelManager_1.ModelManager.IdlePerformModel.ResetIdleTime() : ModelManager_1.ModelManager.IdlePerformModel.OnTick(e))
    }
    static ClearIdle()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Controller", 105, "[IdlePerform] 外部主动清空闲置时长"), ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime()
    }
    static yzv(e)
    {
        e?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(e.Entity, EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.RemoveWithTarget(e.Entity, EventDefine_1.EEventName.CharBeHitLocal; this.gne), EventSystem_1.EventSystem.RemoveWithTarget(e.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.P3r))
    }
}
exports.IdlePerformController = IdlePerformController, (_a = IdlePerformController).Szv = void 0;
IdlePerformController.Mzv = new Set([CharacterUnifiedStateTypes_1.ECharMoveState.Stand, CharacterUnifiedStateTypes_1.ECharMoveState.Walk, CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop, CharacterUnifiedStateTypes_1.ECharMoveState.RunStop, CharacterUnifiedStateTypes_1.ECharMoveState.SprintStop]);
IdlePerformController.xie = (e, t) =>
{
    _a.yzv(t);
    _a.Szv = void 0, ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime(), e?.Valid && (t = e.Entity.GetComponent(3))?.Valid && t.IsAutonomousProxy && (_a.Szv = e, EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.CharUseSkill, _a.ero), EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.CharBeHitLocal, _a.gne), EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, _a.P3r), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Controller", 105, "[IdlePerform] 绑定本地受控玩家闲置事件", ["EntityId", e.Id])
};
IdlePerformController.ero = () =>
{
    ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime()
};
IdlePerformController.gne = () =>
{
    ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime()
};
IdlePerformController.P3r = (e, t) =>
{
    _a.Mzv.has(t) || ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime()
};
//# sourceMappingURL=IdlePerformController.js.map
