"use strict";
var _a, EQualityHierarchyLevel;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HierarchyLoadingController = void 0;
const UE = require("ue");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Log_1 = require("../../../Core/Common/Log");
RenderModuleController_1 = require("../../Render/Manager/RenderModuleController");
Info_1 = require("../../../Core/Common/Info");
EventSystem_1 = require("../../Common/Event/EventSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
ModelManager_1 = require("../../Manager/ModelManager");
WXSG_MAPID = (! function (e)
{
    e[e.Low = 0] = "Low";
    e[e.Medium = 1] = "Medium";
    e[e.High = 2] = "High";
    e[e.Highest = 3] = "Highest"
}(EQualityHierarchyLevel = EQualityHierarchyLevel ||
{}), 912);
MAIN_WORLD_MAPID = 8;
class HierarchyLoadingController extends ControllerBase_1.ControllerBase
{
    static H7M()
    {
        var e = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
        r = Info_1.Info.IsMobilePlatform() ? this.NHM : this.j7M;
        return !!r.has(e) && (void 0 === (r = r.get(e)) || (e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2), r.has(e)))
    }
    static VHM()
    {
        var e;
        return ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId === MAIN_WORLD_MAPID && (e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2); this.HHM.includes(e))
    }
    static XRp(e)
    {
        var r = Info_1.Info.IsPcOrGamepadPlatform();
        a = this.H7M();
        let i = r ? this.YRp : this.zRp;
        a = (i = a ? Info_1.Info.IsMobilePlatform() && this.VHM() ? this.jHM : r ? this.$7M : this.W7M : i).get(e);
        return null != a && this.JRp.get(a) || []
    }
    static ZRp()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 95, "触发datalayer切换");
        var e = UE.GameUserSettings.GetGameUserSettings();
        if (e)
        {
            var e = e.GetGameQualitySettingLevel();
            r = this.XRp(e);
            for (const a of this.eLp) r.includes(a) ? RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(a, !1) : RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(a, !0)
        }
        else Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 95, "GetGameUserSettings失败")
    }
    static OnInit()
    {
        return this.Ore(), !0
    }
    static OnClear()
    {
        return this.kre(), !0
    }
    static Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetImageQualityWithValue; this.SKo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EndTravelMap; this.qMg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeArea; this.Hje)
    }
    static kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetImageQualityWithValue; this.SKo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EndTravelMap; this.qMg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeArea; this.Hje)
    }
}
exports.HierarchyLoadingController = HierarchyLoadingController, (_a = HierarchyLoadingController).HHM = [44001, 44002, 44003, 44004];
HierarchyLoadingController.eLp = ["DataLayerRuntime_HideInLow", "DataLayerRuntime_HideInMedium", "DataLayerRuntime_HideInHigh"];
HierarchyLoadingController.JRp = new Map([[EQualityHierarchyLevel.Low, [_a.eLp[0], _a.eLp[1], _a.eLp[2]]], [EQualityHierarchyLevel.Medium, [_a.eLp[1], _a.eLp[2]]], [EQualityHierarchyLevel.High, [_a.eLp[2]]]]);
HierarchyLoadingController.YRp = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Medium], [3, EQualityHierarchyLevel.High], [4, EQualityHierarchyLevel.Highest], [5, EQualityHierarchyLevel.Highest]]);
HierarchyLoadingController.zRp = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Medium], [3, EQualityHierarchyLevel.High], [4, EQualityHierarchyLevel.Highest]]), HierarchyLoadingController.$7M = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Low], [3, EQualityHierarchyLevel.Medium], [4, EQualityHierarchyLevel.High], [5, EQualityHierarchyLevel.Highest]]);
HierarchyLoadingController.W7M = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Low], [3, EQualityHierarchyLevel.Medium], [4, EQualityHierarchyLevel.High]]);
HierarchyLoadingController.jHM = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Low], [3, EQualityHierarchyLevel.High], [4, EQualityHierarchyLevel.Highest]]);
HierarchyLoadingController.j7M = new Map([[WXSG_MAPID, void 0]]);
HierarchyLoadingController.NHM = new Map([[WXSG_MAPID, void 0], [MAIN_WORLD_MAPID, new Set([44001, 44002, 44003, 44004])]]);
HierarchyLoadingController.SKo = e =>
{
    _a.ZRp()
};
HierarchyLoadingController.qMg = () =>
{
    _a.ZRp()
};
HierarchyLoadingController.Hje = (e, r) =>
{
    _a.ZRp()
};
//# sourceMappingURL=HierarchyLoadingController.js.map
