"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCheckEntitySelfDirection = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckEntitySelfDirection extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.Zge = (...e) => {
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName
                .OnEntitySelfDirectionUpdate, ...e))
        }
    }
    OnListen(e, t, n) {
        var n = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, n),
            i = n?.Entity;
        n?.Valid && i?.Valid && (EventSystem_1.EventSystem.HasWithTarget(i, EventDefine_1.EEventName
                .OnEntitySelfDirectionUpdate, this.Zge) || EventSystem_1.EventSystem
            .AddWithTargetUseHoldKey(this, i, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate, this
                .Zge))
    }
    OnUnListen() {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this)
    }
}
exports.LevelConditionListenerCheckEntitySelfDirection = LevelConditionListenerCheckEntitySelfDirection;
//# sourceMappingURL=LevelConditionListenerCheckEntitySelfDirection.js.map
