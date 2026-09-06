"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VirtualPhotoCamera = void 0;
const Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
class VirtualPhotoCamera
{
    constructor()
    {
        this.Pivot = Vector_1.Vector.Create();
        this.CameraCenter = Vector_1.Vector.Create();
        this.MoveOffset = Vector_1.Vector.Create();
        this.PivotRotation = Rotator_1.Rotator.Create();
        this.PivotToCameraOffset = Vector_1.Vector.Create();
        this.Fov = 0;
        this.DesiredWorldLocation = Vector_1.Vector.Create();
        this.DesiredWorldRotation = Rotator_1.Rotator.Create();
        this.WorldLocation = Vector_1.Vector.Create();
        this.WorldRotation = Rotator_1.Rotator.Create()
    }
}
exports.VirtualPhotoCamera = VirtualPhotoCamera;
//# sourceMappingURL=VirtualPhotoCamera.js.map
