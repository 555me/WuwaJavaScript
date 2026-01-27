"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPostAkEvent = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GameAudioController_1 = require("../../Module/Audio/GameAudioController"),
    LevelConditionCenter_1 = require("../LevelConditions/LevelConditionCenter"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPostAkEvent extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, o) {
        if (e) {
            const i = e;
            var t, n;
            if (i.EventConfig.Type === IAction_1.EPostAkEvent.Global) {
                const r = (0, AudioSystem_1.parseAudioEventPath)(i.EventConfig.AkEvent);
                if (ModelManager_1.ModelManager.MapModel.CurrentInWorld || i.PersistWhenExitDungeon) i.MusicEventType ? AudioSystem_1.AudioSystem.PostEvent(r, void 0, {
                    CallbackHandler: (e, o) => {
                        this.Pgd(e, o, i)
                    },
                    CallbackMask: 384
                }) : AudioSystem_1.AudioSystem.PostEvent(r);
                else {
                    const a = AudioSystem_1.AudioSystem.PostEvent(r, void 0, {
                        CallbackHandler: (e, o) => {
                            0 === e ? (GameAudioController_1.GameAudioController.RemovePostAkEventHandle(a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[PostAkEventAudio] 全局音频事件Handle移除记录", ["Handle", a], ["Event", r])) : this.Pgd(e, o, i)
                        },
                        CallbackMask: 1 | (i.MusicEventType ? 384 : 0)
                    });
                    ModelManager_1.ModelManager.MapModel.CurrentInWorld || (GameAudioController_1.GameAudioController.AddPostAkEventHandle(a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 42, "[PostAkEventAudio] 全局音频事件Handle添加记录", ["Handle", a], ["Event", r]))
                }
                void(Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Game.Action] PostEvent", ["Event", r]))
            } else i.EventConfig.Type === IAction_1.EPostAkEvent.Target && (e = i.EventConfig.EntityId, (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)) ? (t = t.Entity.GetComponent(1)?.Owner)?.IsValid() ? (n = (0, AudioSystem_1.parseAudioEventPath)(i.EventConfig.AkEvent), i.MusicEventType ? AudioSystem_1.AudioSystem.PostEvent(n, void 0, {
                CallbackHandler: (e, o) => {
                    this.Pgd(e, o, i)
                },
                CallbackMask: 384
            }) : AudioSystem_1.AudioSystem.PostEvent(n, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Game.Action] PostEvent", ["Event", n], ["Actor", t])) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 33, "未能获取到该实体对应的有效Actor", ["entityId", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 33, "实体不存在", ["entityId", e]))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 33, "参数配置错误")
    }
    Pgd(e, o, t) {
        t = t.MusicEventType;
        t && (7 === e ? LevelConditionCenter_1.LevelConditionCenter.StartMusicBeatCounter(t) : 8 === e && (o && ((o = o.SegmentInfo).CurrentPosition <= 0 && LevelConditionCenter_1.LevelConditionCenter.StartMusicBeatCounter(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 79, "[音乐节拍] 触发MusicSyncBeat事件", ["MusicEventType", t], ["CurrentPosition", o.CurrentPosition], ["BeatCount", LevelConditionCenter_1.LevelConditionCenter.GetMusicBeatCounter(t) + 1]), LevelConditionCenter_1.LevelConditionCenter.AddMusicBeatCounter(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckMusicBeatsEvent, t, e)))
    }
}
exports.LevelEventPostAkEvent = LevelEventPostAkEvent;
//# sourceMappingURL=LevelEventPostAkEvent.js.map