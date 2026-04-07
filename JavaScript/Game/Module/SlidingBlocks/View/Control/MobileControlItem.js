"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MobileControlItem = void 0;
const UE = require("ue"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    Joystick_1 = require("../../../BattleUi/Views/Joystick"),
    ControlItem_1 = require("./ControlItem");
class MobileControlItem extends ControlItem_1.ControlItem {
    constructor() {
        super(...arguments), this.TJe = void 0, this.nIu = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 1)
        }, this.DWC = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 1)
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
            [5, this.DWC]
        ]
    }
    async OnBeforeStartAsync() {
        this.TJe = await this.xWC()
    }
    OnTick(t) {
        super.OnTick(t), this.TJe?.Tick(t)
    }
    async xWC() {
        var t = new Joystick_1.Joystick,
            e = this.GetItem(0);
        return await t.NewByRootActorAsync(e.GetOwner(), this.RootItem), t.SetEnable(!0), t.ShowBattleVisibleChildView(), t
    }
}
exports.MobileControlItem = MobileControlItem;
//# sourceMappingURL=MobileControlItem.js.map