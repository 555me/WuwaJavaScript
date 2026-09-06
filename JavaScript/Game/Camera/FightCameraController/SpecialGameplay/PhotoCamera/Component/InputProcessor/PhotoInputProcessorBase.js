"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoInputProcessorBase = void 0;
class PhotoInputProcessorBase
{
    OnEnter(s)
    {}
    OnExit(s)
    {}
    Process(s, e, o)
    {
        o.MoveForward = s.MoveForward;
        o.MoveRight = s.MoveRight;
        o.MoveUp = s.MoveUp;
        o.Pitch = s.Pitch;
        o.Yaw = s.Yaw;
        o.Roll = s.Roll;
        o.Fov = s.Fov
    }
}
exports.PhotoInputProcessorBase = PhotoInputProcessorBase;
//# sourceMappingURL=PhotoInputProcessorBase.js.map
