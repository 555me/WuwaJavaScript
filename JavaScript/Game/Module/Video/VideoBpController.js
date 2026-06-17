"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VideoBpController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager");
class VideoBpController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.jio = ModelManager_1.ModelManager.VideoBpModel, !0
        }
        static OnClear() {
            return !0
        }
        static Ydd() {
            return this.jio.SpawnOrGetVideoBp()
        }
        static RemoveBp() {
            this.jio.RemoveOnVideoEnd()
        }
        static RemovePreload() {
            this.jio.RemovePreload()
        }
        static async PreloadMp4s(e) {
            var o = [];
            for (const r of e) o.push(this.Wgd(r));
            await Promise.all(o)
        }
        static async Wgd(o) {
            const r = new CustomPromise_1.CustomPromise,
                t = ConfigManager_1.ConfigManager.VideoConfig.GetVideoData(o);
            return t ? ResourceSystem_1.ResourceSystem.LoadAsync(t.CgFile, UE.MediaSource, e => {
                e ? this.jio.AddToPreloadMap(o, e) : Log_1.Log.CheckError() && Log_1.Log.Error("Video", 45,
                        "PreloadMp4Internal mediaSource加载失败", ["配置名称", t.CgName], ["视频路径", t.CgFile]), r
                    .SetResult()
            }) : r.SetResult(), r.Promise
        }
        static PlayEffect(o) {
            const r = this.Ydd(),
                t = (r || Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 45, "[VideoBp]生成VideoBp蓝图失败"),
                    ConfigManager_1.ConfigManager.VideoConfig.GetVideoData(o.Path));
            var e;
            return t ? ((e = this.jio.GetFromPreloadMap(t.CgName)) ? r.PlayEffect(t.CgFile, new UE.Vector2D(o
                    .ScreenPos.X ?? 0, o.ScreenPos.Y ?? 0), o.Scale ?? 1, o.FadeInTime ?? 1, o
                .FadeOutTime ?? 1, e, o.IsFullScreenMask ?? !1) : ResourceSystem_1.ResourceSystem.LoadAsync(
                t.CgFile, UE.MediaSource, e => {
                    e ? r.PlayEffect(t.CgFile, new UE.Vector2D(o.ScreenPos.X ?? 0, o.ScreenPos.Y ?? 0), o
                            .Scale ?? 1, o.FadeInTime ?? 1, o.FadeOutTime ?? 1, e, o.IsFullScreenMask ?? !1
                            ) : Log_1.Log.CheckError() && Log_1.Log.Error("Video", 45,
                            "VideoBpController mediaSource加载失败", ["配置名称", t.CgName], ["视频路径", t.CgFile])
                }), !0) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 45, "[VideoBp]获取VideoData失败"), !1)
        }
    }(exports.VideoBpController = VideoBpController)
    .jio = void 0;
//# sourceMappingURL=VideoBpController.js.map
