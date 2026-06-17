"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleTabItem = void 0;
const UE = require("ue"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTabCamera_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabCamera"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    CommonTabItem_1 = require("./CommonTabItem"),
    WARNING_ITEM_SCALE = .72,
    WARNING_ITEM_OFFSET_X = 46;
class RoleTabItem extends CommonTabItem_1.CommonTabItem {
    constructor() {
        super(...arguments), this.wYe = void 0, this.IsConflict = e => !1
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.wYe = new UiPanelBase_1.UiPanelBase, await this.wYe
            .CreateThenShowByResourceIdAsync("UiItem_ItemAWarning", this.GetRootItem()), this.wYe.GetRootItem()
            .SetUIItemScale(new UE.Vector(WARNING_ITEM_SCALE, WARNING_ITEM_SCALE, WARNING_ITEM_SCALE)), this.wYe
            .GetRootItem()
            .SetUIRelativeLocation(new UE.Vector(WARNING_ITEM_OFFSET_X, 0, 0))
    }
    OnRefresh(e, i, t) {
        super.OnRefresh(e, i, t), this.wYe?.SetUiActive(this.IsConflict(t))
    }
    RegisterViewModule(e) {
        e.AddUiTabViewBehavior(UiTabCamera_1.UiTabCamera)
            .SetTabData(e.GetViewName()), e.AddUiTabViewBehavior(UiTabSequence_1.UiTabSequence)
            .SetRootItem(e)
    }
    UnBindRedDot() {
        this.RedDotName && (RedDotController_1.RedDotController.UnBindRedDotAndClearData(this.RedDotName), this
            .RedDotName = void 0)
    }
}
exports.RoleTabItem = RoleTabItem;
//# sourceMappingURL=RoleTabItem.js.map
