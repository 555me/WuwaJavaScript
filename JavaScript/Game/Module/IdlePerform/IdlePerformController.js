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
        this.pEy(this.vEy), !(this.vEy = void 0)
    }
    static OnTick(e)
    {
        var t = this.vEy;
        t?.Valid && (t = t.Entity.GetComponent(3))?.Valid && (ModelManager_1.ModelManager.IdlePerformModel.OnTick(e), t.InputDirectProxy.SizeSquared2D() > MathUtils_1.MathUtils.SmallNumber) && ModelManager_1.ModelManager.IdlePerformModel.ResetIdleTime()
    }
    static ClearIdle()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Controller", 106, "[IdlePerform] 外部主动清空闲置时长"), ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime()
    }
    static pEy(e)
    {
        e && (EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.zpe); e = e.Entity) && (EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharBeHitLocal; this.gne), EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.P3r))
    }
    static I_S(e)
    {
        var t = e.Entity;
        EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.zpe), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharBeHitLocal; this.gne), EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged; this.P3r)
    }
}
exports.IdlePerformController = IdlePerformController, (_a = IdlePerformController).vEy = void 0;
IdlePerformController.yEy = new Set([CharacterUnifiedStateTypes_1.ECharMoveState.Stand, CharacterUnifiedStateTypes_1.ECharMoveState.Walk, CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop, CharacterUnifiedStateTypes_1.ECharMoveState.RunStop, CharacterUnifiedStateTypes_1.ECharMoveState.SprintStop]);
IdlePerformController.xie = (e, t) =>
{
    var r;
    _a.pEy(_a.vEy);
    _a.vEy = void 0, ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime(), e?.Valid && (r = e.Entity.GetComponent(3))?.Valid && r.IsAutonomousProxy && (_a.vEy = e, _a.I_S(e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Controller", 106, "[IdlePerform] 绑定本地受控玩家闲置事件", ["EntityId", e.Id])
};
IdlePerformController.zpe = (e, t) =>
{
    var r = _a.vEy;
    r && r.Id === t.Id && (_a.pEy(t); _a.vEy = void 0, ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Controller", 106, "[IdlePerform] 本地受控玩家实体移除，解绑闲置事件", ["EntityId", t.Id], ["RemoveType", e])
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
    _a.yEy.has(t) || ModelManager_1.ModelManager.IdlePerformModel?.ResetIdleTime()
};
//# sourceMappingURL=IdlePerformController.js.map
