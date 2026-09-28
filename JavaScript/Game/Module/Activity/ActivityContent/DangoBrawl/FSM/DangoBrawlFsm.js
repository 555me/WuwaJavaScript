"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlFsm = void 0;
const CommonFSMManager_1 = require("../../../../ActivityGamePlay/CommonFSMManager/CommonFSMManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlFightingState_1 = require("./State/DangoBrawlFightingState");
DangoBrawlFinalSettleState_1 = require("./State/DangoBrawlFinalSettleState");
DangoBrawlGameExitState_1 = require("./State/DangoBrawlGameExitState");
DangoBrawlGameStartState_1 = require("./State/DangoBrawlGameStartState");
DangoBrawlLoadingBattleState_1 = require("./State/DangoBrawlLoadingBattleState");
DangoBrawlRoundSettleState_1 = require("./State/DangoBrawlRoundSettleState");
DangoBrawlShopState_1 = require("./State/DangoBrawlShopState");
DangoBrawlTrashTalkState_1 = require("./State/DangoBrawlTrashTalkState");
class DangoBrawlFsm extends CommonFSMManager_1.CommonFsmManager
{
    InitState()
    {
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.GameStart, new DangoBrawlGameStartState_1.DangoBrawlGameStartState);
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState, new DangoBrawlShopState_1.DangoBrawlShopState);
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.TrashTalkState, new DangoBrawlTrashTalkState_1.DangoBrawlTrashTalkState);
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.LoadingBattle, new DangoBrawlLoadingBattleState_1.DangoBrawlLoadingBattleState);
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState, new DangoBrawlFightingState_1.DangoBrawlFightingState);
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle, new DangoBrawlRoundSettleState_1.DangoBrawlRoundSettleState);
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle, new DangoBrawlFinalSettleState_1.DangoBrawlFinalSettleState);
        this.RegisterState(DangoBrawlDefine_1.EDangoBrawlFsmState.GameExit, new DangoBrawlGameExitState_1.DangoBrawlGameExitState);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.None, [DangoBrawlDefine_1.EDangoBrawlFsmState.GameStart]);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.GameStart, [DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState, DangoBrawlDefine_1.EDangoBrawlFsmState.LoadingBattle]);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState, [DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState, DangoBrawlDefine_1.EDangoBrawlFsmState.TrashTalkState, DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle]);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.TrashTalkState, [DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState]);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.LoadingBattle, [DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState]);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState, [DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle, DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState, DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle]);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle, [DangoBrawlDefine_1.EDangoBrawlFsmState.ShopState, DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle]);
        this.RegisterTransition(DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle, [DangoBrawlDefine_1.EDangoBrawlFsmState.GameExit])
    }
}
exports.DangoBrawlFsm = DangoBrawlFsm;
//# sourceMappingURL=DangoBrawlFsm.js.map
