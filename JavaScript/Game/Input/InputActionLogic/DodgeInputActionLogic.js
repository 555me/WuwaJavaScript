"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DodgeInputActionLogic = void 0;
const InputActionLogicBase_1 = require("./InputActionLogicBase");
class DodgeInputActionLogic extends InputActionLogicBase_1.InputActionLogicBase
{

    IsAllowReleaseInput(e)
    {

        return 3 !== e
    }
}
exports.DodgeInputActionLogic = DodgeInputActionLogic;
//# sourceMappingURL=DodgeInputActionLogic.js.map
