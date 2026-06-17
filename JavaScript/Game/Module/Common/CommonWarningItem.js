"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonWarningItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../Util/LguiUtil");
class CommonWarningItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    SetWarningIcon(e) {
        this.SetTextureByPath(e, this.GetTexture(1))
    }
    SetIconVisible(e) {
        this.GetTexture(1)
            ?.SetUIActive(e)
    }
    SetLocalText(e, ...t) {
        LguiUtil_1.LguiUtil.SetLocalText(this.GetText(2), e, ...t)
    }
    SetLocalTextNew(e, ...t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e, ...t)
    }
    TrySetLocalTextNew(e, ...t) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), e, ...t)
    }
    SetShowText(e) {
        this.GetText(2)
            .SetText(e)
    }
    SetTextShowState(e) {
        this.GetText(2)
            .SetUIActive(e)
    }
}
exports.CommonWarningItem = CommonWarningItem;
//# sourceMappingURL=CommonWarningItem.js.map
