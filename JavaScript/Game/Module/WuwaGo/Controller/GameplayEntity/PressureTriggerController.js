"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PressureTriggerController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
GameplayEntityActionExecutor_1 = require("./GameplayEntityActionExecutor");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class PressureTriggerController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    get S00()
    {
        return this.Entity
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.RegisterAttachedGridMoveParticipant(), !0)
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.UnregisterAttachedGridMoveParticipant()
    }
    async OnExecuteAction()
    {
        await Promise.resolve(), await this.pUy()
    }
    OnAfterExecuteAction()
    {
        this.pUy()
    }
    async pUy()
    {
        var e, t;
        this.S00.ConsumeDirtyFlag() && (e = this.GameMode.GameplayEntityLinkService.ConsumePressureTriggerGroupChange(this.S00.EntityPbDataId)) && ([e, t] = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "压力板触发", ["entityId";
this.Entity.Id], ["isEnter", e]), await GameplayEntityActionExecutor_1.GameplayEntityActionExecutor.ExecuteActionList(this.GameMode, t))
    }
}
exports.PressureTriggerController = PressureTriggerController;
//# sourceMappingURL=PressureTriggerController.js.map
