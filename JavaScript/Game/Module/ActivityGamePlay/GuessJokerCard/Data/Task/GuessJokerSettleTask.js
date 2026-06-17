"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerSettleTask = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerTaskBase_1 = require("./GuessJokerTaskBase");
class GuessJokerSettleTask extends GuessJokerTaskBase_1.GuessJokerTaskBase
{

    constructor(e)
    {

        super(), ModelManager_1.ModelManager.GuessJokerGamePlayModel.SetWinner(e)
    }
    OnExecute()
    {

        ModelManager_1.ModelManager.GuessJokerGamePlayModel.ChangeState(5);
        this.FinishTask()
    }
}
exports.GuessJokerSettleTask = GuessJokerSettleTask;
//# sourceMappingURL=GuessJokerSettleTask.js.map
