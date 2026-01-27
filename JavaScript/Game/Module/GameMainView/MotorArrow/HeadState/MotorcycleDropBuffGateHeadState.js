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
        super(...arguments), this.i4g = void 0, this.UAe = void 0, this.h4g = void 0
    }
    GetResourceId() {
        return "UiItem_WorldPosBuff1"
    }
    CreateHeadStateView(t, e, i) {
        var a = this.GetResourceId(),
            a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a);
        this.CreateThenShowByPathAsync(a, t, !0), this.i4g = e, this.h4g = i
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
        await super.OnBeforeStartAsync(), this.RefreshHeadStateRotation(), this.i4g && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), this.i4g.Desc[0], ...this.i4g.Desc[1]), t = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetBuffGateConfigById(this.i4g.BuffGateId), e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetMotorFightQuality(t.Quality), this.SetTextureByPath(e.DropBuffGateBg, this.GetTexture(0)), e = ConfigManager_1.ConfigManager.MotorcycleArrowConfig.GetCollectionTypeConfigById(t.Type), this.SetTextureByPath(e.DropBuffGateIcon, this.GetTexture(1)), this.UAe) && this.kCg(this.UAe)
    }
    UpdateByHeadInfo(t) {
        this.kCg(t.Location)
    }
    kCg(t) {
        var e;
        this.RootItem ? ((e = MathUtils_1.MathUtils.CommonTempVector).FromUeVector(t), this.RootItem?.SetUIRelativeLocation(e.ToUeVectorOld()), e = this.l4g(e), this.RootItem.SetUIItemScale(new UE.Vector(e, e, e))) : this.UAe = t
    }
    l4g(t) {
        var e = CameraController_1.CameraController.CameraLocation,
            e = Vector_1.Vector.DistSquared(e, t);
        return this.h4g ? this.h4g.GetFloatValue(e) : 1
    }
    RefreshHeadStateRotation() {
        var t = CameraController_1.CameraController.CameraRotator,
            e = MathUtils_1.MathUtils.CommonTempRotator;
        e.Yaw = t.Yaw + 90, e.Roll = t.Pitch - 90, e.Pitch = 0, this.RootItem.SetUIRelativeRotation(e.ToUeRotator())
    }
}
exports.MotorcycleDropBuffGateHeadState = MotorcycleDropBuffGateHeadState;
//# sourceMappingURL=MotorcycleDropBuffGateHeadState.js.map