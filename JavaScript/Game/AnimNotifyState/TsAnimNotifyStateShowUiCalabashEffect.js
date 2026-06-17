"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    SkeletalMeshEffectContext_1 = require("../Effect/EffectContext/SkeletalMeshEffectContext"),
    EffectSystem_1 = require("../Effect/EffectSystem"),
    TsUiSceneRoleActor_1 = require("../Module/UiComponent/TsUiSceneRoleActor"),
    UiEffectAnsContext_1 = require(
        "../Module/UiModel/UiModelComponent/Common/UiModelAns/UiAnimNotifyStateContext/UiEffectAnsContext");
class AnimNotifyStateEffectParams {
    constructor(t, e, i) {
        this.EffectHandle = t, this.UiEffectAnsContext = e, this.HasSeekTo = i
    }
}
class TsAnimNotifyStateShowUiCalabashEffect extends UE.KuroEffectMakerANS {
    constructor() {
        super(...arguments), this.PlayOnEnd = !1, this.EffectSlotName = void 0, this.ParamsMap = new Map, this
            .IsInited = !1
    }
    Constructor() {
        this.ParamsMap = new Map, this.IsInited = !1
    }
    Init() {
        this.IsInited || (this.ParamsMap = new Map, this.IsInited = !0)
    }
    K2_NotifyBegin(t, e, i) {
        if (t.IsVisible()) {
            this.Init();
            var f = t.GetOwner();
            if (f instanceof TsUiSceneRoleActor_1.default) {
                if (!f.Model) return !1;
                var s = f.Model.CheckGetComponent(20);
                if (!s) return !1;
                s = s.GetHuluHandle()
                    .Model;
                if (!s) return !1;
                s = s.CheckGetComponent(35);
                if (!s) return !1;
                f = f.Model?.CheckGetComponent(6);
                if (!f) return !1;
                var o = t.GetOwner(),
                    n = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(void 0),
                    o = (n.SkeletalMeshComp = t, n.SourceObject = o, n.CreateFromType = 1, n.AnsSlotName = this
                        .EffectSlotName, UE.KismetMathLibrary.Conv_VectorToVectorDouble(this.Location)),
                    s = new UiEffectAnsContext_1.UiEffectAnsContext(s.EffectPath, t, this.SocketName, this
                        .Attached, this.AttachLocationOnly, o, this.Rotation, new UE.VectorDouble(this.Scale),
                        this.PlayOnEnd, !0, n, TsAnimNotifyStateShowUiCalabashEffect.NameNone, (t, e) => {
                            EffectSystem_1.EffectSystem.IsValid(e) && this.ParamsMap.has(t) && (this.ParamsMap
                                .get(t)
                                .EffectHandle = e)
                        });
                f.AddAns("UiEffectAnsContext", s), this.ParamsMap.set(t, new AnimNotifyStateEffectParams(void 0,
                    s, !1))
            }
        }
        return !1
    }
    K2_NotifyTick(t, e, i) {
        var f, s = this.ParamsMap.get(t);
        return !!s && !(!(s = s.EffectHandle) || !EffectSystem_1.EffectSystem.IsValid(s) || (this.Attached &&
            this.AttachLocationOnly && this.SocketName !== TsAnimNotifyStateShowUiCalabashEffect
            .NameNone && (s = EffectSystem_1.EffectSystem.GetEffectActor(s), t = t.D_GetSocketTransform(
                this.SocketName, 0), f = UE.KismetMathLibrary.Conv_VectorToVectorDouble(this
                .Location), s.D_K2_SetActorLocation(t.TransformPosition(f), !1, void 0, !1)), 0))
    }
    K2_NotifyEnd(t, e) {
        var i = t.GetOwner();
        if (i instanceof TsUiSceneRoleActor_1.default) {
            var f = this.ParamsMap.get(t);
            if (f && f.UiEffectAnsContext) {
                if (i.Model) return i.Model.CheckGetComponent(6)
                    .ReduceAns("UiEffectAnsContext", f.UiEffectAnsContext), this.ParamsMap.delete(t), !0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 25,
                    "AnimNotifyStateEffect未成对，model为空")
            } else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 43,
                "AnimNotifyStateEffect未成对，UiEffectAnsContext为空")
        }
        return !1
    }
    GetNotifyName() {
        return "Ui界面葫芦显示特效"
    }
}
TsAnimNotifyStateShowUiCalabashEffect.NameNone = new UE.FName("None"), exports.default =
    TsAnimNotifyStateShowUiCalabashEffect;
//# sourceMappingURL=TsAnimNotifyStateShowUiCalabashEffect.js.map
