"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TimeOfDayLoadingView = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
class TimeOfDayLoadingView extends UiViewBase_1.UiViewBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnAfterShow()
    {
        UiManager_1.UiManager.CloseView("TimeOfDayLoadingView")
    }
}
exports.TimeOfDayLoadingView = TimeOfDayLoadingView;
//# sourceMappingURL=TimeOfDayLoadingView.js.map
