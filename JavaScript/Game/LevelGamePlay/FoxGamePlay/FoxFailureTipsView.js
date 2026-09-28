"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FoxFailureTipsView = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
UiViewBase_1 = require("../../Ui/Base/UiViewBase");
class FoxFailureTipsView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.kQ_ = !1;
        this.D1c = () =>
        {
            this.kQ_ || (this.kQ_ = !0, ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenUiTransitionBlackScreen("FoxFailureTipsView"); this.CloseMe())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.D1c]]
    }
}
exports.FoxFailureTipsView = FoxFailureTipsView;
//# sourceMappingURL=FoxFailureTipsView.js.map
