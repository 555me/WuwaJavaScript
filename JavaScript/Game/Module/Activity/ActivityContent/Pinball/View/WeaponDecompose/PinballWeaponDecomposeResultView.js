"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballWeaponDecomposeResultView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballItemView_1 = require("../Item/PinballItemView"),
    qualityColorMap = new Map([
        [1, "56D29BFF"],
        [2, "53D0FEFF"],
        [3, "A651FEFF"],
        [4, "E48C26FF"],
        [5, "DD0D33FF"]
    ]);
class PinballWeaponDecomposeResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.UxC = void 0, this.xxC = void 0, this.pFe = () => {
            this.CloseMe()
        }, this.xQC = e => {
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(PinballDefine_1
                .PINBALL_CURRENCY_ITEM_ID)
        }, this.BQC = e => !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.pFe]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.UxC = new PinballItemView_1.PinballItemView, this.UxC.BindOnExtendToggleClicked(this.xQC), this.UxC
            .BindOnCanExecuteChangeCallback(this.BQC), e.push(this.UxC.CreateThenShowByActorAsync(this.GetItem(
                    1)
                .GetOwner())), this.xxC = new PinballItemView_1.PinballItemView, this.xxC
            .BindOnExtendToggleClicked(this.BQC), e.push(this.xxC.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())), await Promise.all(e)
    }
    OnBeforeShow() {
        this.M3C()
    }
    async M3C() {
        var e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(this.OpenParam[0].ItemId)
            .QualityId,
            e = (this.GetTexture(3)
                .SetColor(UE.Color.FromHex(qualityColorMap.get(e))), {
                    Type: 2,
                    Item: this.OpenParam
                });
        await Promise.all([this.UxC?.Apply(e), this.xxC?.Apply(e)])
    }
}
exports.PinballWeaponDecomposeResultView = PinballWeaponDecomposeResultView;
//# sourceMappingURL=PinballWeaponDecomposeResultView.js.map
