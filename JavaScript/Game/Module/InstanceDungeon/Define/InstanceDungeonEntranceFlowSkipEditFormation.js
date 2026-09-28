"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InstanceDungeonEntranceFlowSkipEditFormation = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
FormationController_1 = require("../../Formation/Controller/FormationController");
InstanceDungeonEntranceController_1 = require("../InstanceDungeonEntranceController");
InstanceDungeonEntranceFlowBase_1 = require("./InstanceDungeonEntranceFlowBase");
class InstanceDungeonEntranceFlowSkipEditFormation extends InstanceDungeonEntranceFlowBase_1.InstanceDungeonEntranceFlowBase
{
    OnCreate()
    {
        this.AddStep(() =>
        {
            UiManager_1.UiManager.OpenView("InstanceDungeonEntranceView")
        });
        this.AddStep(() =>
        {
            InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.EnterInstanceDungeonByAutoRole().then(n =>
            {
                FormationController_1.FormationController.CloseBattleTeamView(), n ? this.Reset() : this.RevertStep()
            }, () =>
            {})
        })
    }
}
exports.InstanceDungeonEntranceFlowSkipEditFormation = InstanceDungeonEntranceFlowSkipEditFormation;
//# sourceMappingURL=InstanceDungeonEntranceFlowSkipEditFormation.js.map
