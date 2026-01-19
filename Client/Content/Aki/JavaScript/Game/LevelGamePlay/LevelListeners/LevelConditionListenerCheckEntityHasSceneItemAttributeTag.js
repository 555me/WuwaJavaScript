"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCheckEntityHasSceneItemAttributeTag = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckEntityHasSceneItemAttributeTag extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.cMm = void 0, this.kHa = void 0, this.dMm = () => {
            this.Callback?.()
        }
    }
    OnListen(t, e, i) {
        this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckEntityHasSceneItemAttributeTag", t.EntityId, e => {
            this.kHa = void 0, this.cMm = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId)?.Entity, this.mMm()
        }, void 0, !1, !0)
    }
    mMm() {
        if (this.cMm?.Valid) {
            var e = this.cMm.GetComponent(215);
            if (e)
                for (const t of this.ListeningInfo.Tags) e.AddTagAddOrRemoveListener(t, this.dMm);
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 39, "实体状态条件监听失败: 实体无Tag组件")
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 39, "实体状态条件监听失败: 实体无效")
    }
    OnUnListen() {
        if (EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.kHa && this.kHa.Cancel(), this.kHa = void 0, this.cMm?.Valid) {
            var e = this.cMm.GetComponent(215);
            if (e)
                for (const t of this.ListeningInfo.Tags) e.RemoveTagAddOrRemoveListener(t, this.dMm)
        }
    }
}
exports.LevelConditionListenerCheckEntityHasSceneItemAttributeTag = LevelConditionListenerCheckEntityHasSceneItemAttributeTag;
//# sourceMappingURL=LevelConditionListenerCheckEntityHasSceneItemAttributeTag.js.map