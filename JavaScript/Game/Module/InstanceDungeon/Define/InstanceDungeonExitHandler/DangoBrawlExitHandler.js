"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlExitHandler = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlPauseView_1 = require("../../../Activity/ActivityContent/DangoBrawl/Views/Pause/DangoBrawlPauseView");
InstanceDungeonExitHandlerBase_1 = require("./InstanceDungeonExitHandlerBase");
class DangoBrawlExitHandler extends InstanceDungeonExitHandlerBase_1.InstanceDungeonExitHandlerBase
{
    Checker()
    {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 58 !== e.InstSubType)
    }
    HandleExit(e)
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetBattleFsm()?.GetCurrentStateType() === DangoBrawlDefine_1.EDangoBrawlFsmState.RoundSettle ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DangoBrawlGeneral_1028") : UiManager_1.UiManager.OpenView("DangoBrawlPauseView", DangoBrawlPauseView_1.EDangoBrawlPauseViewFrom.BattlePanel)
    }
}
exports.DangoBrawlExitHandler = DangoBrawlExitHandler;
//# sourceMappingURL=DangoBrawlExitHandler.js.map
