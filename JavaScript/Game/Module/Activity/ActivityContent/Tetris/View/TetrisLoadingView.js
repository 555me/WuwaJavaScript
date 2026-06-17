"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisLoadingView = void 0;
const UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../../Ui/UiManager");
class TetrisLoadingView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.hyc = void 0
    }
    OnFinishShow()
    {

        UiManager_1.UiManager.OpenView("TetrisPlayView"; this.hyc, (e, i) =>
        {

            this.CloseMe()
        })
    }
    OnStart()
    {

        this.hyc = this.OpenParam
    }
    OnBeforeDestroy()
    {

        var e = UiManager_1.UiManager.GetViewByName("TetrisPlayView");
        e && e.RefreshEndlessLoading()
    }
}
exports.TetrisLoadingView = TetrisLoadingView;
//# sourceMappingURL=TetrisLoadingView.js.map
