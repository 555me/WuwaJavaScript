"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventPostAkEvent = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
GameAudioController_1 = require("../../Module/Audio/GameAudioController");
MusicSubtitleManager_1 = require("../../Module/Plot/MusicSubtitleManager");
LevelConditionCenter_1 = require("../LevelConditions/LevelConditionCenter");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventPostAkEvent extends LevelGeneralBase_1.LevelEventBase
{
    ExecuteNew(e, l)
    {
        if (e)
        {
            const d = e;
            let t = 0;
            if (d.MusicEventType && (t |= 384), d.IsBanVehicleRadio && (t |= 1); d.EventConfig.Type === IAction_1.EPostAkEvent.Global) e = () =>
            {
                const n = (0, AudioSystem_1.parseAudioEventPath)(d.EventConfig.AkEvent);
                const i = !ModelManager_1.ModelManager.MapModel.CurrentInWorld && !d.PersistWhenExitDungeon;
                r = 9 === l.Type && 0 < (d.FadeOutTimeWhenFlowEnd ?? 0);
                let e = t;
                if ((i || r) && (e |= 1), 0 < e)
                {
                    let t = 0;
                    var o = {
                        CallbackMask: e,
                        CallbackHandler: (e, o) =>
                        {
                            0 === e ? (i && (GameAudioController_1.GameAudioController.RemovePostAkEventHandle(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[PostAkEventAudio] 全局音频事件Handle移除记录", ["Handle", t], ["Event", n]), r && (GameAudioController_1.GameAudioController.RemovePostAkEventFadeOutTime(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[PostAkEventAudio] 全局音频事件FadeOutTime移除记录", ["Handle", t], ["Event", n]), d.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PopAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 32, "[音频事件结束] 执行解禁车载电台额外逻辑")) : this.Pgd(e, o, d)
                        }
                    };
                    t = AudioSystem_1.AudioSystem.PostEvent(n, void 0, o), i && (GameAudioController_1.GameAudioController.AddPostAkEventHandle(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[PostAkEventAudio] 全局音频事件Handle添加记录", ["Handle", t], ["Event", n]), r && (GameAudioController_1.GameAudioController.AddPostAkEventFadeOutTime(t, l.FlowIncId, d.FadeOutTimeWhenFlowEnd), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 43, "[PostAkEventAudio] 全局音频事件FadeOutTime添加记录", ["Handle", t], ["FlowIncId", l.FlowIncId], ["Time", d.FadeOutTimeWhenFlowEnd]), d.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PushAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 32, "[音频事件结束] 执行禁用车载电台额外逻辑")
                }
                else AudioSystem_1.AudioSystem.PostEvent(n);
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[Game.Action] PostEvent", ["Event", n])
            }, void 0 !== (o = d.DelayTime) && 0 < o ? TimerSystem_1.TimerSystem.Delay(e, o) : e();
            else
            {
                if (d.EventConfig.Type === IAction_1.EPostAkEvent.Target)
                {
                    var o = d.EventConfig.EntityId;
                    e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(o);
                    if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 34, "实体不存在", ["entityId", o]));
                    e = e.Entity.GetComponent(1)?.Owner;
                    if (!e?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Event", 34, "未能获取到该实体对应的有效Actor", ["entityId", o]));
                    o = (0, AudioSystem_1.parseAudioEventPath)(d.EventConfig.AkEvent);
                    0 < t ? (AudioSystem_1.AudioSystem.PostEvent(o, e,
                    {
                        CallbackMask: t,
                        CallbackHandler: (e, o) =>
                        {
                            0 === e ? d.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PopAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 32, "[音频事件结束] 执行解禁车载电台额外逻辑") : this.Pgd(e, o, d)
                        }
                    }), d.IsBanVehicleRadio && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PushAreaDisableCount(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 32, "[音频事件结束] 执行禁用车载电台额外逻辑")) : AudioSystem_1.AudioSystem.PostEvent(o, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[Game.Action] PostEvent", ["Event", o], ["Actor", e])
                }
                d.EventConfig.Type === IAction_1.EPostAkEvent.MusicSubtitle && MusicSubtitleManager_1.MusicSubtitleManager.Play(d.EventConfig)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Event", 34, "参数配置错误")
    }
    Pgd(e, o, t)
    {
        t = t.MusicEventType;
        t && (7 === e ? LevelConditionCenter_1.LevelConditionCenter.StartMusicBeatCounter(t) : 8 === e && (o && ((o = o.SegmentInfo).CurrentPosition <= 0 && LevelConditionCenter_1.LevelConditionCenter.StartMusicBeatCounter(t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Audio", 80, "[音乐节拍] 触发MusicSyncBeat事件", ["MusicEventType", t], ["CurrentPosition", o.CurrentPosition], ["BeatCount", LevelConditionCenter_1.LevelConditionCenter.GetMusicBeatCounter(t) + 1]), LevelConditionCenter_1.LevelConditionCenter.AddMusicBeatCounter(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckMusicBeatsEvent, t, e)))
    }
}
exports.LevelEventPostAkEvent = LevelEventPostAkEvent;
//# sourceMappingURL=LevelEventPostAkEvent.js.map
