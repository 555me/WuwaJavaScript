"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleBuffGateHeadState = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleBuffGateHeadState extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.t5g = void 0, this.UAe = void 0
    }
    GetResourceId() {
        return "UiItem_WorldPosBuff2"
    }
    CreateHeadStateView(e, t) {
        var a = this.GetResourceId(),
            a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a);
        this.CreateThenShowByPathAsync(a, e, !0), this.t5g = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e;
        await super.OnBeforeStartAsync(), this.RefreshHeadStateRotation(), this.t5g && (LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), this.t5g.Desc[0], ...this.t5g.Desc[1]), e = ConfigManager_1
            .ConfigManager.MotorcycleArrowConfig.GetBuffGateConfigById(this.t5g.BuffGateId), e =
            ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightQuality(e.Quality), this
            .SetTextureByPath(e.DoorBuffGateBg, this.GetTexture(0)), this.UAe) && this.LCg(this.UAe)
    }
    UpdateByHeadInfo(e) {
        this.LCg(e.Location)
    }
    LCg(e) {
        var t;
        this.RootItem ? ((t = MathUtils_1.MathUtils.CommonTempVector)
            .FromUeVector(e), this.RootItem?.SetUIRelativeLocation(t.ToUeVectorOld())) : this.UAe = e
    }
    RefreshHeadStateRotation() {
        var e = CameraController_1.CameraController.MainModel.CameraRotator,
            t = MathUtils_1.MathUtils.CommonTempRotator;
        t.Yaw = e.Yaw + 90, t.Roll = e.Pitch - 90, t.Pitch = 0, this.RootItem.SetUIRelativeRotation(t
            .ToUeRotator())
    }
}
exports.MotorcycleBuffGateHeadState = MotorcycleBuffGateHeadState;
//# sourceMappingURL=MotorcycleBuffGateHeadState.js.map
