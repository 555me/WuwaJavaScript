"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AnimNotifyStateScreenEffect = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem");
TsAnimNotifyStateBase_1 = require("../../../AnimNotifyState/TsAnimNotifyStateBase");
TsBaseCharacter_1 = require("../../../Character/TsBaseCharacter");
ModelManager_1 = require("../../../Manager/ModelManager");
CharacterUtils_1 = require("../../../NewWorld/Character/CharacterUtils");
ScreenEffectSystem_1 = require("../ScreenEffectSystem/ScreenEffectSystem");
class AnimNotifyStateScreenEffect extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.EffectDataAssetRef = void 0;
        this.HandleId = 0;
        this.EffectData = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, r)
    {
        if (!this.EffectDataAssetRef) return !1;
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            var s = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId);
            if (s?.Valid && !CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(s)) return !1
        }
        s = e?.IsA(UE.TsUiSceneRoleActor_C.StaticClass());
        e = e?.IsA(UE.TsSkeletalObserver_C.StaticClass());
        return s || e ? this.HandleId = ResourceSystem_1.ResourceSystem.LoadAsync(this.EffectDataAssetRef.ToAssetPathName(), UE.EffectScreenPlayData_C; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 17, "开始播放镜头特效", ["path";
this.EffectDataAssetRef?.ToAssetPathName()]);
            this.EffectData = e, ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().PlayScreenEffectNoPaused(e)
        }, 102, void 0) : this.HandleId = ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(this.EffectDataAssetRef.ToAssetPathName()), !0
    }
    K2_NotifyEnd(e, t)
    {
        var r;
        return !(!this.EffectDataAssetRef || (r = (e = e.GetOwner())?.IsA(UE.TsUiSceneRoleActor_C.StaticClass()); e = e?.IsA(UE.TsSkeletalObserver_C.StaticClass()), r || e ? (this.EffectData && ScreenEffectSystem_1.ScreenEffectSystem.GetInstance().EndScreenEffect(this.EffectData), 0 !== this.HandleId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.HandleId); this.HandleId = 0), 0) : (ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(this.HandleId); this.HandleId = 0)))
    }
    GetNotifyName()
    {
        var e = this.EffectDataAssetRef?.ToAssetPathName();
        return e ? UE.BlueprintPathsLibrary.GetBaseFilename(e, !0) : "屏幕特效数据状态"
    }
}
exports.AnimNotifyStateScreenEffect = AnimNotifyStateScreenEffect;
exports.default = AnimNotifyStateScreenEffect;
//# sourceMappingURL=AnimNotifyStateScreenEffect.js.map
