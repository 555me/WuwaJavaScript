"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PotatoInputLayer = void 0;
const InputEnums_1 = require("../../../Input/InputEnums");
InputLayer_1 = require("../../../Input/InputLayer");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
PotatoSubController_1 = require("../PotatoSubController");
class PotatoInputLayer extends InputLayer_1.InputLayer
{
    GetLayerType()
    {
        return 12
    }
    HandlePress(e, t)
    {
        return InputEnums_1.EInputAction.闪避 === e && this.Bsv();
        PotatoInputLayer.GetSwallowCommand()
    }
    HandleRelease(e, t)
    {
        return PotatoInputLayer.GetSwallowCommand()
    }
    HandleHold(e, t)
    {
        return PotatoInputLayer.GetSwallowCommand()
    }
    Bsv()
    {
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController;
        e && e instanceof PotatoSubController_1.PotatoSubController && e.ExecSkillDodge()
    }
}
exports.PotatoInputLayer = PotatoInputLayer;
//# sourceMappingURL=PTTInputLayer.js.map
