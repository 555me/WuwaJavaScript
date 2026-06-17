"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorRoleGridItem = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class SpringManorRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.dFe = 0
    }
    OnRefresh(e, t, o) {
        var r, i = e.GetDataId();
        i !== this.dFe && (this.dFe = i, r = e.IsTrialRole(), e = {
                Type: 2,
                Data: e,
                ItemConfigId: i,
                SkinId: e.GetRoleConfig()
                    .SkinId,
                BottomText: e.GetName(),
                IsTrialRoleVisible: r,
                IsDisable: ModelManager_1.ModelManager.SpringManorModel.IsRoleDead(i)
            }, this.SetUseFixedAsync(!0), this.Apply(e), r = ModelManager_1.ModelManager.EditFormationModel
            .GetCurrentFormationData?.GetCurrentRoleConfigId, this.SetCurTagIcon(r === i), this
            .SetToggleState(t, !1, !0))
    }
    OnDeselected(e) {
        this.SetToggleState(!1, !1)
    }
    SetToggleState(e, t, o = !1) {
        this.GetItemGridExtendToggle()
            ?.SetToggleStateForce(e ? 1 : 0, t, !1, o)
    }
}
exports.SpringManorRoleGridItem = SpringManorRoleGridItem;
//# sourceMappingURL=SpringManorRoleGridItem.js.map
