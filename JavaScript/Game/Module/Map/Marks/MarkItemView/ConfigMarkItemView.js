"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConfigMarkItemView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
MarkItemView_1 = require("./MarkItemView");
class ConfigMarkItemView extends MarkItemView_1.MarkItemView
{
    constructor(e)
    {
        super(e);
        this.dRi = void 0;
        this.CRi = void 0;
        this.den = () =>
        {
            this.Holder.UpdateIconPath();
            this.UpdateIcon()
        };
        this.s7C = e =>
        {
            e === this.MarkConfig.MarkId && this.UpdateIcon()
        };
        this.dHC = () =>
        {
            this.Holder && this.OnIconPathChanged(this.Holder.IconPath)
        };
        this.OnSubMapChanged = e =>
        {
            this.Holder?.ChangeSubMap(e)
        }
    }
    get MarkConfig()
    {
        return this.Holder.MarkConfig
    }
    OnDataInitialized(e)
    {
        this.CRi || (this.CRi = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem))
    }
    RegisterEvents()
    {
        var e = this.bPC();
        e && EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.OnSceneItemStateChange; this.den), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LevelPlayMarkGamePlayStateUpdate; this.s7C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonPlayMarkGamePlayStateUpdate; this.s7C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFlagChallengeUpdateStrongholdData; this.dHC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMarkItemShowStateChange; this.s7C);
        2 === this.Holder?.MapType && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldMapSubMapChangedFromUpdate; this.OnSubMapChanged)
    }
    UnRegisterEvents()
    {
        var e = this.bPC();
        e && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.OnSceneItemStateChange; this.den), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelPlayMarkGamePlayStateUpdate; this.s7C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonPlayMarkGamePlayStateUpdate; this.s7C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFlagChallengeUpdateStrongholdData; this.dHC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMarkItemShowStateChange; this.s7C);
        2 === this.Holder?.MapType && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldMapSubMapChangedFromUpdate; this.OnSubMapChanged)
    }
    bPC()
    {
        if (ConfigManager_1.ConfigManager.MapConfig.GetIsInstanceTeleporterExist(this.MarkConfig.MarkId))
        {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetInstEntityTeleportConfigById(this.MarkConfig.MarkId);
            if (void 0 !== e)
            {
                e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.EntityConfigId);
                if (e) return e.Entity
            }
        }
    }
    OnViewRefresh()
    {
        this.UpdateMultiMapFloorSelectState(!0);
        this.Holder.UpdateIconPath();
        this.OnIconPathChanged(this.Holder.IconPath)
    }
    UpdateMultiMapFloorSelectState(e = !1)
    {
        var t;
        2 === this.Holder?.MapType && !e || (t = (e = this.Holder).IsSelectThisFloor; e.IsSelectThisFloor = e.GetIsSelectThisFloor(); t === e.IsSelectThisFloor) || this.OnIconPathChanged(e.IconPath)
    }
    async PlayUnlockSequence()
    {
        if (await this.LoadingPromise, !this.dRi)
        {
            var t = await this.LoadPrefabAsync(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("UiItem_Mark_Prefab_Effect"); this.RootItem);
            this.dRi = t.GetComponentByClass(UE.UIItem.StaticClass());
            let e = t.GetComponentByClass(UE.UINiagara.StaticClass());
            (e = e || this.dRi.GetAttachUIChild(0)?.GetOwner()?.GetComponentByClass(UE.UINiagara.StaticClass())) && (2 === this.Holder?.MapType ? e.bAdaptPosAndSizeChanged = !1 : e.bAdaptPosAndSizeChanged = !0)
        }
        this.CRi?.PlayLevelSequenceByName("Start")
    }
    OnBeforeDestroy()
    {
        this.dRi && UE.LGUIBPLibrary.DestroyActorWithHierarchy(this.dRi.GetOwner(), !0), super.OnBeforeDestroy()
    }
    OnIconPathChanged(e)
    {
        var t;
        this.IsViewReady && (t = this.GetSprite(1); this.LoadIcon(t, e); this.MarkItemChildIconHandle.Update(); this.MarkItemChildIconHandle.ApplyModified(); this.MarkItemTopRightIconHandle.Update(); this.MarkItemTopRightIconHandle.ApplyModified())
    }
    UpdateIcon()
    {
        var e = this.Holder.IconPath;
        this.OnIconPathChanged(e)
    }
}
exports.ConfigMarkItemView = ConfigMarkItemView;
//# sourceMappingURL=ConfigMarkItemView.js.map
