"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkipTaskFloroRanchRelatedView = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
SkipTask_1 = require("./SkipTask");
class SkipTaskFloroRanchRelatedView extends SkipTask_1.SkipTask
{

    constructor()
    {

        super(...arguments);
        this.YHt = e =>
        {

            this.lY_(e) || UiManager_1.UiManager.OpenView(e)
        }
    }
    OnRun(e, i, a)
    {

        var r = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        if (r && r.IsUnLock())
        {

            switch (Number(e))
            {

                case 1:
                    this.YHt("FloroRanchMainView");
                    break;
                case 2:
                    this.YHt("FloroRanchMainView");
                    this.YHt("FloroRanchTechnologyView");
                    break;
                case 3:
                    this.YHt("FloroRanchMainView");
                    this.YHt("FloroRanchDungeonSelectView");
                    break;
                case 4:
                    this.YHt("FloroRanchMainView");
                    this.YHt("FloroRanchHandBookView")
            }
            this.Finish()
        }
        else ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("Farm_ActivityLock")
    }
    lY_(e)
    {

        return !!UiManager_1.UiManager.IsViewOpen(e) || void 0 !== UiManager_1.UiManager.GetViewByName(e) && (UiManager_1.UiManager.NormalResetToView(e), !0)
    }
}
exports.SkipTaskFloroRanchRelatedView = SkipTaskFloroRanchRelatedView;
//# sourceMappingURL=SkipTaskFloroRanchRelatedView.js.map
