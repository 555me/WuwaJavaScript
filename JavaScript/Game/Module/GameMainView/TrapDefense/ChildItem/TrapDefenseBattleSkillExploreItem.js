"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBattleSkillExploreItem = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    BattleSkillExploreItem_1 = require("../../../BattleUi/Views/BattleSkillExploreItem"),
    TrapDefenseRouletteMainViewProxy_1 = require("../../../Roulette/ViewProxy/TrapDefenseRouletteMainViewProxy");
class TrapDefenseBattleSkillExploreItem extends BattleSkillExploreItem_1.BattleSkillExploreItem {
    OpenRouletteMainView(e) {
        var l = new TrapDefenseRouletteMainViewProxy_1.TrapDefenseRouletteMainViewProxy;
        l.TouchId = e, ControllerHolder_1.ControllerHolder.RouletteController.OpenRouletteMainView(l)
    }
}
exports.TrapDefenseBattleSkillExploreItem = TrapDefenseBattleSkillExploreItem;
//# sourceMappingURL=TrapDefenseBattleSkillExploreItem.js.map
