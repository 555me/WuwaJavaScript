"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildingDevelopMainView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TickSystem_1 = require("../../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    CommonDragLogic_1 = require("../../../Ui/Common/CommonDragLogic"),
    LguiEventSystemManager_1 = require("../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    CommonCurrencyItem_1 = require("../../Common/CommonCurrencyItem"),
    CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../Common/TabComponent/TabComponentWithCaptionItem"),
    CommonTabItem_1 = require("../../Common/TabComponent/TabItem/CommonTabItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseBuildingDevelopData_1 = require("../Data/TrapDefenseBuildingDevelopData"),
    TrapDefenseBuildingDevelopBottomDragItem_1 = require("./Item/TrapDefenseBuildingDevelopBottomDragItem"),
    TrapDefenseBuildingDevelopBottomItem_1 = require("./Item/TrapDefenseBuildingDevelopBottomItem"),
    TrapDefenseBuildingDevelopDetailItem_1 = require("./Item/TrapDefenseBuildingDevelopDetailItem"),
    TrapDefenseBuildingDevelopDragDataItem_1 = require("./Item/TrapDefenseBuildingDevelopDragDataItem"),
    TrapDefenseBuildingDevelopMainViewItem_1 = require("./Item/TrapDefenseBuildingDevelopMainViewItem"),
    INVALID_INDEX = 999,
    HELP_ID = 403;
class TrapDefenseBuildingDevelopMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TabComponent = void 0, this.Fhd = void 0, this.ScrollView = void 0, this
            .BottomItem = void 0, this.L6e = void 0, this.IsInDungeon = !1, this.zRu = 0, this.MXu = void 0,
            this.TabDataList = [], this.DataListMap = new Map, this.DetailInfo = void 0, this.rut = 0, this
            .F9i = 0, this.V9i = !1, this.H9i = !1, this.j9i = 0, this.W9i = 0, this.J9i = 0, this.Utd =
            TickSystem_1.TickSystem.InvalidId, this.Btd = TickSystem_1.TickSystem.InvalidId, this.xut = 0, this
            .Y9i = 0, this.z9i = 0, this.DragItem = void 0, this.BottomItemList = [], this.ktd = void 0, this
            .Otd = [], this.Q9i = void 0, this.CurrentDragIndex = -1, this.CurrentSelectedBottomIndex = 0, this
            .qtd = (t, i) => {
                this.IsInDungeon && (this.Gtd(), this.rut = 0, this.F9i = 0, this.V9i = !0, this.Q9i = t, t =
                    LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)
                    .GetWorldPointInPlane(), this.j9i = t.X, this.W9i = t.Z, this.H9i = !1, this.DragItem
                    .UpdateItem(i), this.ktd.Refresh(i), this.E7i(!0), this.S7i(0), this.Ftd(0), this.Utd =
                    TickSystem_1.TickSystem.Add(this.Ntd, "TrapDefenseDevelopDragTick", 0, !0, void 0, !0)
                    .Id)
            }, this.Vtd = (t, i) => {
                this.IsInDungeon && (this.Gtd(), this.GetScrollViewWithScrollbar(1)
                    .SetEnable(!0), this.ktd?.ClearStayingItem(), this.DragItem.SetUiActive(!1), this.E7i(!
                        1), this.CurrentDragIndex = INVALID_INDEX, t || i || this.xKe())
            }, this.Ntd = () => {
                var t, i;
                this.IsInDungeon ? (this.rut += Time_1.Time.DeltaTime, this.H9i && this.ktd.TickCheckDrag(),
                    this.V9i && (this.rut > this.Y9i && 0 === this.J9i && (this.T7i(), this.S7i(1), this
                            .F9i = 0), 0 < this.J9i && (this.F9i += Time_1.Time.DeltaTime), this.Q9i && (i =
                            LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)
                            .GetWorldPointInPlane(), t = this.j9i - i.X, i = this.W9i - i.Z, Math.abs(t) +
                            Math.abs(i) > this.z9i) && (this.E7i(!1), this.V9i = !1), this.F9i > this.xut ?
                        (this.GetScrollViewWithScrollbar(1)
                            .SetEnable(!1), this.E7i(!1), AudioSystem_1.AudioSystem.PostEvent(
                                "play_ui_tafang_switch_mecha_drag"), this.V9i = !1, this.H9i = !0, this
                            .DragItem.SetUiActive(!0), this.ktd.StartDragState(), this.ktd
                            .SetItemToPointerPosition(), this.OnStartDragCallBack(), this.ktd
                            .SetDragItemHierarchyMax(), this.Btd = TickSystem_1.TickSystem.Add(this.jtd,
                                "TrapDefenseDevelopDragTick", 0, !0, void 0, !0)
                            .Id) : this.Ftd(this.F9i / this.xut))) : this.Gtd()
            }, this.jtd = () => {
                var t = LguiEventSystemManager_1.LguiEventSystemManager.IsPressComponentIsValid(0),
                    i = LguiEventSystemManager_1.LguiEventSystemManager.IsNowTriggerPressed(0),
                    e = this.ktd.GetStayingItem();
                t || i || (void 0 !== e && this.OnDragEndCallBack(this.ktd.GetItem(), this.ktd
                .GetStayingItem()), this.Vtd(void 0, void 0), this.Htd())
            }, this.OnBeginDrag = t => {
                for (const i of this.Otd) i.StartDragState();
                for (const e of this.Otd) ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
                    .CheckIfCurrentDragIndex(e.GetCurrentIndex()) && e.SetDragItemHierarchyMax();
                this.Otd[t].SetItemToPointerPosition(), this.CurrentDragIndex = t
            }, this.OnDragEndCallBack = (t, i) => {
                if (i) {
                    i = i.GetCurrentIndex();
                    if (AudioSystem_1.AudioSystem.PostEvent("play_ui_tafang_switch_mecha_equip"), -1 === t
                        .GetCurrentIndex()) {
                        this.GetItem(6)
                            ?.SetUIActive(!1), this.xKe();
                        var e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
                            .GetSlotData();
                        if (t.GetCurrentData() === e[i].GetSlotData()) return
                    }
                    ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.EquipOrgan(i, t
                            .GetCurrentData())
                        .then(() => {
                            this.xKe(), this.GetItem(6)
                                ?.SetUIActive(!1)
                        })
                } else this.xKe()
            }, this.Q7i = (t, i) => {
                this.rut = 0, this.CurrentDragIndex = INVALID_INDEX, this.GetItem(6)
                    ?.SetUIActive(!1), ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
                    .EquipOrgan(t, i)
                    .then(() => {
                        this.xKe(), this.BottomItemList[t].ResetPosition()
                    })
            }, this.OnStartDragCallBack = () => {
                this.GetItem(6)
                    .SetUIActive(!0);
                for (const t of this.Otd) t.StartClickCheckTimer()
            }, this.OnClickAndRefreshView = t => {
                this.GetItem(6)
                    .SetUIActive(!1), this.CurrentSelectedBottomIndex !== t && AudioSystem_1.AudioSystem
                    .PostEvent("play_ui_tafang_switch_mecha_click"), this.$td(t)
            }, this.OnClickFail = t => {
                this.xKe()
            }, this.ITt = () => {
                var t, i = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetActivityConfig();
                i && !this.IsInDungeon && (i = i.TechPointItem, t = ModelManager_1.ModelManager.TrapDefenseModel
                    .ViewModelBuildingDevelop.RemainPoints, this.Fhd?.RefreshTemp(i, t.toString()))
            }, this.k0d = () => {
                this.UpdateDetail(this.MXu)
            }, this.TIc = () => {
                this.CloseMe()
            }, this.CanToggleChange = t => {
                var i;
                return !!Info_1.Info.IsInGamepad() || (i = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= i
            }, this.R6e = (t, i) => {
                return new CommonTabItem_1.CommonTabItem
            }, this.pqe = t => {
                this.L6e = Time_1.Time.Now, this.zRu = t;
                const n = this.DataListMap.get(t);
                for (const e of this.DataListMap.get(0))(e.CurSelectedData = void 0) !== e.TempSelectedData && (
                    this.MXu = e.TempSelectedData, e.TempSelectedData = void 0);
                if (this.MXu) {
                    let t = !1;
                    for (const s of n)
                        if (s.GetDataList()
                            .includes(this.MXu)) {
                            s.CurSelectedData = this.MXu, t = !0;
                            break
                        } t || (this.MXu = void 0)
                }
                if (!this.MXu && this.IsInDungeon) {
                    var i = this.BottomItem.CheckCurSlotEmpty();
                    if (i)
                        for (const h of n) h.GetDataList()
                            .includes(i) && (h.CurSelectedData = i, this.rzc(i))
                }
                this.MXu || (t = n[0].GetDataList()[0], this.rzc(t)), this.ScrollView?.RefreshByData(n, () => {
                    let i = void 0;
                    var e = this.ScrollView.GetScrollItemList();
                    for (let t = 0; t < e.length; t++) {
                        var s = e[t],
                            h = n[t];
                        s.SetInitSelect(), s.SetScrollParent(void 0), void 0 !== h.CurSelectedData && (
                            i = s)
                    }
                    i && (i.GetChildRefreshed() ? TimerSystem_1.TimerSystem.Next(() => {
                        TimerSystem_1.TimerSystem.Next(() => {
                            this.GetScrollViewWithScrollbar(1)
                                .ScrollToTop(void 0, i.GetRootItem())
                        })
                    }) : i.SetScrollParent(this.GetScrollViewWithScrollbar(1)))
                }, !0), this.UpdateDetail(this.MXu)
            }, this.yqe = t => {
                t = this.TabDataList[t];
                return new CommonTabData_1.CommonTabData(t.Icon, new CommonTabTitleData_1.CommonTabTitleData(t
                    .TabName))
            }, this.jbe = t => {
                var i = this.ScrollView.GetScrollItemList();
                this.rzc(t);
                for (const e of i) e.CheckSelectedIsInTypeItem(t);
                this.UpdateDetail(t), this.IsInDungeon && this.BottomItem.SetMenuSelectedData(t)
            }, this.ozc = t => {
                var i = this.ScrollView.GetScrollItemList();
                this.rzc(void 0);
                let e = !1;
                for (const s of i) s.CheckBottomItemIsInTypeItem(t) && (e = !0, this.GetScrollViewWithScrollbar(
                        1)
                    .ScrollToTop(void 0, s.GetRootItem()), this.rzc(t));
                this.BottomItem.SetMenuSelectedData(t), e ? this.UpdateDetail(t) : (this.rzc(t), this
                    .TabComponent?.SelectToggleByIndex(0, !0))
            }, this.K2d = t => {
                var i = this.ScrollView.GetScrollItemList();
                this.rzc(void 0);
                for (const e of i)
                    if (e.CheckBottomItemIsInTypeItem(t)) {
                        this.GetScrollViewWithScrollbar(1)
                            .ScrollToTop(void 0, e.GetRootItem()), this.rzc(t);
                        break
                    } this.UpdateDetail(t, !1)
            }, this.AOe = t => {
                var i = this.DataListMap.get(this.zRu),
                    i = (this.rzc(t), this.ScrollView?.RefreshByData(i, () => {
                            for (const t of this.ScrollView.GetScrollItemList()) t.SetInitSelect()
                        }, !0), !this.IsInDungeon && ModelManager_1.ModelManager.TrapDefenseModel
                        .ViewModelBuildingDevelop.GetCanAllReset());
                this.GetButton(3)
                    ?.RootUIComp.SetUIActive(i), this.UpdateDetail(t)
            }, this.nzc = () => {
                var t = this.DataListMap.get(this.zRu),
                    t = (this.ScrollView?.RefreshByData(t, () => {
                            for (const t of this.ScrollView.GetScrollItemList()) t.SetInitSelect()
                        }, !0), this.UpdateDetail(this.MXu), !this.IsInDungeon && ModelManager_1.ModelManager
                        .TrapDefenseModel.ViewModelBuildingDevelop.GetCanAllReset());
                this.GetButton(3)
                    ?.RootUIComp.SetUIActive(t)
            }, this.szc = () => {
                this.BottomItem.UpdateSlot();
                for (const i of this.ScrollView.GetScrollItemList()) i.UpdateEquipped();
                var t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
                .GetFirstEmptySlot();
                t && this.$td(t.GetIndex()), this.BottomItem.UpdateEquipTxt()
            }, this.jmi = () => {
                var t = new TrapDefenseBuildingDevelopMainViewItem_1.TrapDefenseBuildingDevelopTypeItem;
                return t.OnPointerDownCb = this.qtd, t.OnPointerUpCb = this.Vtd, t
            }, this.Fc_ = () => {
                var t;
                this.IsInDungeon || ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(365))
                    .FunctionMap.set(2, () => {
                        ControllerHolder_1.ControllerHolder.TrapDefenseController
                            .RequestTrapDefenseDevelopReset()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
            }, this.xtd = () => new TrapDefenseBuildingDevelopDragDataItem_1
            .TrapDefenseBuildingDevelopDragDataItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UISprite]
        ], this.BtnBindInfo = [
            [3, this.Fc_]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.OpenParam;
        this.IsInDungeon = t.IsInDungeon, ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
            .SetCurRecommendLevel(t.LevelData), ModelManager_1.ModelManager.TrapDefenseModel
            .ViewModelBuildingDevelop.SetIsInDungeon(this.IsInDungeon), this.DetailInfo =
            new TrapDefenseBuildingDevelopDetailItem_1.TrapDefenseBuildingDevelopDetailItem(this.IsInDungeon,
                this), await this.DetailInfo.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.BottomItem = new TrapDefenseBuildingDevelopBottomItem_1
            .TrapDefenseBuildingDevelopBottomItem(this.IsInDungeon), await this.BottomItem
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.InitTabComponent(), this.IsInDungeon || (this.Fhd = new CommonCurrencyItem_1
                .CommonCurrencyItem, await this.Fhd.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem",
                    this.TabComponent.GetCostContent()), this.Fhd.RefreshAddButtonActive()), await this
            .InitDragItem()
    }
    OnStart() {
        this.ScrollView = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1),
                this.jmi), this.IXu(), this.xut = ConfigManager_1.ConfigManager.TrapDefenseConfig
            .GetScrollerPressTime(), this.z9i = ConfigManager_1.ConfigManager.TrapDefenseConfig
            .GetScrollerMoveDistance(), this.Y9i = ConfigManager_1.ConfigManager.TrapDefenseConfig
            .GetBeforeScrollerLongPressTime();
        var t = !this.IsInDungeon && ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop
            .GetCanAllReset();
        if (this.GetButton(3)
            ?.RootUIComp.SetUIActive(t), this.IsInDungeon) {
            this.Otd = this.BottomItem.InitBottomDragLogic(), this.BottomItemList = this.BottomItem
                .InitBottomDragItem();
            for (let t = 0; t < this.Otd.length; t++) {
                var i = this.Otd[t],
                    e = this.BottomItemList[t];
                i.SetOnDragAnimationStartFunction(e.OnDragBegin), i.SetOnDragAnimationEndFunction(e.OnDragEnd),
                    i.SetOnOverlayCallBack(e.OnItemOverlay), i.SetOnUnOverlayCallBack(e.OnItemUnOverlay), i
                    .SetMoveToScrollViewCallBack(e.OnScrollToScrollViewEvent), i
                    .SetRemoveFromScrollViewCallBack(e.OnRemoveFromScrollViewEvent)
            }
            this.Otd.forEach(t => {
                t.SetOnClickCallBack(this.OnClickAndRefreshView), t.SetOnClickFailCallBack(this
                        .OnClickFail), t.SetDragCheckItem(this.Otd), t.SetDragSuccessCallBack(this
                        .OnDragEndCallBack), t.SetPointerDownCallBack(this.OnStartDragCallBack), t
                    .SetOnBeginDragCall(this.OnBeginDrag), t.SetEndDragWhenOnScrollViewCallBack(this
                        .Q7i)
            }), this.ktd?.SetDragCheckItem(this.Otd);
            var s, t = this.OpenParam;
            void 0 === ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetSlotData()[t
                .SelectedIndex].GetSlotData() ? this.$td(t.SelectedIndex) : (s = ModelManager_1.ModelManager
                .TrapDefenseModel.ViewModelBuildingDevelop.GetFirstEmptySlot(), this.$td(void 0 === s ? t
                    .SelectedIndex : s.GetIndex()))
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseBuildingDevelopMainViewStart, this
            .IsInDungeon)
    }
    OnAfterShow() {
        this.Otd.forEach(t => {
            t.SetScrollViewItem(this.GetScrollViewWithScrollbar(1)
                .RootUIComp)
        })
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseBuildingDevelopSelectUpdate, this
            .jbe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseBuildingBottomSelectUpdate,
                this.ozc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .TrapDefenseBuildingPreviewSelectUpdate, this.K2d), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.TrapDefenseOnDevelopUpdate, this.AOe), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.TrapDefenseOnDevelopResetAll, this.nzc), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.TrapDefenseOnSlotUpdate, this.szc), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.TrapDefenseLevelUpPointUpdate, this.ITt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TrapDefenseOnBranchUpdate, this.k0d)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseBuildingDevelopSelectUpdate, this
                .jbe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .TrapDefenseBuildingBottomSelectUpdate, this.ozc), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.TrapDefenseBuildingPreviewSelectUpdate, this.K2d), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnDevelopUpdate, this.AOe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnDevelopResetAll, this.nzc), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnSlotUpdate, this.szc), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseLevelUpPointUpdate, this.ITt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnBranchUpdate, this.k0d)
    }
    OnBeforeShow() {
        this.ITt(), this.RIc()
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.SetCurRecommendLevel(void 0), this
            .Gtd(), this.Htd(), this.TabComponent = void 0, this.DetailInfo = void 0, this.BottomItem = void 0,
            this.IsInDungeon && ControllerHolder_1.ControllerHolder.TrapDefenseController
            .RefreshTrapDefenseMainView()
    }
    InitTabComponent() {
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0),
                new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe), this.TIc),
            this.L6e = void 0, this.TabComponent.SetCanChange(this.CanToggleChange), this.TabComponent
            .SetHelpButtonShowState(!0), this.TabComponent.SetHelpButtonCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
            })
    }
    async InitDragItem() {
        this.GetItem(7)
            ?.SetUIActive(!1), this.GetItem(6)
            ?.SetUIActive(!1), this.IsInDungeon ? (this.DragItem =
                new TrapDefenseBuildingDevelopBottomDragItem_1.TrapDefenseBuildingDevelopNormalDragItem,
                await this.DragItem.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner()), this.DragItem.SetUiActive(!1), this.ktd = new CommonDragLogic_1
                .CommonDragItemLogic(this.DragItem.GetRootItem(), this.DragItem.GetDraggableComp(), -1, this
                    .xtd)) : this.GetItem(8)
            ?.SetUIActive(!1)
    }
    T7i() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0),
            t = Vector2D_1.Vector2D.Create(t.X, t.Y),
            i = (t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler()
                    .ConvertPositionFromViewportToLGUICanvas(t.ToUeVector2D(!0))), ConfigManager_1.ConfigManager
                .TrapDefenseConfig.GetScrollerOffsetX() * ConfigManager_1.ConfigManager.TrapDefenseConfig
                .GetScrollerOffsetXDir()),
            e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetScrollerOffsetY() * ConfigManager_1
            .ConfigManager.TrapDefenseConfig.GetScrollerOffsetYDir(),
            i = t.X + i,
            t = t.Y + e;
        this.GetItem(7)
            .SetLGUISpaceAbsolutePosition(new UE.Vector(i, t, 0))
    }
    Gtd() {
        this.Utd !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.Utd), this.Utd =
            TickSystem_1.TickSystem.InvalidId)
    }
    E7i(t) {
        this.GetItem(7)
            ?.SetUIActive(t)
    }
    S7i(t) {
        this.GetItem(7)
            ?.SetAlpha(t), this.J9i = t
    }
    Ftd(t) {
        this.GetSprite(9)
            ?.SetFillAmount(t)
    }
    Htd() {
        this.Btd !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.Btd), this.Btd =
            TickSystem_1.TickSystem.InvalidId)
    }
    $td(t) {
        if (this.CurrentSelectedBottomIndex !== t) {
            this.CurrentSelectedBottomIndex = t, this.BottomItemList[this.CurrentSelectedBottomIndex]
                .OnClickedItem();
            for (let t = 0; t < this.BottomItemList.length; t++) this.BottomItemList[t].SetSelected(this
                .CurrentSelectedBottomIndex === t)
        }
    }
    xKe(t = 0) {
        this.Otd.forEach(t => {
                t.ResetPosition(), t.SetActive(!0)
            }), this.BottomItemList.forEach(t => {
                t.ResetPosition()
            }), this.GetItem(6)
            .SetUIActive(!1)
    }
    UpdateDetail(t, i = !0) {
        i && this.PlaySequence("Switch"), this.DetailInfo.UpdateDetail(t)
    }
    async RIc() {
        var t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetTabList(),
            i = this.TabDataList.toString() !== t.toString(),
            t = (this.TabDataList = t, this.ICi(this.TabDataList));
        if (await this.TabComponent.RefreshTabItemAsync(t, i), i) {
            let i = 0;
            if (0 !== this.zRu)
                for (let t = 0; t < this.TabDataList.length; t++)
                    if (this.TabDataList[t].TabType === this.zRu) {
                        i = t;
                        break
                    } this.TabComponent.SelectToggleByIndex(i, !0)
        } else this.pqe(this.zRu)
    }
    ICi(i) {
        var e = i.length,
            s = this.TabComponent.CreateTabItemDataByLength(e);
        if (!this.IsInDungeon)
            for (let t = 0; t < e; t++) {
                var h = i[t];
                h && (s[t].RedDotName = h.RedDot, s[t].NeedUnBindAllRedDot = !1)
            }
        return s
    }
    IXu() {
        var t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetHaveList(),
            i = [],
            e = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingTypeData.Create(2, this.IsInDungeon, t[0]),
            e = (e && i.push(e), []),
            s = TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingTypeData.Create(1, this.IsInDungeon, t[1],
                1),
            s = (s && e.push(s), TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingTypeData.Create(1, this
                .IsInDungeon, t[2], 2)),
            s = (s && e.push(s), TrapDefenseBuildingDevelopData_1.TrapDefenseBuildingTypeData.Create(1, this
                .IsInDungeon, t[4], 4)),
            t = (s && e.push(s), [...e, ...i]);
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.SetDevelopTab(t), this.DataListMap
            .set(0, t), this.DataListMap.set(2, i), this.DataListMap.set(1, e)
    }
    rzc(t) {
        this.MXu = t;
        for (const i of this.DataListMap.get(0)) i.CurSelectedData = t && i.GetDataList()
            .includes(t) ? t : void 0
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (!(t.length <= 0)) {
            var i = t[0];
            if ("MachineGrid" === i) {
                if (t.length < 3) return;
                var e, s = parseInt(t[1]),
                    s = this.ScrollView?.GetScrollItemByIndex(s);
                if (s) return e = s.GetRootItem(), this.ScrollView?.LateScrollTo(e), s
                    .GetGuideUiItemAndUiItemForShowEx(t)
            }
            if ("FirstLevelTwoGrid" === i)
                for (const n of this.ScrollView.GetScrollItemList()) {
                    var h = n.GetGuideUiItemAndUiItemForShowEx(t);
                    if (h) return this.ScrollView?.LateScrollTo(n.GetRootItem()), h
                }
        }
    }
}
exports.TrapDefenseBuildingDevelopMainView = TrapDefenseBuildingDevelopMainView;
//# sourceMappingURL=TrapDefenseBuildingDevelopMainView.js.map
