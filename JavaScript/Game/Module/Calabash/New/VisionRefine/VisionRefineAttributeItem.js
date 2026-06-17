"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineAttributeItemData = exports.VisionRefineAttributeItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VisionRefineAttributeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnSelectedCallback = void 0, this.OnDeselectedCallback = void 0, this
            .ScrollViewDelegate = void 0, this.GridIndex = 0, this.DisplayIndex = 0, this.eTt = () => {
                var i = this.GetExtendToggle(0)
                    ?.GetToggleState();
                if (void 0 !== i) switch (i) {
                    case 1:
                        this.OnSelected(!1);
                        break;
                    case 0:
                        this.OnDeselected(!1)
                }
            }
    }
    Refresh(i, t, s) {
        var e = this.GetExtendToggle(0);
        e.SetSelfInteractive(i.CanInteractive), e.SetToggleState(i.IsChosen ? 1 : 0, !1), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), i.NameTextId), this.GetText(3)
            ?.SetText(i.NumberText ?? ""), void 0 !== i.ForceCheckboxActive && this.GetSprite(4)
            ?.SetUIActive(i.ForceCheckboxActive), void 0 === i.HasNewIcon ? this.GetItem(5)
            ?.SetUIActive(!1) : (this.GetItem(5)
                ?.SetUIActive(!0), this.GetItem(5)
                ?.SetAlpha(i.HasNewIcon ? 1 : 0)), this.GetItem(6)
            ?.SetUIActive(!1), this.GetTexture(1)
            ?.SetUIActive(i.IsRecommend), i.HasNewIcon && this.GetItem(6)
            ?.SetUIActive(!0)
    }
    Clear() {}
    OnSelected(i) {
        void 0 === this.OnSelectedCallback || this.OnSelectedCallback(this.GridIndex) || this.GetExtendToggle(0)
            ?.SetToggleState(0)
    }
    OnDeselected(i) {
        void 0 === this.OnDeselectedCallback || this.OnDeselectedCallback(this.GridIndex) || this
            .GetExtendToggle(0)
            ?.SetToggleState(1)
    }
    GetKey(i, t) {
        return i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    async OnBeforeStartAsync() {
        return this.GetItem(6)
            ?.SetUIActive(!1), Promise.resolve()
    }
}
exports.VisionRefineAttributeItem = VisionRefineAttributeItem;
class VisionRefineAttributeItemData {
    constructor() {
        this.NameTextId = "", this.NumberText = void 0, this.ForceCheckboxActive = void 0, this.CanInteractive = !0,
            this.IsChosen = !1, this.HasNewIcon = void 0, this.IsRecommend = !1, this.IconPath = void 0
    }
}
exports.VisionRefineAttributeItemData = VisionRefineAttributeItemData;
//# sourceMappingURL=VisionRefineAttributeItem.js.map
