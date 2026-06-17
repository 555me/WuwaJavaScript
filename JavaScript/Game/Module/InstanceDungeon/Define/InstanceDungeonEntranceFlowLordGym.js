"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InstanceDungeonEntranceFlowLordGym = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    EditBattleTeamController_1 = require("../../EditBattleTeam/EditBattleTeamController"),
    LordGymDefine_1 = require("../../LordGym/LordGymDefine"),
    InstanceDungeonEntranceFlowBase_1 = require("./InstanceDungeonEntranceFlowBase");
class InstanceDungeonEntranceFlowLordGym extends InstanceDungeonEntranceFlowBase_1.InstanceDungeonEntranceFlowBase {
    OnCreate() {
        this.AddStep(() => {
            var e;
            ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() ? (e = {
                        LordEntranceSetId: LordGymDefine_1.THIRD_VIES_PARAM,
                        LordEntranceId: ModelManager_1.ModelManager.LordGymModel.EntranceEntityId,
                        IsPlaySpecialSequence: !0
                    }, ControllerHolder_1.ControllerHolder.TowerController.ClearAllHatredInTower(),
                    UiManager_1.UiManager.OpenView("LordGymThirdDifficultySelectView", e)) :
                ModelManager_1.ModelManager.LordGymModel.SkipBossSelectInFlow ? (ModelManager_1
                    .ModelManager.LordGymModel.SkipBossSelectInFlow = !1, e = {
                        LordEntranceSetId: LordGymDefine_1.THIRD_VIES_PARAM,
                        LordEntranceId: ModelManager_1.ModelManager.LordGymModel.EntranceEntityId,
                        IsPlaySpecialSequence: !0
                    }, UiManager_1.UiManager.OpenView("LordGymThirdDifficultySelectView", e)) : (e = {
                    EntranceSetId: LordGymDefine_1.THIRD_VIES_PARAM,
                    IsPlaySpecialSequence: !0,
                    NeedBlackScreenAnim: !1
                }, UiManager_1.UiManager.OpenView("LordGymThirdBossSelectView", e))
        }), this.AddStep(() => {
            ControllerHolder_1.ControllerHolder.EditBattleTeamController.PlayerOpenEditBattleTeamView(
                ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId, !1, !0, !0)
        }), this.AddStep(() => {
            UiManager_1.UiManager.IsViewOpen("EditBattleTeamView") ? ControllerHolder_1.ControllerHolder
                .InstanceDungeonEntranceController.EnterInstanceDungeon()
                .then(e => {
                    EditBattleTeamController_1.EditBattleTeamController.CloseEditBattleTeamView(),
                        e ? this.Reset() : this.RevertStep()
                }, () => {}) : this.RevertStep()
        })
    }
}
exports.InstanceDungeonEntranceFlowLordGym = InstanceDungeonEntranceFlowLordGym;
//# sourceMappingURL=InstanceDungeonEntranceFlowLordGym.js.map
