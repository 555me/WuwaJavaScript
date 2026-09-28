"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlTrashTalkState = void 0;
const ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
class DangoBrawlTrashTalkState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    async ExitAsync(t)
    {
        await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestStartFight()
    }
}
exports.DangoBrawlTrashTalkState = DangoBrawlTrashTalkState;
//# sourceMappingURL=DangoBrawlTrashTalkState.js.map
