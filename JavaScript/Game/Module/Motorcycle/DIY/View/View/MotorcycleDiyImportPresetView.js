"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDiyImportPresetView = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../../../Ui/UiManager");
CommonInputViewController_1 = require("../../../../Common/InputView/Controller/CommonInputViewController");
UiCameraInputComponent_1 = require("../../../../Common/UiCamera/UiCameraInputComponent");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
LguiUtil_1 = require("../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
MotorcycleUiModelUtil_1 = require("../../../Model/MotorcycleUiModelUtil");
MotorcycleDiyPresetDecorationItem_1 = require("../../Item/MotorcycleDiyPresetDecorationItem");
MotorcycleDiyPresetItem_1 = require("../../Item/MotorcycleDiyPresetItem");
MotorcycleDiyPresetStickerItem_1 = require("../../Item/MotorcycleDiyPresetStickerItem");
MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
UiNavigationNewController_1 = require("../../../../UiNavigation/New/UiNavigationNewController");
Info_1 = require("../../../../../../Core/Common/Info");
class MotorcycleDiyImportPresetView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.e2f = void 0;
        this.t2f = void 0;
        this.Gyf = void 0;
        this.KEg = void 0;
        this.UDp = void 0;
        this.DDp = void 0;
        this.ebl = void 0;
        this.zqo = void 0;
        this.CameraInputComponent = new UiCameraInputComponent_1.UiCameraInputComponent;
        this.r2f = [];
        this.XEg = [];
        this.YEg = 0;
        this.xDp = void 0;
        this.eXp = void 0;
        this.BDp = -1;
        this.kDp = "";
        this.qDp = 0;
        this.dIf = !0;
        this._Rv = !1;
        this.hc0 = [830, -490];
        this.lc0 = [637, -390];
        this.o2f = (e, t, i) =>
        {
            this.ebl && this.ebl.SetToggleState(0);
            this.ebl = i;
            this.ebl.SetToggleState(1);
            this.BDp = t;
            this.GDp(e)
        };
        this.s2f = () =>
        {
            var e = new MotorcycleDiyPresetItem_1.MotorcycleDiyPresetItem;
            return e.OnClickToggleBack = this.o2f, e
        };
        this.a2f = () => new MotorcycleDiyPresetStickerItem_1.MotorcycleDiyPresetStickerItem;
        this.JEg = () => new MotorcycleDiyPresetDecorationItem_1.MotorcycleDiyPresetDecorationItem;
        this.bV0 = () =>
        {
            var e = this.xDp;
            t = 0 === e.OfficialId;
            e && (t ? (this.BDp = -1; e = ModelManager_1.ModelManager.MotorcycleDiyModel; this.FDp(!0; this.BDp, !1, !0), (t = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData).IsCurEquipped = !0; t.Name = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("DIYProjectPresent") ?? ""; t.FrameId = e.GetEquippedFrameId(); t.StickerIds = e.GetEquippedStickerIdList(); t.DecorateIds = e.GetEquippedDecorationIdList(); this.e2f.RefreshPresetInfo(t); this.e2f.SetToggleState(1)) : this.FDp(!1, 0, !1, !0))
        };
        this.ODp = e =>
        {
            this.DDp.SetToggleStateForce(0, !1);
            this.e2f.SetToggleState(1);
            this.FDp(!0, -1, !0, !0);
            this.UiViewSequence?.PlaySequencePurely("Switch")
        };
        this.NDp = e =>
        {
            this.UDp.SetToggleStateForce(0, !1);
            this.FDp(!1, 0, !1, !0);
            this.UiViewSequence?.PlaySequencePurely("Switch")
        };
        this.tSf = () =>
        {
            this.dIf = !this.dIf;
            var e = this.dIf;
            this.GetItem(31).SetUIActive(e), e && Info_1.Info.IsInGamepad() && (e = this.t2f.GetItemByIndex(this.BDp)) && (this._Rv = !0, UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(e, !0, !0, !0))
        };
        this.VDp = () =>
        {
            this.PGp(this.eXp);
            var e = {
                PartTabIndex: 1,
                IsNeedResetMotor: !0,
                PresetData: this.eXp,
                CustomMode: 0,
                OnNewCustomPresetCreated: e =>
                {
                    this.BDp = e
                }
            };
            UiManager_1.UiManager.OpenView("MotorcycleDiyEditRootView", e)
        };
        this.jDp = () =>
        {
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(489);
            e.FunctionMap.set(2, () =>
            {
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.DeleteMotorOutlookPresetRequest(this.xDp.CustomId, () =>
                {
                    this.BDp = this.BDp - 1, 0 < ModelManager_1.ModelManager.MotorcycleDiyModel.GetAllPresetDataList(!0).length && (this.BDp = Math.max(this.BDp, 0));
                    this.BDp < 0 && this.e2f.SetToggleState(1);
                    this.FDp(!0; this.BDp)
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
        };
        this.$Dp = () =>
        {
            this.xDp && this.PGp(this.xDp);
            var e = {
                PartTabIndex: 1,
                IsNeedResetMotor: !0,
                PresetData: this.xDp,
                CustomMode: 1
            };
            UiManager_1.UiManager.OpenView("MotorcycleDiyEditRootView", e)
        };
        this.WDp = () =>
        {
            CommonInputViewController_1.CommonInputViewController.OpenMotorcycleDiyNameInputView(this.AGp; this.kDp)
        };
        this.AGp = async e =>
        {
            var t = ModelManager_1.ModelManager.MotorcycleDiyModel;
            i = t.GetEquippedFrameId();
            o = t.GetEquippedStickerIdList();
            r = t.GetEquippedDecorationIdList();
            o = await ControllerHolder_1.ControllerHolder.MotorcycleDiyController.CreateMotorOutlookPresetRequestAsync(o, r, i, e);
            return o === Protocol_1.Aki.Protocol.Q4n.KRs && (t.ResetSelectedItemInfo(); this.FDp(!0; t.GetAllPresetDataList(!0).length - 1), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DIYProjectTips02")), o
        };
        this.KDp = () =>
        {
            CommonInputViewController_1.CommonInputViewController.OpenMotorcycleDiyNameInputView(this.UGp; this.xDp?.Name ?? "")
        };
        this.UGp = async e =>
        {
            e = await ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EditMotorOutlookPresetRequestAsync(this.xDp.CustomId; this.xDp.StickerIds; this.xDp.DecorateIds; this.xDp.FrameId, e);
            return e === Protocol_1.Aki.Protocol.Q4n.KRs && (this.FDp(!0; this.BDp), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DIYProjectTips05")), e
        };
        this.iSf = () =>
        {
            var e = this.YEg === ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
            ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() && !e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02") : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(404)).FunctionMap.set(2, () =>
            {
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorOutLookRequest(this.r2f; this.XEg; this.YEg, () =>
                {
                    this.e2f.RefreshPresetInfo(this.xDp), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYTips02");
                    this.CloseMe()
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
        };
        this.lPe = () =>
        {
            MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadEquippedMotor(() =>
            {
                this.CloseMe()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIVerticalLayout], [3, UE.UIExtendToggle], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UITexture], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIHorizontalLayout], [9, UE.UIItem], [10, UE.UIScrollViewWithScrollbarComponent], [11, UE.UIHorizontalLayout], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIDraggableComponent], [22, UE.UIItem], [30, UE.UIItem], [21, UE.UIText], [19, UE.UIExtendToggle], [20, UE.UIExtendToggle], [24, UE.UIExtendToggle], [26, UE.UIHorizontalLayout], [23, UE.UIButtonComponent], [27, UE.UIButtonComponent], [28, UE.UIButtonComponent], [29, UE.UIButtonComponent], [25, UE.UIButtonComponent], [13, UE.UIButtonComponent], [31, UE.UIItem], [32, UE.UIText], [33, UE.UIItem], [34, UE.UIItem]];
        this.BtnBindInfo = [[19;
this.ODp], [20;
this.NDp], [24;
this.tSf], [23;
this.VDp], [27;
this.jDp], [28;
this.$Dp], [29;
this.WDp], [25;
this.KDp], [13;
this.iSf]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.t2f = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.s2f);
        this.Gyf = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.a2f);
        this.KEg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(10); this.JEg);
        this.e2f = new MotorcycleDiyPresetItem_1.MotorcycleDiyPresetItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(14).GetOwner());
this.e2f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())]);
        this.lqe.SetCloseCallBack(this.lPe);
        this.lqe.SetHelpBtnActive(!1);
        this.qDp = CommonParamById_1.configCommonParamById.GetIntConfig("MotorOutlookPresetSaveMax") ?? 0;
        this.kDp = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("DIYProjectDefaultName") ?? "";
        var e = ModelManager_1.ModelManager.MotorcycleDiyModel;
        t = (this.eXp = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData; this.eXp.FrameId = e.GetDefaultFrameId(); this.eXp.StickerIds = e.GetDefaultStickerIdList(); this.eXp.DecorateIds = e.GetDefaultDecorationIdList(); this.eXp.Name = this.kDp; this.xDp = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData; this.xDp);
        e = (t.IsCurEquipped = !0; t.Name = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("DIYProjectPresent") ?? ""; t.FrameId = e.GetEquippedFrameId(); t.StickerIds = e.GetEquippedStickerIdList(); t.DecorateIds = e.GetEquippedDecorationIdList(); this.e2f.RefreshPresetInfo(t); this.e2f.OnClickToggleBack = this.o2f; this.e2f.OnSelected(); this.UDp = this.GetExtendToggle(19); this.UDp.SetToggleStateForce(1, !1); this.DDp = this.GetExtendToggle(20); this.UDp.CanExecuteChange.Bind(() =>
        {
            return 1 !== this.UDp.GetToggleState()
        }); this.DDp.CanExecuteChange.Bind(() =>
        {
            return 1 !== this.DDp.GetToggleState()
        }); this.InitCameraInputData(); this.GetScrollViewWithScrollbar(1).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()));
        this.zqo = e;
        this.zqo?.Play()
    }
    OnBeforeShow()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0);
        this.FDp(!0; this.BDp, !0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate; this.bV0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate; this.bV0)
    }
    OnAfterShow()
    {
        this.CameraInputComponent.Start();
        this.CameraInputComponent.TryActivate()
    }
    OnBeforeHide()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!1);
        this.CameraInputComponent.End()
    }
    OnHandleReleaseScene()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.DestroyMotor()
    }
    FDp(e; t = -1; i = !0; o = !1)
    {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetAllPresetDataList(e);
        s = r.length;
        h = s >= this.qDp;
        this.GetButton(23).RootUIComp.SetUIActive(e);
        this.GetButton(23).SetSelfInteractive(!h);
        this.GetItem(4).SetUIActive(!e);
        this.GetItem(33).SetUIActive(e);
        this.GetItem(34).SetUIActive(e);
        this.GetItem(22).SetUIActive(s <= 0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21), "DIYProjectList", s; this.qDp);
        this.t2f.SetActive(0 < s);
        this.t2f.RefreshByData(r, () =>
        {
            if (this.GetItem(4).SetAsLastHierarchy(), t < 0) this.e2f?.OnSelected();
            else
            {
                const e = this.t2f.GetItemByIndex(t);
                i && e ? this.t2f.LateScrollTo(e, () =>
                {
                    this.t2f.SelectGridProxy(t), UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(e)
                }) : (this.t2f.SelectGridProxy(t), e && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(e))
            }
        }, o)
    }
    GDp(e)
    {
        this.zEg(e);
        this.ZEg(e);
        this.eIg(e);
        var t = 0 < e.CustomId;
        i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetAllPresetDataList(!0).length;
        o = e.IsCurEquipped;
        i = i >= this.qDp;
        i = (this.GetItem(30).SetUIActive(o && i); this.GetButton(29).RootUIComp.SetUIActive(o && !i); this.GetButton(27).RootUIComp.SetUIActive(t); this.GetButton(25).RootUIComp.SetUIActive(t); this.GetButton(28).RootUIComp.SetUIActive(t); this.GetButton(13).RootUIComp.SetUIActive(!o); this.GetText(32).SetText(e.Name), 0 < e.CustomId && (this.xDp = e); this.GetButton(25).RootUIComp.IsUIActiveSelf());
        t = this.GetHorizontalLayout(26).RootUIComp;
        t.SetWidth((i ? this.hc0 : this.lc0)[0]);
        t.SetAnchorOffsetX((i ? this.hc0 : this.lc0)[1]);
        this._Rv ? this._Rv = !1 : (o = {
            FrameId: this.YEg,
            StickerIds: this.r2f,
            DecorationIds: this.XEg
        }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(o))
    }
    ZEg(e)
    {
        var t = e.StickerIds;
        i = [];
        let o = void 0;
        for (let e = 0; e < t.length; e++)
        {
            var r = t[e];
            s = (0 < r && (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(r)), new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData);
            s.Part = e + 1;
            s.ItemId = r;
            s.QualityId = o ? o.QualityId : 0;
            s.SortIndex = o ? o.SortIndex : 0;
            s.IsSticker = !0, i.push(s)
        }
        this.Gyf.RefreshByData(i);
        this.r2f = t
    }
    eIg(e)
    {
        var t = e.DecorateIds;
        i = [];
        let o = void 0;
        for (let e = 0; e < t.length; e++)
        {
            var r = t[e];
            s = (0 < r && (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(r)), new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData);
            s.Part = e + 1;
            s.ItemId = r;
            s.QualityId = o ? o.QualityId : 0;
            s.SortIndex = o ? o.SortIndex : 0;
            s.IsSticker = !1, i.push(s)
        }
        this.KEg.RefreshByData(i);
        this.XEg = t
    }
    zEg(e)
    {
        var t, i;
        0 < e.FrameId && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e.FrameId); i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFramePartConfig(); this.SetTextureByPath(i.Icon; this.GetTexture(5)); this.SetTextureByPath(t.ModelIconPath; this.GetTexture(6)));
        this.YEg = e.FrameId
    }
    InitCameraInputData()
    {
        var e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(MotorcycleDiyDefine_1.MOTORCYCLE_DIY_IMPORT_VIEW_CAMERA_CONFIG_ID);
        t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"), 1).D_K2_GetActorLocation();
        e = {
            DragComponent: this.GetDraggable(18),
            CameraSettingConfig: e,
            SourceLocation: t
        };
        this.CameraInputComponent.InitData(e)
    }
    PGp(e)
    {
        const i = ModelManager_1.ModelManager.MotorcycleDiyModel;
        e.StickerIds.forEach((e, t) =>
        {
            i.SetSelectStickerInfo(t + 1, e)
        }), e.DecorateIds.forEach((e, t) =>
        {
            i.SetSelectDecorationInfo(t + 1, e)
        });
        i.SetSelectFrame(e.FrameId)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        if ("Preset" === e[0])
        {
            const t = Number(e[1]);
            var e = this.t2f.GetGenericLayout()?.GetDatas();
            return e ? (e = e.findIndex(e => e.OfficialId === t), (e = this.t2f.GetGenericLayout()?.GetGridByDisplayIndex(e)) ? [e, e] : void 0) : void 0
        }
    }
}
exports.MotorcycleDiyImportPresetView = MotorcycleDiyImportPresetView;
//# sourceMappingURL=MotorcycleDiyImportPresetView.js.map
