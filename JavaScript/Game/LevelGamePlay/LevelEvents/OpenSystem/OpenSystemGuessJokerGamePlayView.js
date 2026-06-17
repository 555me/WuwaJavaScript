"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemGuessJokerGamePlayView = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemGuessJokerGamePlayView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, r) {
        const o = new CustomPromise_1.CustomPromise;
        let s = -1;
        if (e.GuessJokerLevel) s = e.GuessJokerLevel;
        else {
            if (void 0 === ModelManager_1.ModelManager.InteractionModel.CurrentInteractEntityId) return Log_1
                .Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
                    "[LevelEventOpenSystem] 打开猜鬼牌游戏界面时找不到交互对象，直接关闭界面"), o.SetResult(!1), o.Promise;
            e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(ModelManager_1.ModelManager
                .InteractionModel.CurrentInteractEntityId);
            if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
                "[LevelEventOpenSystem] 打开猜鬼牌游戏界面时找不到实体，直接关闭界面"), o.SetResult(!1), o.Promise;
            e = e.PbDataId;
            s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelIdByNpcId(e)
        }
        return -1 === s ? (Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
                "[LevelEventOpenSystem] 打开猜鬼牌游戏界面时找不到关卡配置，直接关闭界面"), o.SetResult(!1)) : ControllerHolder_1
            .ControllerHolder.GuessJokerController.RequestJokerGuessStartNew(s, () => {
                o.SetResult(!0)
            }), o.Promise
    }
    GetViewName(e, r) {}
}
exports.OpenSystemGuessJokerGamePlayView = OpenSystemGuessJokerGamePlayView;
//# sourceMappingURL=OpenSystemGuessJokerGamePlayView.js.map
