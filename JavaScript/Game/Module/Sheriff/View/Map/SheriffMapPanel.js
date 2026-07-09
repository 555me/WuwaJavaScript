"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffMapPanel = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
MarkUiUtils_1 = require("../../../Map/Mark/Misc/MarkUiUtils");
ConfigMarkItem_1 = require("../../../Map/Marks/MarkItem/ConfigMarkItem");
TemporaryTeleportMarkItem_1 = require("../../../Map/Marks/MarkItem/TemporaryTeleportMarkItem");
TrackHelper_1 = require("../../../Track/TrackHelper");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
CommonMapItemsView_1 = require("../../../WorldMap/SubViews/Common/CommonMapItemsView");
WorldMapExtraUiPanel_1 = require("../../../WorldMap/SubViews/WorldMapExtraUiPanel");
WorldMapDefine_1 = require("../../../WorldMap/WorldMapDefine");
SheriffMapMainTabItem_1 = require("./SheriffMapMainTabItem");
SheriffMapSubTabItem_1 = require("./SheriffMapSubTabItem");
CUSTOM_CLICK_RANGE = 65;
class SheriffMapPanel extends WorldMapExtraUiPanel_1.WorldMapExtraUiPanel
{
    constructor()
    {
        super(...arguments);
        this.OpenParam = void 0;
        this.lqe = void 0;
        this.sWp = void 0;
        this.MI0 = void 0;
        this.EI0 = void 0;
        this.II0 = 0;
        this.TI0 = 1;
        this.mtv = [];
        this.$pt = void 0;
        this.Pxv = !0;
        this.oAC = () =>
        {
            ModelManager_1.ModelManager.SheriffModel.ClearShopRedDot(), UiManager_1.UiManager.OpenView("SheriffShopView", void 0, (e, t) =>
            {
                e && UiManager_1.UiManager.GetViewByName("WorldMapView")?.AddChildViewById(t)
            })
        };
        this.nAc = (e, t, i) =>
        {
            this.vLv()
        };
        this.b7_ = () =>
        {
            this.GetItem(6).SetUIActive(ModelManager_1.ModelManager.SheriffModel.CheckShopRedDot())
        };
        this.Usa = () =>
        {
            this.CloseMe()
        };
        this.$_p = () =>
        {
            var e = [];
            0 === this.II0 && e.push(
            {
                NameId: "FunctionMap_Content_13",
                GetToggleResultCallback: this.RI0,
                SetToggleStateCallback: this.LI0
            });
            this.ExtraUiPanelComponent.WorldMapUiComponent?.SecondaryUiComponent.ShowMapMarkTogglePanel(this.ParentUiItem, e)
        };
        this.RI0 = () => LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SheriffHideCompletedMarkItem) ? 1 : 0;
        this.LI0 = e => (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.SheriffHideCompletedMarkItem; 1 === e); this.ExtraUiPanelComponent.WorldMapUiComponent?.UpdateMarkItems(), !0);
        this.mWp = () =>
        {
            var e = new SheriffMapMainTabItem_1.SheriffMapMainTabItem;
            return e.SelectCallBack = this.wI0, e
        };
        this.wI0 = e =>
        {
            this.II0 = e.TabType;
            this.bI0(e.TabType);
            this.ExtraUiPanelComponent.RefreshExtraMark();
            this.ExtraUiPanelComponent.RefreshScaleParam();
            0 === e.TabType ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "SheriffMapEventTabShow") : 1 === e.TabType && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "SheriffMapQuestTabShow")
        };
        this.PI0 = () =>
        {
            var e = new SheriffMapSubTabItem_1.SheriffMapSubTabItem;
            return e.ClickCallBack = this.AI0, e
        };
        this.AI0 = e =>
        {
            switch (e.TabType)
            {
                case 0:
                    this.ExtraUiPanelComponent.WorldMapUiComponent?.SecondaryUiComponent.OpenUi(WorldMapDefine_1.ESecondaryPanel.SheriffCriminalPanel; this.ParentUiItem; this.TI0);
                    break;
                case 1:
                    var t = ModelManager_1.ModelManager.SheriffModel.GetQuestState(this.TI0, 1);
                    i = t.TotalList.length - t.UnFinishList.length;
                    t.TotalList.length <= i ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("FunctionMap_Content_15") : (i = ModelManager_1.ModelManager.SheriffModel.GetTargetMapMarkIdByQuestIds(t.UnFinishList), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
                    {
                        MarkId: i,
                        MarkType: 50,
                        Focal: !0
                    }));
                    break;
                case 2:
                    var t = ModelManager_1.ModelManager.SheriffModel.GetQuestState(this.TI0, 2);
                    i = t.TotalList.length - t.UnFinishList.length;
                    t.TotalList.length <= i ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("FunctionMap_Content_16") : (i = ModelManager_1.ModelManager.SheriffModel.GetTargetMapMarkIdByQuestIds(t.UnFinishList), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
                    {
                        MarkId: i,
                        MarkType: 50,
                        Focal: !0
                    }))
            }
        };
        this.Zb0 = e =>
        {
            var t;
            i = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(e).MarkId;
            const a = this.ExtraUiPanelComponent.WorldMapUiComponent.Map?.GetMarkItem(49, i);
            a ? ModelManager_1.ModelManager.SheriffModel.CheckInBehaviorTreeRange(e) ? ((t = ModelManager_1.ModelManager.MapModel.GetCurTrackMark()) && ControllerHolder_1.ControllerHolder.MapController.RequestTrackMapMark(
            {
                MarkType: t.MarkType,
                MarkId: t.MarkId,
                Track: !1
            }), ModelManager_1.ModelManager.SheriffModel.IsBehaviorTreeTracking(e) || TrackHelper_1.TrackHelper.SetMarkItemTrack(a, () =>
            {
                this.ExtraUiPanelComponent.WorldMapUiComponent?.UpdateMarkItems()
            }), UiManager_1.UiManager.ResetToBattleView(e =>
            {
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("FunctionMap_Content_23")
            })) : (t = MarkUiUtils_1.MarkUiUtils.FindNearbyValidGotoMark(this.ExtraUiPanelComponent.WorldMapUiComponent.Map, a)) ? (TrackHelper_1.TrackHelper.SetMarkItemTrack(a, () =>
            {
                this.ExtraUiPanelComponent.WorldMapUiComponent?.UpdateMarkItems()
            }), t instanceof TemporaryTeleportMarkItem_1.TemporaryTeleportMarkItem && (ControllerHolder_1.ControllerHolder.MapController.RequestTeleportToTargetByTemporaryTeleport(t.TeleportId), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.TeleportComplete; this.Ilt)), t instanceof ConfigMarkItem_1.ConfigMarkItem && (ControllerHolder_1.ControllerHolder.WorldMapController.TryTeleport(t.MarkConfigId), EventSystem_1.EventSystem.Once(EventDefine_1.EEventName.TeleportComplete; this.Ilt))) : UiManager_1.UiManager.ResetToBattleView(e =>
            {
                ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("FunctionMap_Content_17"), TrackHelper_1.TrackHelper.SetMarkItemTrack(a, () =>
                {
                    this.ExtraUiPanelComponent.WorldMapUiComponent?.UpdateMarkItems()
                })
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("Sheriff", 87, "获取不到异常事件标记", ["MarkId", i])
        };
        this.Ilt = () =>
        {
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("FunctionMap_Content_23")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UILayoutBase], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIText], [6, UE.UIItem], [7, UE.UILayoutBase], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UINiagara]];
        this.BtnBindInfo = [[4;
this.oAC]]
    }
    async OnBeforeStartAsync()
    {
        this.DI0(), await Promise.all([this.xI0();
this.BI0()])
    }
    OnStart()
    {
        this.U3e();
        this.b7_(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGotoAnomaly; this.Zb0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSheriffShopRedDotRefresh; this.b7_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods; this.nAc);
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem());
        this.vLv()
    }
    vLv()
    {
        var e = ModelManager_1.ModelManager.SheriffModel.GetShopGoodsPriceInfo();
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(5), "Sheriff_Shop_2", e.Spent, e.AllNum)
    }
    OnAfterShow()
    {
        this.$pt?.PlaySequence("Start")
    }
    U3e()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.Usa);
        this.lqe.SetTitleLocalText("Activity_110600001_Title");
        this.lqe.CreateHomeBtn("WorldMapView");
        this.lqe.SetHelpCallBack(() =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(618)
        })
    }
    async BI0()
    {
        this.EI0 = new CommonMapItemsView_1.CommonMapItemsView, await this.EI0.CreateThenShow(this.GetRootItem());
        this.EI0.SetScaleSliderActive(!0);
        this.EI0.SetSwitchButtonActive(!0);
        this.EI0.SetBtnSwitchFunction(this.$_p)
    }
    async xI0()
    {
        this.sWp = new GenericLayout_1.GenericLayout(this.GetLayoutBase(7); this.mWp; this.GetItem(8).GetOwner()), await this.kI0()
    }
    async kI0()
    {
        var e = [];
        e.push(
        {
            TabType: 0,
            TabIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconSkyEye01"),
            TabTxt: "FunctionMap_Content_2",
            IsLock: !ModelManager_1.ModelManager.FunctionModel.IsOpen(10156),
            FunctionType: 10156
        }), e.push(
        {
            TabType: 1,
            TabIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconSkyEye02"),
            TabTxt: "FunctionMap_Content_3",
            IsLock: !ModelManager_1.ModelManager.FunctionModel.IsOpen(10157),
            FunctionType: 10157
        }), await this.sWp?.RefreshByDataAsync(e);
        this.sWp?.SelectGridProxyByKey(this.qI0(), !0)
    }
    qI0()
    {
        return 0
    }
    DI0()
    {
        this.MI0 = new GenericLayout_1.GenericLayout(this.GetLayoutBase(2); this.PI0)
    }
    bI0(e)
    {
        switch (e)
        {
            case this.mtv.length = 0:
                var t = ModelManager_1.ModelManager.SheriffModel.GetAnomalyProgress();
                this.aEv(0, "SP_IconMapMonster", "FunctionMap_Content_1", t.CompletedCount, t.TotalCount);
                this.Pxv || this.Axv();
                break;
            case 1:
                var i;
                t = ModelManager_1.ModelManager.SheriffModel.GetQuestState(this.TI0, 1);
                a = ModelManager_1.ModelManager.SheriffModel.GetQuestState(this.TI0, 2);
                0 < t.TotalList.length && (i = t.TotalList.length - t.UnFinishList.length; this.aEv(1, "SP_IconMap_Task_10_UI", "FunctionMap_Content_5", i, t.TotalList.length)), 0 < a.TotalList.length && (i = a.TotalList.length - a.UnFinishList.length; this.aEv(2, "SP_IconMap_Task_02_UI", "FunctionMap_Content_6", i, a.TotalList.length));
                this.Pxv || this.hEv(t, a)
        }
        this.Pxv = !1;
        this.MI0?.RefreshByData(this.mtv);
        this.$pt?.PlayOrReplaySequenceByName("Switch");
        this.GetUiNiagara(10)?.ActivateSystem(!0)
    }
    aEv(e, t, i, a, r)
    {
        i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i);
        this.mtv.push(
        {
            TabType: e,
            TabIcon: ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t),
            TabTxt: StringUtils_1.StringUtils.Format(i, a.toString(), r.toString()),
            IsFinished: r <= a
        })
    }
    Axv()
    {
        var e = ModelManager_1.ModelManager.SheriffModel.GetTargetAnomalyMarkId();
        0 !== e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
        {
            MarkId: e,
            MarkType: 49,
            Focal: !1
        })
    }
    hEv(t, i)
    {
        var a = this.lEv(t.UnFinishList) ?? this.lEv(i.UnFinishList);
        if (void 0 !== a) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
        {
            MarkId: a,
            MarkType: 50,
            Focal: !1
        });
        else
        {
            let e = void 0;
            0 < t.UnFinishList.length ? e = t.UnFinishList : 0 < i.UnFinishList.length ? e = i.UnFinishList : 0 < t.TotalList.length ? e = t.TotalList : 0 < i.TotalList.length && (e = i.TotalList), e && (a = ModelManager_1.ModelManager.SheriffModel.GetTargetMapMarkIdByQuestIds(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
            {
                MarkId: a,
                MarkType: 50,
                Focal: !1
            }))
        }
    }
    lEv(e)
    {
        for (const t of e)
            if (ModelManager_1.ModelManager.QuestNewModel?.IsTrackingQuest(t)) return ConfigManager_1.ConfigManager.SheriffConfig.GetQuestConfigByQuestId(t).MarkId
    }
    GetScaleSlider()
    {
        return this.EI0?.GetScaleSlider()
    }
    GetDefaultMapScale()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigById(this.TI0).MapId;
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetMapConfigById(e);
        return 0 === this.II0 ? e.BigMapDefaultScale : e.QuestMapDefaultScale
    }
    GetMaxMapScale()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigById(this.TI0).MapId;
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetMapConfigById(e);
        return 0 === this.II0 ? e.BigMapMaxScale : e.QuestMapMaxScale
    }
    GetMinMapScale()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigById(this.TI0).MapId;
        e = ConfigManager_1.ConfigManager.SheriffConfig.GetMapConfigById(e);
        return 0 === this.II0 ? e.BigMapMinScale : e.QuestMapMinScale
    }
    GetTileRange()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigById(this.TI0).MapId;
        return (ConfigManager_1.ConfigManager.SheriffConfig?.GetMapConfigById(e))?.TileRange
    }
    GetUnlockFogs()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigById(this.TI0).MapId;
        e = ConfigManager_1.ConfigManager.SheriffConfig?.GetMapConfigById(e);
        if (e && 0 !== e.UnlockFogs.length) return e.UnlockFogs
    }
    GetExtraMarkTypes()
    {
        return [0 === this.II0 ? 49 : 50]
    }
    GetExtraMarkIds()
    {
        var e = ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigById(this.TI0).MapId;
        e = ConfigManager_1.ConfigManager.SheriffConfig?.GetMapConfigById(e);
        if (e && 0 !== e.UnlockFogs.length) return e.ExtraMarkIds
    }
    GetStartSequenceInfo()
    {
        if (!this.OpenParam.IsError) return {
            ResourceId: "UiItem_SkyEyeMapLoading",
            SequenceType: "Start"
        }
    }
    GetBackgroundMusicAudioEvent()
    {
        return "play_ui_music_tongji_3_5_layer1"
    }
    GetCustomClickRange()
    {
        return 0 === this.II0 ? CUSTOM_CLICK_RANGE : void 0
    }
    OnClickMarkItem(e)
    {
        var t = e.MarkType;
        if (49 === t)
        {
            AudioSystem_1.AudioSystem.PostEvent("play_ui_skyeye_button_npc_click");
            t = ConfigManager_1.ConfigManager.SheriffConfig.GetAnomalyConfigByMarkId(e.MarkId);
            const i = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(t.Id);
            this.ExtraUiPanelComponent.WorldMapUiComponent?.SecondaryUiComponent.IsInternalSecondaryUiOpen() ? this.ExtraUiPanelComponent.WorldMapUiComponent?.SecondaryUiComponent.CloseUi(() =>
            {
                this.GI0(i)
            }, !0) : this.GI0(i);
            this.ClickMarkItemRet.IsExtraUiLogic = !0;
            this.ClickMarkItemRet.IsNeedSelected = !1
        }
        else this.ClickMarkItemRet.IsExtraUiLogic = !1;
        this.ClickMarkItemRet.IsNeedSelected = !0;
        return this.ClickMarkItemRet
    }
    OnClickEmpty(e)
    {
        return !this.ExtraUiPanelComponent.WorldMapUiComponent?.SecondaryUiComponent.IsSecondaryUiOpening
    }
    GI0(e)
    {
        ActivityControllerHolder_1.ActivityControllerHolder.SheriffController.OpenSheriffReportPop(e.CriminalId, !0)
    }
    async OnBeforeHideAsync()
    {
        await this.$pt?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGotoAnomaly; this.Zb0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSheriffShopRedDotRefresh; this.b7_), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods; this.nAc)
    }
}
exports.SheriffMapPanel = SheriffMapPanel;
//# sourceMappingURL=SheriffMapPanel.js.map
