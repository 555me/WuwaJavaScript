"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapSecondaryUiLayoutHelper = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    IAction_1 = require("../../../../../UniverseEditor/Interface/IAction"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class WorldMapSecondaryUiLayoutHelper {
    static UpdateAreaTxtByConfigMarkItem(t) {
        var e = t.MarkItem.GetAreaText();
        e && t.AreaText.SetText(e)
    }
    static UpdateAreaAndIconByConfigOrDynamicConfigMarkItem(t) {
        var e = t.MarkItem.GetAreaText(),
            a = void 0 !== e;
        t.AreaText.SetUIActive(a), t.AreaIconItem.SetUIActive(a), a && t.AreaText.SetText(e)
    }
    static UpdateAreaTxtByServerMarkItem(t) {
        var e = t.MarkItem.GetAreaText();
        e && t.AreaText.SetText(e)
    }
    static UpdateIconAndTitleByServerMarkItem(t) {
        var e = t.MarkItem;
        WorldMapSecondaryUiLayoutHelper.UpdateIconByServerMarkItem(t), t.Title.ShowTextNew(ConfigManager_1
            .ConfigManager.MapConfig.GetConfigMark(e.ConfigId)
            .MarkTitle)
    }
    static UpdateIconAndTitle(t) {
        var e = t.MarkItem;
        WorldMapSecondaryUiLayoutHelper.UpdateIcon(t), t.Title.ShowTextNew(e.MarkConfig.MarkTitle)
    }
    static SetTitleUseChangeColor(t, e) {
        t.Title.SetChangeColor(e, t.Title.changeColor)
    }
    static UpdateIcon(t) {
        var e = t.MarkItem;
        t.SetSpriteByPathAction(e.IconPath, t.Icon, !1)
    }
    static UpdateIconByServerMarkItem(t) {
        var e = t.MarkItem;
        t.SetSpriteByPathAction(e.IconPath, t.Icon, !1)
    }
    static UpdateDesc(t) {
        var e = t.MarkItem;
        t.DescriptionText.ShowTextNew(e.MarkConfig.MarkDesc)
    }
    static UpdateBoxDesc(t) {
        var e = t.MarkItem;
        t.DescriptionText.ShowTextNew(e.GetDescText())
    }
    static UpdateServerMarkDesc(t) {
        var e = t.MarkItem.ConfigId,
            e = ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(e);
        t.DescriptionText.ShowTextNew(e.MarkDesc)
    }
    static UpdateConfirmButtonTextWithFastMoveStyle(t) {
        var e = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("TeleportFastMove");
        t.SetConfirmBtnText(e)
    }
    static UpdateConfirmButtonTextWithStopDetectionStyle(t) {
        t.SetConfirmBtnText("Text_TeleportStop_Text")
    }
    static UpdateConfirmButtonTextWithTrackStyle(t) {
        var e = t.MarkItem;
        let a = "";
        a = e.IsTracked ? "InstanceDungeonEntranceCancelTrack" : "InstanceDungeonEntranceTrack";
        e = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(a);
        t.SetConfirmBtnText(e)
    }
    static UpdateConfirmButtonEnableClickByTeleportState(t) {
        var e = t.MarkItem,
            e = ModelManager_1.ModelManager.MapModel.GetMarkExtraShowState(e.MarkId)
            .ShowFlag === Protocol_1.Aki.Protocol.U5s.Proto_ShowDisable;
        t.SetConfirmBtnEnableClick(!e)
    }
    static UpdateTrackButtonTextWithTrackStyle(t) {
        var e = t.MarkItem;
        let a = "";
        a = e.IsTracked ? "InstanceDungeonEntranceCancelTrack" : "InstanceDungeonEntranceTrack", t.TrackButtonItem
            .SetLocalText(a)
    }
    static UpdateDownStateIcon(t) {
        var e = t.MarkItem,
            a = e.MarkItemEntity.ViewLifeCircle.IsChildViewVisible(7),
            e = e.MarkItemEntity.Resource.ChildIconPath;
        t.DownStateIcon.SetUIActive(a), a && t.SetSpriteByPathAction(e, t.DownStateIcon, !1)
    }
    static UpdateAutoPilotState(t) {
        var e, a, r, o = t.LayoutContext.MarkItem;
        o && (a = ControllerHolder_1.ControllerHolder.AutoPilotController.GetAutoPilotAreaId(o.WorldPosition, o
            .MapId), this.d9m(t, a)) && (a = 0 !== (e = ModelManager_1.ModelManager.AutoPilotModel
                .AutoPilotAreaId) && e === a, r = ModelManager_1.ModelManager.ExploreSkillFlagModel
            .GetExploreSkillFlagEnable(IAction_1.EExploreSkillType.MotorcycleCruise), a ? r || (t.LayoutContext
                .MapTipsActivateTipPanel?.SetUiActive(!0), t.LayoutContext.MapTipsActivateTipPanel
                ?.SetActivatedTip("AutoPilot_NavigationForbidden", !1)) : (t.LayoutContext
                .MapTipsActivateTipPanel?.SetUiActive(!0), t.LayoutContext.MapTipsActivateTipPanel
                ?.SetActivatedTip(0 === e ? "AutoPilot_AreaNotSupported" : "AutoPilot_AreaIsolatedTips", !1)), t
            .UpdateAutoPilotNavBtn(o.IsAutoPilotTracked, a && r), t.SetDownStateBtnRootActive(!o
                .IsAutoPilotTracked), t.RefreshAutoPilotTrackBtnGroup(o.IsAutoPilotTracked))
    }
    static d9m(t, e) {
        e = this.zI0(t, e);
        return t.SetAutoPilotNavBtnActive(e), e
    }
    static zI0(t, e) {
        if (!ModelManager_1.ModelManager.WorldMapModel.IsCanAutoPilotTrack) return !1;
        if (t.LayoutContext.GetIsConfirmBtnActive() || !t.LayoutContext.TrackButtonItem.IsUiActiveInHierarchy())
            return !1;
        if (0 === e) return !1;
        e = t.LayoutContext.MarkItem;
        const a = e.InstanceDungeonId ?? 0;
        if (0 !== a && !(ConfigManager_1.ConfigManager.MapConfig.GetMapRoadWaysByMapId(e.MapId) ?? [])
            .some(t => t.ShowDungeonList.includes(a))) return !1;
        return !0
    }
}
exports.WorldMapSecondaryUiLayoutHelper = WorldMapSecondaryUiLayoutHelper;
//# sourceMappingURL=WorldMapSecondaryUiLayoutHelper.js.map
