"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallInstanceLoadingChecker = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
class RecallInstanceLoadingChecker
{
    CanHandle(e)
    {
        return ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance()
    }
    GetLoadingViewName(e)
    {
        return "RecallLoadingView"
    }
}
exports.RecallInstanceLoadingChecker = RecallInstanceLoadingChecker;
//# sourceMappingURL=RecallInstanceLoadingChecker.js.map
