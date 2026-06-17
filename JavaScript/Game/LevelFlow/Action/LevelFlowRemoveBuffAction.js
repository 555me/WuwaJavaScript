"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowRemoveBuffAction = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowRemoveBuffAction extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.E0 = 0;
        this.jQo = []
    }
    Init(e, o)
    {

        return this.E0 = e;
        this.jQo = o, this
    }
    OnExecute()
    {

        ControllerHolder_1.ControllerHolder.LevelFlowController.LevelFlowRemoveBuffRequest(this.jQo);
        this.FinishExecute(!0)
    }
    LogExecuteInfo()
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId";
this.ActionId], ["ActionName";
this.constructor.name], ["EntityId";
this.E0], ["BuffIds";
this.jQo.toString()])
    }
}
exports.LevelFlowRemoveBuffAction = LevelFlowRemoveBuffAction;
//# sourceMappingURL=LevelFlowRemoveBuffAction.js.map
