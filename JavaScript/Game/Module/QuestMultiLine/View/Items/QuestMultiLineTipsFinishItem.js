"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineTipsFinishItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
class QuestMultiLineTipsFinishItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Si_ = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText]
        ], this.BtnBindInfo = []
    }
    RefreshHead(e) {
        this.Si_ = e, this.SetTextureByPath(QuestMultiLineUtils_1.QuestMultiLineUtils.GetComponentIconTexture(
            this.Si_), this.GetTexture(0))
    }
}
exports.QuestMultiLineTipsFinishItem = QuestMultiLineTipsFinishItem;
//# sourceMappingURL=QuestMultiLineTipsFinishItem.js.map
