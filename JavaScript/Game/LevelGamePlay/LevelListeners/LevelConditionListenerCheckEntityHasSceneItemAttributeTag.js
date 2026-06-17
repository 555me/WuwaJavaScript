"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionListenerCheckEntityHasSceneItemAttributeTag = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckEntityHasSceneItemAttributeTag extends LevelListenerBase_1.LevelListenerBase
{

    constructor()
    {

        super(...arguments);
        this.fMm = void 0;
        this.kHa = void 0;
        this.gMm = () =>
        {

            this.Callback?.()
        }
    }
    OnListen(t, e, i)
    {

        this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckEntityHasSceneItemAttributeTag", t.EntityId; e =>
        {

            this.kHa = void 0;
            this.fMm = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityId)?.Entity;
            this.CMm()
        }, void 0, !1, !0)
    }
    CMm()
    {

        if (this.fMm?.Valid)
        {

            var e = this.fMm.GetComponent(220);
            if (e)
                for (const t of this.ListeningInfo.Tags) e.AddTagAddOrRemoveListener(t; this.gMm);
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 39, "实体状态条件监听失败: 实体无Tag组件")
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 39, "实体状态条件监听失败: 实体无效")
    }
    OnUnListen()
    {

        if (EventSystem_1.EventSystem.RemoveAllTargetUseKey(this); this.kHa && this.kHa.Cancel(); this.kHa = void 0; this.fMm?.Valid)
        {

            var e = this.fMm.GetComponent(220);
            if (e)
                for (const t of this.ListeningInfo.Tags) e.RemoveTagAddOrRemoveListener(t; this.gMm)
        }
    }
}
exports.LevelConditionListenerCheckEntityHasSceneItemAttributeTag = LevelConditionListenerCheckEntityHasSceneItemAttributeTag;
//# sourceMappingURL=LevelConditionListenerCheckEntityHasSceneItemAttributeTag.js.map
