"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HudUnitController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    HudUnitManager_1 = require("./HudUnitManager");
class HudUnitController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return !0
    }
    static OnClear() {
        return HudUnitManager_1.HudUnitManager.Clear(), HudUnitController.fZg.clear(), !0
    }
    static OnLeaveLevel() {
        return HudUnitManager_1.HudUnitManager.Clear(), HudUnitController.fZg.clear(), !0
    }
    static OnTick(e) {
        HudUnitManager_1.HudUnitManager.Tick(e)
    }
    static OnAfterTick(e) {
        HudUnitManager_1.HudUnitManager.AfterTick(e)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this
                .OnInputControllerChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnEnterVehicle, this.OnEnterVehicle), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnLeaveVehicle, this.OnLeaveVehicle), ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .AddCallback(17, this.iJe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this
                .OnInputControllerChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnEnterVehicle, this.OnEnterVehicle), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnLeaveVehicle, this.OnLeaveVehicle), ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .RemoveCallback(17, this.iJe)
    }
    static TryCreateHud(e) {
        var t;
        ModelManager_1.ModelManager.GameModeModel.WorldDone ? (t = HudUnitManager_1.HudUnitManager
            .HudUnitHandleClassMap.get(e)) && HudUnitManager_1.HudUnitManager.TryNew(t) : (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Battle", 17, "WorldDone前不允许打开hud, 缓存起来"), this.fZg.add(e))
    }
    static TryDestroyHud(e) {
        this.fZg.delete(e) || (e = HudUnitManager_1.HudUnitManager.HudUnitHandleClassMap.get(e)) &&
            HudUnitManager_1.HudUnitManager.Destroy(e)
    }
}
exports.HudUnitController = HudUnitController, (_a = HudUnitController)
    .fZg = new Set, HudUnitController.iJe = () => {
        var e = UiLayer_1.UiLayer.GetBattleViewUnit(1),
            t = UiLayer_1.UiLayer.GetBattleViewUnit(3),
            n = ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(17);
        if (e.SetUIActive(n), t.SetUIActive(n), n)
            if (ModelManager_1.ModelManager.GameModeModel.WorldDone) {
                if (HudUnitManager_1.HudUnitManager.ShowHud(), 0 < HudUnitController.fZg.size) {
                    for (const a of HudUnitController.fZg) {
                        var r = HudUnitManager_1.HudUnitManager.HudUnitHandleClassMap.get(a);
                        r && HudUnitManager_1.HudUnitManager.TryNew(r)
                    }
                    HudUnitController.fZg.clear()
                }
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17, "WorldDone前不允许打开hud");
        else HudUnitManager_1.HudUnitManager.HideHud()
    }, HudUnitController.OnInputControllerChange = (e, t) => {
        HudUnitManager_1.HudUnitManager.RefreshHudOnInputControllerChanged(e, t)
    }, HudUnitController.OnEnterVehicle = e => {
        e.IsRolePassenger(!0) && ModelManager_1.ModelManager.TreasureHuntModel?.IsEnableCompassTrack(e.VehicleType) &&
            _a.TryCreateHud(5)
    }, HudUnitController.OnLeaveVehicle = e => {
        e.IsRolePassenger(!0) && ModelManager_1.ModelManager.TreasureHuntModel?.IsEnableCompassTrack(e.VehicleType) &&
            _a.TryDestroyHud(5)
    };
//# sourceMappingURL=HudUnitController.js.map
