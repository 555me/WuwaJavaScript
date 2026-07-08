"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaDiscountTagItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../Util/LguiUtil");
class GachaDiscountTagItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    SetContent(e)
    {
        this.GetText(0).SetText(e)
    }
    SetLocalText(e, ...t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e, ...t)
    }
}
exports.GachaDiscountTagItem = GachaDiscountTagItem;
//# sourceMappingURL=GachaDiscountTagItem.js.map
