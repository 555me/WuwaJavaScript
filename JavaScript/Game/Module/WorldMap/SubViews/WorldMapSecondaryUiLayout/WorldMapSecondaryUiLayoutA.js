"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapSecondaryUiLayoutA = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil");
MapController_1 = require("../../../Map/Controller/MapController");
MarkUiUtils_1 = require("../../../Map/Mark/Misc/MarkUiUtils");
MapLogger_1 = require("../../../Map/Misc/MapLogger");
WorldMapSecondaryUi_1 = require("../../ViewComponent/WorldMapSecondaryUi");
WorldMapController_1 = require("../../WorldMapController");
WorldMapDefine_1 = require("../../WorldMapDefine");
MapTipsActivateTipPanel_1 = require("../Common/MapTipsActivateTipPanel");
MediumItemListPanel_1 = require("../Common/MediumItemListPanel");
WorldMapSecondaryUiAutoPilotContext_1 = require("./WorldMapSecondaryUiAutoPilotContext");
WorldMapSecondaryUiContext_1 = require("./WorldMapSecondaryUiContext");
WorldMapSecondaryUiLayoutHelper_1 = require("./WorldMapSecondaryUiLayoutHelper");
SCROLL_ARROW_TOLERANCE = .001;
class WorldMapSecondaryUiLayoutA extends WorldMapSecondaryUi_1.WorldMapSecondaryUi
{
    constructor()
    {
        super(...arguments);
        this.ZAt = void 0;
        this.TrackBtn = void 0;
        this.GotoBtn = void 0;
        this.MapTipsActivateTipPanel = void 0;
        this.LayoutContext = void 0;
        this.DeliveryPropView = void 0;
        this.AutoPilotContext = void 0;
        this.BiM = !1;
        this.OQu = this.UpdateTopRightIconActive.bind(this);
        this.iuS = () =>
        {
            this.BiM && (this.BiM = !1; this.sNv())
        };
        this.sNv = () =>
        {
            var t;
            i = this.GetScrollViewWithScrollbar(55);
            i && (t = !i.CheckContentUnderSize(); i = i.Progress.Y; this.GetItem(53)?.SetUIActive(t && i > SCROLL_ARROW_TOLERANCE); this.GetItem(54)?.SetUIActive(t && i < 1 - SCROLL_ARROW_TOLERANCE))
        };
        this.OnConfirmBtnClick = () =>
        {
            this.HandleTeleportAndTrack()
        };
        this.OnTrackBtnClick = () =>
        {
            this.HandleTrack()
        };
        this.OnGotoBtnClick = () =>
        {
            this.HandleQuickGoto()
        };
        this.OnDetailBtnClick = () =>
        {};
        this.OnStripBtnClick = () =>
        {};
        this.OnDelBtnClick = () =>
        {};
        this.PKt = () =>
        {
            this.OnRefreshPanel()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = WorldMapDefine_1.secondaryUiPanelComponentsRegisterInfoA;
        this.BtnBindInfo = [[15;
this.OnDetailBtnClick], [18;
this.OnStripBtnClick], [39;
this.OnDelBtnClick]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.ZAt = new ButtonItem_1.ButtonItem(this.GetButton(11).RootUIComp);
        this.ZAt.SetActive(!0);
        this.ZAt.SetFunction(this.OnConfirmBtnClick);
        this.TrackBtn = new ButtonItem_1.ButtonItem(this.GetButton(28).RootUIComp);
        this.TrackBtn.SetFunction(this.OnTrackBtnClick);
        this.GotoBtn = new ButtonItem_1.ButtonItem(this.GetButton(29).RootUIComp);
        this.GotoBtn.SetFunction(this.OnGotoBtnClick);
        this.MapTipsActivateTipPanel = new MapTipsActivateTipPanel_1.MapTipsActivateTipPanel;
        this.oaa();
        var t = [];
        t.push(this.MapTipsActivateTipPanel.CreateByActorAsync(this.GetItem(31).GetOwner()));
        this.DeliveryPropView = new MediumItemListPanel_1.MediumItemListPanel, t.push(this.DeliveryPropView.CreateThenShowByActorAsync(this.GetVerticalLayout(40).GetOwner()));
        this.AutoPilotContext && t.push(this.AutoPilotContext.InitAutoPilotUi()), await Promise.all(t)
    }
    OnStart()
    {
        this.RootItem.SetRaycastTarget(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMarkTopRightIconUpdate; this.OQu);
        var t = this.GetScrollViewWithScrollbar(55);
        t?.OnScrollValueChange.Bind(this.sNv), t?.OnLateUpdate.Bind(this.iuS)
    }
    oaa()
    {
        this.LayoutContext = new WorldMapSecondaryUiContext_1.WorldMapSecondaryUiContext;
        this.LayoutContext.SetSpriteByPathAction = (t, i, e; s = void 0; r = void 0) =>
        {
            this.SetSpriteByPath(t, i, e, s, r)
        };
        this.LayoutContext.Icon = this.GetSprite(0);
        this.LayoutContext.Title = this.GetText(1);
        this.LayoutContext.AreaText = this.GetText(3);
        this.LayoutContext.AreaIconItem = this.GetItem(22);
        this.LayoutContext.DescriptionText = this.GetText(4);
        this.ZAt && this.LayoutContext.SetConfirmBtnItem(this.ZAt);
        this.LayoutContext.TrackButtonItem = this.TrackBtn;
        this.LayoutContext.DownStateIcon = this.GetSprite(23);
        this.LayoutContext.PanelProgressItem = this.GetItem(14);
        this.LayoutContext.PanelListLayout = this.GetVerticalLayout(5);
        this.LayoutContext.DelButton = this.GetButton(39);
        this.LayoutContext.MapTipsActivateTipPanel = this.MapTipsActivateTipPanel;
        this.AutoPilotContext = new WorldMapSecondaryUiAutoPilotContext_1.WorldMapSecondaryUiAutoPilotContext(this.LayoutContext);
        this.AutoPilotContext.SetCloseSecondaryUiFunction(this.Close);
        this.AutoPilotContext.SetDownStateBtnRoot(this.GetItem(27));
        this.AutoPilotContext.SetUiParent(this.GetItem(47));
        this.AutoPilotContext.RefreshPanelCallback = this.PKt
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMarkTopRightIconUpdate; this.OQu);
        var t = this.GetScrollViewWithScrollbar(55);
        t?.OnScrollValueChange.Unbind(), t?.OnLateUpdate.Unbind();
        this.ZAt.Destroy();
        this.TrackBtn.Destroy();
        this.GotoBtn.Destroy();
        this.MapTipsActivateTipPanel.Destroy(), super.OnBeforeDestroy()
    }
    SetupWorldMapSecondaryUiLayout()
    {
        this.GetItem(14).SetUIActive(!0);
        this.GetItem(26).SetUIActive(!1);
        this.GetVerticalLayout(5).RootUIComp.SetUIActive(!0);
        this.GetItem(25).SetUIActive(!1);
        this.GetItem(9).SetUIActive(!1);
        this.GetItem(12).SetUIActive(!1);
        this.GetItem(8).SetUIActive(!1);
        this.GetVerticalLayout(16).RootUIComp.SetUIActive(!1);
        this.GetSprite(24).SetUIActive(!1);
        this.MapTipsActivateTipPanel.SetUiActive(!1);
        this.GetButton(39).RootUIComp.SetUIActive(!1);
        this.GetVerticalLayout(40).RootUIComp.SetUIActive(!1);
        this.AutoPilotContext?.SetMap(this.Map);
        this.AutoPilotContext?.SetDownStateBtnRootActive(!0);
        this.AutoPilotContext?.SetAutoPilotNavBtnActive(!1);
        this.AutoPilotContext?.RefreshAutoPilotTrackBtnGroup(!1);
        this.GetItem(53)?.SetUIActive(!1);
        this.GetItem(54)?.SetUIActive(!1);
        this.BiM = !0
    }
    UpdateQuickGoto()
    {
        var t = this.LayoutContext.MarkItem;
        t = MarkUiUtils_1.MarkUiUtils.IsShowGoto(t);
        return this.UpdateQuickGotoActive(t), t
    }
    UpdateQuickGotoActive(t)
    {
        var i, e;
        s = this.LayoutContext.MarkItem;
        this.GetItem(32).SetUIActive(t), !t || (t = this.GetButton(29); i = ModelManager_1.ModelManager.TeleportModel.AllowTeleportByUi; e = void 0 !== MarkUiUtils_1.MarkUiUtils.FindNearbyValidGotoMark(this.Map, s) || this.IsFastReturnAvailable(); t.SetSelfInteractive(i && e); t = s.MarkItemEntity.GamePlay.IsHide; this.MapTipsActivateTipPanel.SetUiActive((!i || !e || t) && !HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon()), t) ? this.UpdateHidePlayMapTipPanel() : this.MapTipsActivateTipPanel.SetDistanceTips()
    }
    IsFastReturnAvailable()
    {
        return !1
    }
    UpdateHidePlayMapTipPanel()
    {
        var i = this.LayoutContext.MarkItem;
        e = i.MarkItemEntity.GamePlay.IsHide;
        if (this.MapTipsActivateTipPanel.SetUiActive(e), e)
        {
            let t = void 0;
            var e = i.MarkItemEntity.GetComponent(14);
            s = e?.GetRelativeDungeonId();
            r = e?.GetRelativeId();
            void 0 !== e && void 0 !== s && void 0 !== r ? (t = ModelManager_1.ModelManager.LevelPlayReportModel.GetLevelPlayHideReason(s, r); this.MapTipsActivateTipPanel.SetHideTip(t)) : (e = i.MarkItemEntity.GetComponent(18).EntityId ?? 0; t = ModelManager_1.ModelManager.MapModel.GetMarkHideReason(i.MapId, e); this.MapTipsActivateTipPanel.SetHideTip(t))
        }
    }
    UpdateEnableFastMoveLayout()
    {
        var t = this.LayoutContext.MarkItem;
        i = ModelManager_1.ModelManager.MapModel.GetMarkExtraShowState(t.MarkId).ShowFlag !== Protocol_1.Aki.Protocol.U5s.Proto_ShowDisable;
        e = !t.IsLocked;
        s = 1 === t.MarkConfig.EnableQuickTransfer;
        s = (this.LayoutContext?.SetConfirmBtnActive(s && e); this.ZAt.SetEnableClick(e); this.UpdateQuickGotoActive(!s || !e), ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(t.MarkId));
        s?.IsDisableBtnGoto && this.GetItem(27).SetUIActive(!1);
        i ? this.UpdateTopRightIconActive() : (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(WorldMapDefine_1.BLOCK_MARK_ICON_PATH); this.UpdateTopRightIcon(!0, e))
    }
    UpdateMarkItemRelativeLayout()
    {
        this.UpdateMultiMap();
        this.UpdateTopRightIconActive()
    }
    UpdateMultiMap()
    {
        var t = this.LayoutContext.MarkItem.ShowSecondaryUiMultiMapIcon();
        this.GetSprite(23).SetUIActive(t), t && (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(WorldMapDefine_1.MULTI_MAP_SELECT_ICON_PATH); this.SetSpriteByPath(t; this.GetSprite(23), !1))
    }
    UpdateTopRightIconActive()
    {
        var t;
        i = this.LayoutContext.MarkItem;
        void 0 !== i && (t = i.MarkItemEntity.ViewLifeCircle.IsChildViewVisible(1); i = i.MarkItemEntity.Resource.TopRightIconPath; this.UpdateTopRightIcon(t, i))
    }
    UpdateTopRightIconByTeleportState()
    {
        var t;
        !this.LayoutContext.MarkItem.MarkItemEntity.GamePlay.IsDisable ? this.UpdateTopRightIcon(!1) : (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(WorldMapDefine_1.BLOCK_MARK_ICON_PATH); this.UpdateTopRightIcon(!0, t))
    }
    UpdateTopRightIcon(t, i)
    {
        this.GetSprite(24).SetUIActive(t), t && !StringUtils_1.StringUtils.IsEmpty(i) && this.SetSpriteByPath(i; this.GetSprite(24), !1)
    }
    UpdateRightDownIconActive()
    {
        this.UpdateMultiMapIconActive()
    }
    UpdateMultiMapIconActive()
    {
        var t;
        i = this.LayoutContext.MarkItem.ShowSecondaryUiMultiMapIcon();
        i ? (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(WorldMapDefine_1.MULTI_MAP_SELECT_ICON_PATH); this.UpdateDownStateIcon(i, t)) : this.UpdateDownStateIcon(i)
    }
    UpdateDownStateIcon(t, i)
    {
        this.GetSprite(23).SetUIActive(t), t && !StringUtils_1.StringUtils.IsEmpty(i) && this.SetSpriteByPath(i; this.GetSprite(23), !1)
    }
    UpdateDeliveryPropLayout()
    {
        var t = this.LayoutContext.MarkItem.MarkConfig;
        let i = void 0;
        if (t?.DeliveryProp)
        {
            i = [];
            for (var [e, s] of t.DeliveryProp)
            {
                e = [
                {
                    IncId: 0,
                    ItemId: e
                }, s];
                i.push(e)
            }
        }
        return 0 < (i?.length ?? 0) ? (this.UpdateRewardLayoutByList(i, "Mark_Submit_Material_Text"), !0) : (this.GetVerticalLayout(40).RootUIComp.SetUIActive(!1), !1)
    }
    UpdateRewardLayout(t, i)
    {
        this.UpdateRewardLayoutByList(this.GetItemListByDropId(t), i)
    }
    GetItemListByDropId(t)
    {
        const e = [];
        return ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(t)?.DropPreview.forEach((t, i) =>
        {
            e.push([
            {
                ItemId: i,
                IncId: 0
            }, t])
        }), e
    }
    UpdateRewardLayoutByList(t, i)
    {
        t.length && (this.GetVerticalLayout(40).RootUIComp.SetUIActive(!0); this.DeliveryPropView.SetTitleNewTxt(i); this.DeliveryPropView.Refresh(t))
    }
    HandleTeleportAndTrack()
    {
        this.HandleTeleport() || this.HandleTrack()
    }
    HandleFastMoveAndTrack()
    {
        var t = this.LayoutContext.MarkItem;
        i = !t.IsLocked;
        t = 1 === t.MarkConfig.EnableQuickTransfer;
        i && t ? this.HandleTeleportAndTrack() : this.HandleTrack()
    }
    HandleTeleport()
    {
        var t = this.LayoutContext.MarkItem;
        return !!t && !t.IsLocked && (MapLogger_1.MapLogger.Debug(87, "[地图系统]->传送", ["markId", t.MarkId], ["IsTracked", t.IsTracked]), 0 !== t.MarkConfig?.InstanceDungeonId ? WorldMapController_1.WorldMapController.TryEntityTeleport(t.MarkConfigId) : WorldMapController_1.WorldMapController.TryTeleport(t.MarkConfigId), !0)
    }
    HandleTrack()
    {
        var t = this.LayoutContext.MarkItem;
        t && (this.CheckAndShowCrossMapTips(t), MapLogger_1.MapLogger.Debug(64, "[地图系统]->追踪", ["markId", t.MarkId], ["IsTracked", t.IsTracked]), MapController_1.MapController.RequestTrackMapMark(
        {
            MarkType: t.MarkType,
            MarkId: t.MarkId,
            Track: !t.IsTracked
        }); this.Close())
    }
    HandleQuickGoto()
    {
        var t = this.LayoutContext.MarkItem;
        i = MarkUiUtils_1.MarkUiUtils.FindNearbyValidGotoMark(this.Map, t);
        i && MarkUiUtils_1.MarkUiUtils.QuickGotoTeleport(t, i, () =>
        {
            this.Close()
        })
    }
    OnAfterShowWorldMapSecondaryUi()
    {
        this.AutoPilotContext?.UpdateAutoPilotState()
    }
    OnRefreshPanel()
    {
        WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateTrackButtonTextWithTrackStyle(this.LayoutContext)
    }
}
exports.WorldMapSecondaryUiLayoutA = WorldMapSecondaryUiLayoutA;
//# sourceMappingURL=WorldMapSecondaryUiLayoutA.js.map
