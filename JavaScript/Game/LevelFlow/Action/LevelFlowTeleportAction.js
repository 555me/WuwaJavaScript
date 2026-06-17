"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowTeleportAction = void 0;
const ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowTeleportAction extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this._se = 0
    }
    Init(e)
    {

        return this._se = e, this
    }
    OnExecute()
    {

        ModelManager_1.ModelManager.LevelFlowModel.IsEnd ? this.FinishExecute(!0) : ControllerHolder_1.ControllerHolder.LevelFlowController.LevelFlowTeleportRequest(this._se; e =>
        {

            this.FinishExecute(e)
        })
    }
}
exports.LevelFlowTeleportAction = LevelFlowTeleportAction;
//# sourceMappingURL=LevelFlowTeleportAction.js.map
