"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteCompassRotateItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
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
    CommonQteItemBase_1 = require("./CommonQteItemBase");
class CommonQteCompassRotateItem extends CommonQteItemBase_1.CommonQteItemBase {
    constructor() {
        super(...arguments), this.Qtt = void 0, this.SPe = void 0, this.Wad = !1, this.Qad = !1, this.bzt = !1,
            this.llm = void 0, this._lm = new UE.Rotator, this.ulm = void 0, this.clm = 0, this.dlm = 0, this
            .mlm = 0, this.RSm = 90, this.flm = Vector2D_1.Vector2D.Create(), this.Pnr = 0, this.wSm = 90, this
            .lqt = (t, i) => {
                Info_1.Info.IsInGamepad() ? (this.wSm = 90, this.clm = 0, this.dlm = 0) : (this.flm.Reset(),
                    this.Qad = !1, this.Wad = !1), this.Kad(!1)
            }, this.$xt = t => {
                "Start" === t ? this.IsQteEnd || (this.IsQteStart = !0, this.IsQteInteractive = !0, this.SPe
                        ?.PlayLevelSequenceByName("Loop"), this.IsMobile) || this.Qtt?.Show() : "Close" === t &&
                    this.Destroy()
            }, this.BZu = (t, i) => {
                this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.flm.X = i, this.Wad = 0 !== i, this
                    .Kad(this.Wad || this.Qad))
            }, this.kZu = (t, i) => {
                this.IsValidInput() && Info_1.Info.IsInGamepad() && (this.flm.Y = -i, this.Qad = 0 !== i, this
                    .Kad(this.Wad || this.Qad))
            }, this.JCo = t => {
                this.wSm = this.RSm
            }, this.LSm = t => {
                this.wSm = 90
            }, this.w8i = t => {
                var i;
                this.IsValidInput() && this.HasBindAction && t && (this.Kad(!0), t = t.pointerPosition, i =
                    Vector2D_1.Vector2D.Create(), LguiUtil_1.LguiUtil
                    .ConvertPointerPositionToLguiCenterPosition(t, i), this.clm = Rotator_1.Rotator
                    .ClampAxis(Math.atan2(i.Y - this.ulm.Y, i.X - this.ulm.X) * MathUtils_1.MathUtils
                        .RadToDeg))
            }, this.B8i = t => {
                var i;
                this.IsValidInput() && this.HasBindAction && this.bzt && t && (1 < TouchFingerManager_1
                    .TouchFingerManager.GetTouchFingerCount() ? (this.Kad(!1), this.dlm = 0, this.clm = 0) :
                    (t = t.pointerPosition, i = Vector2D_1.Vector2D.Create(), LguiUtil_1.LguiUtil
                        .ConvertPointerPositionToLguiCenterPosition(t, i), t = Rotator_1.Rotator.ClampAxis(
                            Math.atan2(i.Y - this.ulm.Y, i.X - this.ulm.X) * MathUtils_1.MathUtils.RadToDeg
                            ), this.dlm = t - this.clm))
            }, this.b8i = t => {
                this.IsValidInput() && this.HasBindAction && (this.Kad(!1), this.dlm = 0, this.clm = 0, this
                    .wSm = 90)
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIDraggableComponent],
            [2, UE.UIItem]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([3, UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var t;
        !this.IsMobile && (this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(3)) &&
            await this.Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart() {
        super.OnStart(), this.SetUiActive(!1);
        var t = this.GetItem(0),
            t = (this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(t), this.SetAttachRootItem(t), this
                .SPe.BindSequenceCloseEvent(this.$xt), this.GetDraggable(1));
        t.OnPointerBeginDragCallBack.Bind(this.w8i), t.OnPointerDragCallBack.Bind(this.B8i), t
            .OnPointerEndDragCallBack.Bind(this.b8i), t.OnPointerDownCallBack.Bind(this.JCo), t
            .OnPointerUpCallBack.Bind(this.LSm), this.llm = this.GetItem(2), this._lm.Pitch = 0, this._lm.Roll =
            0, this._lm.Yaw = 0, this.mlm = 90, this.ulm = this.GetItem(2)
            .GetUIWorldPosition()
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
        t && (this.Pnr = t.CompassSpeed / CommonDefine_1.MILLIONSECOND_PER_SECOND)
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
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit("UiScroll2", this
            .BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxisIgnoreLimit(
                "UiScroll1", this.kZu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .InputControllerChange, this.lqt)
    }
    OnUnbindAction() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit("UiScroll2", this
            .BZu), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxisIgnoreLimit(
            "UiScroll1", this.kZu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .InputControllerChange, this.lqt)
    }
    OnHandleQteEnd() {
        this.SPe?.StopCurrentSequence(), this.SPe?.PlayLevelSequenceByName("Close")
    }
    Kad(t) {
        t !== this.bzt && ((this.bzt = t) ? this.CommonQteContext?.Response() : this.CommonQteContext
            ?.ResponseEnd())
    }
    OnTickQteItem(t) {
        Info_1.Info.IsInGamepad() ? MathUtils_1.MathUtils.IsNearlyZero(this.flm.Size()) ? this.mlm = this.wSm :
            this.mlm = Math.atan2(this.flm.Y, this.flm.X) * MathUtils_1.MathUtils.RadToDeg : this.mlm = this
            .wSm + this.dlm, this.mlm = MathUtils_1.MathUtils.ClampAngle(this.mlm, 0, 90), this.RSm =
            MathUtils_1.MathUtils.InterpConstantTo(this.RSm, this.mlm, t, this.Pnr), this.CommonQteContext
            .SetDraggingInfo(0, (90 - this.RSm) * MathUtils_1.MathUtils.DegToRad), this._lm.Yaw = this.RSm, this
            .llm.SetUIRelativeRotation(this._lm)
    }
}
exports.CommonQteCompassRotateItem = CommonQteCompassRotateItem;
//# sourceMappingURL=CommonQteCompassRotateItem.js.map
