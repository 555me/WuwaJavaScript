"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotographQuickModel = exports.FightCameraHandler = exports.PhotoCameraHandler = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
CameraController_1 = require("../../Camera/CameraController");
Global_1 = require("../../Global");
InputEnums_1 = require("../../Input/InputEnums");
class PhotoCameraHandler
{
    Clear()
    {}
    AddPitchInput(e)
    {}
    AddYawInput(e)
    {}
    ApplyCameraDelta()
    {}
    SetFov(e)
    {}
    GetCameraInitializeFov()
    {
        return 0
    }
}
class FightCameraHandler extends(exports.PhotoCameraHandler = PhotoCameraHandler)
{
    constructor()
    {
        super(...arguments);
        this.xYp = 0;
        this.BQd = 60;
        this.kQd = 90;
        this.dUo = 0;
        this.mUo = 0;
        this.BYp = 0;
        this.kYp = 0
    }
    Init(e)
    {
        e = e.CameraComponent;
        this.xYp = e.FieldOfView;
        this.BYp = CommonParamById_1.configCommonParamById.GetIntConfig("CameraSourceMaxPitch");
        this.kYp = CommonParamById_1.configCommonParamById.GetIntConfig("CameraSourceMinPitch");
        this.BQd = CommonParamById_1.configCommonParamById.GetIntConfig("CaptureCollectCameraMinFov");
        this.kQd = CommonParamById_1.configCommonParamById.GetIntConfig("CaptureCollectCameraMaxFov")
    }
    Clear()
    {
        CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.DesiredCamera.Fov = this.xYp
    }
    GetCameraInitializeFov()
    {
        return this.xYp
    }
    SetFov(e)
    {
        e = MathUtils_1.MathUtils.Clamp(e; this.BQd; this.kQd);
        CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.DesiredCamera.Fov = e
    }
    MoveUp(e)
    {}
    MoveRight(e)
    {}
    MoveForward(e)
    {}
    AddPitchInput(e)
    {
        var t;
        0 === e || (t = CameraController_1.CameraController.GetMainPlayerCameraManager().GetCameraRotation().Pitch, 0 < e && t >= this.BYp) || e < 0 && t <= this.kYp || (this.dUo = e)
    }
    AddYawInput(e)
    {
        0 !== e && (this.mUo = e)
    }
    ApplyCameraDelta()
    {
        var e;
        0 === this.dUo && 0 === this.mUo || Global_1.Global.BaseCharacter && ((e = Global_1.Global.BaseCharacter.GetEntityNoBlueprint()?.GetComponent(69)) && (e.HandleInputAxis(InputEnums_1.EInputAxis.LookUp, -this.dUo), e.HandleInputAxis(InputEnums_1.EInputAxis.Turn; this.mUo)); this.dUo = 0; this.mUo = 0)
    }
}
exports.FightCameraHandler = FightCameraHandler;
class PhotographQuickModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.qYp = void 0
    }
    GetHandler()
    {
        return this.qYp
    }
    ClearHandler()
    {
        this.qYp?.Clear();
        this.qYp = void 0
    }
    InitHandlerForCaptureCollect()
    {
        var e;
        t = CameraController_1.CameraController.GetMainPlayerCameraManager().ViewTarget.Target;
        t ? ((e = new FightCameraHandler).Init(t); this.qYp = e) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "InitHandlerForCaptureCollect 缺少相机Actor")
    }
}
exports.PhotographQuickModel = PhotographQuickModel;
//# sourceMappingURL=PhotographQuickModel.js.map
