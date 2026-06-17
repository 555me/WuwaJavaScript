"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleResultBonusStrategy = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballSettleResultStrategyBase_1 = require("./PinballSettleResultStrategyBase");
class PinballSettleResultBonusStrategy extends PinballSettleResultStrategyBase_1.PinballSettleResultStrategyBase {
    GetIsNeedProgressRewardView() {
        return !0
    }
    RefreshTitle() {
        this.Context.ShowSuccessTips("Pinball_BattleSettlement_Fail")
    }
    RefreshProgressRewards() {
        var e = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this.Context
            .GetOpenParam()
            .LevelId);
        if (e) {
            var t, r, l = [],
                s = [];
            for ([t, r] of e.ScoreLevelReward) l.push(t), s.push(r);
            this.Context.ShowProgressRewardList(this.Context.GetOpenParam()
                .Score, l, s)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "星弹奇游关卡配置不存在", ["LevelId", this
            .Context.GetOpenParam()
            .LevelId
        ])
    }
    RefreshButtons() {
        this.Context.BindRestartButton(), this.Context.BindBackButton()
    }
    OnClickBtnRestart(e) {
        this.Context.GetNeedAdjustFormation() ? this.OpenFormationView() : this.RestartImmediate(), e()
    }
    OnClickBtnBack(e) {
        this.Context.GetOpenParam()
            .Score >= ModelManager_1.ModelManager.PinballModel.ActivityData.GetLevelMaxScore(this.Context
                .GetOpenParam()
                .LevelId) ? this.OpenMainRootView() : ActivityControllerHolder_1.ActivityControllerHolder
            .PinballController.OpenLevelView(this.Context.GetOpenParam()
                .LevelId, !0), e()
    }
}
exports.PinballSettleResultBonusStrategy = PinballSettleResultBonusStrategy;
//# sourceMappingURL=PinballSettleResultBonusStrategy.js.map
