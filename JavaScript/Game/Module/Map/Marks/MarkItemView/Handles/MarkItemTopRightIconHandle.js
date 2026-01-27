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
            var n = e.GamePlay.IsFinish,
                i = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.GamePlay.MarkId),
                i = MapDefine_1.canDisableGameplayFinishMarkType.has(e.GamePlay.MarkType) && i?.IsDisableGameplayFinishIcon;
            if (n && !i) this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_ComIconFinish"), this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1);
            else {
                n = this.Context.MarkItem;
                if (n && n.MarkConfig && (9 === n.MarkConfig.RelativeSubType || 10 === n.MarkConfig.RelativeSubType)) {
                    i = ModelManager_1.ModelManager.AdventureGuideModel.GetNightMareTarget(n.MarkConfig.MapId, n.MarkConfig.RelativeId);
                    if (i[0] === i[1] && 0 < i[1]) return this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_MarkTimeLimit"), void this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1)
                }
                if (n && 43 === n.MarkType) {
                    i = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(n.MarkId);
                    if (ModelManager_1.ModelManager.InfrastructureModel.GetRoadMaterialEnough(i.Id)) return this.SetVisible(!0), e.Resource.TopRightIconPath = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_InfrastructureUpgradeIcon"), void this.Context.SetSpriteByPathAction(e.Resource.TopRightIconPath, this.Context.TopRightIconSprite, !1)
                }
                this.SetVisible(!1)
            }
        }
    }
    OnSetVisible(e) {
        this.Context.MarkItemEntity.ViewLifeCircle.SetChildViewVisibility(1, e)
    }
    OnApplyModified() {
        var e, n = this.Context.MarkItemEntity.ViewLifeCircle;
        n.IsChildViewStateDirty(1) && (e = n.IsChildViewVisible(1), n.SetChildViewVisibleClean(1), this.Context.TopRightIconSprite.SetUIActive(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkTopRightIconUpdate))
    }
}
exports.MarkItemTopRightIconHandle = MarkItemTopRightIconHandle;
//# sourceMappingURL=MarkItemTopRightIconHandle.js.map