"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowHideHookEffectAction = void 0;
const LevelFlowResourceManager_1 = require("../LevelFlowResourceManager");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowHideHookEffectAction extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.E0 = 0
    }
    Init(e)
    {

        return this.E0 = e, this
    }
    OnExecute()
    {

        LevelFlowResourceManager_1.LevelFlowResourceManager.HideHookEffect(this.E0);
        this.FinishExecute(!0)
    }
}
exports.LevelFlowHideHookEffectAction = LevelFlowHideHookEffectAction;
//# sourceMappingURL=LevelFlowHideHookEffectAction.js.map
