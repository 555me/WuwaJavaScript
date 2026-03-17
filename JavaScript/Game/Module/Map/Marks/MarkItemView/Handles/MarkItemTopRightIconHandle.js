"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkItemTopRightIconHandle = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    WorldMapDefine_1 = require("../../../../WorldMap/WorldMapDefine"),
    MapDefine_1 = require("../../../MapDefine"),
    MarkItemComponentHandle_1 = require("./MarkItemComponentHandle");
class MarkItemTopRightIconHandle extends MarkItemComponentHandle_1.MarkItemComponentHandle {
    OnInit() {
        this.Context.MarkItemEntity.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_ComIconFinish"), this.Update(), this.ApplyModified()
    }
    OnUpdate() {
        var e = this.Context.MarkItemEntity;
        if (e.GamePlay.IsDisable) this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(WorldMapDefine_1.BLOCK_MARK_ICON_PATH), this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1);
        else {
            var i = e.GamePlay.IsFinish,
                n = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.GamePlay.MarkId),
                n = MapDefine_1.canDisableGameplayFinishMarkType.has(e.GamePlay.MarkType) && n?.IsDisableGameplayFinishIcon;
            if (i && !n) this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_ComIconFinish"), this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1);
            else {
                i = this.Context.MarkItem;
                if (i && i.MarkConfig) {
                    if (9 === i.MarkConfig.RelativeSubType || 10 === i.MarkConfig.RelativeSubType) {
                        n = ModelManager_1.ModelManager.AdventureGuideModel.GetNightMareTarget(i.MarkConfig.MapId, i.MarkConfig.RelativeId);
                        if (n[0] === n[1] && 0 < n[1]) return this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_MarkTimeLimit"), void this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1)
                    }
                    if (7 === i.MarkConfig.RelativeSubType) {
                        n = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId;
                        if ((ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(n)?.GetStrongholdDataByMarkId(i.MarkId))?.IsPass) return this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_ComIconFinish"), void this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1)
                    }
                }
                if (i && 43 === i.MarkType) {
                    n = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(i.MarkId);
                    if (ModelManager_1.ModelManager.InfrastructureModel.GetRoadMaterialEnough(n.Id)) return this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_InfrastructureUpgradeIcon"), void this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1)
                }
                this.SetVisible(!1)
            }
        }
    }
    OnSetVisible(e) {
        this.Context.MarkItemEntity.ViewLifeCircle.SetChildViewVisibility(1, e)
    }
    OnApplyModified() {
        var e, i = this.Context.MarkItemEntity.ViewLifeCircle;
        i.IsChildViewStateDirty(1) && (e = i.IsChildViewVisible(1), i.SetChildViewVisibleClean(1), this.Context.TopRightIconSprite.SetUIActive(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkTopRightIconUpdate))
    }
}
exports.MarkItemTopRightIconHandle = MarkItemTopRightIconHandle;
//# sourceMappingURL=MarkItemTopRightIconHandle.js.map