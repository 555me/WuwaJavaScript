"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleScoreController = void 0;
const ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../Core/Net/Net");
ModelManager_1 = require("../../../Manager/ModelManager");
class BattleScoreController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return Net_1.Net.Register(17365; this.pIn), Net_1.Net.Register(20406; this.cul), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(17365), Net_1.Net.UnRegister(20406), !0
    }
}(exports.BattleScoreController = BattleScoreController).pIn = e =>
{
    ModelManager_1.ModelManager.BattleScoreModel?.HandleBattleScoreNotify(e)
};
BattleScoreController.cul = e =>
{
    ModelManager_1.ModelManager.BattleScoreModel?.HandleBattleScoreEnableNotify(e)
};
//# sourceMappingURL=BattleScoreController.js.map
