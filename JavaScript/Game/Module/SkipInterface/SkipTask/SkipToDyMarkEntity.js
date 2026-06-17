"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkipToDyMarkEntity = void 0;
const Log_1 = require("../../../../Core/Common/Log");
LevelGeneralController_1 = require("../../../LevelGamePlay/LevelGeneralController");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
MapController_1 = require("../../Map/Controller/MapController");
MapDefine_1 = require("../../Map/MapDefine");
WorldMapController_1 = require("../../WorldMap/WorldMapController");
SkipTask_1 = require("./SkipTask");
class SkipToDyMarkEntity extends SkipTask_1.SkipTask
{

    OnRun(e, r, o)
    {

        o && "0" !== o && "None" !== o && !LevelGeneralController_1.LevelGeneralController.CheckCondition(o, void 0) ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("FunctionDisable") : (o = Number(e); e = Number(r); r = ModelManager_1.ModelManager.WorldMapModel.SearchMarkMapConfigId(o), ModelManager_1.ModelManager.CreatureModel.GetEntityData(e, r)?.Transform?.Pos ? (o = new MapDefine_1.DynamicMarkCreateInfo(
        {

            TrackTarget: e,
            MarkConfigId: o,
            MarkType: 7,
            DestroyOnUnTrack: !0,
            MapAndDungeonInfo:
            {

                MapConfigId: r
            }
        }); o = ModelManager_1.ModelManager.MapModel.CreateMapMark(o), MapController_1.MapController.RequestTrackMapMark(
        {

            MarkType: 7,
            MarkId: o,
            Track: !0,
            TrackMode: 0
        }); o = {

            MarkId: o,
            MarkType: 7
        }, WorldMapController_1.WorldMapController.OpenView(2, !1, o)) : Log_1.Log.CheckError() && Log_1.Log.Error("SkipInterface", 43, "实体或实体位置为空", ["entityId", e], ["mapId", r]));
        this.Finish()
    }
}
exports.SkipToDyMarkEntity = SkipToDyMarkEntity;
//# sourceMappingURL=SkipToDyMarkEntity.js.map
