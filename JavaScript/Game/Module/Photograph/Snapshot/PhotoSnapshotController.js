"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSnapshotController = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
PhotoCameraSnapshot_1 = require("./PhotoCameraSnapshot");
class PhotoSnapshotController extends ControllerBase_1.ControllerBase
{
    static GetSessionSnapshot(t)
    {
        return this.mpM.get(t)
    }
    static SetSessionSnapshot(t, o)
    {
        this.mpM.set(t, o)
    }
    static GetOrCreateSessionSnapshot(t)
    {
        var o = this.GetSessionSnapshot(t);
        return o || (o = PhotoCameraSnapshot_1.PhotoCameraSnapshot.Create(t, 7); this.SetSessionSnapshot(t, o), o)
    }
    static ClearSession()
    {
        this.mpM.clear(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "相机快照:拍照界面缓存已清空")
    }
    static OnClear()
    {
        return this.mpM.clear(), !0
    }
}(exports.PhotoSnapshotController = PhotoSnapshotController).mpM = new Map;
//# sourceMappingURL=PhotoSnapshotController.js.map
