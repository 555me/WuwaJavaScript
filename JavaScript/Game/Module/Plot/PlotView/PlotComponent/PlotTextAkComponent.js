"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotTextAkComponent = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    IAction_1 = require("../../../../../UniverseEditor/Interface/IAction"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class PlotTextAkComponent {
    PlayAkEvent(e) {
        var o, t;
        e && (o = (0, AudioSystem_1.parseAudioEventPath)(e.AkEvent)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Plot", 43, "[PlotAudioComponent] 播放音频事件", ["name", o]), e.Type === IAction_1.EPostAkEvent
            .Global ? AudioSystem_1.AudioSystem.PostEvent(o) : e.Type === IAction_1.EPostAkEvent.Target && (e =
                e.EntityId, (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)) ? (t = t
                    .Entity.GetComponent(1)
                    ?.Owner)
                ?.IsValid() ? AudioSystem_1.AudioSystem.PostEvent(o, t) : Log_1.Log.CheckError() && Log_1.Log
                .Error("Event", 43, "未能获取到该实体对应的有效Actor", ["entityId", e]) : Log_1.Log.CheckError() && Log_1.Log
                .Error("Event", 43, "实体不存在", ["entityId", e])))
    }
    PlayTalkItemStartEvent(e) {
        this.PlayAkEvent(e.TalkAkEvent)
    }
    PlayTalkItemEndEvent(e) {
        this.PlayAkEvent(e.TalkEndAkEvent)
    }
}
exports.PlotTextAkComponent = PlotTextAkComponent;
//# sourceMappingURL=PlotTextAkComponent.js.map
