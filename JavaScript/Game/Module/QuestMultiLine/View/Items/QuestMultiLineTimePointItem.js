"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineTimePointItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
class QuestMultiLineTimePointItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.Gke = void 0, this.eTt = () => {
            this.Gke?.(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIExtendToggleSpriteTransition],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [5, this.eTt],
            [7, this.eTt]
        ]
    }
    Refresh(t, i, e) {
        this.Pe = t, this.GetSprite(0)
            .SetUIActive(!0), this.GetSprite(1)
            .SetUIActive(t.IsUnLock), this.z40(t), this.Pe.IsUnLock ? (this.GetText(6)
                .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Name), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(6), t.NameBottom)) : (this.GetText(6)
                .SetUIActive(!1), this.GetText(3)
                .SetText("???")), this.BNe(), this.RefreshSelected(i)
    }
    async z40(t) {
        var i = this.GetUiExtendToggleSpriteTransition(2);
        i && (t = QuestMultiLineUtils_1.QuestMultiLineUtils.GetPointSpritePaths(t), await this
            .SetExtendToggleSpriteTransitionByStateList(t.Idle, i, [0]), await this
            .SetExtendToggleSpriteTransitionByStateList(t.Hover, i, [1]), await this
            .SetExtendToggleSpriteTransitionByStateList(t.Pressed, i, [2]), await this
            .SetExtendToggleSpriteTransitionByStateList(t.Selected, i, [3, 4, 5]))
    }
    BNe() {
        var t = this.Pe?.IsUnLock && ModelManager_1.ModelManager.QuestMultiLineModel.GetTimePointRedDot(this.Pe
            .Id);
        this.GetItem(4)
            .SetUIActive(!!t)
    }
    OnSelected(t) {
        ModelManager_1.ModelManager.QuestMultiLineModel.ClearTimePointRedDot(this.Pe.Id), this.BNe(), this
            .RefreshSelected(!0)
    }
    OnDeselected(t) {
        this.RefreshSelected(!1)
    }
    RefreshSelected(t) {
        var i = this.GetText(3),
            i = (i.SetChangeColor(t, i.changeColor), this.GetText(6)),
            i = (i.SetChangeColor(t, i.changeColor), this.GetExtendToggle(7));
        i && i.SetToggleStateForce(t ? 1 : 0, !1)
    }
    SetFunction(t) {
        this.Gke = t
    }
}
exports.QuestMultiLineTimePointItem = QuestMultiLineTimePointItem;
//# sourceMappingURL=QuestMultiLineTimePointItem.js.map
