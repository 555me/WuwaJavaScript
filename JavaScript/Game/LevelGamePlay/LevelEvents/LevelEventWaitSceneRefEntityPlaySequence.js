"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventWaitSceneRefEntityPlaySequence = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventWaitSceneRefEntityPlaySequence extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.wDe = 0, this.$Pe = "", this.fEm = !1
    }
    ExecuteNew(e, t, n) {
        e ? (this.wDe = e.EntityId, this.$Pe = e.Mark, this.fEm = !1, this.CreateWaitEntityTask(e.EntityId),
                this.KJc(e.EntityId, e.Mark) && this.FinishExecute(!0)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("LevelEvent", 18, "执行行为LevelEventWaitSceneRefEntityPlaySequence失败，参数错误")
    }
    ExecuteWhenEntitiesReady() {
        this.fEm = !0
    }
    OnTick(e) {
        this.KJc(this.wDe, this.$Pe) && this.FinishExecute(!0)
    }
    KJc(e, t) {
        var n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        return !n?.Entity?.Valid || !this.fEm || ((n = n.Entity.GetComponent(177)) ? n.IsPlayToMarkFinished(t) :
            (Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 18,
                "LevelEventWaitSceneRefEntityPlaySequence:找不到实体身上的SceneItemReferenceComponent组件", [
                    "pbDataId", e
                ]), !0))
    }
}
exports.LevelEventWaitSceneRefEntityPlaySequence = LevelEventWaitSceneRefEntityPlaySequence;
//# sourceMappingURL=LevelEventWaitSceneRefEntityPlaySequence.js.map
