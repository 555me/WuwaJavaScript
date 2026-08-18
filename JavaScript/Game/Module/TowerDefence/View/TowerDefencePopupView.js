"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefensePopupView = void 0;
const UE = require("ue");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../Util/LguiUtil");
class TowerDefensePopupView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.GetExtraPopFrameType = () => 17;
        this.n_i = () =>
        {
            this.OpenParam?.CancelBack?.();
            this.CloseMe()
        };
        this.L1i = () =>
        {
            this.OpenParam?.ConfirmBack?.();
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIItem], [5, UE.UIText]];
        this.BtnBindInfo = [[2;
this.n_i], [3;
this.L1i]]
    }
    OnStart()
    {
        var i = this.OpenParam;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i?.TextTitle ?? ""), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i?.TextTips ?? "", ...i?.TextTipsArgs ?? []), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i?.TextContent ?? "");
        this.GetItem(4)?.SetUIActive(!1)
    }
}
exports.TowerDefensePopupView = TowerDefensePopupView;
//# sourceMappingURL=TowerDefencePopupView.js.map
