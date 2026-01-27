"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapSecondaryUiLayoutHelper = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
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
        WorldMapSecondaryUiLayoutHelper.UpdateIconByServerMarkItem(t), t.Title.ShowTextNew(ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.ConfigId).MarkTitle)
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
            e = ModelManager_1.ModelManager.MapModel.GetMarkExtraShowState(e.MarkId).ShowFlag === Protocol_1.Aki.Protocol.U5s.Proto_ShowDisable;
        t.SetConfirmBtnEnableClick(!e)
    }
    static UpdateTrackButtonTextWithTrackStyle(t) {
        var e = t.MarkItem;
        let a = "";
        a = e.IsTracked ? "InstanceDungeonEntranceCancelTrack" : "InstanceDungeonEntranceTrack", t.TrackButtonItem.SetLocalText(a)
    }
    static UpdateDownStateIcon(t) {
        var e = t.MarkItem,
            a = e.MarkItemEntity.ViewLifeCircle.IsChildViewVisible(7),
            e = e.MarkItemEntity.Resource.ChildIconPath;
        t.DownStateIcon.SetUIActive(a), a && t.SetSpriteByPathAction(e, t.DownStateIcon, !1)
    }
    static UpdateAutoPilotState(t) {
        var e, a = t.LayoutContext.MarkItem;
        a && this.u7m(t) && ((e = ModelManager_1.ModelManager.AutoPilotModel?.IsPlayerInAutoPilotArea) || (t.LayoutContext.MapTipsActivateTipPanel?.SetUiActive(!0), t.LayoutContext.MapTipsActivateTipPanel?.SetActivatedTip("AutoPilot_AreaNotSupported", !1)), t.UpdateAutoPilotTrackToggle(!e ? 2 : a.IsAutoPilotTracked ? 1 : 0), t.SetDownStateBtnRootActive(!a.IsAutoPilotTracked), t.RefreshAutoPilotTrackBtnGroup(a.IsAutoPilotTracked))
    }
    static u7m(t) {
        let e = !0;
        t.LayoutContext.GetIsConfirmBtnActive() && (e = !1);
        var a = t.LayoutContext.MarkItem;
        return ControllerHolder_1.ControllerHolder.AutoPilotController.CheckIsInAutoPilotArea(a.WorldPosition, a.MapId) || (e = !1), t.SetAutoPilotTrackToggleActive(e), e
    }
}
exports.WorldMapSecondaryUiLayoutHelper = WorldMapSecondaryUiLayoutHelper;
//# sourceMappingURL=WorldMapSecondaryUiLayoutHelper.js.map