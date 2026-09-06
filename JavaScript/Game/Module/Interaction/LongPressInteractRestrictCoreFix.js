"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CoreFixLongPressRestriction = void 0;
const Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
class CoreFixLongPressRestriction
{
    constructor()
    {
        this.VXu = !1
    }
    Enter()
    {}
    Press()
    {
        this.VXu || (this.VXu = !0; this.hRS(!1); this.wSS(!1))
    }
    Release()
    {
        this.VXu && (this.VXu = !1; this.hRS(!0); this.wSS(!0))
    }
    Exit()
    {
        this.Release()
    }
    hRS(e)
    {
        (ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent)?.SetInputEnable(this, e)
    }
    wSS(e)
    {
        !e && ModelManager_1.ModelManager.InputDistributeModel?.IsActionInPress(InputMappingsDefine_1.actionMappings.组合主键) && ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(InputMappingsDefine_1.actionMappings.组合主键, !1), Global_1.Global.CharacterController?.SetActionEnable(InputMappingsDefine_1.actionMappings.组合主键, e)
    }
}
exports.CoreFixLongPressRestriction = CoreFixLongPressRestriction;
//# sourceMappingURL=LongPressInteractRestrictCoreFix.js.map
