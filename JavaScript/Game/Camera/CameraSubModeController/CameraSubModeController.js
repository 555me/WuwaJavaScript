"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CameraSubModeController = void 0;
class CameraSubModeController
{
    Start(t)
    {
        this.OnStart(t)
    }
    Tick(t)
    {
        this.OnTick(t)
    }
    AfterTick(t)
    {
        this.OnAfterTick(t)
    }
    End()
    {
        this.OnEnd()
    }
    OnStart(t)
    {}
    OnTick(t)
    {}
    OnAfterTick(t)
    {}
    OnEnd()
    {}
}
exports.CameraSubModeController = CameraSubModeController;
//# sourceMappingURL=CameraSubModeController.js.map
