"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PcControlItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ControlItem_1 = require("./ControlItem");
class PcControlItem extends ControlItem_1.ControlItem {
    constructor() {
        super(...arguments), this.OnClimbBtnClick = () => {
            super.OnClimbBtnClick()
        }, this.OnRotateBtnClick = () => {
            super.OnRotateBtnClick()
        }, this.OnFallDownBtnClick = () => {
            super.OnFallDownBtnClick()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.OnClimbBtnClick],
            [1, this.OnRotateBtnClick],
            [2, this.OnFallDownBtnClick]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var t = this.GetButton(0),
            t = (this.ClimbBtnItem = await this.NewButton(t.GetOwner()), this.GetButton(1)),
            e = this.GetButton(2);
        "MainLine" === ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode ? (t.RootUIComp
            .SetUIActive(!1), e.RootUIComp.SetUIActive(!1)) : (this.RotateBtnItem = await this.NewButton(t
            .GetOwner()), this.FallDownBtnItem = await this.NewButton(e.GetOwner()))
    }
}
exports.PcControlItem = PcControlItem;
//# sourceMappingURL=PcControlItem.js.map
