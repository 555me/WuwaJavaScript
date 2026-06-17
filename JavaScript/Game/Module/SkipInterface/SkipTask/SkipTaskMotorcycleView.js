"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkipTaskMotorcycleView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
SkipTask_1 = require("./SkipTask");
class SkipTaskMotorcycleView extends SkipTask_1.SkipTask
{

    OnRun()
    {

        ControllerHolder_1.ControllerHolder.FunctionController.OpenFunctionRelateView(10098)
    }
}
exports.SkipTaskMotorcycleView = SkipTaskMotorcycleView;
//# sourceMappingURL=SkipTaskMotorcycleView.js.map
