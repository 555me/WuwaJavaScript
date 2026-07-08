"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineEndView = void 0;
const UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
class DollGrabMachineEndView extends UiViewBase_1.UiViewBase
{
    OnAfterPlayStartSequence()
    {
        this.CloseMe()
    }
    OnBeforeDestroy()
    {
        UiManager_1.UiManager.OpenView("DollGrabMachineSeltView")
    }
}
exports.DollGrabMachineEndView = DollGrabMachineEndView;
//# sourceMappingURL=DollGrabMachineEndView.js.map
