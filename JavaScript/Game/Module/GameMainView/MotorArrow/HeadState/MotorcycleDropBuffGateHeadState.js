"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDropBuffGateHeadState = void 0;
const UE = require("ue"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorcycleDropBuffGateHeadState extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.t5g = void 0, this.UAe = void 0, this.aWg = void 0
    }
    GetResourceId() {
        return "UiItem_WorldPosBuff1"
    }
    CreateHeadStateView(t, e, i) {
        var a = this.GetResourceId(),
            a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a);
        this.CreateThenShowByPathAsync(a, t, !0), this.t5g = e, this.aWg = i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var t, e;
        await super.OnBeforeStartAsync(), this.RefreshHeadStateRotation(), this.t5g && (LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), this.t5g.Desc[0], ...this.t5g.Desc[1]), t = ConfigManager_1
            .ConfigManager.MotorcycleArrowConfig.GetBuffGateConfigById(this.t5g.BuffGateId), e =
            ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightQuality(t.Quality), this
            .SetTextureByPath(e.DropBuffGateBg, this.GetTexture(0)), e = ConfigManager_1.ConfigManager
            .MotorcycleArrowConfig.GetCollectionTypeConfigById(t.Type), this.SetTextureByPath(e
                .DropBuffGateIcon, this.GetTexture(1)), this.UAe) && this.LCg(this.UAe)
    }
    UpdateByHeadInfo(t) {
        this.LCg(t.Location)
    }
    LCg(t) {
        var e;
        this.RootItem ? ((e = MathUtils_1.MathUtils.CommonTempVector)
            .FromUeVector(t), this.RootItem?.SetUIRelativeLocation(e.ToUeVectorOld()), e = this.hWg(e), this
            .RootItem.SetUIItemScale(new UE.Vector(e, e, e))) : this.UAe = t
    }
    hWg(t) {
        var e = CameraController_1.CameraController.MainModel.CameraLocation,
            e = Vector_1.Vector.DistSquared(e, t);
        return this.aWg ? this.aWg.GetFloatValue(e) : 1
    }
    RefreshHeadStateRotation() {
        var t = CameraController_1.CameraController.MainModel.CameraRotator,
            e = MathUtils_1.MathUtils.CommonTempRotator;
        e.Yaw = t.Yaw + 90, e.Roll = t.Pitch - 90, e.Pitch = 0, this.RootItem.SetUIRelativeRotation(e
            .ToUeRotator())
    }
}
exports.MotorcycleDropBuffGateHeadState = MotorcycleDropBuffGateHeadState;
//# sourceMappingURL=MotorcycleDropBuffGateHeadState.js.map
