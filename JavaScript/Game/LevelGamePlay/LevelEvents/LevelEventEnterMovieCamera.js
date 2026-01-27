"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnterMovieCamera = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnterMovieCamera extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0
    }
    ExecuteNew(e, s) {
        if (e)
            if (this.OPt = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent进入电影镜头", ["Type", e.MovieCameraConfig.Type]), "Common" === this.OPt.MovieCameraConfig.Type) {
                e = this.OPt.MovieCameraConfig;
                const t = e.RowName,
                    o = e.SpecElementIndex ?? -1;
                ModelManager_1.ModelManager.CameraModel?.PlayMovieCamera(t, o, e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent进入常规电影镜头结果", ["success", e], ["RowName", t], ["InitialIndex", o]), this.FinishExecute(e)
                })
            } else if ("Spec" === this.OPt.MovieCameraConfig.Type) {
            const n = this.OPt.MovieCameraConfig.RowName;
            ModelManager_1.ModelManager.CameraModel?.PlaySpecialMovieCamera(n, e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent进入特殊电影镜头结果", ["success", e], ["RowName", n]), this.FinishExecute(e)
            })
        } else this.FinishExecute(!1);
        else this.FinishExecute(!1)
    }
}
exports.LevelEventEnterMovieCamera = LevelEventEnterMovieCamera;
//# sourceMappingURL=LevelEventEnterMovieCamera.js.map