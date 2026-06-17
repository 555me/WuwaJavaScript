"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.Theme26StageTaskView = void 0;
const ActivityLongShanController_1 = require("../ActivityLongShanController");
SevenHillsStageTaskView_1 = require("../SevenHills/View/SevenHillsStageTaskView");
class Theme26StageTaskView extends SevenHillsStageTaskView_1.SevenHillsStageTaskView
{

    constructor()
    {

        super(...arguments);
        this.IsRefreshNow = !1
    }
    RefreshTitleIcon()
    {}
    GetExtraResourceId(e)
    {

        return ActivityLongShanController_1.ActivityLongShanController.GetActivityUiConfig(e[0].Id).RewardViewId
    }
}
exports.Theme26StageTaskView = Theme26StageTaskView;
//# sourceMappingURL=Theme26StageTaskView.js.map
