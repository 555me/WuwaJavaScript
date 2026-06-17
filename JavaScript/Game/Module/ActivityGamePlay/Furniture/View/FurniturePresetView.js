"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurniturePresetView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FurniturePresetItem_1 = require("./FurniturePresetItem");
class FurniturePresetView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Yeg = void 0, this.u1g = !1, this.c1g = () => {
            this.d1g()
        }, this.lyt = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.lyt]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        e && (this.Yeg = new FurniturePresetItem_1.FurniturePresetItem, await this.Yeg
            .CreateThenShowByResourceIdAsync("UiItem_PopupPreset", this.GetItem(2)), this.Yeg
            .OnApplyDelegate = this.c1g, this.Yeg.Refresh(e.AreaData), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(0), "DIY_Foolproof_ConfirmWindow_Title"))
    }
    async d1g() {
        var e, i;
        this.u1g || this.Yeg && (i = (e = this.OpenParam)
            .AreaData) && (this.u1g = !0, UiLayer_1.UiLayer.SetShowMaskLayer("ApplyFurniturePresetAsync", !
                0), await ControllerHolder_1.ControllerHolder.FurnitureController.ApplyFurniturePresetAsync(
                i)
            .finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("ApplyFurniturePresetAsync", !1), this.u1g = !1
            }), e.OnApplyDelegate && e.OnApplyDelegate(i), ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("DIY_Foolproof_Success_Tip"), this.CloseMe())
    }
}
exports.FurniturePresetView = FurniturePresetView;
//# sourceMappingURL=FurniturePresetView.js.map
