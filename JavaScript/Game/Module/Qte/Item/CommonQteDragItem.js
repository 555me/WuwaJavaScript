"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteDragItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CommonQteDragContext_1 = require("../CommonQte/CommonQteDragContext"),
    CommonQteItemBase_1 = require("./CommonQteItemBase"),
    GAMEPAD_ENHANCE_RATE = 1.43;
class InputHandle {
    constructor() {
        this.Vector = Vector_1.Vector.Create(), this.IsValid = !1
    }
}
class CommonQteDragItem extends CommonQteItemBase_1.CommonQteItemBase {
    constructor() {
        super(...arguments), this.PZu = void 0, this.gQc = void 0, this.Qtt = void 0, this.SPe = void 0, this
            .DZu = 0, this.xZu = !1, this.fgt = 0, this.$G = new InputHandle, this.Wad = !1, this.Qad = !1, this
            .bzt = !1, this.OZu = void 0, this.$xt = t => {
                "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0, this.IsQteInteractive = !0, this.SPe
                        ?.PlayLevelSequenceByName("Loop"), this.IsMobile) || this.Qtt?.Show() : "Close" === t &&
                    this.Destroy()
            }, this.BZu = (t, i) => {
                this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.$G.IsValid = !0, this.$G.Vector.X =
                    i * this.DZu * GAMEPAD_ENHANCE_RATE, this.Wad = 0 !== i, this.Kad(this.Wad || this.Qad))
            }, this.kZu = (t, i) => {
                this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.$G.IsValid = !0, this.$G.Vector.Y = -
                    i * this.DZu * GAMEPAD_ENHANCE_RATE, this.Qad = 0 !== i, this.Kad(this.Wad || this.Qad))
            }, this.w8i = t => {
                this.IsValidInput() && this.HasBindAction && (this.OZu = t.GetLocalPointInPlane(), this.Kad(!0))
            }, this.B8i = t => {
                this.IsValidInput() && this.HasBindAction && (1 < TouchFingerManager_1.TouchFingerManager
                    .GetTouchFingerCount() ? (this.OZu = void 0, this.$G.IsValid = !1) : (t = t
                        .GetLocalPointInPlane()) && (this.$G.Vector.Y = t.Y - this.OZu.Y, this.$G.Vector.X =
                        t.X - this.OZu.X))
            }, this.b8i = t => {
                this.IsValidInput() && this.HasBindAction && (this.OZu = void 0, this.$G.IsValid = !1, this.$G
                    .Vector.Reset(), this.Kad(!1))
            }, this.qZu = () => {
                this.$G.IsValid = !0
            }, this.GZu = () => {
                this.$G.IsValid = !1, this.$G.Vector.Reset()
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIDraggableComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UISliderComponent]
        ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([6, UE.UIItem]), this
            .ComponentRegisterInfos.push([7, UE.UIItem]))
    }
    async OnBeforeStartAsync() {
        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(7)) &&
            await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart() {
        super.OnStart(), this.PZu = this.GetButton(2)
            .GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass()), this.gQc = this.GetSlider(5), this.gQc?.SetValue(1),
            this.gQc?.SetSelfInteractive(!1), this.GetItem(4)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!1), Info_1.Info.IsInTouch() ? this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem) : (t = this.GetItem(6), this.SPe = new LevelSequencePlayer_1
                .LevelSequencePlayer(t), this.SetAttachRootItem(t)), this.SPe.BindSequenceCloseEvent(this.$xt);
        var t = this.GetDraggable(1),
            t = (t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t
                .OnPointerEndDragCallBack.Bind(this.b8i), this.GetButton(2));
        t.OnPointDownCallBack.Bind(this.qZu), t.OnPointUpCallBack.Bind(this.GZu), this.SetUiActive(!1)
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
        t && (this.DZu = t.SlideLength, this.fgt = t.Direction);
        var t = t?.UIConfig.TextId,
            i = this.GetText(3);
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(i, t), i?.SetUIActive(!0)), this.GetItem(4)
            ?.SetUIActive(!!this.CommonQteContext && !this.CommonQteContext.IsPermanent), this.GetItem(0)
            .SetUIRelativeRotation(new UE.Rotator(0, this.fgt + 180, 0)), this.fgt *= MathUtils_1.MathUtils
            .DegToRad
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
    OnQtePause() {
        super.OnQtePause(), this.$G.IsValid = !1
    }
    IsUseBaseAction() {
        return !1
    }
    OnBindAction() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiTurn", this.BZu),
            ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiLookUp", this
                .kZu)
    }
    OnUnbindAction() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiTurn", this.BZu),
            ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiLookUp", this
                .kZu)
    }
    OnHandleQteEnd() {
        this.Qtt?.Hide(), this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Close")
    }
    Kad(t) {
        t !== this.bzt && ((this.bzt = t) ? this.CommonQteContext?.Response() : this.CommonQteContext
            ?.ResponseEnd())
    }
    OnTickQteItem(t) {
        var i, s, h;
        this.CommonQteContext.IsPermanent || this.gQc?.SetValue(this.CommonQteContext
        ?.GetRemainingTimeProgress() ?? 1), this.$G.IsValid ? (this.xZu = !1, i = this.$G.Vector.Size2D(),
            s = this.$G.Vector.HeadingAngle(), i < this.DZu ? (this.PZu.SetAnchorOffsetX(this.$G.Vector.X),
                this.PZu.SetAnchorOffsetY(this.$G.Vector.Y)) : (h = this.DZu / i, this.PZu.SetAnchorOffsetX(
                this.$G.Vector.X * h), this.PZu.SetAnchorOffsetY(this.$G.Vector.Y * h)), this
            .CommonQteContext.SetDraggingInfo(i, s)) : this.xZu || (this.$G.Vector.Reset(), this.xZu = !0,
            this.PZu.SetAnchorOffsetX(0), this.PZu.SetAnchorOffsetY(0))
    }
}
exports.CommonQteDragItem = CommonQteDragItem;
//# sourceMappingURL=CommonQteDragItem.js.map
