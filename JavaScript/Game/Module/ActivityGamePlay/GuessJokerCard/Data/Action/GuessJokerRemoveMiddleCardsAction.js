"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerRemoveMiddleCardsAction = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerUtils_1 = require("../../GuessJokerUtils");
GuessJokerActionBase_1 = require("./GuessJokerActionBase");
class GuessJokerRemoveMiddleCardsAction extends GuessJokerActionBase_1.GuessJokerActionBase
{

    constructor(e = GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerRemoveCardTime"))
    {

        super();
        this.Duration = e
    }
    OnStart()
    {

        const e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        e ? e.RemoveCardFromMiddleArea(() =>
        {

            ModelManager_1.ModelManager.GuessJokerGamePlayModel.CheckBlankCardDisable() && e.SetBlankCardDisable();
            this.Done = !0
        }) : this.Done = !0
    }
}
exports.GuessJokerRemoveMiddleCardsAction = GuessJokerRemoveMiddleCardsAction;
//# sourceMappingURL=GuessJokerRemoveMiddleCardsAction.js.map
