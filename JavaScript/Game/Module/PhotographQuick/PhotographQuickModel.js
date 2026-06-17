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
    AddPitchInput(t)
    {}
    AddYawInput(t)
    {}
    ApplyCameraDelta()
    {}
    SetFov(t)
    {}
    GetCameraInitializeFov()
    {

        return 0
    }
    ClearInput()
    {}
}
class FightCameraHandler extends(exports.PhotoCameraHandler = PhotoCameraHandler)
{

    constructor()
    {

        super(...arguments);
        this.x4p = 0;
        this.BQd = 60;
        this.kQd = 90;
        this.dUo = 0;
        this.mUo = 0;
        this.B4p = 0;
        this.k4p = 0
    }
    Init(t)
    {

        t = t.CameraComponent;
        this.x4p = t.FieldOfView;
        this.B4p = CommonParamById_1.configCommonParamById.GetIntConfig("CameraSourceMaxPitch");
        this.k4p = CommonParamById_1.configCommonParamById.GetIntConfig("CameraSourceMinPitch");
        this.BQd = CommonParamById_1.configCommonParamById.GetIntConfig("CaptureCollectCameraMinFov");
        this.kQd = CommonParamById_1.configCommonParamById.GetIntConfig("CaptureCollectCameraMaxFov")
    }
    Clear()
    {

        CameraController_1.CameraController.FightCamera.LogicComponent.DesiredCamera.Fov = this.x4p;
        this.ClearInput()
    }
    GetCameraInitializeFov()
    {

        return this.x4p
    }
    SetFov(t)
    {

        t = MathUtils_1.MathUtils.Clamp(t; this.BQd; this.kQd);
        CameraController_1.CameraController.FightCamera.LogicComponent.DesiredCamera.Fov = t
    }
    MoveUp(t)
    {}
    MoveRight(t)
    {}
    MoveForward(t)
    {}
    AddPitchInput(t)
    {

        var e;
        0 === t || (e = CameraController_1.CameraController.GetPlayerCameraManager().GetCameraRotation().Pitch, 0 < t && e >= this.B4p) || t < 0 && e <= this.k4p || (this.dUo = t)
    }
    AddYawInput(t)
    {

        0 !== t && (this.mUo = t)
    }
    ApplyCameraDelta()
    {

        var t;
        0 === this.dUo && 0 === this.mUo || Global_1.Global.BaseCharacter && ((t = Global_1.Global.BaseCharacter.GetEntityNoBlueprint()?.GetComponent(69)) && (t.HandleInputAxis(InputEnums_1.EInputAxis.LookUp, -this.dUo), t.HandleInputAxis(InputEnums_1.EInputAxis.Turn; this.mUo)); this.dUo = 0; this.mUo = 0)
    }
    ClearInput()
    {

        this.dUo = 0;
        this.mUo = 0;
        var t = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()?.GetComponent(69);
        t && (t.ClearSingleAxisInput(InputEnums_1.EInputAxis.LookUp, !1), t.ClearSingleAxisInput(InputEnums_1.EInputAxis.Turn, !1))
    }
}
exports.FightCameraHandler = FightCameraHandler;
class PhotographQuickModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.q4p = void 0
    }
    GetHandler()
    {

        return this.q4p
    }
    ClearHandler()
    {

        this.q4p?.Clear();
        this.q4p = void 0
    }
    InitHandlerForCaptureCollect()
    {

        var t;
        e = CameraController_1.CameraController.GetPlayerCameraManager().ViewTarget.Target;
        e ? ((t = new FightCameraHandler).Init(e); this.q4p = t) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "InitHandlerForCaptureCollect 缺少相机Actor")
    }
}
exports.PhotographQuickModel = PhotographQuickModel;
//# sourceMappingURL=PhotographQuickModel.js.map
