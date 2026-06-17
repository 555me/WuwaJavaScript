"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueRoleDynamicItem = void 0;
const UE = require("ue"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class WeeklyRogueRoleDynamicItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eqe = void 0
    }
    async Init(e) {
        await super.CreateByActorAsync(e.GetOwner(), void 0, !0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIGridLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ]
    }
    GetItemSize(e) {
        return void 0 === this.eqe && (this.eqe = Vector2D_1.Vector2D.Create()), e.IsTitleType ? (e = this
            .GetItem(2), this.eqe.Set(e.GetWidth(), e.GetHeight())) : (e = this.GetGridLayout(0)
            .RootUIComp, this.eqe.Set(e.GetWidth(), e.GetHeight())), this.eqe.ToUeVector2D(!0)
    }
    ClearItem() {}
}
exports.WeeklyRogueRoleDynamicItem = WeeklyRogueRoleDynamicItem;
//# sourceMappingURL=WeeklyRogueRoleDynamicItem.js.map
