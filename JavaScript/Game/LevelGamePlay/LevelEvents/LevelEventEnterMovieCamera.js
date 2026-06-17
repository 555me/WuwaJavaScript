"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnterMovieCamera = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnterMovieCamera extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0
    }
    ExecuteNew(e, s) {
        if (e)
            if (this.OPt = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent进入电影镜头", [
                    "Type", e.MovieCameraConfig.Type
                ]), "Common" === this.OPt.MovieCameraConfig.Type) {
                e = this.OPt.MovieCameraConfig;
                const t = e.RowName,
                    o = e.SpecElementIndex ?? -1;
                ModelManager_1.ModelManager.CameraModel?.MainModel.PlayMovieCamera(t, o, e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent进入常规电影镜头结果",
                        ["success", e], ["RowName", t], ["InitialIndex", o]), this.FinishExecute(e)
                })
            } else if ("Spec" === this.OPt.MovieCameraConfig.Type) {
            const n = this.OPt.MovieCameraConfig.RowName;
            ModelManager_1.ModelManager.CameraModel?.MainModel.PlaySpecialMovieCamera(n, e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent进入特殊电影镜头结果", [
                    "success", e
                ], ["RowName", n]), this.FinishExecute(e)
            })
        } else if ("RandomInGroup" === this.OPt.MovieCameraConfig.Type) {
            e = this.OPt.MovieCameraConfig;
            const a = MathUtils_1.MathUtils.GetRandomItem(e.RowNames);
            a ? ModelManager_1.ModelManager.CameraModel?.MainModel.PlayMovieCamera(a, -1, e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent进入随机电影镜头结果", [
                    "success", e
                ], ["RowName", a]), this.FinishExecute(e)
            }) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57,
                "[电影镜头]通过LevelEvent进入随机电影镜头结果:没有配置电影镜头随机列表", ["success", "false"]), this.FinishExecute(!
                1))
        } else this.FinishExecute(!1);
        else this.FinishExecute(!1)
    }
}
exports.LevelEventEnterMovieCamera = LevelEventEnterMovieCamera;
//# sourceMappingURL=LevelEventEnterMovieCamera.js.map
