"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopSubConditionDataBase = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    MapDefine_1 = require("../../../../Map/MapDefine"),
    WorldMapController_1 = require("../../../../WorldMap/WorldMapController");
class CoopSubConditionDataBase {
    constructor(e, r) {
        this.Id = 0, this.Current = 0, this.Target = 0, this.TaskType = 0, this.Title = "", this.OnJumpClick = () => {}, this.Id = e, this.TaskType = r
    }
    IsShowJumpBtn() {
        return !1
    }
    IsTaskDone() {
        return !1
    }
    RefreshData(e) {}
    JumpMapMark(e, r) {
        var a = ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(r);
        a && a.EntityConfigId && (a = a.EntityConfigId, ModelManager_1.ModelManager.CreatureModel.GetEntityData(a, e)?.Transform?.Pos ? (a = new MapDefine_1.DynamicMarkCreateInfo({
            TrackTarget: a,
            MarkConfigId: r,
            MarkType: 7,
            DestroyOnUnTrack: !0,
            MapAndDungeonInfo: {
                MapConfigId: e
            }
        }), r = {
            MarkId: ModelManager_1.ModelManager.MapModel.CreateMapMark(a),
            MarkType: 7
        }, WorldMapController_1.WorldMapController.OpenView(2, !1, r)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 43, "没有找到实体"))
    }
}
exports.CoopSubConditionDataBase = CoopSubConditionDataBase;
//# sourceMappingURL=CoopSubConditionDataBase.js.map