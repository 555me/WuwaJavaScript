"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OpenSystemMotorcycleDevelop = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemMotorcycleDevelop extends OpenSystemBase_1.OpenSystemBase
{

    async ExecuteOpenView(e, o)
    {

        return await ControllerHolder_1.ControllerHolder.MotorcycleDevelopController.OpenRootView()
    }
    GetViewName(e)
    {

        return "MotorcycleRootView"
    }
}
exports.OpenSystemMotorcycleDevelop = OpenSystemMotorcycleDevelop;
//# sourceMappingURL=OpenSystemMotorcycleDevelop.js.map
