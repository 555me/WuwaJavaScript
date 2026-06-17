"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleLevelUpButtonItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    CostItem_1 = require("../../../../../Common/CostItem");
class PinballRoleLevelUpButtonItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.p9t = void 0, this.U1a = void 0, this.Mke = () => {
            this.Pe && this.Pe.ConfirmDelegate(this.Pe.Times)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.p9t = new ButtonItem_1.ButtonItem, this.U1a = new CostItem_1.CostItem, await Promise.all([this.p9t
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.U1a.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())
        ])
    }
    Refresh(t) {
        var e = (this.Pe = t)
            .CostItemData,
            e = (this.U1a?.Refresh(e), this.p9t?.SetFunction(this.Mke), e.Cost <= e.Count);
        this.p9t?.SetEnableClick(e), this.p9t?.SetRedDotVisible(e), t.IsToMaxLevel ? this.p9t?.SetLocalTextNew(
            "Pinball_Character_levelupMax") : this.p9t?.SetLocalTextNew("Pinball_Character_levelup", t
            .Times)
    }
}
exports.PinballRoleLevelUpButtonItem = PinballRoleLevelUpButtonItem;
//# sourceMappingURL=PinballRoleLevelUpButtonItem.js.map
