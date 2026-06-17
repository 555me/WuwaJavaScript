"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleResultDailyStrategy = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballSettleResultStrategyBase_1 = require("./PinballSettleResultStrategyBase");
class PinballSettleResultDailyStrategy extends PinballSettleResultStrategyBase_1.PinballSettleResultStrategyBase {
    GetIsNeedRewardView() {
        return this.Context.GetOpenParam()
            .IsWin
    }
    GetIsNeedDialogView() {
        return !this.Context.GetOpenParam()
            .IsWin
    }
    GetIsNeedFailTipsView() {
        return !this.Context.GetOpenParam()
            .IsWin
    }
    RefreshRewards() {
        var e;
        this.Context.GetOpenParam()
            .IsWin && (e = ModelManager_1.ModelManager.PinballModel.ActivityData.GetCurDailyRewardDropId(), e =
                ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e), this.Context
                .ShowRewards(e))
    }
    RefreshButtons() {
        this.Context.BindRestartButton(), this.Context.BindBackButton()
    }
    OnClickBtnRestart(e) {
        this.Context.GetNeedAdjustFormation() ? this.OpenFormationView() : this.RestartImmediate(), e()
    }
    OnClickBtnBack(e) {
        this.Context.GetOpenParam()
            .IsWin ? this.OpenMainRootView() : ActivityControllerHolder_1.ActivityControllerHolder
            .PinballController.OpenDailyLevelView(!0), e()
    }
}
exports.PinballSettleResultDailyStrategy = PinballSettleResultDailyStrategy;
//# sourceMappingURL=PinballSettleResultDailyStrategy.js.map
