"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographQuickModel = exports.FightCameraHandler = exports.PhotoCameraHandler = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../Camera/CameraController"),
    Global_1 = require("../../Global"),
    InputEnums_1 = require("../../Input/InputEnums"),
    PhotographDefine_1 = require("../Photograph/PhotographDefine");
class PhotoCameraHandler {
    Clear() {}
    AddPitchInput(e) {}
    AddYawInput(e) {}
    ApplyCameraDelta() {}
    SetFov(e) {}
    GetCameraInitializeFov() {
        return 0
    }
}
class FightCameraHandler extends(exports.PhotoCameraHandler = PhotoCameraHandler) {
    constructor() {
        super(...arguments), this.x4p = 0, this.BQd = 60, this.kQd = 90, this.dUo = 0, this.mUo = 0, this.B4p = 0, this.k4p = 0
    }
    Init(e) {
        e = e.CameraComponent;
        this.x4p = e.FieldOfView, this.B4p = CommonParamById_1.configCommonParamById.GetIntConfig("CameraSourceMaxPitch"), this.k4p = CommonParamById_1.configCommonParamById.GetIntConfig("CameraSourceMinPitch"), this.BQd = CommonParamById_1.configCommonParamById.GetIntConfig("CameraMinFov") ?? PhotographDefine_1.MAX_FOV, this.kQd = CommonParamById_1.configCommonParamById.GetIntConfig("CameraMaxFov") ?? PhotographDefine_1.MIN_FOV
    }
    Clear() {
        CameraController_1.CameraController.FightCamera.LogicComponent.DesiredCamera.Fov = this.x4p
    }
    GetCameraInitializeFov() {
        return this.x4p
    }
    SetFov(e) {
        e = MathUtils_1.MathUtils.Clamp(e, this.BQd, this.kQd);
        CameraController_1.CameraController.FightCamera.LogicComponent.DesiredCamera.Fov = e
    }
    MoveUp(e) {}
    MoveRight(e) {}
    MoveForward(e) {}
    AddPitchInput(e) {
        var r;
        0 === e || (r = CameraController_1.CameraController.GetPlayerCameraManager().GetCameraRotation().Pitch, 0 < e && r >= this.B4p) || e < 0 && r <= this.k4p || (this.dUo = e)
    }
    AddYawInput(e) {
        0 !== e && (this.mUo = e)
    }
    ApplyCameraDelta() {
        var e;
        0 === this.dUo && 0 === this.mUo || Global_1.Global.BaseCharacter && ((e = Global_1.Global.BaseCharacter.GetEntityNoBlueprint()?.GetComponent(69)) && (e.HandleInputAxis(InputEnums_1.EInputAxis.LookUp, -this.dUo), e.HandleInputAxis(InputEnums_1.EInputAxis.Turn, this.mUo)), this.dUo = 0, this.mUo = 0)
    }
}
exports.FightCameraHandler = FightCameraHandler;
class PhotographQuickModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.q4p = void 0
    }
    GetHandler() {
        return this.q4p
    }
    ClearHandler() {
        this.q4p?.Clear(), this.q4p = void 0
    }
    InitHandlerForCaptureCollect() {
        var e, r = CameraController_1.CameraController.GetPlayerCameraManager().ViewTarget.Target;
        r ? ((e = new FightCameraHandler).Init(r), this.q4p = e) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "InitHandlerForCaptureCollect 缺少相机Actor")
    }
}
exports.PhotographQuickModel = PhotographQuickModel;
//# sourceMappingURL=PhotographQuickModel.js.map