"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PressureTriggerController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    GameplayEntityActionExecutor_1 = require("./GameplayEntityActionExecutor"),
    GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class PressureTriggerController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase {
    get m00() {
        return this.Entity
    }
    OnCreate() {
        return this.RegisterAttachedGridMoveParticipant(), !0
    }
    OnDestroy() {
        this.UnregisterAttachedGridMoveParticipant()
    }
    async OnExecuteAction() {
        var e, t;
        await Promise.resolve(), this.m00.ConsumeDirtyFlag() && (e = this.GameMode.GameplayEntityLinkService
            .ConsumePressureTriggerGroupChange(this.m00.EntityPbDataId)) && ([e, t] = e, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "压力板触发", ["entityId", this.Entity.Id], ["isEnter",
                e
            ]), await GameplayEntityActionExecutor_1.GameplayEntityActionExecutor.ExecuteActionList(this
                .GameMode, t))
    }
}
exports.PressureTriggerController = PressureTriggerController;
//# sourceMappingURL=PressureTriggerController.js.map
