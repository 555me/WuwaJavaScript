"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.JumpInputActionLogic = void 0;
const InputActionLogicBase_1 = require("./InputActionLogicBase");
class JumpInputActionLogic extends InputActionLogicBase_1.InputActionLogicBase
{

    IsAllowReleaseInput(t)
    {

        return 3 !== t
    }
}
exports.JumpInputActionLogic = JumpInputActionLogic;
//# sourceMappingURL=JumpInputActionLogic.js.map
