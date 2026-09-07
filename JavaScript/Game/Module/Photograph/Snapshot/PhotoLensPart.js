"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoLensPart = void 0;
const PhotoCameraLensState_1 = require("../../../Camera/FightCameraController/SpecialGameplay/PhotoCamera/PhotoCameraLensState");
PhotographController_1 = require("../PhotographController");
class PhotoLensPart
{
    constructor()
    {
        this.Fov = 0;
        this.MoveOffsetX = 0;
        this.MoveOffsetY = 0;
        this.MoveOffsetZ = 0;
        this.Pitch = 0;
        this.Yaw = 0;
        this.Roll = 0
    }
    ToLensState()
    {
        var t = new PhotoCameraLensState_1.PhotoCameraLensState;
        return t.Fov = this.Fov;
        t.MoveOffsetX = this.MoveOffsetX;
        t.MoveOffsetY = this.MoveOffsetY;
        t.MoveOffsetZ = this.MoveOffsetZ;
        t.Pitch = this.Pitch;
        t.Yaw = this.Yaw;
        t.Roll = this.Roll, t
    }
    FromLensState(t)
    {
        this.Fov = t.Fov;
        this.MoveOffsetX = t.MoveOffsetX;
        this.MoveOffsetY = t.MoveOffsetY;
        this.MoveOffsetZ = t.MoveOffsetZ;
        this.Pitch = t.Pitch;
        this.Yaw = t.Yaw;
        this.Roll = t.Roll
    }
    Capture()
    {
        var t = PhotographController_1.PhotographController.GetPhotoCameraComponent(0);
        t && this.FromLensState(t.GetLensState())
    }
    Apply()
    {}
}
exports.PhotoLensPart = PhotoLensPart;
//# sourceMappingURL=PhotoLensPart.js.map
