"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemSheriffMainStoryError = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ActivityControllerHolder_1 = require("../../../Module/Activity/ActivityControllerHolder");
UiManager_1 = require("../../../Ui/UiManager");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemSheriffMainStoryError extends OpenSystemBase_1.OpenSystemBase
{
    constructor()
    {
        super(...arguments);
        this.x70 = void 0;
        this.B70 = e =>
        {
            "SheriffMapPanel" === e && this.x70?.SetResult()
        }
    }
    async ExecuteOpenView(e, r)
    {
        return this.x70 = new CustomPromise_1.CustomPromise, ActivityControllerHolder_1.ActivityControllerHolder.SheriffController?.OpenSheriffMap(
        {
            IsError: !0
        }), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.OnWorldMapExtraUiOpen; this.B70), await this.x70.Promise, (this.x70 = void 0) !== await UiManager_1.UiManager.OpenViewAsync("SheriffErrorView")
    }
    GetViewName(e)
    {
        return "SheriffErrorView"
    }
}
exports.OpenSystemSheriffMainStoryError = OpenSystemSheriffMainStoryError;
//# sourceMappingURL=OpenSystemSheriffMainStoryError.js.map
