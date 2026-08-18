"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseExitHandler = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
TowerDefenceController_1 = require("../../../TowerDefence/TowerDefenceController");
TowerDefenceDefine_1 = require("../../../TowerDefence/TowerDefenceDefine");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class TowerDefenseExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{
    Checker()
    {
        return TowerDefenceController_1.TowerDefenseController.CheckInInstanceDungeon()
    }
    HandleExit(e)
    {
        var n = TowerDefenceController_1.TowerDefenseController.CheckInBossRushInstance();
        n = {
            TextTitle: TowerDefenceDefine_1.EXIT_POPUP_TITLE,
            TextTips: n ? TowerDefenceDefine_1.EXIT_POPUP_TIPS_MULTI : TowerDefenceDefine_1.EXIT_POPUP_TIPS_SINGLE,
            TextTipsArgs: n ? [ModelManager_1.ModelManager.BattleScoreModel.GetCurScore()] : void 0,
            TextContent: TowerDefenceDefine_1.EXIT_POPUP_CONTENT,
            ConfirmBack: () =>
            {
                TowerDefenceController_1.TowerDefenseController.RequestChallengeQuit()
            }
        };
        UiManager_1.UiManager.OpenView("TowerDefensePopupView", n)
    }
}
exports.TowerDefenseExitHandler = TowerDefenseExitHandler;
//# sourceMappingURL=TowerDefenseExitHandler.js.map
