"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteRightScreenDragItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CommonQteDragContext_1 = require("../CommonQte/CommonQteDragContext"),
    CommonQteItemBase_1 = require("./CommonQteItemBase"),
    CURVE_PATH = "/Game/Aki/UI/UIResources/UiFight/Curve/PlotQTE/PlotQteDragRT1.PlotQteDragRT1";
class CommonQteRightScreenDragItem extends CommonQteItemBase_1.CommonQteItemBase {
    constructor() {
        super(...arguments), this.Qtt = void 0, this.SPe = void 0, this.NHc = void 0, this.Wad = !1, this
            .Qad = !1, this.bzt = !1, this.Clm = !1, this.dbe = 0, this.USm = 0, this.ISm = 0, this.aXa = 0,
            this.plm = 0, this.s7 = 0, this.vlm = Vector2D_1.Vector2D.Create(), this.ylm = Vector2D_1.Vector2D
            .Create(), this.flm = Vector2D_1.Vector2D.Create(), this.yOm = !1, this.$xt = t => {
                "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0, this.IsQteInteractive = !0, this.SPe
                        ?.PlayLevelSequenceByName("Loop"), this.IsMobile) || this.Qtt?.Show() : "Close" === t &&
                    this.Destroy()
            }, this.lqt = (t, i) => {
                Info_1.Info.IsInGamepad() ? (this.USm = 0, this.Clm = !1, this.ylm.Reset()) : (this.flm.Reset(),
                    this.Qad = !1, this.Wad = !1), this.Kad(!1)
            }, this.BZu = (t, i) => {
                this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.Wad = 0 !== i, this.flm.X = i, this
                    .Kad(this.Wad || this.Qad))
            }, this.kZu = (t, i) => {
                this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.Qad = 0 !== i, this.flm.Y = -i, this
                    .Kad(this.Wad || this.Qad))
            }, this.JCo = t => {
                this.USm = this.ISm
            }, this.LSm = t => {
                this.USm = 0
            }, this.w8i = t => {
                this.IsValidInput() && this.HasBindAction && t && (this.Kad(!0), t = t.pointerPosition,
                    LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(t, this.vlm), this.ylm
                    .DeepCopy(this.vlm), this.Clm = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                    "CommonQte", 26, "开始", ["pos", this.vlm.Tuple])
            }, this.B8i = t => {
                this.IsValidInput() && this.HasBindAction && this.bzt && t && (1 < TouchFingerManager_1
                    .TouchFingerManager.GetTouchFingerCount() ? (this.Kad(!1), this.Clm = !1) : this.Clm &&
                    (t = t.pointerPosition, LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiCenterPosition(
                        t, this.ylm)))
            }, this.b8i = t => {
                this.IsValidInput() && this.HasBindAction && (this.ylm.Reset(), this.vlm.Reset(), this.Clm = !1,
                    this.dbe = 0, this.Kad(!1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("CommonQte", 26,
                    "放手")
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIDraggableComponent]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([2, UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(2)) &&
            await this.Qtt?.CreateByActorAsync(t.GetOwner());
        const i = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(CURVE_PATH, UE.CurveFloat, t => {
            this.NHc = t, i.SetResult()
        }), await i.Promise
    }
    OnStart() {
        super.OnStart(), this.SetUiActive(!1);
        var t = this.GetItem(0),
            t = (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t), this.SetAttachRootItem(t), this
                .SPe.BindSequenceCloseEvent(this.$xt), this.GetDraggable(1));
        t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t
            .OnPointerEndDragCallBack.Bind(this.b8i), t.OnPointerDownCallBack.Bind(this.JCo), t
            .OnPointerUpCallBack.Bind(this.LSm)
    }
    IsContextMatched(t) {
        return t instanceof CommonQteDragContext_1.CommonQteDragContext
    }
    OnRefreshActionUi(t) {
        this.Qtt?.RefreshByActionOrAxis({
            ActionOrAxisName: t
        }), this.Qtt?.Show()
    }
    TryApplyQteUiConfig(t) {
        t && (this.plm = t.DragBounds, this.s7 = t.DragLength, this.aXa = t.LerpSpeed / this.s7 / CommonDefine_1
            .MILLIONSECOND_PER_SECOND, this.yOm = t.CheckByRealTimeInput)
    }
    OnPlayQteStart() {
        this.SetUiActive(!0), this.SPe?.PlayLevelSequenceByName("Start")
    }
    RefreshUiOffset() {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig, this.RootItem
            .SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign), this.RootItem.SetAnchorOffset(t.AnchorOffset),
            this.IsAttaching) && this.Reattach(this.CommonQteContext)
    }
    IsUseBaseAction() {
        return !1
    }
    OnBindAction() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiTurn", this.BZu),
            ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiLookUp", this
                .kZu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    OnUnbindAction() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiTurn", this.BZu),
            ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiLookUp", this
                .kZu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this
                .lqt)
    }
    OnHandleQteEnd() {
        this.Qtt?.Hide(), this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Close")
    }
    Kad(t) {
        t !== this.bzt && ((this.bzt = t) ? this.CommonQteContext?.Response() : this.CommonQteContext
            ?.ResponseEnd())
    }
    OnTickQteItem(t) {
        if (Info_1.Info.IsInGamepad())
            if (MathUtils_1.MathUtils.IsNearlyZero(this.flm.Size())) this.dbe -= t * this.aXa;
            else {
                var i = Vector2D_1.Vector2D.Create(),
                    s = (i.X = MathUtils_1.MathUtils.Clamp(t * this.aXa, 0, 1), i.Y = this.NHc.GetFloatValue(
                        this.dbe + i.X), i.Size());
                if (0 === s) return;
                var s = this.flm.DotProduct(i) / s;
                this.dbe += s * i.X
            }
        else this.Clm ? (this.dbe = (this.ylm.X - this.vlm.X) / this.s7 + this.USm, s = (this.ylm.Y - this.vlm
                .Y) / this.s7, Math.abs(this.NHc.GetFloatValue(MathUtils_1.MathUtils.Clamp(this.dbe, 0,
                1)) - s) * this.s7 > this.plm && (this.ylm.Reset(), this.vlm.Reset(), this.Clm = !1, this
                .Kad(!1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("CommonQte", 26, "出界")) : this.dbe = this
            .USm;
        this.dbe = MathUtils_1.MathUtils.Clamp(this.dbe, 0, 1), this.ISm = MathUtils_1.MathUtils
            .InterpConstantTo(this.ISm, this.dbe, t, this.aXa), this.CommonQteContext.SetDraggingInfo(this.ISm,
                0), this.yOm && this.CommonQteContext.CheckDragComplete(this.dbe, 0) && (this.CommonQteContext
                .IsPreSuccess = !0)
    }
}
exports.CommonQteRightScreenDragItem = CommonQteRightScreenDragItem;
//# sourceMappingURL=CommonQteRightScreenDragItem.js.map
