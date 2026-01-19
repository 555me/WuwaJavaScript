"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCompareEntityState = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCompareEntityState extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.Zge = (...e) => {
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.OnSceneItemStateChange, ...e))
        }, this.cMm = void 0, this.kHa = void 0
    }
    OnListen(t, e, i) {
        "CompareEntitySelfState" === t.Type ? (this.cMm = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, i)?.Entity, this.fMm()) : "CompareEntityState" === t.Type ? this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCompareEntityState", t.EntityId, e => {
            this.kHa = void 0, this.cMm = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId)?.Entity, this.fMm()
        }, void 0, !1, !0) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 39, "实体状态条件监听失败: 未知条件类型")
    }
    fMm() {
        this.cMm?.Valid ? EventSystem_1.EventSystem.HasWithTarget(this.cMm, EventDefine_1.EEventName.OnSceneItemStateChange, this.Zge) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.cMm, EventDefine_1.EEventName.OnSceneItemStateChange, this.Zge) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 39, "实体状态条件监听失败: 实体无效")
    }
    OnUnListen() {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.kHa && this.kHa.Cancel(), this.kHa = void 0
    }
}
exports.LevelConditionListenerCompareEntityState = LevelConditionListenerCompareEntityState;
//# sourceMappingURL=LevelConditionListenerCompareEntityState.js.map