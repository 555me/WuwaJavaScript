"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputActionLogicFactory = void 0;
const InputEnums_1 = require("../InputEnums"),
    DodgeInputActionLogic_1 = require("./DodgeInputActionLogic"),
    JumpInputActionLogic_1 = require("./JumpInputActionLogic");
class InputActionLogicFactory {
    static Initialize() {
        InputActionLogicFactory.oPg.set(InputEnums_1.EInputAction.跳跃, new JumpInputActionLogic_1.JumpInputActionLogic), InputActionLogicFactory.oPg.set(InputEnums_1.EInputAction.闪避, new DodgeInputActionLogic_1.DodgeInputActionLogic)
    }
    static GetInputActionLogic(t) {
        return InputActionLogicFactory.oPg.get(t)
    }
}(exports.InputActionLogicFactory = InputActionLogicFactory).oPg = new Map;
//# sourceMappingURL=InputActionLogicFactory.js.map