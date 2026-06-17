"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryGridItemBase = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LguiEventSystemManager_1 = require("../../../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    HonamiStoryDefine_1 = require("../../../HonamiStoryDefine"),
    HonamiStoryGridDynamic_1 = require("./HonamiStoryGridDynamic"),
    HonamiStoryItemGridItem_1 = require("./HonamiStoryItemGridItem"),
    DRAG_MIN_ANGLE = 75,
    DRAG_MAX_ANGLE = 105,
    DARG_MOVE_DISTANCE = 40,
    POINTER_DOWN_DELAY = 500;
class HonamiStoryGridItemBase extends UiPanelBase_1.UiPanelBase {
    constructor(t, i = void 0, s = void 0) {
        super(), this.Pco = t, this.OnEnterGridCb = void 0, this.OnExitGridCb = void 0, this.OnDownGridCb =
            void 0, this.OnClickedGridCb = void 0, this.Panel = void 0, this.Data = void 0, this.qqm = void 0,
            this.Dfd = !1, this.jdm = 0, this.QOm = void 0, this.BKs = Vector_1.Vector.Create(0, 0, 0), this
            .n5t = Vector_1.Vector.Create(0, 0, 0), this.vBf = Vector_1.Vector.Create(0, 0, 0), this.yBf =
            Vector_1.Vector.Create(0, 0, 0), this.Hdm = 0, this.$dm = 0, this.Wdm = DARG_MOVE_DISTANCE, this
            .mmm = 0, this.Cpf = !1, this.bzt = !1, this.ppf = !1, this.ESf = !1, this.Lnm = !1, this.Kdm = 0,
            this.Ikm = 0, this.ItemGridItem = void 0, this.SpriteBg = void 0, this.SweepItem = void 0, this
            .uhm = () => {
                this.DoClickedGridButton()
            }, this.OnBtnPointDown = () => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
                2 !== t && 1 !== t || ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                    .CloseTips()
            }, this.BSf = () => {
                ModelManager_1.ModelManager.HonamiStoryModel.GetInteractController()
                    .OnHoverItem(!0, this.GetButton(2)
                        .RootUIComp)
            }, this.kSf = () => {
                ModelManager_1.ModelManager.HonamiStoryModel.GetInteractController()
                    .OnUnHover()
            }, this.OnPointerEnter = () => {
                ModelManager_1.ModelManager.HonamiStoryModel.GetInteractController()
                    .IsSellDragging && this.ItemGridItem.DoSellLogic(), !this.bzt && this.OnEnterGridCb && (this
                        .OnEnterGridCb(this.ItemGridItem), ModelManager_1.ModelManager.HonamiStoryModel
                        .GetInteractController()
                        .OnHoverItem(!1, this.ItemGridItem.GetPanelForHover()))
            }, this.OnPointerExit = () => {
                !this.bzt && this.OnExitGridCb && (this.OnExitGridCb(), ModelManager_1.ModelManager
                    .HonamiStoryModel.GetInteractController()
                    .OnUnHover())
            }, this.OnPointerDown = () => {
                this.OnDownGridCb && this.OnDownGridCb();
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
                if (0 !== t) {
                    if (4 === t) {
                        const i = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0);
                        i && this.vBf.DeepCopy(i.pointerPosition)
                    }
                } else {
                    this.ItemGridItem.SetCanOpenTips(!0);
                    const i = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0);
                    i && (this.Hdm = 0, this.$dm = 0, this.BKs.DeepCopy(i.pointerPosition), this.Dfd = !0, this
                            .jdm = Time_1.Time.Now, this.QOm = TimerSystem_1.TimerSystem.Delay(() => {
                                AudioSystem_1.AudioSystem.PostEvent("play_ui_honamistory_backpack_drag")
                            }, POINTER_DOWN_DELAY)), this.ppf = ControllerHolder_1.ControllerHolder
                        .UiNavigationNewController.IsNavigationMousePositionDragging(), this.ppf && ((t =
                            ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()) && t.PickUp(
                            this), this.vpf(), this.Panel.OnDragBegin(i, this), this.Panel.OnDrag(i, this))
                }
            }, this.OnPointerCancel = () => {
                this.Cpf || this.OnPointerUp()
            }, this.OnPointerUp = () => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
                this.gGm(), this.ItemGridItem.SetCanOpenTips(5 !== t && 6 !== t), this.ppf && ((t =
                        ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()) && t.PutDown(this),
                    t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0), this.Panel
                    .OnDragEnd(t, this), this.ppf = !1, ModelManager_1.ModelManager.HonamiStoryModel
                    .SetBackpackLogicState(0))
            }, this.OnDragBegin = t => {
                if (this.Cpf = !0, this.BIf(!0, t)) return !1;
                if (this.ppf) return !1;
                if (!this.lkm(!0)) return !1;
                this.n5t.DeepCopy(t.pointerPosition);
                var i = Time_1.Time.Now - this.jdm;
                if (i >= POINTER_DOWN_DELAY) return this._km(), !1;
                this.gGm();
                var s = MathUtils_1.MathUtils.GetAngleByVector2D(this.n5t.SubtractionEqual(this.BKs));
                if (Math.abs(s) < DRAG_MIN_ANGLE || Math.abs(s) > DRAG_MAX_ANGLE) return this._km(), !1;
                this.n5t.DeepCopy(t.pointerPosition);
                s = Vector_1.Vector.Distance(this.n5t, this.BKs);
                return this.mmm / (1e3 * s / i) > this.Kdm ? (this._km(), !1) : !(this.Dfd = !1)
            }, this.OnDrag = t => {
                if (!this.lkm(!1)) return !0;
                this.n5t.DeepCopy(t.pointerPosition);
                var i = this.n5t.X - this.BKs.X,
                    i = (this.Hdm += i, this.n5t.Y - this.BKs.Y);
                return this.$dm += i, this.BKs.DeepCopy(this.n5t), !this.bzt && Math.abs(this.Hdm) + Math.abs(
                    this.$dm) > this.Wdm ? (this.ppf || (this.vpf(), this.Panel.OnDragBegin(t, this)), !(
                    this.bzt = !0)) : !this.bzt || (this.Panel.OnDrag(t, this), !1)
            }, this.OnDragEnd = t => (this.BIf(!1, void 0), this.Cpf = !1, this.lkm(!1) ? (this.Panel.OnDragEnd(
                    t, this), AudioSystem_1.AudioSystem.PostEvent("play_ui_honamistory_backpack_equip"),
                ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(0), this.bzt = !1, this
                .ppf = !1, this.ESf = !1) : !0), this.OnClickedItem = () => {
                var t, i;
                !this.bzt && this.OnClickedGridCb && (t = this.RootItem.GetUIWorldPosition(), t = new Vector2D_1
                    .Vector2D(t.X, t.Z), i = new Vector2D_1.Vector2D(this.RootItem.Width, this.RootItem
                        .Height), this.OnClickedGridCb(this.ItemGridItem, t, i))
            }, i && (this.Panel = i), s && (this.Data = s)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.uhm]
        ]
    }
    async OnBeforeStartAsync() {
        this.Lnm ? (await this.InitItemGridItem(void 0, -1), this.ItemGridItem.SetIsForDrag(!0)) : this.Pco &&
            await this.InitItemGridItem(this.fGt, -1)
    }
    OnStart() {
        var t = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World),
            i = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World);
        this.mmm = t.Y / i, this.Wdm = i * DARG_MOVE_DISTANCE, this.Kdm = ConfigManager_1.ConfigManager
            .HonamiStoryConfig.GetDragThresholdSpeed(), this.SpriteBg = this.GetSprite(1), this.GetButton(2)
            ?.OnPointDownCallBack.Bind(this.OnBtnPointDown), this.GetButton(2)
            ?.OnPointEnterCallBack.Bind(this.BSf), this.GetButton(2)
            ?.OnPointExitCallBack.Bind(this.kSf)
    }
    OnBeforeDestroy() {
        this.GetButton(2)
            ?.OnPointDownCallBack.Unbind(), this.GetButton(2)
            ?.OnPointEnterCallBack.Unbind(), this.GetButton(2)
            ?.OnPointExitCallBack.Unbind()
    }
    get fGt() {
        return this.Data
    }
    GetPanel() {
        return this.Panel
    }
    GetEmptyPosition() {
        return this.Ikm
    }
    GetItemGridItem() {
        return this.ItemGridItem
    }
    RegisterPanel(t) {
        this.Panel = t
    }
    CreateGridItem(t) {
        return new HonamiStoryItemGridItem_1.HonamiStoryItemGridItem(t)
    }
    async InitItemGridItem(t, i) {
        this.ItemGridItem = this.CreateGridItem(t), this.Panel && this.ItemGridItem.SetBackpackType(this.Panel
                .GetBackpackType()), this.ItemGridItem.OnClickedGridTipsCb = this.OnClickedItem, await this
            .ItemGridItem.CreateThenShowByResourceIdAsync("UiItem_HonamiStoryItem", this.RootItem), this
            .ItemGridItem.SetUiActive(void 0 !== t), this.ItemGridItem.GetRootItem()
            .SetAsLastHierarchy(), t && (this.InitDraggable(), this.CheckOverflowEnable(i, !0), i = t
                .GetQualityConfig(), this.SetSpriteByPath(i.GridBg, this.GetSprite(1), !1), this.ItemGridItem
                .Refresh(t, !1)), ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
            .RegisterItemToGrid(this.ItemGridItem.GetRootItem(), this)
    }
    async InitSweepItem(t) {
        var i;
        this.SweepItem || (await (i = new HonamiStoryGridDynamic_1.HonamiStoryItemSweepItem)
            .CreateThenShowByResourceIdAsync("UiItem_HonamiStoryItemSweep", this.RootItem), this.SweepItem ?
            i.Destroy() : this.SweepItem = i)
    }
    Refresh(t, i) {
        var s;
        this.Data = t, this.Lnm && this.GetSprite(1)
            ?.SetUIActive(!1), void 0 === t ? (this.Ikm = i, this.CheckOverflowEnable(i, !1), this
                .SetSpriteByPath(HonamiStoryDefine_1.HONAMI_EMPTY_GRID_BG, this.GetSprite(1), !1), this
                .ItemGridItem?.SetUiActive(!1), this.ClearSequence()) : this.ItemGridItem ? (this.ItemGridItem
                .SetUiActive(!0), this.ItemGridItem.Refresh(t, -1 !== i), this.CheckOverflowEnable(i, !0), s = t
                .GetQualityConfig(), this.SetSpriteByPath(s.GridBg, this.GetSprite(1), !1), this
                .PlayNewlyPickedUpSweepAnimation(t)) : this.InitItemGridItem(t, i)
            .then(() => {
                this.PlayNewlyPickedUpSweepAnimation(t)
            })
    }
    GetIncId() {
        return this.fGt?.GetIncId() ?? -1
    }
    GetData() {
        return this.Data
    }
    SetIsForDrag(t) {
        this.Lnm = t
    }
    async PlaySequenceByName(t) {
        this.SweepItem || await this.InitSweepItem(this.Data), this.SweepItem?.SetData(this.Data, this.Panel
            .GetBackpackType()), this.SweepItem?.PlaySequenceByNamePurely(t)
    }
    PlayPosChangeSweepAnimation() {
        this.PlaySequenceByName("Sweep_In")
    }
    PlayNewlyPickedUpSweepAnimation(t) {
        t.GetNewInBackpack() && (this.PlaySequenceByName("Sweep_Tips"), t.SetNewInBackpack(!1))
    }
    ClearSequence() {
        this.SweepItem?.ClearSequence()
    }
    CheckOverflowEnable(t, i) {
        if (!this.Panel) return !1;
        var s = 0 === this.Panel.GetBackpackType();
        if (-1 === t || !s) return !1;
        const e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1);
        if (!i) return t < e.GetCapacity() ? (this.qqm?.SetUiActive(!1), !1) : (this.qqm && !this.qqm
            .InAsyncLoading() ? this.qqm.SetUiActive(!0) : (this.qqm = new UiPanelBase_1.UiPanelBase,
                this.qqm.CreateThenShowByResourceIdAsync("UiItem_HonamiStoryItemTagEmptyOverflow", this
                    .RootItem)
                .then(() => {
                    var t;
                    void 0 !== this.ItemGridItem && this.ItemGridItem.IsUiActiveInHierarchy() ? this
                        .qqm?.SetUiActive(!1) : (t = e.GetCapacity(), this.qqm?.SetUiActive(this
                            .Ikm >= t))
                })), !0);
        this.qqm?.SetUiActive(!1);
        s = e.GetHeightCount(!1), i = this.fGt.GetRow() + this.fGt.GetGridHeight() > s;
        return this.ItemGridItem?.SetOverFlowEnable(i), i
    }
    DoClickedGridButton() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        0 !== t && (2 !== t && 1 !== t || ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .CloseTips(), 3 === t) && ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(0)
    }
    CancelItemToggleSelect() {
        this.ItemGridItem?.CancelToggleSelect()
    }
    lkm(t) {
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        return t ? void 0 !== this.fGt && (0 === i || 1 === i || 2 === i) : this.Dfd && (0 === i || 6 === i ||
            5 === i)
    }
    BIf(t, i) {
        if (4 !== ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState()) return !1;
        var s = ModelManager_1.ModelManager.HonamiStoryModel.GetInteractController();
        if (!t) return !(s.IsSellDragging = !1);
        if (this.ppf) return s.IsSellDragging = !0, this.ItemGridItem.DoSellLogic(), !0;
        this.yBf.DeepCopy(i.pointerPosition);
        t = MathUtils_1.MathUtils.GetAngleByVector2D(this.yBf.SubtractionEqual(this.vBf));
        return (Math.abs(t) < DRAG_MIN_ANGLE || Math.abs(t) > DRAG_MAX_ANGLE) && (s.IsSellDragging = !0, this
            .ItemGridItem.DoSellLogic(), !0)
    }
    _km() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        1 !== t && 2 !== t || ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .CloseTips()
    }
    PlayMoveItemSeq() {
        this.Lnm && this.ItemGridItem.PlayMoveItemSeq()
    }
    gGm() {
        this.QOm && this.QOm.Valid() && TimerSystem_1.TimerSystem.Remove(this.QOm), this.QOm = void 0
    }
    MarkUseCancel() {
        this.ESf = !0
    }
    GetIsUseCancel() {
        return this.ESf
    }
    TriggerOnEnterGridCb() {
        Info_1.Info.IsInGamepad() && this.OnEnterGridCb?.(this.ItemGridItem)
    }
    InitDraggable() {
        var t = this.ItemGridItem.DraggableComponent;
        t.OnPointEnterCallBack.Bind(this.OnPointerEnter), t.OnPointExitCallBack.Bind(this.OnPointerExit), t
            .OnPointDownCallBack.Bind(this.OnPointerDown), t.OnPointCancelCallBack.Bind(this.OnPointerCancel), t
            .OnPointUpCallBack.Bind(this.OnPointerUp), t.OnPointerBeginDragCallBack.Bind(this.OnDragBegin), t
            .OnPointerDragCallBack.Bind(this.OnDrag), t.OnPointerEndDragCallBack.Bind(this.OnDragEnd)
    }
    vpf() {
        1 === this.GetData()
            .GetItemType() ? ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(6) :
            ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(5)
    }
    GetBtnItem() {
        return this.GetButton(2)
            ?.GetRootComponent()
    }
}
exports.HonamiStoryGridItemBase = HonamiStoryGridItemBase;
//# sourceMappingURL=HonamiStoryGridItemBase.js.map
