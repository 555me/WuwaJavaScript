"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventClientChangeTeamPosition = void 0;
const ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventClientChangeTeamPosition extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        const r = e.PositionId;
        ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady ? this.BXe(r) : this.L_d()
            .finally(() => {
                this.BXe(r)
            })
    }
    async L_d() {
        await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise
    }
    BXe(e) {
        for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0))
            if (ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(a.GetConfigId) === e) {
                ControllerHolder_1.ControllerHolder.SceneTeamController.RequestChangeRole(a
            .GetCreatureDataId());
                break
            } this.FinishExecute(!0)
    }
}
exports.LevelEventClientChangeTeamPosition = LevelEventClientChangeTeamPosition;
//# sourceMappingURL=LevelEventClientChangeTeamPosition.js.map
