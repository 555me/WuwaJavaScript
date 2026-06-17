"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuaranteeActionPreload = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
GuaranteeActionBase_1 = require("./GuaranteeActionBase");
class GuaranteeActionPreload extends GuaranteeActionBase_1.GuaranteeActionBase
{

    OnExecute(e)
    {

        e && e.Mp4Names && ControllerHolder_1.ControllerHolder.VideoBpController.RemovePreload()
    }
}
exports.GuaranteeActionPreload = GuaranteeActionPreload;
//# sourceMappingURL=GuaranteeActionPreload.js.map
