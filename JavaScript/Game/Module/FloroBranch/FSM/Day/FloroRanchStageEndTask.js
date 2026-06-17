"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchStageEndTask = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
FloroRanchDailyTaskBase_1 = require("./FloroRanchDailyTaskBase");
class FloroRanchStageEndTask extends FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase
{

    constructor(a)
    {

        super();
        this.Xmu = void 0;
        this.Xmu = a
    }
    OnExecute()
    {

        UiManager_1.UiManager.OpenView("FloroRanchPhaseSettleView",
        {

            StageEndData: this.Xmu,
            CloseCallback: a =>
            {

                this.Complete(() =>
                {

                    a && (this.Xmu.ulu || this.Xmu.AVu ? ModelManager_1.ModelManager.FloroRanchGamePlayModel.ChangeState(4) : ModelManager_1.ModelManager.FloroRanchGamePlayModel.ChangeState(3))
                })
            }
        })
    }
}
exports.FloroRanchStageEndTask = FloroRanchStageEndTask;
//# sourceMappingURL=FloroRanchStageEndTask.js.map
