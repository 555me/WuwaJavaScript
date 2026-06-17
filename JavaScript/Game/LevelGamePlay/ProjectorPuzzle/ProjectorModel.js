"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ProjectorModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
class ProjectorModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.EntityId = 0;
        this.IsActive = !1;
        this.IsCompleted = !1;
        this.RotationSpeed = 0;
        this.DragRotationCoefficient = 0;
        this.MatchTolerance = 0;
        this.TargetRotators = [];
        this.FinishCallback = void 0;
        this.AttachActor = void 0;
        this.InitialAttachRelativeRotator = Rotator_1.Rotator.Create();
        this.BackgroundActor = void 0;
        this.BackgroundDecalEffectId = 0;
        this.ShadowCompensationActor = void 0;
        this.RotationAudioHandle = 0;
        this.FrameDragAngle = 0;
        this.FrameStickAngle = 0;
        this.HasLastArcballVector = !1;
        this.DragCenterX = 0;
        this.DragCenterY = 0;
        this.LastArcballVector = Vector_1.Vector.Create();
        this.TempArcballVector = Vector_1.Vector.Create();
        this.TempAxis = Vector_1.Vector.Create();
        this.TempWorldAxis = Vector_1.Vector.Create();
        this.TempQuat = Quat_1.Quat.Create();
        this.TempQuat2 = Quat_1.Quat.Create();
        this.TempRotator = Rotator_1.Rotator.Create()
    }
    InitFromComponent(t, s, i, h, e, o)
    {

        this.IsActive = !0;
        this.EntityId = t;
        this.RotationSpeed = s;
        this.DragRotationCoefficient = i;
        this.MatchTolerance = h;
        this.IsCompleted = !1;
        this.FinishCallback = o;
        this.TargetRotators.length = 0;
        this.TargetRotators.push(...e);
        this.ResetInputState()
    }
    OnClear()
    {

        return this.Reset(), !0
    }
    ResetInputState()
    {

        this.HasLastArcballVector = !1;
        this.DragCenterX = 0;
        this.DragCenterY = 0;
        this.FrameDragAngle = 0;
        this.FrameStickAngle = 0;
        this.LastArcballVector.Reset();
        this.TempArcballVector.Reset();
        this.TempAxis.Reset();
        this.TempWorldAxis.Reset()
    }
    Reset()
    {

        this.EntityId = 0;
        this.IsActive = !1;
        this.IsCompleted = !1;
        this.RotationSpeed = 0;
        this.DragRotationCoefficient = 0;
        this.MatchTolerance = 0;
        this.TargetRotators.length = 0;
        this.FinishCallback = void 0;
        this.AttachActor = void 0;
        this.InitialAttachRelativeRotator.Set(0, 0, 0);
        this.BackgroundActor = void 0;
        this.BackgroundDecalEffectId = 0;
        this.ShadowCompensationActor = void 0;
        this.RotationAudioHandle = 0;
        this.ResetInputState()
    }
}
exports.ProjectorModel = ProjectorModel;
//# sourceMappingURL=ProjectorModel.js.map
