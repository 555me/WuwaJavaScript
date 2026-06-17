"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnimNotifyStateScreenEffect = void 0;
const UE = require("ue"),
    ue_1 = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../ScreenEffectSystem/ScreenEffectSystem");
class AnimNotifyStateScreenEffect extends ue_1.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.EffectDataAssetRef = void 0, this.HandleId = 0, this.EffectData = void 0
    }
    Constructor() {}
    K2_NotifyBegin(e, t, r) {
        var s;
        return !!this.EffectDataAssetRef && (s = (e = e.GetOwner())
            ?.IsA(UE.TsUiSceneRoleActor_C.StaticClass()), e = e?.IsA(UE.TsSkeletalObserver_C.StaticClass()),
            this.HandleId = s || e ? ResourceSystem_1.ResourceSystem.LoadAsync(this.EffectDataAssetRef
                .ToAssetPathName(), UE.EffectScreenPlayData_C, e => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "开始播放镜头特效", ["path", this
                            .EffectDataAssetRef?.ToAssetPathName()
                        ]), this.EffectData = e, ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()
                        .PlayScreenEffectNoPaused(e)
                }, 102, void 0) : ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(this
                .EffectDataAssetRef.ToAssetPathName()), !0)
    }
    K2_NotifyEnd(e, t) {
        var r;
        return !(!this.EffectDataAssetRef || (r = (e = e.GetOwner())
            ?.IsA(UE.TsUiSceneRoleActor_C.StaticClass()), e = e?.IsA(UE.TsSkeletalObserver_C
                .StaticClass()), r || e ? (this.EffectData && ScreenEffectSystem_1.ScreenEffectSystem
                .GetInstance()
                .EndScreenEffect(this.EffectData), 0 !== this.HandleId && (ResourceSystem_1
                    .ResourceSystem.CancelAsyncLoad(this.HandleId), this.HandleId = 0), 0) : (
                ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(this.HandleId), this
                .HandleId = 0)))
    }
    GetNotifyName() {
        var e = this.EffectDataAssetRef?.ToAssetPathName();
        return e ? UE.BlueprintPathsLibrary.GetBaseFilename(e, !0) : "屏幕特效数据状态"
    }
}
exports.AnimNotifyStateScreenEffect = AnimNotifyStateScreenEffect, exports.default = AnimNotifyStateScreenEffect;
//# sourceMappingURL=AnimNotifyStateScreenEffect.js.map
