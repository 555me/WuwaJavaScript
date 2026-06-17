"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorHudButton = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    InputMultiKeyItem_1 = require("../../../Common/InputKey/InputMultiKeyItem");
class SpringManorHudButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Qtt = void 0, this.ZMe = void 0, this.ClickCallBack = void 0, this.UFe =
    () => {
            this.ClickCallBack?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.UFe]
        ]
    }
    async OnBeforeStartAsync() {
        Info_1.Info.IsInTouch() || (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem(!0), await this.Qtt
            .CreateThenShowByResourceIdAsync("UiItem_HotKeyCombine", this.GetItem(2)), this.Qtt
            ?.RefreshByActionOrAxis({
                ActionOrAxisName: this.ZMe
            }), this.Qtt.SetUiActive(!0))
    }
    SetAction(t) {
        this.ZMe = t
    }
}
exports.SpringManorHudButton = SpringManorHudButton;
//# sourceMappingURL=SpringManorHudButton.js.map
