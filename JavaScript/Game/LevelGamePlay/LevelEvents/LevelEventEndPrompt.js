"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelEventEndPrompt = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEndPrompt extends LevelGeneralBase_1.LevelEventBase
{

    ExecuteNew(e, r)
    {

        e && ControllerHolder_1.ControllerHolder.GenericPromptController.CancelPromptByPromptKey(e.Token)
    }
}
exports.LevelEventEndPrompt = LevelEventEndPrompt;
//# sourceMappingURL=LevelEventEndPrompt.js.map
