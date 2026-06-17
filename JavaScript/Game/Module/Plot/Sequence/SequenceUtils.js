"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SequenceUtils = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MINI_SUB_FRAME_TIME = .1;
class SequenceUtils {
    static GetSelectedSequenceInEditor() {
        var e = UE.LevelSequenceEditorBlueprintLibrary.GetCurrentLevelSequence();
        if (e) return e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "没有打开的seq")
    }
    static CheckIfUseAudioSeq(e) {
        let t = void 0;
        var i;
        return e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) || e.IsA(UE.BP_SeqNPC_C.StaticClass()) || e.IsA(UE
            .BP_SeqSkeletal_C.StaticClass()) ? (t = e) ? !(!(i = t.SeqAudio_Seq_V2) || !i.UseAudioSeq) || (Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] result为false, 不继续", ["actor", e
                .GetName()
            ]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] seqAudio不存在", [
            "actor", e.GetName()
        ]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 45, "[Game.AnimNotify] 没有找到合适的蓝图类型", [
            "actor", e.GetName()
        ]), !1)
    }
    static AsFrameTime(e, t, i) {
        t = t * e.Numerator / e.Denominator, e = Math.floor(t);
        let o = t - e;
        0 < o && (o = Math.min(o, MINI_SUB_FRAME_TIME)), i.FrameNumber.Value = e, i.SubFrame = o
    }
    static GetLevelSequenceTransformTrack(i, e) {
        if (i?.IsValid()) {
            var o = i.FindBindingsByTag(e);
            let t = void 0;
            for (let e = 0; e < o.Num(); e++) {
                var r = o.Get(e);
                if ((t = UE.KuroSequenceRuntimeFunctionLibrary.FindBindingById(i, r.Guid))
                    .BindingID.IsValid()) break;
                t = void 0
            }
            if (t) {
                e = UE.KuroSequenceRuntimeFunctionLibrary.FindTracksByType(t, UE.MovieScene3DTransformTrack
                    .StaticClass());
                if (!(e.Num() <= 0)) return e.Get(0)
            }
        }
    }
    static GetLevelSequenceTransform(e, t, i) {
        if (e && t) return SequenceUtils.bWg || (SequenceUtils.bWg = new UE.FrameTime), e = e.MovieScene
            .TickResolution, SequenceUtils.AsFrameTime(e, i, SequenceUtils.bWg), e = UE
            .KuroSequenceRuntimeFunctionLibrary.GetFrameTransform(t, SequenceUtils.bWg), UE.KismetMathLibrary
            .Conv_TransformToTransformDouble(e)
    }
}(exports.SequenceUtils = SequenceUtils)
.bWg = void 0;
//# sourceMappingURL=SequenceUtils.js.map
