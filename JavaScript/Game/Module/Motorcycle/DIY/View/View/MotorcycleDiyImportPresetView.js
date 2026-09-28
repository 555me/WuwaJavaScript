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
        this.zAv = !1;
        this.hc0 = [830, -490];
        this.lc0 = [637, -390];
        this.o2f = (t, e, i) =>
        {
            this.ebl && this.ebl.SetToggleState(0);
            this.ebl = i;
            this.ebl.SetToggleState(1);
            this.BDp = e;
            this.GDp(t)
        };
        this.s2f = () =>
        {
            var t = new MotorcycleDiyPresetItem_1.MotorcycleDiyPresetItem;
            return t.OnClickToggleBack = this.o2f, t
        };
        this.a2f = () => new MotorcycleDiyPresetStickerItem_1.MotorcycleDiyPresetStickerItem;
        this.JEg = () => new MotorcycleDiyPresetDecorationItem_1.MotorcycleDiyPresetDecorationItem;
        this.AV0 = () =>
        {
            var t = this.xDp;
            e = 0 === t.OfficialId;
            t && (e ? (this.BDp = -1; t = ModelManager_1.ModelManager.MotorcycleDiyModel; this.FDp(!0; this.BDp, !1, !0), (e = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData).IsCurEquipped = !0; e.Name = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("DIYProjectPresent") ?? ""; e.FrameId = t.GetEquippedFrameId(); e.StickerIds = t.GetEquippedStickerIdList(); e.DecorateIds = t.GetEquippedDecorationIdList(); this.e2f.RefreshPresetInfo(e); this.e2f.SetToggleState(1)) : this.FDp(!1, 0, !1, !0))
        };
        this.ODp = t =>
        {
            this.DDp.SetToggleStateForce(0, !1);
            this.e2f.SetToggleState(1);
            this.FDp(!0, -1, !0, !0);
            this.UiViewSequence?.PlaySequencePurely("Switch")
        };
        this.NDp = t =>
        {
            this.UDp.SetToggleStateForce(0, !1);
            this.FDp(!1, 0, !1, !0);
            this.UiViewSequence?.PlaySequencePurely("Switch")
        };
        this.tSf = () =>
        {
            this.dIf = !this.dIf;
            var t = this.dIf;
            this.GetItem(31).SetUIActive(t), t && Info_1.Info.IsInGamepad() && (t = this.t2f.GetItemByIndex(this.BDp)) && (this.zAv = !0, UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t, !0, !0, !0))
        };
        this.VDp = () =>
        {
            this.PGp(this.eXp);
            var t = {
                PartTabIndex: 1,
                IsNeedResetMotor: !0,
                PresetData: this.eXp,
                CustomMode: 0,
                OnNewCustomPresetCreated: t =>
                {
                    this.BDp = t
                }
            };
            UiManager_1.UiManager.OpenView("MotorcycleDiyEditRootView", t)
        };
        this.jDp = () =>
        {
            var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(489);
            t.FunctionMap.set(2, () =>
            {
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.DeleteMotorOutlookPresetRequest(this.xDp.CustomId, () =>
                {
                    this.BDp = this.BDp - 1, 0 < ModelManager_1.ModelManager.MotorcycleDiyModel.GetAllPresetDataList(!0).length && (this.BDp = Math.max(this.BDp, 0));
                    this.BDp < 0 && this.e2f.SetToggleState(1);
                    this.FDp(!0; this.BDp)
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
        };
        this.$Dp = () =>
        {
            this.xDp && this.PGp(this.xDp);
            var t = {
                PartTabIndex: 1,
                IsNeedResetMotor: !0,
                PresetData: this.xDp,
                CustomMode: 1
            };
            UiManager_1.UiManager.OpenView("MotorcycleDiyEditRootView", t)
        };
        this.WDp = () =>
        {
            CommonInputViewController_1.CommonInputViewController.OpenMotorcycleDiyNameInputView(this.AGp; this.kDp)
        };
        this.AGp = async t =>
        {
            var e = ModelManager_1.ModelManager.MotorcycleDiyModel;
            i = e.GetEquippedFrameId();
            o = e.GetEquippedStickerIdList();
            r = e.GetEquippedDecorationIdList();
            o = await ControllerHolder_1.ControllerHolder.MotorcycleDiyController.CreateMotorOutlookPresetRequestAsync(o, r, i, t);
            return o === Protocol_1.Aki.Protocol.Q4n.KRs && (e.ResetSelectedItemInfo(); this.FDp(!0; e.GetAllPresetDataList(!0).length - 1), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DIYProjectTips02")), o
        };
        this.KDp = () =>
        {
            CommonInputViewController_1.CommonInputViewController.OpenMotorcycleDiyNameInputView(this.UGp; this.xDp?.Name ?? "")
        };
        this.UGp = async t =>
        {
            t = await ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EditMotorOutlookPresetRequestAsync(this.xDp.CustomId; this.xDp.StickerIds; this.xDp.DecorateIds; this.xDp.FrameId, t);
            return t === Protocol_1.Aki.Protocol.Q4n.KRs && (this.FDp(!0; this.BDp), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("DIYProjectTips05")), t
        };
        this.iSf = () =>
        {
            var t = this.YEg === ModelManager_1.ModelManager.MotorcycleDiyModel.GetEquippedFrameId();
            ModelManager_1.ModelManager.MotorcycleDiyModel.IsEquipFrameLockedByPlayer() && !t ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYWarning02") : ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(404)).FunctionMap.set(2, () =>
            {
                ControllerHolder_1.ControllerHolder.MotorcycleDiyController.EquipMotorOutLookRequest(this.r2f; this.XEg; this.YEg, () =>
                {
                    var t = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData;
                    t.FrameId = this.YEg;
                    t.StickerIds = this.r2f;
                    t.DecorateIds = this.XEg;
                    this.PGp(t);
                    this.e2f.RefreshPresetInfo(this.xDp), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorDIYTips02");
                    this.CloseMe()
                })
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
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
        var t = ModelManager_1.ModelManager.MotorcycleDiyModel;
        e = (this.eXp = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData; this.eXp.FrameId = t.GetDefaultFrameId(); this.eXp.StickerIds = t.GetDefaultStickerIdList(); this.eXp.DecorateIds = t.GetDefaultDecorationIdList(); this.eXp.Name = this.kDp; this.xDp = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData; this.xDp);
        t = (e.IsCurEquipped = !0; e.Name = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("DIYProjectPresent") ?? ""; e.FrameId = t.GetEquippedFrameId(); e.StickerIds = t.GetEquippedStickerIdList(); e.DecorateIds = t.GetEquippedDecorationIdList(); this.e2f.RefreshPresetInfo(e); this.e2f.OnClickToggleBack = this.o2f; this.e2f.OnSelected(); this.UDp = this.GetExtendToggle(19); this.UDp.SetToggleStateForce(1, !1); this.DDp = this.GetExtendToggle(20); this.UDp.CanExecuteChange.Bind(() =>
        {
            return 1 !== this.UDp.GetToggleState()
        }); this.DDp.CanExecuteChange.Bind(() =>
        {
            return 1 !== this.DDp.GetToggleState()
        }); this.InitCameraInputData(); this.GetScrollViewWithScrollbar(1).Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()));
        this.zqo = t;
        this.zqo?.Play()
    }
    OnBeforeShow()
    {
        MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.ShowMotor(!0);
        this.FDp(!0; this.BDp, !0)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate; this.AV0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDiyFullOutlookUpdate; this.AV0)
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
    FDp(t; e = -1; i = !0; o = !1)
    {
        var r = ModelManager_1.ModelManager.MotorcycleDiyModel.GetAllPresetDataList(t);
        s = r.length;
        h = s >= this.qDp;
        this.GetButton(23).RootUIComp.SetUIActive(t);
        this.GetButton(23).SetSelfInteractive(!h);
        this.GetItem(4).SetUIActive(!t);
        this.GetItem(33).SetUIActive(t);
        this.GetItem(34).SetUIActive(t);
        this.GetItem(22).SetUIActive(s <= 0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21), "DIYProjectList", s; this.qDp);
        this.t2f.SetActive(0 < s);
        this.t2f.RefreshByData(r, () =>
        {
            if (this.GetItem(4).SetAsLastHierarchy(), e < 0) this.e2f?.OnSelected();
            else
            {
                const t = this.t2f.GetItemByIndex(e);
                i && t ? this.t2f.LateScrollTo(t, () =>
                {
                    this.t2f.SelectGridProxy(e), UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t)
                }) : (this.t2f.SelectGridProxy(e), t && UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(t))
            }
        }, o)
    }
    GDp(t)
    {
        this.zEg(t);
        this.ZEg(t);
        this.eIg(t);
        var e = 0 < t.CustomId;
        i = ModelManager_1.ModelManager.MotorcycleDiyModel.GetAllPresetDataList(!0).length;
        o = t.IsCurEquipped;
        i = i >= this.qDp;
        i = (this.GetItem(30).SetUIActive(o && i); this.GetButton(29).RootUIComp.SetUIActive(o && !i); this.GetButton(27).RootUIComp.SetUIActive(e); this.GetButton(25).RootUIComp.SetUIActive(e); this.GetButton(28).RootUIComp.SetUIActive(e); this.GetButton(13).RootUIComp.SetUIActive(!o); this.GetText(32).SetText(t.Name), 0 < t.CustomId && (this.xDp = t); this.GetButton(25).RootUIComp.IsUIActiveSelf());
        e = this.GetHorizontalLayout(26).RootUIComp;
        e.SetWidth((i ? this.hc0 : this.lc0)[0]);
        e.SetAnchorOffsetX((i ? this.hc0 : this.lc0)[1]);
        this.zAv ? this.zAv = !1 : (o = {
            FrameId: this.YEg,
            StickerIds: this.r2f,
            DecorationIds: this.XEg
        }, MotorcycleUiModelUtil_1.MotorcycleUiModelUtil.LoadMotorByParam(o))
    }
    ZEg(t)
    {
        var e = t.StickerIds;
        i = [];
        let o = void 0;
        for (let t = 0; t < e.length; t++)
        {
            var r = e[t];
            s = (0 < r && (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(r)), new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData);
            s.Part = t + 1;
            s.ItemId = r;
            s.QualityId = o ? o.QualityId : 0;
            s.SortIndex = o ? o.SortIndex : 0;
            s.IsSticker = !0, i.push(s)
        }
        this.Gyf.RefreshByData(i);
        this.r2f = e
    }
    eIg(t)
    {
        var e = t.DecorateIds;
        i = [];
        let o = void 0;
        for (let t = 0; t < e.length; t++)
        {
            var r = e[t];
            s = (0 < r && (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(r)), new MotorcycleDiyDefine_1.MotorcycleDiyEditStickerDecoItemData);
            s.Part = t + 1;
            s.ItemId = r;
            s.QualityId = o ? o.QualityId : 0;
            s.SortIndex = o ? o.SortIndex : 0;
            s.IsSticker = !1, i.push(s)
        }
        this.KEg.RefreshByData(i);
        this.XEg = e
    }
    zEg(t)
    {
        var e, i;
        0 < t.FrameId && (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(t.FrameId); i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFramePartConfig(); this.SetTextureByPath(i.Icon; this.GetTexture(5)); this.SetTextureByPath(e.ModelIconPath; this.GetTexture(6)));
        this.YEg = t.FrameId
    }
    InitCameraInputData()
    {
        var t = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(MotorcycleDiyDefine_1.MOTORCYCLE_DIY_IMPORT_VIEW_CAMERA_CONFIG_ID);
        e = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase"), 1).D_K2_GetActorLocation();
        t = {
            DragComponent: this.GetDraggable(18),
            CameraSettingConfig: t,
            SourceLocation: e
        };
        this.CameraInputComponent.InitData(t)
    }
    PGp(t)
    {
        const i = ModelManager_1.ModelManager.MotorcycleDiyModel;
        t.StickerIds.forEach((t, e) =>
        {
            i.SetSelectStickerInfo(e + 1, t)
        }), t.DecorateIds.forEach((t, e) =>
        {
            i.SetSelectDecorationInfo(e + 1, t)
        });
        i.SetSelectFrame(t.FrameId)
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        if ("Preset" === t[0])
        {
            const e = Number(t[1]);
            var t = this.t2f.GetGenericLayout()?.GetDatas();
            return t ? (t = t.findIndex(t => t.OfficialId === e), (t = this.t2f.GetGenericLayout()?.GetGridByDisplayIndex(t)) ? [t, t] : void 0) : void 0
        }
    }
}
exports.MotorcycleDiyImportPresetView = MotorcycleDiyImportPresetView;
//# sourceMappingURL=MotorcycleDiyImportPresetView.js.map
