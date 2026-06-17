"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridWarningPanelComponent = void 0;
const CommonWarningItem_1 = require("../../CommonWarningItem"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridWarningPanelComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    constructor() {
        super(...arguments), this.wYe = void 0
    }
    GetResourceId() {
        return "UiItem_RoleComOccupy"
    }
    async OnBeforeStartAsync() {
        this.wYe = new CommonWarningItem_1.CommonWarningItem, await this.wYe.CreateByActorAsync(this
            .GetRootItem()
            .GetOwner())
    }
    OnRefresh(e) {
        e ? (e.IconPath && this.wYe?.SetWarningIcon(e.IconPath), this.wYe?.SetIconVisible(void 0 !== e
            .IconPath), this.wYe?.SetShowText(e.TipText), this.SetActive(!0)) : this.SetActive(!1)
    }
}
exports.MediumItemGridWarningPanelComponent = MediumItemGridWarningPanelComponent;
//# sourceMappingURL=MediumItemGridWarningPanelComponent.js.map
