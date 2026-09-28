"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlFinalSettleButton = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class DangoBrawlFinalSettleButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnClickCallBack = void 0;
        this.YP = () => this.OnClickCallBack?.()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.YP]]
    }
    SetConfirmText(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e)
    }
}
exports.DangoBrawlFinalSettleButton = DangoBrawlFinalSettleButton;
//# sourceMappingURL=DangoBrawlSettleButton.js.map
