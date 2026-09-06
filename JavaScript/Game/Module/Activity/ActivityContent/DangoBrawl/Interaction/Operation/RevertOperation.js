"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RevertOperation = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class RevertOperation
{
    constructor()
    {
        this.Type = DangoBrawlDefine_1.EDangoBrawlOptionType.Revoke
    }
    CanExecute(e)
    {
        return !0
    }
    async Execute(e)
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController()?.CancelBlockingInAny(), Promise.resolve(!0)
    }
}
exports.RevertOperation = RevertOperation;
//# sourceMappingURL=RevertOperation.js.map
