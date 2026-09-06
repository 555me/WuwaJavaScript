"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlFinalSettleState = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiManager_1 = require("../../../../../../Ui/UiManager");
ActivityGameplayTurnStateBase_1 = require("../../../../../ActivityGamePlay/CommonFSMManager/ActivityGameplayTurnStateBase");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlFinalSettleState extends ActivityGameplayTurnStateBase_1.ActivityGameplayTurnStateBase
{
    Enter(e)
    {}
    async EnterAsync(e)
    {
        await ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestSettle();
        var a = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1);
        void 0 !== a && a.FinalWin ? (a.DestroyEntity(!0), a.DestroyEntity(!1)) : a?.DestroyEntity(!1);
        e === DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState && UiManager_1.UiManager.CloseView("DangoBrawlBackpackView")
    }
    Exit(e)
    {}
}
exports.DangoBrawlFinalSettleState = DangoBrawlFinalSettleState;
//# sourceMappingURL=DangoBrawlFinalSettleState.js.map
