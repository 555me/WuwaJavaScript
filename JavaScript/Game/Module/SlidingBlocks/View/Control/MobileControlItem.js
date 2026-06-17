"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MobileControlItem = void 0;
const UE = require("ue"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ControlItem_1 = require("./ControlItem"),
    SlidingBlocksJoystick_1 = require("./SlidingBlocksJoystick");
class MobileControlItem extends ControlItem_1.ControlItem {
    constructor() {
        super(...arguments), this.TJe = void 0, this.Qup = void 0, this.Xup = void 0, this.Yup = void 0, this
            .nIu = () => {
                ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 1)
            }, this.WJC = () => {
                ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 1)
            }, this.OnClimbBtnClick = () => {
                super.OnClimbBtnClick()
            }, this.OnRotateBtnClick = () => {
                super.OnRotateBtnClick()
            }, this.OnFallDownBtnClick = () => {
                super.OnFallDownBtnClick()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.OnRotateBtnClick],
            [2, this.OnFallDownBtnClick],
            [3, this.OnClimbBtnClick],
            [4, this.nIu],
            [5, this.WJC]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.TJe = await this.KJC(), this.Qup = this.GetButton(1), this.Xup =
            this.GetButton(2), this.Yup = this.GetButton(3);
        var t = this.Yup.GetOwner(),
            t = (this.ClimbBtnItem = await this.NewButton(t), ModelManager_1.ModelManager.SlidingBlocksModel
                .GameData.PlayMode);
        "MainLine" === t && (this.Qup?.RootUIComp.SetUIActive(!1), this.Xup?.RootUIComp.SetUIActive(!1))
    }
    OnTick(t) {
        super.OnTick(t), this.TJe?.Tick(t)
    }
    async KJC() {
        var t = new SlidingBlocksJoystick_1.SlidingBlocksJoystick,
            i = this.GetItem(0);
        return await t.NewByRootActorAsync(i.GetOwner(), this.RootItem), t.SetEnable(!0), t
            .ShowBattleVisibleChildView(), t
    }
}
exports.MobileControlItem = MobileControlItem;
//# sourceMappingURL=MobileControlItem.js.map
