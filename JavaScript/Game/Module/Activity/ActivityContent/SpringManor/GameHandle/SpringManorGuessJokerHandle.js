"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringManorGuessJokerHandle = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../Ui/UiManager");
class SpringManorGuessJokerHandle
{

    GetCurrentProgress()
    {

        return ModelManager_1.ModelManager.SpringManorModel?.ActivityData.GetGuessJokerCurrentProgress() ?? 0
    }
    GetTotalProgress()
    {

        return ModelManager_1.ModelManager.SpringManorModel?.ActivityData.GetGuessJokerTotalProgress() ?? 0
    }
    EnterGame()
    {

        ModelManager_1.ModelManager.GuessJokerGamePlayModel.OpenSelectRoleView().then(() =>
        {

            UiManager_1.UiManager.CloseView("Spring26GameplayEntryView")
        })
    }
    GetRedDotName()
    {

        return "GuessJokerUnlockLevel"
    }
}
exports.SpringManorGuessJokerHandle = SpringManorGuessJokerHandle;
//# sourceMappingURL=SpringManorGuessJokerHandle.js.map
