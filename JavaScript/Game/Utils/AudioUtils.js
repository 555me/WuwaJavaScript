"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AudioUtils = exports.FoliageAudioInfo = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    GlobalData_1 = require("../GlobalData"),
    ModelManager_1 = require("../Manager/ModelManager"),
    AUDIO_TAG_PREFIX = "Audio_";
class FoliageAudioInfo {
    constructor() {
        this.PhysicalMaterial = void 0, this.FoliageName = FNameUtil_1.FNameUtil.NONE, this.IsAudioShrub = !1, this
            .IsHitFoliage = !1, this.AudioShrubTag = FNameUtil_1.FNameUtil.NONE
    }
}
exports.FoliageAudioInfo = FoliageAudioInfo;
class AudioUtils {
    static HandleAudioBoxUpdate(e, o) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 39, "[AudioBox] 更新音频盒子队列", ["Type", o], ["Box", e]);
        var e = ModelManager_1.ModelManager.AudioModel.UpdateAudioBoxQueue(e, o);
        e && (o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.PbDataId)) && (e = o.Entity
            .GetComponent(145)) && e.PostAudioBoxEvent()
    }
    static QueryFoliageAudioPhysicalMaterial(e, o = void 0) {
        var r = new FoliageAudioInfo,
            i = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                .KuroAudioMaterialSubsystem.StaticClass()),
            t = (0, puerts_1.$ref)(FNameUtil_1.FNameUtil.NONE),
            a = (0, puerts_1.$ref)(void 0),
            s = (0, puerts_1.$ref)(void 0),
            i = (r.IsHitFoliage = i.QueryInsideAnyFoliageInstance(e, t, a, s), r.FoliageName = (0, puerts_1.$unref)(
                    t), r.PhysicalMaterial = (0, puerts_1.$unref)(a), (0, puerts_1.$unref)(t)
                .toString()),
            _ = ((i.includes("_Shr_") || i.includes("_Veg_")) && (r.IsAudioShrub = !0), (0, puerts_1.$unref)(s));
        if (_ && _.StaticMesh)
            for (let e = 0; e < _.StaticMesh.Tags.Num(); ++e) {
                var u = _.StaticMesh.Tags.Get(e)
                    .toString();
                u.startsWith(AUDIO_TAG_PREFIX) && (r.AudioShrubTag = new UE.FName(u.substring(AUDIO_TAG_PREFIX
                    .length)))
            }
        return o?.GetComponent(205)
            ?.UpdateIsInAudioShrubEvent(r.IsAudioShrub, r.AudioShrubTag), r
    }
}
exports.AudioUtils = AudioUtils;
//# sourceMappingURL=AudioUtils.js.map
