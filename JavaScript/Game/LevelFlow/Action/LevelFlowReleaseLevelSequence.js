"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowReleaseLevelSequence = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils");
LevelFlowResourceManager_1 = require("../LevelFlowResourceManager");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowReleaseLevelSequence extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.ktr = StringUtils_1.EMPTY_STRING
    }
    Init(e)
    {

        return this.ktr = e, this
    }
    OnExecute()
    {

        LevelFlowResourceManager_1.LevelFlowResourceManager.ReleaseSequence(this.ktr);
        this.FinishExecute(!0)
    }
}
exports.LevelFlowReleaseLevelSequence = LevelFlowReleaseLevelSequence;
//# sourceMappingURL=LevelFlowReleaseLevelSequence.js.map
