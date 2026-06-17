"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputActionLogicFactory = void 0;
const InputEnums_1 = require("../InputEnums"),
    DodgeInputActionLogic_1 = require("./DodgeInputActionLogic"),
    JumpInputActionLogic_1 = require("./JumpInputActionLogic");
class InputActionLogicFactory {
    static Initialize() {
        InputActionLogicFactory.lPg.set(InputEnums_1.EInputAction.跳跃, new JumpInputActionLogic_1
            .JumpInputActionLogic), InputActionLogicFactory.lPg.set(InputEnums_1.EInputAction.闪避,
            new DodgeInputActionLogic_1.DodgeInputActionLogic)
    }
    static GetInputActionLogic(t) {
        return InputActionLogicFactory.lPg.get(t)
    }
}(exports.InputActionLogicFactory = InputActionLogicFactory)
.lPg = new Map;
//# sourceMappingURL=InputActionLogicFactory.js.map
