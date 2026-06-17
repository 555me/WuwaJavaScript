"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryLeaveTipAction = void 0;
const UiManager_1 = require("../../../../Ui/UiManager");
InteractConfirmActionBase_1 = require("../InteractConfirmActionBase");
class HonamiStoryLeaveTipAction extends InteractConfirmActionBase_1.InteractConfirmActionBase
{

    OnExecute(e)
    {

        var a = {

            LeaveType: 2,
            ConfirmCallback: () =>
            {

                this.ExecuteFinish(!0)
            },
            CancelCallback: () =>
            {

                this.ExecuteFinish(!1)
            }
        };
        return UiManager_1.UiManager.OpenView("HonamiStoryLeaveTip", a), !0
    }
    OnCancel()
    {

        UiManager_1.UiManager.IsViewOpen("HonamiStoryLeaveTip") && UiManager_1.UiManager.CloseView("HonamiStoryLeaveTip");
        this.ExecuteFinish(!1)
    }
}
exports.HonamiStoryLeaveTipAction = HonamiStoryLeaveTipAction;
//# sourceMappingURL=HonamiStoryLeaveTipAction.js.map
