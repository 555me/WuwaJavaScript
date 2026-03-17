"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopSubConditionDataBase = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    WorldMapController_1 = require("../../../../WorldMap/WorldMapController");
class CoopSubConditionDataBase {
    constructor(r, a) {
        this.Id = 0, this.Current = 0, this.Target = 0, this.TaskType = 0, this.Title = "", this.OnJumpClick = () => {}, this.Id = r, this.TaskType = a
    }
    IsShowJumpBtn() {
        return !1
    }
    IsTaskDone() {
        return !1
    }
    RefreshData(r) {}
    JumpMapMark(r, a) {
        var e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(a),
            a = (ModelManager_1.ModelManager.MapModel.CreateTempMapMark(a), {
                MarkId: a,
                MarkType: e.ObjectType
            });
        WorldMapController_1.WorldMapController.OpenView(2, !1, a)
    }
}
exports.CoopSubConditionDataBase = CoopSubConditionDataBase;
//# sourceMappingURL=CoopSubConditionDataBase.js.map