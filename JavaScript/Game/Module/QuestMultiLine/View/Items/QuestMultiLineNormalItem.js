"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineNormalItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
class QuestMultiLineNormalItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Tbt = void 0, this.dwp = void 0, this.eTt = () => {
            2 !== this.dwp?.State && this.Tbt && this.Tbt(this.dwp.BranchId)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.eTt]
        ]
    }
    RefreshItem(i) {
        i ? (this.SetUiActive(!0), this.dwp = i, this.SetTextureByPath(QuestMultiLineUtils_1.QuestMultiLineUtils
                .GetIconForGender(i.Icons), this.GetTexture(0)), this.GetItem(1)
            .SetUIActive(2 === i.State), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Name)) : (
            this.dwp = void 0, this.GetItem(1)
            .SetUIActive(!1), this.SetUiActive(!1))
    }
    SetClickFunction(i) {
        this.Tbt = i
    }
    ResetFinishIcon() {
        this.GetItem(1)
            .SetUIActive(!1)
    }
}
exports.QuestMultiLineNormalItem = QuestMultiLineNormalItem;
//# sourceMappingURL=QuestMultiLineNormalItem.js.map
