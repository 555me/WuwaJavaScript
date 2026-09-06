"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RegisterPhotoCameraComponent = exports.photoModeConfigPathMap = exports.PhotoCameraEntryPose = void 0;
class PhotoCameraEntryPose
{
    constructor()
    {
        this.ArmLength = 0;
        this.Pitch = 0;
        this.Yaw = 0
    }
}

function RegisterPhotoCameraComponent(a)
{
    return function (o)
    {
        return o.Id = a, o
    }
}
exports.PhotoCameraEntryPose = PhotoCameraEntryPose;
exports.photoModeConfigPathMap = new Map([[0, "/Game/Aki/Data/Camera/PhotoCamera/DA/DA_Normal_PhotoCameraConfig.DA_Normal_PhotoCameraConfig"], [1, "/Game/Aki/Data/Camera/PhotoCamera/DA/DA_Selfie_PhotoCameraConfig.DA_Selfie_PhotoCameraConfig"], [2, "/Game/Aki/Data/Camera/PhotoCamera/DA/DA_FirstPerson_PhotoCameraConfig.DA_FirstPerson_PhotoCameraConfig"], [3, "/Game/Aki/Data/Camera/PhotoCamera/DA/DA_Drone_PhotoCameraConfig.DA_Drone_PhotoCameraConfig"]]);
exports.RegisterPhotoCameraComponent = RegisterPhotoCameraComponent;
//# sourceMappingURL=PhotoCameraDefine.js.map
