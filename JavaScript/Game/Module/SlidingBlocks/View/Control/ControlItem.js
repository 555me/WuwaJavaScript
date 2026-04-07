"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ControlItem = void 0;
const InputEnums_1 = require("../../../../Input/InputEnums"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class ControlItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClimbBtnClick = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.攀爬, 1)
        }, this.OnRotateBtnClick = () => {
            var e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.CurTetromino;
            e && 0 === e.GetState() && e.Rotate()
        }, this.OnFallDownBtnClick = () => {
            var e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.CurTetromino;
            e && 0 === e.GetState() && e.SkipAimingStage()
        }
    }
    OnTick(e) {}
}
exports.ControlItem = ControlItem;
//# sourceMappingURL=ControlItem.js.map