"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballSettleResultStrategyBase = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    PinballBattleSubController_1 = require("../../../../../../KuroSimpleCombat/PB/PinballBattleSubController"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
class PinballSettleResultStrategyBase {
    constructor() {
        this.Context = void 0
    }
    RestartImmediate() {
        var e = [],
            t = this.Context.GetOpenParam()
            .LevelId,
            i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(t);
        if (i) {
            if (0 === i.TrailRole.length)
                for (const r of this.Context.GetOpenParam()
                        .Roles.keys()) e.push(r);
            PinballBattleSubController_1.PinballBattleSubController.RequestEnterInst(t, e)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "星弹奇游关卡配置不存在", ["LevelId", t])
    }
    OpenFormationView() {
        var e = {
            LevelId: this.Context.GetOpenParam()
                .LevelId,
            IfReturnToPinballMainView: !0
        };
        UiManager_1.UiManager.OpenView("PinballFormationView", e)
    }
    OpenMainRootView() {
        ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenMainRootView({
            ChildView: "PinballMainView",
            IsFromInstanceDungeon: !0
        })
    }
}
exports.PinballSettleResultStrategyBase = PinballSettleResultStrategyBase;
//# sourceMappingURL=PinballSettleResultStrategyBase.js.map
