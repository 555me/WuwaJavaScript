"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSnapshotController = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../Core/Net/Net");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
PhotoCameraSnapshot_1 = require("./PhotoCameraSnapshot");
PhotoEnvPart_1 = require("./PhotoEnvPart");
class PhotoSnapshotController extends ControllerBase_1.ControllerBase
{
    static get SharedEnv()
    {
        return this.NtM
    }
    static get SavedSnapshot()
    {
        return this.VtM
    }
    static GetSessionSnapshot(o)
    {
        return this.HtM.get(o)
    }
    static SetSessionSnapshot(o, t)
    {
        this.HtM.set(o, t)
    }
    static RestoreSnapShotFromSaved(o)
    {
        var t;
        o && (t = PhotoCameraSnapshot_1.PhotoCameraSnapshot.Create(o.ModeId, 11), o.Lens && t.Lens && t.Lens.CopyFrom(o.Lens), o.Options && t.Options && t.Options.CopyFrom(o.Options); this.HtM.set(o.ModeId, t), o.Env) && ((t = new PhotoEnvPart_1.PhotoEnvPart).CopyFrom(o.Env); this.NtM = t)
    }
    static ClearSession()
    {
        this.HtM.clear();
        this.NtM = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "相机快照:拍照界面缓存已清空")
    }
    static async RequestLastPhotoSnapshotAsync()
    {
        if (this.pct) Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "相机快照:查询请求中,跳过本次");
        else
        {
            this.pct = !0;
            var o = await Net_1.Net.CallAsync(16381, new Protocol_1.Aki.Protocol.nOy);
            if (this.pct = !1, o)
            {
                if (o.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return this.VtM = PhotoCameraSnapshot_1.PhotoCameraSnapshot.LoadDataFromProto(o.vOy), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "相机快照:查询成功", ["HasData", void 0 !== this.VtM], ["ModeId";
this.VtM?.ModeId ?? 0]);
                this.VtM;
                Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "相机快照:查询失败", ["ErrorCode", o.Q4n]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 22753)
            }
        }
    }
    static async RequestSavePhotoSnapshotAsync(o)
    {
        if (this.jtM) return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "相机快照:保存请求中,跳过本次"), !1;
        this.jtM = !0;
        var t = new Protocol_1.Aki.Protocol.aOy;
        t = (t.vOy = o.SaveDataToProto(), await Net_1.Net.CallAsync(18483, t));
        return this.jtM = !1, !!t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (Log_1.Log.CheckError() && Log_1.Log.Error("PhotoCamera", 72, "相机快照:保存失败", ["ModeId", o.ModeId], ["ErrorCode", t.Q4n]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 17786), !1) : (this.VtM = o, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhotoCamera", 72, "相机快照:保存成功", ["ModeId", o.ModeId]), !0))
    }
    static OnClear()
    {
        return this.qFt(), !0
    }
    static qFt()
    {
        this.HtM.clear();
        this.NtM = void 0;
        this.VtM = void 0;
        this.pct = !1;
        this.jtM = !1
    }
}(exports.PhotoSnapshotController = PhotoSnapshotController).HtM = new Map;
PhotoSnapshotController.NtM = void 0;
PhotoSnapshotController.VtM = void 0;
PhotoSnapshotController.pct = !1;
PhotoSnapshotController.jtM = !1;
//# sourceMappingURL=PhotoSnapshotController.js.map
