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
class HierarchyLoadingController extends ControllerBase_1.ControllerBase
{
    static H7M()
    {
        var e;
        r = ModelManager_1.ModelManager.GameModeModel.MapConfig.MapId;
        return !!this.j7M.has(r) && (void 0 === (r = this.j7M.get(r)) || (e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2), r.has(e)))
    }
    static XRp(e)
    {
        var r = Info_1.Info.IsPcOrGamepadPlatform();
        let a = r ? this.YRp : this.zRp;
        r = (a = this.H7M() ? r ? this.$7M : this.W7M : a).get(e);
        return null != r && this.JRp.get(r) || []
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
exports.HierarchyLoadingController = HierarchyLoadingController, (_a = HierarchyLoadingController).eLp = ["DataLayerRuntime_HideInLow", "DataLayerRuntime_HideInMedium", "DataLayerRuntime_HideInHigh"];
HierarchyLoadingController.JRp = new Map([[EQualityHierarchyLevel.Low, [_a.eLp[0], _a.eLp[1], _a.eLp[2]]], [EQualityHierarchyLevel.Medium, [_a.eLp[1], _a.eLp[2]]], [EQualityHierarchyLevel.High, [_a.eLp[2]]]]);
HierarchyLoadingController.YRp = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Medium], [3, EQualityHierarchyLevel.High], [4, EQualityHierarchyLevel.Highest], [5, EQualityHierarchyLevel.Highest]]);
HierarchyLoadingController.zRp = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Medium], [3, EQualityHierarchyLevel.High], [4, EQualityHierarchyLevel.Highest]]), HierarchyLoadingController.$7M = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Low], [3, EQualityHierarchyLevel.Medium], [4, EQualityHierarchyLevel.High], [5, EQualityHierarchyLevel.Highest]]);
HierarchyLoadingController.W7M = new Map([[0, EQualityHierarchyLevel.Low], [1, EQualityHierarchyLevel.Low], [2, EQualityHierarchyLevel.Low], [3, EQualityHierarchyLevel.Medium], [4, EQualityHierarchyLevel.High]]);
HierarchyLoadingController.j7M = new Map([[WXSG_MAPID, void 0]]);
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
