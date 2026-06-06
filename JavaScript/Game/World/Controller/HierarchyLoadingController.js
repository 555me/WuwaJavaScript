"use strict";
var _a, EQualityHierarchyLevel;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HierarchyLoadingController = void 0;
const UE = require("ue"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Log_1 = require("../../../Core/Common/Log"),
    RenderModuleController_1 = require("../../Render/Manager/RenderModuleController"),
    Info_1 = require("../../../Core/Common/Info"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine");
! function(e) {
    e[e.Low = 0] = "Low", e[e.Medium = 1] = "Medium", e[e.High = 2] = "High", e[e.Highest = 3] = "Highest"
}(EQualityHierarchyLevel = EQualityHierarchyLevel || {});
class HierarchyLoadingController extends ControllerBase_1.ControllerBase {
    static zIp(e) {
        e = (Info_1.Info.IsPcOrGamepadPlatform() ? this.JIp : this.ZIp).get(e);
        return null != e && this.eTp.get(e) || []
    }
    static tTp() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 94, "触发datalayer切换");
        var e = UE.GameUserSettings.GetGameUserSettings();
        if (e) {
            var e = e.GetGameQualitySettingLevel(),
                r = this.zIp(e);
            for (const t of this.iTp) r.includes(t) ? RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(t, !1) : RenderModuleController_1.RenderModuleController.SetWorldPartitionDataLayerState(t, !0)
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 94, "GetGameUserSettings失败")
    }
    static OnInit() {
        return this.Ore(), !0
    }
    static OnClear() {
        return this.kre(), !0
    }
    static Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetImageQualityWithValue, this.SKo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EndTravelMap, this.qMg)
    }
    static kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetImageQualityWithValue, this.SKo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EndTravelMap, this.qMg)
    }
}
exports.HierarchyLoadingController = HierarchyLoadingController, (_a = HierarchyLoadingController).iTp = ["DataLayerRuntime_HideInLow", "DataLayerRuntime_HideInMedium", "DataLayerRuntime_HideInHigh"], HierarchyLoadingController.eTp = new Map([
    [EQualityHierarchyLevel.Low, [_a.iTp[0], _a.iTp[1], _a.iTp[2]]],
    [EQualityHierarchyLevel.Medium, [_a.iTp[1], _a.iTp[2]]],
    [EQualityHierarchyLevel.High, [_a.iTp[2]]]
]), HierarchyLoadingController.JIp = new Map([
    [0, EQualityHierarchyLevel.Low],
    [1, EQualityHierarchyLevel.Low],
    [2, EQualityHierarchyLevel.Low],
    [3, EQualityHierarchyLevel.Medium],
    [4, EQualityHierarchyLevel.High],
    [5, EQualityHierarchyLevel.Highest]
]), HierarchyLoadingController.ZIp = new Map([
    [0, EQualityHierarchyLevel.Low],
    [1, EQualityHierarchyLevel.Low],
    [2, EQualityHierarchyLevel.Low],
    [3, EQualityHierarchyLevel.Medium],
    [4, EQualityHierarchyLevel.High]
]), HierarchyLoadingController.SKo = e => {
    _a.tTp()
}, HierarchyLoadingController.qMg = () => {
    _a.tTp()
};
//# sourceMappingURL=HierarchyLoadingController.js.map