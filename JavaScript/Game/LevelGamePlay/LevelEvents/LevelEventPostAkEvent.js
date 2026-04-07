"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPostAkEvent = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GameAudioController_1 = require("../../Module/Audio/GameAudioController"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelConditionCenter_1 = require("../LevelConditions/LevelConditionCenter"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPostAkEvent extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(o, e) {
        if (o) {
            const n = o;
            let e = 0;
            if (n.MusicEventType && (e |= 384), n.IsBanVehicleRadio && (e |= 1), n.EventConfig.Type === IAction_1.EPostAkEvent.Global) {
                const i = (0, AudioSystem_1.parseAudioEventPath)(n.EventConfig.AkEvent);
                const r = !ModelManager_1.ModelManager.MapModel.CurrentInWorld && !n.PersistWhenExitDungeon;
                if (r && (e |= 1), 0 < e) {
                    let t = 0;
                    o = {
                        CallbackMask: e,
                        CallbackHandler: (e, o) => {
                            0 === e ? (r && (GameAudioController_1.GameAudioController.RemovePostAkEventHandle(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42, "[PostAkEventAudio] 全局音频事件Handle移除记录", ["Handle", t], ["Event", i]), n.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PopAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 31, "[音频事件结束] 执行解禁车载电台额外逻辑")) : this.Pgd(e, o, n)
                        }
                    };
                    t = AudioSystem_1.AudioSystem.PostEvent(i, void 0, o), r && (GameAudioController_1.GameAudioController.AddPostAkEventHandle(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 42, "[PostAkEventAudio] 全局音频事件Handle添加记录", ["Handle", t], ["Event", i]), n.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PushAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 31, "[音频事件结束] 执行禁用车载电台额外逻辑")
                } else AudioSystem_1.AudioSystem.PostEvent(i);
                void(Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Game.Action] PostEvent", ["Event", i]))
            } else {
                if (n.EventConfig.Type === IAction_1.EPostAkEvent.Target) {
                    var o = n.EventConfig.EntityId,
                        t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o);
                    if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 33, "实体不存在", ["entityId", o]));
                    t = t.Entity.GetComponent(1)?.Owner;
                    if (!t?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 33, "未能获取到该实体对应的有效Actor", ["entityId", o]));
                    o = (0, AudioSystem_1.parseAudioEventPath)(n.EventConfig.AkEvent);
                    0 < e ? (AudioSystem_1.AudioSystem.PostEvent(o, t, {
                        CallbackMask: e,
                        CallbackHandler: (e, o) => {
                            0 === e ? n.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PopAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 31, "[音频事件结束] 执行解禁车载电台额外逻辑") : this.Pgd(e, o, n)
                        }
                    }), n.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PushAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 31, "[音频事件结束] 执行禁用车载电台额外逻辑")) : AudioSystem_1.AudioSystem.PostEvent(o, t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[Game.Action] PostEvent", ["Event", o], ["Actor", t])
                }
                n.EventConfig.Type === IAction_1.EPostAkEvent.MusicSubtitle && UiManager_1.UiManager.OpenView("MusicSubtitleView", n.EventConfig)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 33, "参数配置错误")
    }
    Pgd(e, o, t) {
        t = t.MusicEventType;
        t && (7 === e ? LevelConditionCenter_1.LevelConditionCenter.StartMusicBeatCounter(t) : 8 === e && (o && ((o = o.SegmentInfo).CurrentPosition <= 0 && LevelConditionCenter_1.LevelConditionCenter.StartMusicBeatCounter(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 79, "[音乐节拍] 触发MusicSyncBeat事件", ["MusicEventType", t], ["CurrentPosition", o.CurrentPosition], ["BeatCount", LevelConditionCenter_1.LevelConditionCenter.GetMusicBeatCounter(t) + 1]), LevelConditionCenter_1.LevelConditionCenter.AddMusicBeatCounter(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckMusicBeatsEvent, t, e)))
    }
}
exports.LevelEventPostAkEvent = LevelEventPostAkEvent;
//# sourceMappingURL=LevelEventPostAkEvent.js.map