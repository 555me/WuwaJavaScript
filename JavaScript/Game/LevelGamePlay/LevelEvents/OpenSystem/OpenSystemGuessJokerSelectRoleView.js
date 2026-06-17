"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemGuessJokerSelectRoleView = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemGuessJokerSelectRoleView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, s) {
        var o;
        return ModelManager_1.ModelManager.SpringManorModel.ActivityData ? -1 === (o = ModelManager_1
            .ModelManager.GuessJokerGamePlayModel.GetLevelId()) ? (Log_1.Log.CheckError() && Log_1.Log
            .Error("GuessJokerCard", 78, "[LevelEventOpenSystem] 打开猜鬼牌选角界面时找不到关卡配置，直接关闭界面", ["levelId", o]),
            !1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78,
                "[LevelEventOpenSystem] 打开猜鬼牌选角界面", ["levelId", o]), await ModelManager_1.ModelManager
            .GuessJokerGamePlayModel.OpenSelectRoleView(), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "GuessJokerCard", 78, "[LevelEventOpenSystem] 打开猜鬼牌选角界面时找不到活动数据，直接关闭界面"), !1)
    }
    GetViewName(e, s) {}
}
exports.OpenSystemGuessJokerSelectRoleView = OpenSystemGuessJokerSelectRoleView;
//# sourceMappingURL=OpenSystemGuessJokerSelectRoleView.js.map
