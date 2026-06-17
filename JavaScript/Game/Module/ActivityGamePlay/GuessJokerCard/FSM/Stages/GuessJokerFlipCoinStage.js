"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GuessJokerFlipCoinStage = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
GuessJokerStageBase_1 = require("../GuessJokerStageBase");
class GuessJokerFlipCoinStage extends GuessJokerStageBase_1.GuessJokerStageBase
{

    OnEnter()
    {

        const e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetGamePlayView();
        e && e.ShowFlipCoinEffect(!0, () =>
        {

            e.SetFlipCoinClickEnable()
        })
    }
}
exports.GuessJokerFlipCoinStage = GuessJokerFlipCoinStage;
//# sourceMappingURL=GuessJokerFlipCoinStage.js.map
