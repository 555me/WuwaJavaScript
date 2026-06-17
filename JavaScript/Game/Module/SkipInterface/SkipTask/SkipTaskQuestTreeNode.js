"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkipTaskQuestTreeNode = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
SkipTask_1 = require("./SkipTask");
DEFAULT_PARAM = "0";
class SkipTaskQuestTreeNode extends SkipTask_1.SkipTask
{

    OnRun(e, r)
    {

        e = "string" == typeof e ? Number(e) : e;
        e = ModelManager_1.ModelManager.QuestTreeModel.GetNodeDataFromNodeId(e);
        let i = !1;
        a = 0;
        if (e)
        {

            var o = e.Config.QuestArray;
            for (let e = o.length - 1; 0 <= e; e--)
            {

                var s = o[e];
                l = ModelManager_1.ModelManager.QuestNewModel.GetQuest(s);
                if (l && l.CanShowInUiPanel())
                {

                    i = !0;
                    a = s;
                    break
                }
            }
        }
        UiManager_1.UiManager.OpenView("QuestView", a), i || r === DEFAULT_PARAM || ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(r);
        this.Finish()
    }
}
exports.SkipTaskQuestTreeNode = SkipTaskQuestTreeNode;
//# sourceMappingURL=SkipTaskQuestTreeNode.js.map
