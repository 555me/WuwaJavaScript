"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBattleGuideManager = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    TrapDefenseBattleGuideData_1 = require("./TrapDefenseBattleGuideData");
class TrapDefenseBattleGuideManager {
    static Initialize() {}
    static Clear() {
        this.W_d.clear()
    }
    static RegisterBehaviorTreeGuideData(e) {
        var t;
        e.IsConstrained ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefenseBattle", 10, "注册塔防行为约束", ["Type", e
                .DisableOperation.Type
            ]), (t = new TrapDefenseBattleGuideData_1.TrapDefenseBattleGuideData)
            .BanType = e.DisableOperation.Type, t.Tips = e.TidPromptTxt, this.W_d.set(e.DisableOperation.Type,
                t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefenseBattle", 10, "删除塔防行为约束", ["Type", e
            .DisableOperation.Type
        ]), this.W_d.delete(e.DisableOperation.Type))
    }
    static CheckCanExecuteAndShowFailTips(e) {
        return this.W_d.size <= 0 || !(e = this.W_d.get(e)) || (ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId(e.Tips), !1)
    }
}(exports.TrapDefenseBattleGuideManager = TrapDefenseBattleGuideManager)
.W_d = new Map;
//# sourceMappingURL=TrapDefenseBattleGuideManager.js.map
