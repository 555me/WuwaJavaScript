"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    AudioSystem_1 = require("../../Core/Audio/AudioSystem"),
    Log_1 = require("../../Core/Common/Log"),
    ModelManager_1 = require("../Manager/ModelManager"),
    SequenceUtils_1 = require("../Module/Plot/Sequence/SequenceUtils"),
    DEFAULT_FADE_DURATION = 500;
class TsSeqAnimNotifyStateAudioEvent extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.AudioEvent = void 0, this.SocketName = void 0, this.Follow = !0, this
            .KeepAlive = !1, this.FadeDuration = DEFAULT_FADE_DURATION, this.FadeCurve = 4, this
            .TrailingAudioEvent = void 0, this.NotifyDuration = 0, this.HandleMap = new Map
    }
    Constructor() {
        this.NotifyDuration = 0, this.HandleMap = new Map
    }
    GetNotifyName() {
        return this.AudioEvent ? "AudioEvent: " + (0, AudioSystem_1.parseAudioEventPath)(this.AudioEvent) :
            "AudioEvent"
    }
    K2_NotifyBegin(i, e, t) {
        if (!i) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 45, "不存在的MeshComp", ["AnimNotify", this
            .GetName()
        ]), !1;
        if (i.bHiddenInGame) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "隐藏的MeshComp", [
            "AnimNotify", this.GetName()
        ]), !1;
        let o = !1;
        var n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(i.GetOwner());
        return 1 !== n && 3 !== n ? (n = SequenceUtils_1.SequenceUtils.GetSelectedSequenceInEditor()) && (o = n
                .GetAnimAudio(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 45, "存在Seq", ["seq", n
                .GetName()
            ], ["AnimAudio", o]) : o = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.GetSequence()
            ?.GetAnimAudio() ?? !1, !!o && (this.NotifyDuration = t, this.AudioEvent ? ((n = this.AudioEvent &&
                    (0, AudioSystem_1.parseAudioEventPath)(this.AudioEvent)) && this.PostAudioEvent(n, i,
                e), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 45,
                "[Game.AnimNotifyState] 无效的 AudioEvent", ["AnimNotify", this.GetName()], [
                    "AnimSequence", UE.KismetSystemLibrary.GetPathName(e)
                ]), !1))
    }
    K2_NotifyEnd(i, e) {
        if (!i) return Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 45, "[Game.AnimNotify] 不存在的MeshComp", [
            "AnimNotify", this.GetName()
        ]), !1;
        if (i.bHiddenInGame) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45,
            "[Game.AnimNotify] 隐藏的MeshComp", ["AnimNotify", this.GetName()]), !1;
        let t = !1;
        var o, n = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(i.GetOwner());
        return 1 !== n && 3 !== n ? (n = SequenceUtils_1.SequenceUtils.GetSelectedSequenceInEditor()) && (t = n
                .GetAnimAudio(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 45, "存在Seq", ["seq", n
                .GetName()
            ], ["AnimAudio", t]) : t = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.GetSequence()
            ?.GetAnimAudio() ?? !1, !!t && !(this.KeepAlive && this.GetCurrentTriggerOffsetInThisNotifyTick() >
                this.NotifyDuration || ((n = i.GetOwner()) ? n.bHidden ? (Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Audio", 45, "[Game.AnimNotify] 隐藏的MeshComp Owner", ["AnimNotify", this
                    .GetName()]), 1) : ((o = n && this.HandleMap.get(n)) && (AudioSystem_1.AudioSystem
                    .ExecuteAction(o, 0, {
                        TransitionDuration: this.FadeDuration,
                        TransitionFadeCurve: this.FadeCurve
                    }), this.HandleMap.delete(n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45,
                        "[Game.AnimNotifyState] StopEvent", ["Handle", o], ["AnimNotify", this
                        .GetName()], ["AnimSequence", UE.KismetSystemLibrary.GetPathName(e)], ["Owner",
                            i.GetOwner()
                            ?.GetName()
                        ]), n = this.TrailingAudioEvent && (0, AudioSystem_1.parseAudioEventPath)(this
                        .TrailingAudioEvent)) && this.PostAudioEvent(n, i, e), 0) : (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] 不存在的MeshComp Owner", [
                        "AnimNotify", this.GetName()
                    ]), 1)))
    }
    PostAudioEvent(i, e, t) {
        var o, n = e.GetOwner();
        n?.IsValid() ? n.bHidden ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45,
                "[Game.AnimNotify] 隐藏的MeshComp Owner", ["AnimNotify", this.GetName()]) : SequenceUtils_1
            .SequenceUtils.CheckIfUseAudioSeq(n) && (this.Follow ? AudioSystem_1.AudioSystem.GetAkComponent(e, {
                    SocketName: this.SocketName
                })
                ?.IsValid() ? (o = AudioSystem_1.AudioSystem.PostEvent(i, e.GetOwner()), this.HandleMap.set(n,
                    o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45,
                    "[Game.AnimNotifyState] PostEvent", ["EventName", i], ["Handle", o], ["AnimNotify", this
                        .GetName()
                    ], ["AnimSequence", UE.KismetSystemLibrary.GetPathName(t)], ["Owner", e.GetOwner()
                        ?.GetName()
                    ])) : Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 45,
                    "[Game.AnimNotify] 无效的 akComponent", ["EventName", i], ["AnimNotify", this.GetName()], [
                        "AnimSequence", UE.KismetSystemLibrary.GetPathName(t)
                    ]) : (o = e.D_GetSocketTransform(this.SocketName), o = AudioSystem_1.AudioSystem.PostEvent(
                    i, o), this.HandleMap.set(n, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45,
                    "[Game.AnimNotifyState] PostEvent", ["EventName", i], ["Handle", o], ["AnimNotify", this
                        .GetName()
                    ], ["AnimSequence", UE.KismetSystemLibrary.GetPathName(t)], ["Owner", e.GetOwner()
                        ?.GetName()
                    ]))) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45,
                "[Game.AnimNotify] 不存在的MeshComp Owner", ["AnimNotify", this.GetName()])
    }
}
exports.default = TsSeqAnimNotifyStateAudioEvent;
//# sourceMappingURL=TsSeqAnimNotifyStateAudioEvent.js.map
