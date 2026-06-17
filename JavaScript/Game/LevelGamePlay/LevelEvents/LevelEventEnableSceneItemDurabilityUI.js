"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnableSceneItemDurabilityUI = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnableSceneItemDurabilityUI extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.wDe = 0, this.Lrt = !1
    }
    ExecuteNew(e, t) {
        this.wDe = e.EntityId, this.Lrt = e.IsVisible, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent",
                79, "[可破坏物耐久度UI]ExecuteNew", ["PbDataId", this.wDe], ["IsVisible", this.Lrt]), this.Lrt ? this
            .CreateWaitEntityTask(this.wDe) : ((e = ModelManager_1.ModelManager.CreatureModel
                    .GetEntityByPbDataId(this.wDe))
                ?.Valid ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 79, "[可破坏物耐久度UI]隐藏", [
                    "PbDataId", this.wDe
                ], ["EntityId", e.Id]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnEnableSceneItemDurabilityUI, e.Id, !1)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "LevelEvent", 79, "[可破坏物耐久度UI]隐藏时实体不存在", ["PbDataId", this.wDe]), this.FinishExecute(!0))
    }
    ExecuteWhenEntitiesReady() {
        var e, t, i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.wDe);
        i?.Valid ? (e = (t = i.Entity)
            .GetComponent(0), t = t.GetComponent(162), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "LevelEvent", 79, "[可破坏物耐久度UI]显示", ["PbDataId", this.wDe], ["EntityId", i.Id], [
                    "Durability", e.GetDurabilityValue()
                ], ["MaxDurability", t?.GetMaxDurablePoint() ?? 100]), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnEnableSceneItemDurabilityUI, i.Id, !0, e.GetDurabilityValue(), t
                ?.GetMaxDurablePoint() ?? 100, e.GetEntityTidName() ?? ""), this.FinishExecute(!0)) : (Log_1
            .Log.CheckWarn() && Log_1.Log.Warn("LevelEvent", 79, "[可破坏物耐久度UI]显示时实体不存在", ["PbDataId", this
                .wDe
            ]), this.FinishExecute(!1))
    }
    OnReset() {
        this.wDe = 0, this.Lrt = !1
    }
}
exports.LevelEventEnableSceneItemDurabilityUI = LevelEventEnableSceneItemDurabilityUI;
//# sourceMappingURL=LevelEventEnableSceneItemDurabilityUI.js.map
