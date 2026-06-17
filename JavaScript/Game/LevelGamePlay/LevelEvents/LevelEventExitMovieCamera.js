"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventExitMovieCamera = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventExitMovieCamera extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "[电影镜头]通过LevelEvent离开电影镜头"), ModelManager_1
            .ModelManager.CameraModel?.MainModel.StopMovieCamera(e => {
                this.FinishExecute(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57,
                    "[电影镜头]通过LevelEvent离开电影镜头结果", ["success", e])
            }, "关卡事件,停止电影镜头")) : this.FinishExecute(!1)
    }
}
exports.LevelEventExitMovieCamera = LevelEventExitMovieCamera;
//# sourceMappingURL=LevelEventExitMovieCamera.js.map
