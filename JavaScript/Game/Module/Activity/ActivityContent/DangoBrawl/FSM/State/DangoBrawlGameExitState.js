"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlGameExitState = void 0;
const TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
class DangoBrawlGameExitState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    Enter(e)
    {
        TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            ModelManager_1.ModelManager.DangoBrawlModel?.DestroyBattleManager()
        })
    }
    Exit(e)
    {}
}
exports.DangoBrawlGameExitState = DangoBrawlGameExitState;
//# sourceMappingURL=DangoBrawlGameExitState.js.map
