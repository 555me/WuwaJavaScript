"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineSelectItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
class QuestMultiLineSelectItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Tbt = void 0, this.dwp = void 0, this.mwp = () => {
            this.Tbt && this.Tbt(this.dwp.BranchId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIButtonComponent],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.mwp]
        ]
    }
    RefreshItem(i) {
        i ? (this.dwp = i, this.SetTextureByPath(QuestMultiLineUtils_1.QuestMultiLineUtils.GetIconForGender(i
            .Icons), this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Desc)) : (
            this.dwp = void 0, this.SetUiActive(!1))
    }
    SetClickFunction(i) {
        this.Tbt = i
    }
}
exports.QuestMultiLineSelectItem = QuestMultiLineSelectItem;
//# sourceMappingURL=QuestMultiLineSelectItem.js.map
