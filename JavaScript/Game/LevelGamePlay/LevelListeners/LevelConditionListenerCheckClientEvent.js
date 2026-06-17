"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCheckClientEvent = void 0;
const GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckClientEvent extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.Zge = (...e) => {
            var t = this.ListeningInfo.EventName;
            e?.[0] === GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagByName(t) && this.Callback?.(
                LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName
                    .CheckClientEvent, ...e))
        }, this.LAe = void 0
    }
    OnListen(t, e, n) {
        if (this.LAe = t, void 0 === this.LAe.ListenerTarget) {
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent, this.Zge) || EventSystem_1
                .EventSystem.Add(EventDefine_1.EEventName.CheckClientEvent, this.Zge);
            t = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, n)
                ?.Entity;
            !t?.Valid || EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CheckClientEvent,
                this.Zge) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t, EventDefine_1
                .EEventName.CheckClientEvent, this.Zge)
        } else {
            t = this.LAe.ListenerTarget.Type;
            let e = 0;
            if ("Self" === t) {
                if (!n || !n.EntityId) return;
                e = n.EntityId
            }
            t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
            t?.Valid && t.Entity && (EventSystem_1.EventSystem.HasWithTarget(t.Entity, EventDefine_1.EEventName
                .CheckClientEvent, this.Zge) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this,
                t.Entity, EventDefine_1.EEventName.CheckClientEvent, this.Zge))
        }
    }
    OnUnListen() {
        this.Zge && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CheckClientEvent, this.Zge) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CheckClientEvent, this.Zge), EventSystem_1
            .EventSystem.RemoveAllTargetUseKey(this)
    }
}
exports.LevelConditionListenerCheckClientEvent = LevelConditionListenerCheckClientEvent;
//# sourceMappingURL=LevelConditionListenerCheckClientEvent.js.map
