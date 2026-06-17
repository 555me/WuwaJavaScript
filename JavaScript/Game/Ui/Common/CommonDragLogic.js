"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonDragItemLogic = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer"),
    LguiEventSystemManager_1 = require("../LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../UiLayer"),
    CLICKCALLGAP = .1,
    MOVEPARENTDELAYTIME = 1,
    HEIGHTCANVASSORT = 100;
class CommonDragItemLogic {
    constructor(t, i, s, h) {
        this.CeaseAnimationPromise = void 0, this.uGo = void 0, this.YCo = void 0, this.Xy = -1, this
            .OnPointerDownCallBack = void 0, this.OnEndDragWhenOnScrollViewCallBack = void 0, this
            .OnMoveToScrollViewCallBack = void 0, this.OnRemoveFromScrollViewCallBack = void 0, this.ClickFunction =
            void 0, this.ClickFailFunction = void 0, this.OnBeginDragFunction = void 0, this
            .OnDragAnimationStartFunction = void 0, this.OnDragAnimationEndFunction = void 0, this
            .OnDragEndFunction = void 0, this.hgo = void 0, this.lgo = !1, this.Uqe = 0, this._go = !1, this.ugo = !
            1, this.Gyt = TickSystem_1.TickSystem.InvalidId, this.cgo = !1, this.mgo = TickSystem_1.TickSystem
            .InvalidId, this.L6e = 0, this.dgo = Vector_1.Vector.Create(), this.CheckList = void 0, this
            .CurrentStaying = void 0, this.Ego = !1, this.Sgo = !1, this.SPe = void 0, this.ygo = 0, this.Igo =
            void 0, this.Tgo = void 0, this.Lgo = void 0, this.Dgo = void 0, this.Rgo = void 0, this.Ugo = void 0,
            this.Ago = new Vector2D_1.Vector2D(0, 0), this.Pgo = new Vector2D_1.Vector2D(0, 0), this.xgo = !1, this
            .wgo = new Vector2D_1.Vector2D(0, 0), this.Bgo = !1, this.bgo = new Vector2D_1.Vector2D(0, 0), this
            .qgo = !1, this.fLt = void 0, this.Ngo = t => {
                this.uGo.CheckIfCanDrag() && !this.Sgo && (this.uGo.SetCurrentDragIndex(this.Xy), this.lgo = !1,
                    this.Uqe = 0, this.ugo = !1, this._go = !1, this.hgo = void 0, this.cgo = !1, this.Gyt =
                    TickSystem_1.TickSystem.Add(() => {
                        this.Ogo(), this.Uqe += Time_1.Time.DeltaTime
                    }, "DragTick", 0, !0, void 0, !0)
                    .Id, this.uGo.GetCurrentData()) && this.OnPointerDownCallBack?.(this.GetCurrentIndex())
            }, this.kgo = t => {
                var i;
                this.Fgo(), this.Vgo(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiCommon", 27, "OnPointUp", [
                    "OnPointUp", this.Xy
                ]), this.uGo.CheckIfCurrentDragIndex(this.Xy) && (this.uGo.ClearCurrentDragIndex(), this.uGo
                    .GetCurrentData() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiCommon", 27, "OnPointUp",
                            ["this.IfBeginDrag", this.cgo]), i = this.Uqe < this.uGo.GetClickTime(), Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("UiCommon", 27, "OnPointUp", ["timeState", i]), this
                        .cgo || this.jgo()) : this.Wgo() && this.jgo(!0))
            }, this.Agt = t => {
                this.uGo.CheckIfCurrentDragIndex(this.Xy) && this.uGo.GetCurrentData() && (this.hgo = t, this.Uqe <
                    this.uGo.GetClickTime() || this.TickCheckDrag())
            }, this.Pgt = t => {
                this.uGo.CheckIfCurrentDragIndex(this.Xy) && (this.uGo.GetCurrentData() ? (this.CurrentStaying =
                    void 0, this._go = !0, this.cgo = !0) : this.uGo.ClearCurrentDragIndex())
            }, this.Kgo = t => {
                this.uGo.GetCurrentData() && (this._go && (this.Uqe < this.uGo.GetClickTime() ? this.jgo() : this
                    .xgo || this.OnDragEndFunction?.(this.uGo, this.CurrentStaying, this.xgo), this._go = !1
                    ), this.xgo) && (this.xgo = !1, this.Ego = !1, this.OnEndDragWhenOnScrollViewCallBack?.(this
                    .GetCurrentIndex(), this.uGo.GetCurrentData()))
            }, this.K3t = t => {
                "Cease" === t && (this.CeaseAnimationPromise.SetResult(!0), this.OnDragAnimationEndFunction?.(this
                    .GetCurrentIndex()))
            }, this.TickDoCeaseAnimation = async t => {
                    var i = await ControllerHolder_1.ControllerHolder.PhantomBattleController.GetProgressCurveValue(
                            t, this.bgo.X, this.wgo.X),
                        t = await ControllerHolder_1.ControllerHolder.PhantomBattleController.GetProgressCurveValue(
                            t, this.bgo.Y, this.wgo.Y);
                    this.Bgo && this.qgo && this.Ugo.SetLGUISpaceAbsolutePosition(new UE.Vector(i, t, 0))
                }, this.Rgo = new UE.Vector2D(0, 0), this.Dgo = t, this.YCo = i, this.Xy = s, this.Lgo = i
                .RootUIComp.GetParentAsUIItem(), i.OnPointerDownCallBack.Bind(this.Ngo), i.OnPointerUpCallBack.Bind(
                    this.kgo), i.OnPointerDragCallBack.Bind(this.Agt), i.OnPointerBeginDragCallBack.Bind(this.Pgt),
                i.OnPointerEndDragCallBack.Bind(this.Kgo);
        t = this.YCo.GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass());
        this.Ugo = t, this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t), this.SPe.BindSequenceCloseEvent(
                this.K3t), this.fLt = i.GetOwner()
            .GetComponentByClass(UE.LGUICanvas.StaticClass()), this.uGo = h(), this.uGo.SetDragComponent(this.YCo),
            this.uGo.SetCurrentIndex(s)
    }
    GetNormalParent() {
        return this.Dgo
    }
    GetItem() {
        return this.uGo
    }
    SetActive(t) {
        this.YCo?.RootUIComp.SetUIActive(t)
    }
    SetScrollViewItem(t) {
        var i = t.GetLGUISpaceAbsolutePositionByPivot(new Vector2D_1.Vector2D(.5, .5)
                .ToUeVector2D()),
            s = t.Width / 2,
            h = i.X - s,
            e = i.X + s,
            h = (this.Ago.X = h, this.Ago.Y = e, s = t.Height / 2, i.Y - s),
            e = i.Y + s;
        this.Pgo.X = h, this.Pgo.Y = e
    }
    Refresh(t) {
        this.uGo.SetCurrentData(t)
    }
    StartClickCheckTimer() {
        this.Vgo(), this.mgo = TickSystem_1.TickSystem.Add(() => {
                0 === this.Qgo() && (this.kgo(void 0), this.Vgo())
            }, "DragTick", 0, !0, void 0, !0)
            .Id
    }
    GetAnimationTargetPos() {
        return this.Tgo
    }
    SetDragItemHierarchyMax() {
        this.Ugo.SetAsLastHierarchy(), this.fLt.SetSortOrder(HEIGHTCANVASSORT + 1, !0)
    }
    GetCurrentData() {
        return this.uGo.GetCurrentData()
    }
    CacheStartDragPosition() {
        var t = this.YCo.RootUIComp.GetLGUISpaceAbsolutePosition(),
            i = this.YCo.RootUIComp.GetLGUISpaceAbsolutePosition();
        this.Igo = new Vector2D_1.Vector2D(i.X, i.Y), this.Tgo = new Vector2D_1.Vector2D(t.X, t.Y)
    }
    Xgo() {
        this.YCo.RootUIComp.SetAnchorAlign(4, 4);
        var t = new UE.Vector(1, 1, 1);
        this.YCo.RootUIComp.SetUIItemScale(t), this.YCo.RootUIComp.SetHorizontalStretch(this.Rgo), this.YCo
            .RootUIComp.SetVerticalStretch(this.Rgo), this.fLt.SetSortOrder(0, !0), this.YCo.RootUIComp
            .SetBubbleUpToParent(!0)
    }
    StartDragState() {
        this.CacheStartDragPosition(), this.Sgo = !0, this.xgo = !1, this.YCo.RootUIComp.SetAnchorAlign(2, 2), this
            .ygo = 0, this.fLt.SetSortOrder(HEIGHTCANVASSORT, !0), this.YCo.RootUIComp.SetBubbleUpToParent(!1)
    }
    ResetPosition() {
        this.SPe.StopSequenceByKey("Drag", !1, !0), this.Ego && this.$go(), this.Ego = !1, this.Sgo && (this.Xgo(),
            this.Igo && this.YCo.RootUIComp.SetAnchorOffset(this.Rgo), this.Sgo = !1)
    }
    SetToTargetParentAndSetStretch(t) {}
    SetToNormalParent() {
        this.SetToTargetParentAndSetStretch(this.Lgo)
    }
    SetDragSuccessCallBack(t) {
        this.OnDragEndFunction = t
    }
    SetMoveToScrollViewCallBack(t) {
        this.OnMoveToScrollViewCallBack = t
    }
    SetRemoveFromScrollViewCallBack(t) {
        this.OnRemoveFromScrollViewCallBack = t
    }
    SetEndDragWhenOnScrollViewCallBack(t) {
        this.OnEndDragWhenOnScrollViewCallBack = t
    }
    SetOnUnOverlayCallBack(t) {
        this.uGo.SetOnUnOverlayCallBack(t)
    }
    SetOnOverlayCallBack(t) {
        this.uGo.SetOnOverlayCallBack(t)
    }
    SetPointerDownCallBack(t) {
        this.OnPointerDownCallBack = t
    }
    SetOnDragAnimationStartFunction(t) {
        this.OnDragAnimationStartFunction = t
    }
    SetOnDragAnimationEndFunction(t) {
        this.OnDragAnimationEndFunction = t
    }
    SetOnClickCallBack(t) {
        this.ClickFunction = t
    }
    SetOnClickFailCallBack(t) {
        this.ClickFailFunction = t
    }
    SetOnBeginDragCall(t) {
        this.OnBeginDragFunction = t
    }
    SetDragCheckItem(t) {
        var i = [];
        for (const s of t) i.push(s.GetItem());
        this.CheckList = i
    }
    GetCurrentIndex() {
        return this.Xy
    }
    TickCheckDrag() {
        this.ygo <= MOVEPARENTDELAYTIME ? this.ygo++ : (this.SetItemToPointerPosition(), this.Ygo())
    }
    ClearStayingItem() {
        this.CurrentStaying = void 0
    }
    GetStayingItem() {
        return this.CurrentStaying
    }
    SetItemToPointerPosition() {
        var t, i, s;
        this.Sgo && (s = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0), (s =
                Vector2D_1.Vector2D.Create(s.X, s.Y))
            .FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler()
                .ConvertPositionFromViewportToLGUICanvas(s.ToUeVector2D(!0))), i = ConfigManager_1.ConfigManager
            .PhantomBattleConfig.GetVisionScrollerOffsetX() * ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetVisionScrollerOffsetXDir(), t = ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetVisionScrollerOffsetY() * ConfigManager_1.ConfigManager.PhantomBattleConfig
            .GetVisionScrollerOffsetYDir(), i = s.X + i, s = s.Y + t, this.dgo.X === i && this.dgo.Y === s || (
                this.dgo.X = i, this.dgo.Y = s, this.YCo.RootUIComp.SetLGUISpaceAbsolutePosition(new UE.Vector(
                    i, s, 0))))
    }
    Vgo() {
        this.mgo !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.mgo), this.mgo =
            TickSystem_1.TickSystem.InvalidId)
    }
    CheckAndGetCurrentClickState() {
        return this.lgo
    }
    Fgo() {
        this.Gyt !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.Gyt), this.Gyt =
            TickSystem_1.TickSystem.InvalidId)
    }
    Qgo() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.IsPressComponentIsValid(0),
            i = LguiEventSystemManager_1.LguiEventSystemManager.IsPressComponentIsValid(1);
        let s = 0;
        return t && s++, i && s++, s
    }
    DoCeaseSequence() {
        this.Ego = !1, this.CeaseAnimationPromise = new CustomPromise_1.CustomPromise, this.SPe
            .PlayLevelSequenceByName("Cease")
    }
    GetCeaseAnimationPromise() {
        return this.CeaseAnimationPromise
    }
    $go() {
        this.Ego && (this.SPe.PlayLevelSequenceByName("Fail"), this.OnDragAnimationEndFunction?.(this
            .GetCurrentIndex()))
    }
    Jgo() {
        this.TickCheckDrag(), this.SPe.PlayLevelSequenceByName("Drag"), this.Ego = !0, this
            .OnDragAnimationStartFunction?.(this.GetCurrentIndex())
    }
    Ogo() {
        2 <= this.Qgo() || 0 === this.Qgo() ? this.Fgo() : this.Uqe >= this.uGo.GetClickTime() && (this.Fgo(), this
            .uGo.GetCurrentData()) && (this.ugo || (this.Jgo(), this.ugo = !0), this.OnBeginDragFunction && this
            .OnBeginDragFunction(this.Xy), this.hgo) && this.Agt(this.hgo)
    }
    jgo(t = !1) {
        return t || this.Wgo() ? (this.ClickFunction?.(this.Xy), this.L6e = TimeUtil_1.TimeUtil.GetServerTime(),
            this.lgo = !0) : (this.lgo = !1, this.ClickFailFunction?.(this.Xy), !1)
    }
    Hgo() {
        return !!Info_1.Info.IsInGamepad() || TimeUtil_1.TimeUtil.GetServerTime() - this.L6e > CLICKCALLGAP
    }
    Wgo() {
        return this.Uqe < this.uGo.GetClickTime() && this.Hgo()
    }
    Ygo() {
        const i = new Array;
        let t = void 0;
        this.CheckList?.forEach(t => {
            t.CheckIfSelfItem(this.Xy) || t.CheckOverlap(this.uGo.GetBounceX(), this.uGo.GetBounceY()) && i
                .push(t)
        });
        var s = this.uGo.GetOverlapIndex(i);
        this.CheckList && 0 <= s && (t = this.CheckList[s]), this.CurrentStaying !== t && (this.CurrentStaying
            ?.OnUnOverlay(), t?.OnOverlay()), this.CurrentStaying = t, 0 !== this.Ago.X && (this.uGo
            .CheckOverlap(this.Ago, this.Pgo) ? this.xgo || (this.OnMoveToScrollViewCallBack?.(this
                .GetCurrentIndex()), this.xgo = !0) : this.xgo && (this.OnRemoveFromScrollViewCallBack?.(this
                .GetCurrentIndex()), this.xgo = !1))
    }
    GetMiddlePosition() {
        return [this.YCo.RootUIComp.GetLGUISpaceCenterAbsolutePosition()
            .X, this.YCo.RootUIComp.GetLGUISpaceCenterAbsolutePosition()
            .Y
        ]
    }
    SetDragComponentToTargetPositionParam(t) {
        this.Bgo = !0, this.wgo.X = t.X, this.wgo.Y = t.Y;
        t = this.Ugo.GetLGUISpaceAbsolutePosition();
        this.bgo.X = t.X, this.bgo.Y = t.Y
    }
    SetMovingState(t) {
        this.qgo = t
    }
}
exports.CommonDragItemLogic = CommonDragItemLogic;
//# sourceMappingURL=CommonDragLogic.js.map
