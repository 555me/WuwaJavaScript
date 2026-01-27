"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceUtils = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log");
class SequenceUtils {
    static GetSelectedSequenceInEditor() {
        var e = UE.LevelSequenceEditorBlueprintLibrary.GetCurrentLevelSequence();
        if (e) return e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "没有打开的seq")
    }
    static CheckIfUseAudioSeq(e) {
        let o = void 0;
        var t;
        return e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) || e.IsA(UE.BP_SeqNPC_C.StaticClass()) || e.IsA(UE.BP_SeqSkeletal_C.StaticClass()) ? (o = e) ? !(!(t = o.SeqAudio_Seq_V2) || !t.UseAudioSeq) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] result为false, 不继续", ["actor", e.GetName()]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] seqAudio不存在", ["actor", e.GetName()]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] 没有找到合适的蓝图类型", ["actor", e.GetName()]), !1)
    }
}
exports.SequenceUtils = SequenceUtils;
//# sourceMappingURL=SequenceUtils.js.map