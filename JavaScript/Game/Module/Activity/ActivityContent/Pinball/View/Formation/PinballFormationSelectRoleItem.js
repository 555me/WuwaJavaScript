"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballFormationSelectRoleItem = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    PinballItemGridView_1 = require("../Item/PinballItemGridView");
class PinballFormationSelectRoleItem extends PinballItemGridView_1.PinballItemGridView {
    async RefreshAsync(e, i, t) {
        var a = [],
            e = (a.push(this.Apply(e)), ModelManager_1.ModelManager.PinballModel.GetSelectRoleFormationNumber(e.Id)),
            r = 0 < e;
        a.push(this.RefreshFormationNumberComponent(r, e)), this.GetItemToggle()?.SetToggleStateForce(r ? 1 : 0, !1), await Promise.all(a)
    }
    Refresh(e, i, t) {
        this.RefreshAsync(e, i, t)
    }
}
exports.PinballFormationSelectRoleItem = PinballFormationSelectRoleItem;
//# sourceMappingURL=PinballFormationSelectRoleItem.js.map