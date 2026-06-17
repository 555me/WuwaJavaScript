"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleResultNormalStrategy = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballSettleResultStrategyBase_1 = require("./PinballSettleResultStrategyBase");
class PinballSettleResultNormalStrategy extends PinballSettleResultStrategyBase_1.PinballSettleResultStrategyBase {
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
    RefreshStarLayout() {
        this.Context.GetOpenParam()
            .IsWin && this.Context.ShowStarLayout(this.Context.GetOpenParam()
                .StarInfo)
    }
    RefreshRewards() {
        var e;
        this.Context.GetOpenParam()
            .IsWin && (this.Context.GetOpenParam()
                .IsFirstPass ? (e = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this
                    .Context.GetOpenParam()
                    .LevelId)) ? (e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e
                    .FirstClearDropId), this.Context.ShowRewards(e)) : Log_1.Log.CheckError() && Log_1.Log
                .Error("PinballBattle", 87, "星弹奇游关卡配置不存在", ["LevelId", this.Context.GetOpenParam()
                    .LevelId
                ]) : this.Context.ShowRewardsGot())
    }
    RefreshButtons() {
        this.Context.BindRestartButton();
        var e = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this.Context
            .GetOpenParam()
            .LevelId);
        this.Context.GetOpenParam()
            .IsWin && e && 0 < e.NextLevelId ? this.Context.BindNextButton() : this.Context.BindBackButton()
    }
    OnClickBtnRestart(e) {
        this.Context.GetNeedAdjustFormation() ? this.OpenFormationView() : this.RestartImmediate(), e()
    }
    OnClickBtnNext(e) {
        var t = this.Context.GetOpenParam()
            .LevelId,
            i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t);
        i ? 0 === i.NextLevelId ? Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87,
                "星弹奇游关卡配置不存在下一关", ["LevelId", t]) : (ActivityControllerHolder_1.ActivityControllerHolder
                .PinballController.OpenLevelView(i.NextLevelId, !0), e()) : Log_1.Log.CheckError() && Log_1.Log
            .Error("PinballBattle", 87, "星弹奇游关卡配置不存在", ["LevelId", t])
    }
    OnClickBtnBack(e) {
        ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenLevelView(this.Context
            .GetOpenParam()
            .LevelId, !0), e()
    }
}
exports.PinballSettleResultNormalStrategy = PinballSettleResultNormalStrategy;
//# sourceMappingURL=PinballSettleResultNormalStrategy.js.map
