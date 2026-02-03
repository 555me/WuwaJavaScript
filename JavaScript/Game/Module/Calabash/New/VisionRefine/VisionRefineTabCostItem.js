"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineTabCostItemData = exports.VisionRefineTabCostItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VisionRefineTabCostItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eZs = void 0, this.DisplayIndex = 0, this.GridIndex = 0, this.ScrollViewDelegate = void 0, this.eTt = () => {
            this.eZs?.OnClick?.()
        }, this.j7g = () => !this.eZs?.CanChangeExecute || this.eZs.CanChangeExecute(this.eZs.CostType)
    }
    Clear() {
        this.eZs = void 0, this.DisplayIndex = 0, this.GridIndex = 0
    }
    GetKey(i, t) {
        return i.CostType
    }
    OnDeselected(i) {
        void 0 !== this.eZs && (this.eZs.IsChosen = !1);
        var t = this.GetExtendToggle(0);
        void 0 !== t && t.SetToggleState(0, i)
    }
    OnSelected(i) {
        void 0 !== this.eZs && (this.eZs.IsChosen = !0);
        var t = this.GetExtendToggle(0);
        void 0 !== t && t.SetToggleState(1, i)
    }
    Refresh(i, t, s) {
        void 0 !== (this.eZs = i).TabTextId && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.TabTextId);
        var e = this.GetExtendToggle(0);
        void 0 !== e && e.SetToggleState(i.IsChosen ? 1 : 0, !1)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)?.CanExecuteChange.Bind(this.j7g)
    }
    CheckChosen(i) {
        return i === this.eZs?.CostType
    }
}
exports.VisionRefineTabCostItem = VisionRefineTabCostItem;
class VisionRefineTabCostItemData {
    constructor() {
        this.IsChosen = !1, this.CostType = 0, this.TabTextId = void 0, this.OnClick = void 0, this.CanChangeExecute = void 0
    }
}
exports.VisionRefineTabCostItemData = VisionRefineTabCostItemData;
//# sourceMappingURL=VisionRefineTabCostItem.js.map