"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceUtils = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
SequenceDefine_1 = require("./SequenceDefine");
MINI_SUB_FRAME_TIME = .1;
class SequenceUtils
{
    static GetSelectedSequenceInEditor()
    {
        var e = UE.LevelSequenceEditorBlueprintLibrary.GetCurrentLevelSequence();
        if (e) return e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 46, "没有打开的seq")
    }
    static CheckIfUseAudioSeq(e)
    {
        let t = void 0;
        if (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqAudio_C.StaticClass()))
        {
            var i = e;
            r = (0, puerts_1.$ref)(void 0);
            i.GetSeqAudio(r);
            t = (0, puerts_1.$unref)(r)
        }
        else
        {
            if (!e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) && !e.IsA(UE.BP_SeqNPC_C.StaticClass()) && !e.IsA(UE.BP_SeqSkeletal_C.StaticClass())) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 46, "[Game.AnimNotify] 没有找到合适的蓝图类型", ["actor";
e.GetName()]), !1;
            t = e.SeqAudio_Seq_V2
        }
        return t ? !!t.UseAudioSeq || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 46, "[Game.AnimNotify] result为false, 不继续", ["actor";
e.GetName()]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 46, "[Game.AnimNotify] seqAudio不存在", ["actor";
e.GetName()]), !1)
    }
    static GetSeqBindingTag(e)
    {
        if (e?.IsValid())
        {
            if (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqBindingActor_C.StaticClass()))
            {
                var t = e;
                i = (0, puerts_1.$ref)(void 0);
                t = (t.GetSeqBindingTag(i), (0, puerts_1.$unref)(i));
                if (!FNameUtil_1.FNameUtil.IsNothing(t)) return t
            }
            return e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) || e.IsA(UE.BP_BaseVehicle_Seq_V2_C.StaticClass()) ? e.BindingTag : void 0
        }
    }
    static GetSeqBlendMesh(e)
    {
        if (e?.IsValid())
        {
            if (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqBlendActor_C.StaticClass()))
            {
                var t = e;
                i = (0, puerts_1.$ref)(void 0);
                t = (t.GetSeqBlendMesh(i), (0, puerts_1.$unref)(i));
                if (t) return t
            }
            return e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) ? e.SkeletalMeshComponent0 : void 0
        }
    }
    static BeginSeqSwitchPose(e, t, i, r)
    {
        return !(!e?.IsValid() || (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqBlendActor_C.StaticClass()) ? (e.BeginSeqSwitchPose(t, i, r), 0) : !e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) || (e.BeginSwitchPose(t, i, r, !0), 0)))
    }
    static EndSeqSwitchPose(e, t)
    {
        return !(!e?.IsValid() || (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqBlendActor_C.StaticClass()) ? (e.EndSeqSwitchPose(t), 0) : !e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) || (e.EndSwitchPose(t, !0), 0)))
    }
    static GetSeqTalkId(e)
    {
        if (e?.IsValid())
        {
            if (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqTalkActor_C.StaticClass()))
            {
                var t = e;
                i = (0, puerts_1.$ref)(0);
                r = (0, puerts_1.$ref)(0);
                t = (t.GetSeqTalkId(i, r), (0, puerts_1.$unref)(i));
                i = (0, puerts_1.$unref)(r);
                if (0 < t || 0 < i) return [t, i]
            }
            return e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) ? [e.TalkID, e.TalkID_SP] : e.IsA(UE.BP_SeqNPC_C.StaticClass()) || e.IsA(UE.BP_SeqSkeletal_C.StaticClass()) || e.IsA(UE.BP_SeqCustom_C.StaticClass()) || e.IsA(UE.BP_Mascot_C.StaticClass()) ? [e.TalkID, e.TalkID_SP] : void 0
        }
    }
    static GetSeqMouthAnimInstance(e)
    {
        if (e?.IsValid())
        {
            if (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqTalkActor_C.StaticClass()))
            {
                var t = e;
                i = (0, puerts_1.$ref)(void 0);
                t = (t.GetSeqMouthAnimInstance(i), (0, puerts_1.$unref)(i));
                if (t) return t
            }
            return e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) ? e.SkeletalMeshComponent0?.GetLinkedAnimGraphInstanceByTag(SequenceDefine_1.ABP_Base_Name) : e.IsA(UE.BP_SeqNPC_C.StaticClass()) ? e.Skel_Main?.GetAnimInstance() : e.IsA(UE.BP_SeqSkeletal_C.StaticClass()) || e.IsA(UE.BP_SeqCustom_C.StaticClass()) || e.IsA(UE.BP_Mascot_C.StaticClass()) ? e.SkeletalMesh?.GetAnimInstance() : void 0
        }
    }
    static ApplySeqCostumeState(e, t)
    {
        return !(!e?.IsValid() || (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqCostumeState_C.StaticClass()) ? (e.ApplySeqCostumeState(t), 0) : !e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) || (e.ChangeHuluState(t), 0)))
    }
    static ClearSeqCostumeState(e)
    {
        return !(!e?.IsValid() || (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqCostumeState_C.StaticClass()) ? (e.ClearSeqCostumeState(), 0) : !e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) || (e.CleanHuluState(), 0)))
    }
    static GetSeqMeshRef(e)
    {
        if (e?.IsValid())
        {
            if (UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_SeqRoleMesh_C.StaticClass()))
            {
                var t = e;
                i = UE.KismetSystemLibrary.Conv_SoftObjPathToSoftObjRef(new UE.SoftObjectPath);
                i = (0, puerts_1.$ref)(i);
                t = (t.GetSeqMeshRef(i), (0, puerts_1.$unref)(i));
                if (t && !StringUtils_1.StringUtils.IsEmpty(t.ToAssetPathName())) return t
            }
            return e.IsA(UE.BP_BaseRole_Seq_V2_C.StaticClass()) ? e.MeshRef : void 0
        }
    }
    static AsFrameTime(e, t, i)
    {
        t = t * e.Numerator / e.Denominator;
        e = Math.floor(t);
        let r = t - e;
        0 < r && (r = Math.min(r, MINI_SUB_FRAME_TIME));
        i.FrameNumber.Value = e;
        i.SubFrame = r
    }
    static GetLevelSequenceTransformTrack(i, e)
    {
        if (i?.IsValid())
        {
            var r = i.FindBindingsByTag(e);
            let t = void 0;
            for (let e = 0; e < r.Num(); e++)
            {
                var U = r.Get(e);
                if ((t = UE.KuroSequenceRuntimeFunctionLibrary.FindBindingById(i, U.Guid)).BindingID.IsValid()) break;
                t = void 0
            }
            if (t)
            {
                e = UE.KuroSequenceRuntimeFunctionLibrary.FindTracksByType(t, UE.MovieScene3DTransformTrack.StaticClass());
                if (!(e.Num() <= 0)) return e.Get(0)
            }
        }
    }
    static GetLevelSequenceTransform(e, t, i)
    {
        if (e && t) return SequenceUtils.bWg || (SequenceUtils.bWg = new UE.FrameTime);
        e = e.MovieScene.TickResolution, SequenceUtils.AsFrameTime(e, i, SequenceUtils.bWg);
        e = UE.KuroSequenceRuntimeFunctionLibrary.GetFrameTransform(t, SequenceUtils.bWg), UE.KismetMathLibrary.Conv_TransformToTransformDouble(e)
    }
}(exports.SequenceUtils = SequenceUtils).bWg = void 0;
//# sourceMappingURL=SequenceUtils.js.map
