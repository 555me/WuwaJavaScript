"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InstanceDungeonEntranceFlowTrapDefense = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    InstanceDungeonEntranceController_1 = require("../InstanceDungeonEntranceController"),
    BaseInstanceDungeonViewModel_1 = require("../InstanceDungeonViewModel/BaseInstanceDungeonViewModel"),
    InstanceDungeonEntranceFlowBase_1 = require("./InstanceDungeonEntranceFlowBase");
class InstanceDungeonEntranceFlowTrapDefense extends InstanceDungeonEntranceFlowBase_1.InstanceDungeonEntranceFlowBase {
    OnCreate() {
        this.AddStep(() => {
            var e = new BaseInstanceDungeonViewModel_1.BaseInstanceDungeonViewModel;
            UiManager_1.UiManager.OpenView("InstanceDungeonEntranceView", e)
        }), this.AddStep(() => {
            ControllerHolder_1.ControllerHolder.EditBattleTeamController.PlayerOpenEditBattleTeamView(
                ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId)
        }), this.AddStep(() => {
            var e = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId,
                e = (ModelManager_1.ModelManager.TrapDefenseModel?.LevelDataFromInstIdMap.get(e))
                ?.Config?.Id ?? 1;
            ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.BVu = {
                    v9n: e,
                    Wod: !1
                }, InstanceDungeonEntranceController_1.InstanceDungeonEntranceController
                .EnterInstanceDungeon()
                .then(e => {
                    ControllerHolder_1.ControllerHolder.EditBattleTeamController
                        .CloseEditBattleTeamView(), e ? this.Reset() : this.RevertStep()
                }, () => {})
        })
    }
}
exports.InstanceDungeonEntranceFlowTrapDefense = InstanceDungeonEntranceFlowTrapDefense;
//# sourceMappingURL=InstanceDungeonEntranceFlowTrapDefense.js.map
