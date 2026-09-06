"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InstanceDungeonEntranceFlowMowingRisk = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
FormationController_1 = require("../../Formation/Controller/FormationController");
InstanceDungeonEntranceController_1 = require("../InstanceDungeonEntranceController");
MowingRiskInstanceDungeonViewModel_1 = require("../InstanceDungeonViewModel/MowingRiskInstanceDungeonViewModel");
InstanceDungeonEntranceFlowBase_1 = require("./InstanceDungeonEntranceFlowBase");
class InstanceDungeonEntranceFlowMowingRisk extends InstanceDungeonEntranceFlowBase_1.InstanceDungeonEntranceFlowBase
{
    OnCreate()
    {
        this.AddStep(() =>
        {
            var n = new MowingRiskInstanceDungeonViewModel_1.MowingRiskInstanceDungeonViewModel;
            UiManager_1.UiManager.OpenView("InstanceDungeonEntranceView", n)
        });
        this.AddStep(() =>
        {
            FormationController_1.FormationController.OpenBattleTeamView(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId)
        });
        this.AddStep(() =>
        {
            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.EnterInstanceDungeon().then(n =>
            {
                FormationController_1.FormationController.CloseBattleTeamView(), n ? this.Reset() : this.RevertStep()
            }, () =>
            {})
        })
    }
}
exports.InstanceDungeonEntranceFlowMowingRisk = InstanceDungeonEntranceFlowMowingRisk;
//# sourceMappingURL=InstanceDungeonEntranceFlowMowingRisk.js.map
