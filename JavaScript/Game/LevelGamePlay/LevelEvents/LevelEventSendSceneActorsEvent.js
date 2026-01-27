"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventSendSceneActorsEvent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventSendSceneActorsEvent extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, t) {
        e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 79, "[LevelEventSendSceneActorsEvent] LevelEvent向蓝图发送音乐节拍事件", ["MusicEventType", e.ActorEvent.Type]), GlobalData_1.GlobalData.BpEventManager.音乐节拍事件触发时.Broadcast(e.ActorEvent.Type)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 79, "[LevelEventSendSceneActorsEvent] 参数不合法")
    }
}
exports.LevelEventSendSceneActorsEvent = LevelEventSendSceneActorsEvent;
//# sourceMappingURL=LevelEventSendSceneActorsEvent.js.map