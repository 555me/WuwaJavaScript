"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecoveryTabView = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
UiLayer_1 = require("../../../../Ui/UiLayer");
UiManager_1 = require("../../../../Ui/UiManager");
CommonItemSelectView_1 = require("../../../Common/CommonItemSelectView");
SortViewData_1 = require("../../../Common/FilterSort/Sort/Model/SortViewData");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
SelectableComponent_1 = require("../../../Common/PropItem/SelectablePropItem/SelectableComponent");
SelectablePropDataUtil_1 = require("../../../Common/PropItem/SelectablePropItem/SelectablePropDataUtil");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
CalabashController_1 = require("../../CalabashController");
CalabashDefine_1 = require("../../CalabashDefine");
VisionRecoveryChoosePanel_1 = require("./VisionRecoveryChoosePanel");
VisionRecoveryDirectionalFusionItem_1 = require("./VisionRecoveryDirectionalFusionItem");
VisionRecoverySlotPanel_1 = require("./VisionRecoverySlotPanel");
VisionRecoveryTabItem_1 = require("./VisionRecoveryTabItem");
class VisionRecoveryTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.cMt = [];
        this.mMt = [];
        this.dMt = [];
        this.CMt = void 0;
        this.Xvt = void 0;
        this.QSg = void 0;
        this.B7t = void 0;
        this.H3e = void 0;
        this.C3a = void 0;
        this.gMt = !1;
        this.fMt = !1;
        this.g3a = 1;
        this.p3a = CalabashDefine_1.VISION_RECOVERY_SLOT_MAX_NUM;
        this.f3a = 0;
        this.BO_ = 0;
        this.ebl = void 0;
        this.pMt = () =>
        {
            this.CMt.SetActive(!1);
            this.CMt.UiViewSequence.RemoveSequenceFinishEvent("SwitchB"; this.pMt)
        };
        this.Rrh = e =>
        {
            "Start" !== e && "ShowView" !== e && "Sle" !== e || UiLayer_1.UiLayer.SetShowMaskLayer("VisionRecoveryTabView", !0)
        };
        this.Urh = e =>
        {
            "Start" !== e && "ShowView" !== e && "Sle" !== e || (UiLayer_1.UiLayer.SetShowMaskLayer("VisionRecoveryTabView", !1); this.$Qc())
        };
        this.vMt = (e, i) =>
        {};
        this.LMt = () =>
        {
            if (this.gMt)
                if (this.q$M(), PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(this.cMt) < this.p3a) ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Text_EchoLack_Text");
                else switch (this.BO_)
                {
                    case 0:
                        this.v3a(() =>
                        {
                            CalabashController_1.CalabashController.RequestPhantomRefiningRequest(this.cMt)
                        });
                        break;
                    case 1:
                        this.v3a(() =>
                        {
                            CalabashController_1.CalabashController.PhantomBatchDirectRefiningRequest(this.cMt)
                        })
                }
            else switch (this.BO_)
            {
                case 0:
                    this.M3a();
                    break;
                case 1:
                    this.KSg()
            }
        };
        this.RMt = e =>
        {
            ModelManager_1.ModelManager.CalabashModel.HideVisionRecoveryConfirmBox = e
        };
        this.M3a = () =>
        {
            this.g3a = 1;
            this.cMt = [];
            this.fMt ? this.SMt(this.mMt; this.cMt) : this.MMt(this.g3a);
            this.Zvt(this.cMt);
            this.S3a(this.cMt);
            this.u7a();
            this.EMt();
            this.XSg(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), "VisionRecoveryTabView_Btn_RandomModel"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "VisionRecoveryBatchStart")
        };
        this.KSg = () =>
        {
            ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax - ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime <= 0 ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PhantomRecycle_Tips02") : UiManager_1.UiManager.IsViewOpen("VisionDirectionalFusionSelectTargetView") || UiManager_1.UiManager.OpenView("VisionDirectionalFusionSelectTargetView")
        };
        this.E3a = () =>
        {
            if (this.gMt)
                if (this.q$M(), PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(this.cMt) < this.p3a) ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Text_BatchEchoLack");
                else switch (this.BO_)
                {
                    case 0:
                        this.v3a(() =>
                        {
                            CalabashController_1.CalabashController.RequestBatchRefiningRequest(this.cMt)
                        });
                        break;
                    case 1:
                        this.v3a(() =>
                        {
                            CalabashController_1.CalabashController.PhantomBatchDirectRefiningRequest(this.cMt)
                        })
                }
            else switch (this.BO_)
            {
                case 0:
                    this.M3a();
                    break;
                case 1:
                    this.KSg()
            }
        };
        this.UMt = () =>
        {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        };
        this.YSg = () =>
        {
            var e = new VisionRecoveryTabItem_1.VisionRecoveryTabItem;
            return e.OnClickToggleCallBack = this.zSg, e
        };
        this.zSg = (e, i) =>
        {
            this.ebl?.SetToggleStateForce(0, !1);
            this.ebl = i;
            this.BO_ = e;
            this.cMt = [];
            0 === e ? (this.f3a = ConfigManager_1.ConfigManager.CalabashConfig.GetVisionBatchRecoveryMaxCount(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), "VisionRecoveryTabView_Out_Btn_RandomModel"); this.GetItem(14).SetUIActive(!1)) : (i = ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax - ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime; this.f3a = i * this.p3a, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), "VisionRecoveryTabView_Out_Btn_AimModel"); this.GetItem(14).SetUIActive(!0));
            this.Zvt(this.cMt);
            this.XSg();
            this.UiViewSequence?.PlaySequence("Change")
        };
        this.AMt = e =>
        {
            this.cMt = e;
            this.S3a(this.cMt)
        };
        this.PMt = () =>
        {
            this.cMt = [];
            this.SMt(this.mMt; this.cMt);
            this.Zvt(this.cMt);
            this.S3a(this.cMt);
            this.c7a();
            this.xMt()
        };
        this.wMt = e =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashQuitInternalView), UiManager_1.UiManager.OpenView("VisionRecoveryResultView", e, () =>
            {
                this.mMt = ModelManager_1.ModelManager.InventoryModel.GetUnEquipPhantomItemDataList();
                this.TMt();
                this.Zvt(this.cMt);
                this.c7a();
                this.xMt()
            })
        };
        this.y3a = e =>
        {
            var i;
            1 === this.BO_ && (i = ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax - ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime; this.f3a = i * this.p3a), UiManager_1.UiManager.OpenView("VisionRecoveryBatchResultView", e, () =>
            {
                this.mMt = ModelManager_1.ModelManager.InventoryModel.GetUnEquipPhantomItemDataList();
                this.TMt();
                this.Zvt(this.cMt)
            })
        };
        this.I3a = i =>
        {
            var e;
            t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i);
            void 0 !== t && (0 <= (e = this.cMt.findIndex(e => e.IncId === i)) && t.GetIsLock() && (this.cMt.splice(e, 1); this.S3a(this.cMt)), 0 <= (t = this.dMt.findIndex(e => e.GetUniqueId() === i))) && this.CMt.UpdatePartByIndex(t)
        };
        this.JSg = () =>
        {
            this.QSg?.RefreshItem();
            this.XSg();
            this.Qxg()
        };
        this.ZSg = () =>
        {
            UiManager_1.UiManager.CloseView("CalabashRootView")
        };
        this.BMt = e =>
        {
            void 0 !== e && (this.dMt = e)
        };
        this.T3a = e =>
        {
            0 === e ? this.TMt() : this.m7a()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIHorizontalLayout], [8, UE.UIText], [9, UE.UIText], [10, UE.UIButtonComponent], [11, UE.UIHorizontalLayout], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIText], [16, UE.UIText]];
        this.BtnBindInfo = [[3;
this.LMt], [10;
this.E3a]]
    }
    async OnBeforeStartAsync()
    {
        this.Xvt = new VisionRecoverySlotPanel_1.VisionRecoverySlotPanel(this.vMt, !0), await this.Xvt.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4); this.UMt);
        this.C3a = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7); this.UMt);
        this.bMt();
        this.CMt = new VisionRecoveryChoosePanel_1.VisionRecoveryChoosePanel;
        this.CMt.BindClickCloseCallBack(this.PMt);
        this.CMt.BindFilterSortRefresh(this.BMt);
        this.CMt.BindClickSelectAllToggleCallback(this.T3a);
        var e = this.GetItem(1);
        await this.CMt.CreateByResourceIdAsync("UiItem_VisionRecoveryList", e);
        this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11); this.YSg);
        this.QSg = new VisionRecoveryDirectionalFusionItem_1.VisionRecoveryDirectionalFusionItem, await this.QSg.CreateByActorAsync(this.GetItem(13).GetOwner())
    }
    OnStart()
    {
        ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTargetFetterGroup = 0;
        this.Zvt(this.cMt);
        var e = this.GetTabBehavior(UiTabSequence_1.UiTabSequence)?.GetLevelSequencePlayer();
        e && (e.BindSequenceStartEvent(this.Rrh), e.BindSequenceCloseEvent(this.Urh));
        const i = ModelManager_1.ModelManager.FunctionModel.IsOpen(10100);
        this.B7t?.RefreshByData([1, 0], () =>
        {
            (i && 0 < ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax - ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime ? this.B7t?.GetLayoutItemByIndex(0) : this.B7t?.GetLayoutItemByIndex(1))?.SelectToggle()
        });
        this.B7t?.GetRootUiItem()?.SetUIActive(i), ModelManager_1.ModelManager.PhantomBattleModel.RecordVisionRecoveryRedDot(!1), ModelManager_1.ModelManager.PhantomBattleModel.RecordVisionRecoveryAimRedDot(!1)
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRecoveryResult; this.wMt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRecoveryBatchResult; this.y3a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SelectDirectionalFusionTarget; this.JSg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhantomDirectRefiningWeeklyReset; this.ZSg)
    }
    OnBeforeShow()
    {
        this.gMt && (this.mMt = ModelManager_1.ModelManager.InventoryModel.GetUnEquipPhantomItemDataList(); this.q$M(); this.SMt(this.mMt; this.cMt))
    }
    MMt(e)
    {
        this.fMt = !0;
        this.mMt = ModelManager_1.ModelManager.InventoryModel.GetUnEquipPhantomItemDataList();
        this.SMt(this.mMt; this.cMt)
    }
    bMt()
    {
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("VisionRecoveryPreviewRewardDropId");
        i = new Array;
        t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e).DropPreview;
        for (const h of t.keys())
        {
            var s = [
            {
                IncId: 0,
                ItemId: h
            }, t.get(h)];
            i.push(s)
        }
        this.H3e.RefreshByData(i);
        this.C3a.RefreshByData(i)
    }
    SMt(e, i)
    {
        var t = new CommonItemSelectView_1.CommonItemSelectViewOpenViewData;
        s = new SelectableComponent_1.SelectableComponentData;
        s.IsSingleSelected = !1;
        s.MaxSelectedGridNum = this.f3a;
        s.OnlyGold = 1 === this.BO_;
        s.IsSelectFrameFollowClick = !0;
        s.OnChangeSelectedFunction = this.AMt;
        t.SelectableComponentType = 1;
        t.ItemDataBaseList = e;
        t.SelectedDataList = i;
        t.ExpData = void 0;
        t.SelectableComponentData = s;
        t.UseWayId = 0 === this.BO_ ? 33 : 49;
        t.InitSortToggleState = !0;
        this.CMt.RefreshUi(t);
        this.CMt.SetAllSelectToggleVisible(!0)
    }
    Zvt(e)
    {
        var i = [];
        for (const o of e)
        {
            if (i.length >= this.p3a) break;
            var t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(o.IncId);
            if (void 0 !== t)
            {
                var s = PhantomStackUtil_1.PhantomStackUtil.GetUnitCount(o);
                for (let e = 0; e < s && i.length < this.p3a; e++) i.push(t)
            }
        }
        this.Xvt.RefreshUi(i);
        this.GetItem(14).SetUIActive(1 === this.BO_);
        var e = ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax - ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime;
        h = this.GetText(2);
        LguiUtil_1.LguiUtil.SetLocalTextNew(h, 0 < e ? "DirectionalFusion_Times" : "DirectionalFusion_Times_Red", e, ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax)
    }
    S3a(e)
    {
        var i;
        e = PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(e);
        0 === this.BO_ && (i = Math.floor(e / this.p3a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Text_BatchEchoSelect_Text", e; this.f3a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "Text_BatchEchoSelectNum_Text", i));
        1 === this.BO_ && (i = ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax - ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), "Text_BatchEchoSelect_Text", e, i * CalabashDefine_1.VISION_RECOVERY_SLOT_MAX_NUM), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "DirectionalFusion_Times", i, ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTimeMax))
    }
    EMt()
    {
        this.gMt || (this.gMt = !0; this.CMt.SetActive(!0); this.UiViewSequence.PlaySequence("SwitchA"); this.CMt.UiViewSequence.PlaySequence("SwitchA"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshCalabashTabShowState, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashEnterInternalView))
    }
    xMt()
    {
        this.gMt && (this.gMt = !1; this.UiViewSequence.PlaySequence("SwitchB"); this.CMt.UiViewSequence.PlaySequence("SwitchB"); this.CMt.UiViewSequence.AddSequenceFinishEvent("SwitchB"; this.pMt); this.QSg?.SetUiActive(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshCalabashTabShowState, !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CalabashQuitInternalView))
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRecoveryResult; this.wMt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRecoveryBatchResult; this.y3a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange; this.I3a), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SelectDirectionalFusionTarget; this.JSg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhantomDirectRefiningWeeklyReset; this.ZSg)
    }
    u7a()
    {
        this.UiViewSequence.StopPrevSequence(!1);
        this.GetItem(5).SetUIActive(!0);
        this.UiViewSequence.PlaySequence("BatchIn");
        this.GetHorizontalLayout(11).RootUIComp.SetUIActive(!1)
    }
    c7a()
    {
        this.UiViewSequence.StopPrevSequence(!1);
        this.UiViewSequence.PlaySequence("BatchOut");
        var e = ModelManager_1.ModelManager.FunctionModel.IsOpen(10100);
        this.GetHorizontalLayout(11).RootUIComp.SetUIActive(e)
    }
    $Qc()
    {
        if (void 0 !== this.ExtraParams)
        {
            switch (this.ExtraParams)
            {
                case 2:
                    this.KSg();
                    break;
                case 1:
                    this.M3a()
            }
            this.ExtraParams = void 0
        }
    }
    m7a()
    {
        this.fMt || this.qMt();
        let e = PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(this.cMt);
        for (const r of this.dMt)
        {
            if (e >= this.f3a) break;
            var i, t;
            s = this._6M(r.GetUniqueId());
            void 0 === s || (i = this.f3a - e; t = r.GetStackCount() - s.SelectedCount, (t = Math.min(t, i)) <= 0) || (s.SelectedCount += t, e += t)
        }
        for (const n of this.dMt)
        {
            if (e >= this.f3a) break;
            var h, o;
            a = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(n.GetUniqueId());
            void 0 !== a && a.GetVisionIfCanRecovery(1 === this.BO_) && void 0 === this._6M(a.GetIncrId()) && (a = SelectablePropDataUtil_1.SelectablePropDataUtil.GetSelectablePropData(n); h = this.f3a - e; o = n.GetStackCount(); a.SelectedCount = o < h ? o : h, e += a.SelectedCount; this.cMt.push(a))
        }
        this.S3a(this.cMt);
        this.SMt(this.mMt; this.cMt)
    }
    _6M(e)
    {
        for (const i of this.cMt)
            if (i.IncId === e) return i
    }
    qMt()
    {
        this.dMt = ModelManager_1.ModelManager.InventoryModel.GetUnEquipPhantomItemDataList();
        var e = ConfigManager_1.ConfigManager.SortConfig.GetSortId(33);
        e = ConfigManager_1.ConfigManager.SortConfig.GetSortConfig(e);
        i = new SortViewData_1.SortResultData;
        t = (i.SetConfigId(e.Id); i.SetIsAscending(!0), e.BaseSortList[0]);
        s = ConfigManager_1.ConfigManager.SortConfig.GetSortRuleName(t, e.DataId);
        i.SetSelectBaseSort([t, s]), ModelManager_1.ModelManager.SortModel.SortDataList(this.dMt, e.Id, i)
    }
    TMt()
    {
        this.cMt.length <= 0 || (this.cMt = []; this.S3a(this.cMt); this.SMt(this.mMt; this.cMt))
    }
    RemoveAllVisionItemOutside()
    {
        this.mMt = ModelManager_1.ModelManager.InventoryModel.GetUnEquipPhantomItemDataList();
        this.TMt()
    }
    v3a(s)
    {
        var h = () =>
        {
            let e = !1;
            for (const t of this.cMt)
                if (0 < t.IncId && ModelManager_1.ModelManager.VisionEquipGroupModel.CheckVisionConsumeBreakGroup(t.IncId, PhantomStackUtil_1.PhantomStackUtil.GetUnitCount(t)))
                {
                    e = !0;
                    break
                } var i;
            e ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(247)).FunctionMap.set(2, s), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : s()
        };
        if (ModelManager_1.ModelManager.CalabashModel.HideVisionRecoveryConfirmBox) h();
        else
        {
            let e = !1;
            i = !1;
            t = !1;
            for (const n of this.cMt)
            {
                var o = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetPhantomItemDataByUniqueId(n.IncId);
                o && (!e && ModelManager_1.ModelManager.PhantomBattleModel.IsVisionHighQuality(o) && (e = !0), !i && ModelManager_1.ModelManager.PhantomBattleModel.IsVisionHighLevel(o) && (i = !0), !t) && ModelManager_1.ModelManager.PhantomBattleModel.IsVisionHighRare(o) && (t = !0)
            }
            let s = void 0;
            var a;
            r = [];
            switch (e && (a = ConfigManager_1.ConfigManager.TextConfig.GetTextById("VisionHighQuality"), r.push(a)), i && (a = ConfigManager_1.ConfigManager.TextConfig.GetTextById("VisionHighLevel"), r.push(a)), t && (a = ConfigManager_1.ConfigManager.TextConfig.GetTextById("VisionHighRare"), r.push(a)), r.length)
            {
                case 1:
                    s = 127;
                    break;
                case 2:
                    s = 126;
                    break;
                case 3:
                    s = 125
            }
            s ? ((a = new ConfirmBoxDefine_1.ConfirmBoxDataNew(s)).SetTextArgs(...r), a.FunctionMap.set(2, h); a.HasToggle = !0; a.ToggleText = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ItemRecycleConfirmToggle_text"); a.SetToggleFunction(this.RMt), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(a)) : h()
        }
    }
    Qxg()
    {
        this.g3a = 2;
        this.cMt = [];
        this.fMt ? this.SMt(this.mMt; this.cMt) : this.MMt(this.g3a);
        this.Zvt(this.cMt);
        this.S3a(this.cMt);
        this.u7a();
        this.EMt();
        this.QSg?.SetUiActive(!0);
        this.QSg?.RefreshItem(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), "VisionRecoveryTabView_Btn_AimModel"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "VisionRecoveryBatchStart")
    }
    XSg()
    {
        for (const e of this.H3e?.GetLayoutItemList() ?? []) e.SetDirectionalFusionComponent(1 === this.BO_ ? -1 : 0);
        for (const i of this.C3a?.GetLayoutItemList() ?? []) i.SetDirectionalFusionComponent(1 === this.BO_ ? ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTargetFetterGroup : 0)
    }
    q$M()
    {
        let i = 0;
        for (let e = this.cMt.length - 1; 0 <= e; e--)
        {
            var t = this.cMt[e].IncId;
            t = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(t);
            void 0 !== t && !t.GetIsLock() || (this.cMt.splice(e, 1), i++)
        }
        return 0 < i && this.S3a(this.cMt), i
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        return "Filter" === e[0] && (e = this.CMt.GetFilterToggleItem()) ? [e, e] : void 0
    }
}
exports.VisionRecoveryTabView = VisionRecoveryTabView;
//# sourceMappingURL=VisionRecoveryTabView.js.map
