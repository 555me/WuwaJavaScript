"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoContentView = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
CONTENT_VIEW_TIMEOUT_MS = 5e3;
class KurotatoContentView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.u7C = void 0
    }
    OnBeforeShow()
    {
        0 === ModelManager_1.ModelManager.KurotatoModel.GetStep() && this.CloseMe()
    }
    OnAfterShow()
    {
        this.u7C?.Remove();
        this.u7C = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.u7C = void 0;
            this.CloseMe()
        }, CONTENT_VIEW_TIMEOUT_MS)
    }
    OnBeforeHide()
    {
        this.u7C?.Remove();
        this.u7C = void 0
    }
}
exports.KurotatoContentView = KurotatoContentView;
//# sourceMappingURL=KurotatoContentView.js.map
