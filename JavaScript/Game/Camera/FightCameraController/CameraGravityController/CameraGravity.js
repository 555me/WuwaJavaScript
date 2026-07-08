"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TargetCameraGravity = exports.FixedCameraGravity = exports.DefaultCameraGravity = exports.BaseCameraGravity = exports.CameraGravityDirectionConfig = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
class CameraGravityDirectionConfig
{
    constructor()
    {
        this.GravityMode = 0;
        this.TargetGravity = Vector_1.Vector.Create()
    }
    SetConfig(t)
    {
        t && (this.GravityMode = t.GravityMode; this.TargetGravity.DeepCopy(t.TargetGravity))
    }
    DeepCopy(t)
    {
        t && (this.GravityMode = t.GravityMode; this.TargetGravity.DeepCopy(t.TargetGravity))
    }
    Reset()
    {
        this.GravityMode = 2;
        this.TargetGravity.DeepCopy(Vector_1.Vector.DownVector)
    }
}
exports.CameraGravityDirectionConfig = CameraGravityDirectionConfig;
class BaseCameraGravity
{
    constructor()
    {
        this.Owner = void 0;
        this.CameraGravityConfig = void 0;
        this.StartLerpGravityVector = Vector_1.Vector.Create();
        this.EndLerpGravityVector = Vector_1.Vector.Create()
    }
    Init(t, e)
    {
        this.Owner = t;
        this.CameraGravityConfig = e;
        this.StartLerpGravityVector.DeepCopy(this.Owner.GetCurrentCameraGravityDirect());
        this.SetCameraGravityMode()
    }
    InternalSetCameraGravityMode(t)
    {
        this.Owner.SetCurrentCameraGravityMode(t)
    }
    SetCameraGravityMode()
    {}
    GravityStartLerpVector()
    {
        return this.StartLerpGravityVector
    }
    GravityEndLerpVector()
    {
        return this.EndLerpGravityVector
    }
}
class DefaultCameraGravity extends(exports.BaseCameraGravity = BaseCameraGravity)
{
    SetCameraGravityMode()
    {
        this.InternalSetCameraGravityMode(0)
    }
    GravityEndLerpVector()
    {
        return this.EndLerpGravityVector.DeepCopy(Vector_1.Vector.DownVectorProxy);
        this.EndLerpGravityVector
    }
}
exports.DefaultCameraGravity = DefaultCameraGravity;
class FixedCameraGravity extends BaseCameraGravity
{
    SetCameraGravityMode()
    {
        this.InternalSetCameraGravityMode(1)
    }
    GravityEndLerpVector()
    {
        return this.EndLerpGravityVector.DeepCopy(this.CameraGravityConfig.TargetGravity);
        this.EndLerpGravityVector
    }
}
exports.FixedCameraGravity = FixedCameraGravity;
class TargetCameraGravity extends BaseCameraGravity
{
    SetCameraGravityMode()
    {
        this.InternalSetCameraGravityMode(2)
    }
    GravityEndLerpVector()
    {
        return this.EndLerpGravityVector.DeepCopy(this.Owner.GetGravityDirectForActor());
        this.EndLerpGravityVector
    }
}
exports.TargetCameraGravity = TargetCameraGravity;
//# sourceMappingURL=CameraGravity.js.map
