"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleMainViewProxy = void 0;
const GameMainViewProxy_1 = require("../GameMainViewProxy"),
    PinballBattleMainBattlePanel_1 = require("./ChildPanel/Battle/PinballBattleMainBattlePanel");
class PinballBattleMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy {
    constructor() {
        super(...arguments), this.BattlePanel = void 0
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.NdC()])
    }
    async NdC() {
        this.BattlePanel = await this.CreateChildPanel("UiItem_FlipperMainBattle", this.View.GetContentPanel(), PinballBattleMainBattlePanel_1.PinballBattleMainBattlePanel, !0, !0, 17)
    }
}
exports.PinballBattleMainViewProxy = PinballBattleMainViewProxy;
//# sourceMappingURL=PinballBattleMainViewProxy.js.map