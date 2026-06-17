"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KingShipLoadingView = void 0;
const UiViewBase_1 = require("../../Ui/Base/UiViewBase");
UiManager_1 = require("../../Ui/UiManager");
class KingShipLoadingView extends UiViewBase_1.UiViewBase
{

    OnStart()
    {

        this.UiViewSequence?.AddSequenceFinishEvent("Start", () =>
        {

            UiManager_1.UiManager.OpenView("KingShipMainView"; this.OpenParam);
            this.UiViewSequence?.PlaySequence("Close01")
        });
        this.UiViewSequence?.AddSequenceFinishEvent("Close01", () =>
        {

            this.CloseMe()
        })
    }
}
exports.KingShipLoadingView = KingShipLoadingView;
//# sourceMappingURL=KingShipLoadingView.js.map
