"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballFormationSelectRoleItem = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    PinballItemGridView_1 = require("../Item/PinballItemGridView");
class PinballFormationSelectRoleItem extends PinballItemGridView_1.PinballItemGridView {
    GetRoleItemToggleRootUiItem() {
        return this.GetItemToggle()
            ?.RootUIComp
    }
    async RefreshAsync(e, t, i) {
        await this.Apply(e);
        var e = ModelManager_1.ModelManager.PinballModel.GetSelectRoleFormationNumber(e.Id),
            a = 0 < e;
        await this.RefreshFormationNumberComponent(a, e), this.GetItemToggle()
            ?.SetToggleStateForce(a ? 1 : 0, !1)
    }
    Refresh(e, t, i) {
        this.RefreshAsync(e, t, i)
    }
}
exports.PinballFormationSelectRoleItem = PinballFormationSelectRoleItem;
//# sourceMappingURL=PinballFormationSelectRoleItem.js.map
