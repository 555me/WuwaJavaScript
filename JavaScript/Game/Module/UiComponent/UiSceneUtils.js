"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiSceneUtils = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../GlobalData");
class UiSceneUtils {
    static SetSceneFloorReflection(e, a) {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsQualcommGpu() && Info_1.Info.IsPcPlatform() ? UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.Kuro.EnablePlanarReflection 0") : this.Jeh === e && !a || ((this.Jeh = e) ? UE
                .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.Kuro.EnablePlanarReflection 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                    .GlobalData.World, "r.Kuro.EnablePlanarReflection 0"))
    }
}(exports.UiSceneUtils = UiSceneUtils)
.Jeh = !0;
//# sourceMappingURL=UiSceneUtils.js.map
