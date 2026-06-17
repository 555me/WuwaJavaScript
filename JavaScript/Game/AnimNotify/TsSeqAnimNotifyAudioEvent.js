"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    AudioSystem_1 = require("../../Core/Audio/AudioSystem"),
    Log_1 = require("../../Core/Common/Log"),
    ModelManager_1 = require("../Manager/ModelManager"),
    SequenceUtils_1 = require("../Module/Plot/Sequence/SequenceUtils");
class TsSeqAnimNotifyAudioEvent extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.AudioEvent = void 0, this.SocketName = void 0, this.Follow = !0
    }
    Constructor() {
        super.Constructor()
    }
    GetNotifyName() {
        return this.AudioEvent ? "AudioEvent: " + (0, AudioSystem_1.parseAudioEventPath)(this.AudioEvent) :
            "AudioEvent"
    }
    K2_Notify(e, i) {
        if (!e) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "不存在的MeshComp", ["AnimNotify",
            this.GetName()
        ]), !1;
        if (e.bHiddenInGame) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "隐藏的MeshComp", [
            "AnimNotify", this.GetName()
        ]), !1;
        let o = !1;
        var t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(e.GetOwner());
        if (1 !== t && 3 !== t ? (t = SequenceUtils_1.SequenceUtils.GetSelectedSequenceInEditor()) && (o = t
                .GetAnimAudio(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Audio", 45, "存在Seq", ["seq", t
                .GetName()
            ], ["AnimAudio", o]) : o = ModelManager_1.ModelManager.SequenceModel.CurLevelSeqActor?.GetSequence()
            ?.GetAnimAudio() ?? !1, !o) return !1;
        if (!this.AudioEvent) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 45,
            "[Game.AnimNotify] 无效的 AudioEvent", ["AnimNotify", this.GetName()], ["AnimSequence", UE
                .KismetSystemLibrary.GetPathName(i)
            ]), !1;
        t = (0, AudioSystem_1.parseAudioEventPath)(this.AudioEvent);
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 45, "[Game.AnimNotify] eventName为空", [
            "EventName", t
        ], ["AnimNotify", this.GetName()], ["AnimSequence", UE.KismetSystemLibrary.GetPathName(i)]), !1;
        var n = e.GetOwner();
        if (!n) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45,
            "[Game.AnimNotify] meshComponent!.GetOwner()为空, 不继续", ["meshComponent", e.GetName()]), !1;
        if (!SequenceUtils_1.SequenceUtils.CheckIfUseAudioSeq(n)) return !1;
        if (this.Follow) {
            n = AudioSystem_1.AudioSystem.GetAkComponent(e, {
                SocketName: this.SocketName
            });
            if (!n?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 45,
                "[Game.AnimNotify] 无效的 akComponent", ["EventName", t], ["AnimNotify", this.GetName()], [
                    "AnimSequence", UE.KismetSystemLibrary.GetPathName(i)
                ]), !1;
            n = AudioSystem_1.AudioSystem.PostEvent(t, n);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] PostEvent", ["EventName",
                t
            ], ["Handle", n], ["AnimNotify", this.GetName()], ["AnimSequence", UE.KismetSystemLibrary
                .GetPathName(i)
            ])
        } else {
            n = e.D_GetSocketTransform(this.SocketName), e = AudioSystem_1.AudioSystem.PostEvent(t, n);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] PostEvent", ["EventName",
                t
            ], ["Handle", e], ["AnimNotify", this.GetName()], ["AnimSequence", UE.KismetSystemLibrary
                .GetPathName(i)
            ])
        }
        return !0
    }
}
exports.default = TsSeqAnimNotifyAudioEvent;
//# sourceMappingURL=TsSeqAnimNotifyAudioEvent.js.map
