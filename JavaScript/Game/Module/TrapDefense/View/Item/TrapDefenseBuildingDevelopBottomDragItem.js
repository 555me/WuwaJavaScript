"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopNormalDragItem = exports.TrapDefenseBuildingDevelopBottomDragItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class TrapDefenseBuildingDevelopBottomDragItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIDraggableComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UIText]
        ]
    }
    Refresh(e) {
        this.Data = e, this.GetSprite(1)
            ?.SetUIActive(!1), this.GetTexture(2)
            ?.SetUIActive(void 0 !== e), this.GetText(3)
            ?.SetUIActive(!1), e && this.SetTextureByPath(e.GetIconPath(), this.GetTexture(2))
    }
    GetDraggableComp() {
        return this.GetDraggable(0)
    }
    OnStartDrag() {
        this.GetSprite(1)
            ?.SetUIActive(!0)
    }
    OnEndDrag() {
        this.GetSprite(1)
            ?.SetUIActive(!1)
    }
}
exports.TrapDefenseBuildingDevelopBottomDragItem = TrapDefenseBuildingDevelopBottomDragItem;
class TrapDefenseBuildingDevelopNormalDragItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIDraggableComponent],
            [2, UE.UIText]
        ]
    }
    UpdateItem(e) {
        this.SetTextureByPath(e.GetIconPath(), this.GetTexture(0)), this.GetText(2)
            ?.SetUIActive(!1)
    }
    GetDraggableComp() {
        return this.GetDraggable(1)
    }
}
exports.TrapDefenseBuildingDevelopNormalDragItem = TrapDefenseBuildingDevelopNormalDragItem;
//# sourceMappingURL=TrapDefenseBuildingDevelopBottomDragItem.js.map
