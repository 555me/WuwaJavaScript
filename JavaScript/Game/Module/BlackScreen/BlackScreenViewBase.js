"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BlackScreenViewBase = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
UiPanelBase_1 = require("../../Ui/Base/UiPanelBase");
class BlackScreenViewBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.L0t = void 0;
        this.D0t = void 0
    }
    get ShowPromise()
    {
        return this.L0t
    }
    CreateShowPromise()
    {
        this.L0t = new CustomPromise_1.CustomPromise
    }
    FinishShowPromise()
    {
        this.L0t.SetResult(void 0)
    }
    get HidePromise()
    {
        return this.D0t
    }
    CreateHidePromise()
    {
        this.D0t = new CustomPromise_1.CustomPromise
    }
    FinishHidePromise()
    {
        this.D0t.SetResult(void 0)
    }
    ResetPromiseData()
    {
        this.L0t = void 0;
        this.D0t = void 0
    }
}
exports.BlackScreenViewBase = BlackScreenViewBase;
//# sourceMappingURL=BlackScreenViewBase.js.map
