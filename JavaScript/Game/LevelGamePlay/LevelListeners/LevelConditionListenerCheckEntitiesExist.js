"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCheckEntitiesExist = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckEntitiesExist extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.eMm = (...e) => {
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName
                .AddEntity, ...e))
        }, this.tMm = (...e) => {
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName
                .RemoveEntity, ...e))
        }
    }
    OnListen(e, t, n) {
        let i = void 0;
        "CompareEntitySelfState" === e.Type ? i = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(
                void 0, n)
            ?.Entity : "CompareEntityState" === e.Type && (i = ModelManager_1.ModelManager.CreatureModel
                .GetEntityByPbDataId(e.EntityId)
                ?.Entity), i?.Valid && (EventSystem_1.EventSystem.HasWithTarget(i, EventDefine_1.EEventName
                    .AddEntity, this.eMm) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, i,
                    EventDefine_1.EEventName.AddEntity, this.eMm), EventSystem_1.EventSystem.HasWithTarget(i,
                    EventDefine_1.EEventName.RemoveEntity, this.tMm) || EventSystem_1.EventSystem
                .AddWithTargetUseHoldKey(this, i, EventDefine_1.EEventName.RemoveEntity, this.tMm))
    }
    OnUnListen() {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this)
    }
}
exports.LevelConditionListenerCheckEntitiesExist = LevelConditionListenerCheckEntitiesExist;
//# sourceMappingURL=LevelConditionListenerCheckEntitiesExist.js.map
