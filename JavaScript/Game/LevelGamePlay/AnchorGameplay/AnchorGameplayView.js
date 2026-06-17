"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnchorGameplayView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputMultiKeyItem_1 = require("../../Module/Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer"),
    CommonQteDragContext_1 = require("../../Module/Qte/CommonQte/CommonQteDragContext"),
    CommonQteViewBase_1 = require("../../Module/Qte/View/CommonQteViewBase"),
    LguiUtil_1 = require("../../Module/Util/LguiUtil"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager");
class AnchorGameplayView extends CommonQteViewBase_1.CommonQteViewBase {
    constructor() {
        super(...arguments), this.iJs = void 0, this.H_t = void 0, this.OHc = void 0, this.qHc = void 0, this
            .Sq1 = void 0, this.GHc = !1, this.LCa = Vector2D_1.Vector2D.Create(), this.FHc = 0, this.SPe =
            void 0, this.U1e = 560, this.NHc = void 0, this.VHc = 100, this.jHc = -.05, this.zgd = 500, this
            .Jgd = -1, this.Zgd = !1, this.e0d = void 0, this.vKe = t => {
                var e, i, s;
                this.IsQteEnd || this.IsQtePause || !this.NHc || !this.GHc ? Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("Temp", 31, "[AnchorGameplayView] OnPointerDrag", ["IsQteEnd", this.IsQteEnd], [
                        "IsQtePause", this.IsQtePause
                    ], ["MoveCurve", this.NHc], ["ClickedBtn", this.GHc]) : (t = t.pointerPosition, e =
                        Vector2D_1.Vector2D.Create(), LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiPosition(
                            t, e), i = (e.Y - this.LCa.Y) / this.U1e, this.FHc += -1 * i, this.FHc = MathUtils_1
                        .MathUtils.Clamp(this.FHc, 0, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31,
                            "[AnchorGameplayView] OnPointerDrag", ["deltaPercentage", i], ["CurPercentage", this
                                .FHc
                            ]), i = this.NHc.GetVectorValue(this.FHc), this.OHc.SetUIRelativeLocation(i), i =
                        Vector2D_1.Vector2D.Create(this.OHc.GetLGUISpaceAbsolutePosition()), s = Vector2D_1
                        .Vector2D.Create(e), Vector2D_1.Vector2D.Distance(i, s) > this.VHc || 1 === this.FHc ? (
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31,
                                "[AnchorGameplayView] OnPointerDrag Detach", ["position", t], ["itemPos", i], [
                                    "pointerPos", s
                                ], ["Dist", Vector2D_1.Vector2D.Distance(i, s)], ["DetachOffset", this.VHc]),
                            this.GHc = !1, this.kxe()) : this.LCa.DeepCopy(e))
            }, this.pKe = t => {
                t = t.pointerPosition;
                LguiUtil_1.LguiUtil.ConvertPointerPositionToLguiPosition(t, this.LCa), Log_1.Log.CheckInfo() &&
                    Log_1.Log.Info("Temp", 31, "[AnchorGameplayView] OnPointerBeginDrag")
            }, this.kxe = () => {
                var t;
                2 !== this.CommonQteContext?.State && (1 !== this.FHc ? (t = this.NHc.GetVectorValue(0), this
                    .OHc.SetUIRelativeLocation(t), this.FHc = 0) : (this.SPe?.PlayLevelSequenceByName(
                    "Success"), this.CommonQteContext.QteSuccess()))
            }, this.qOi = () => {
                this.GHc = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31,
                    "[AnchorGameplayView]OnPress called")
            }, this.lG = () => {
                this.GHc = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31,
                    "[AnchorGameplayView]OnRelease called")
            }, this.$xt = t => {
                "Start01" === t ? this.IsQteEnd || (this.SPe?.PlayLevelSequenceByName("Tips"), this
                        .IsQteStart = !0, this.IsQteInteractive = !0) : "Close01" !== t && "Success" !== t ||
                    UiManager_1.UiManager.CloseView("AnchorGameplayView")
            }, this.lqt = () => {
                this.kxe(), Info_1.Info.IsInGamepad() ? (this.HHc(), this.Sq1?.Show()) : (this.$Hc(), this.Sq1
                    ?.Hide())
            }, this.WHc = (t, e) => {
                this.IsQteEnd || this.IsQtePause || !this.NHc || (e <= 0 ? 0 !== this.FHc && this.kxe() : (Log_1
                    .Log.CheckInfo() && Log_1.Log.Info("Temp", 31,
                        "[AnchorGameplayView]OnGamepadInput called", ["value", e]), this.FHc += e * this
                    .jHc, this.FHc = MathUtils_1.MathUtils.Clamp(this.FHc, 0, 1), e = this.NHc
                    .GetVectorValue(this.FHc), this.OHc.SetUIRelativeLocation(e), 1 === this.FHc && this
                    .kxe()))
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos = [
            [0, UE.UIDraggableComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        !this.IsMobile && (this.Sq1 = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(2)) &&
            await this.Sq1?.CreateByActorAsync(t.GetOwner())
    }
    OnAddEventListener() {
        this.lqt(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    uYl() {
        this.H_t = this.GetDraggable(0), this.H_t.OnPointerDragCallBack.Bind(this.vKe), this.H_t
            .OnPointerBeginDragCallBack.Bind(this.pKe), this.H_t.OnPointerEndDragCallBack.Bind(this.kxe), this
            .iJs = this.H_t.GetOwner()
            ?.GetComponentByClass(UE.UIItem.StaticClass())
    }
    Vi() {
        this.U1e = CommonParamById_1.configCommonParamById.GetIntConfig("AnchorBtnMoveDistance");
        var t = CommonParamById_1.configCommonParamById.GetStringConfig("AnchorMovementCurve");
        this.NHc = ResourceSystem_1.ResourceSystem.Load(t, UE.CurveVector), this.VHc = CommonParamById_1
            .configCommonParamById.GetIntConfig("AnchorBtnDetachOffset"), this.jHc = CommonParamById_1
            .configCommonParamById.GetFloatConfig("AnchorGamepadBtnMovementFactor"), this.zgd =
            CommonParamById_1.configCommonParamById.GetIntConfig("AnchorEndAnimTime"), this.Jgd = 1 / this.zgd
    }
    OnStart() {
        super.OnStart(), this.Vi(), this.uYl(), this.qHc = this.GetButton(1), this.qHc.OnPointDownCallBack.Bind(
                this.qOi), this.qHc.OnPointUpCallBack.Bind(this.lG), this.OHc = this.qHc.GetOwner()
            ?.GetComponentByClass(UE.UIItem.StaticClass()), this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.SPe.BindSequenceCloseEvent(this.$xt), this.FHc = 0, this
            .iJs.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.OnRemoveEventListener(), this.SPe?.Clear()
    }
    OnHandleQteEnd() {
        1 !== this.FHc && (this.SPe?.StopCurrentSequence(), this.Zgd = !0, this.e0d = () => {
            this.SPe?.PlayLevelSequenceByName("Success")
        })
    }
    SetQteContext(t) {
        t instanceof CommonQteDragContext_1.CommonQteDragContext && (this.QteHandle = t.HandleId, this
            .CommonQteContext = t, this.Sq1?.RefreshByActionOrAxis({
                ActionOrAxisName: "UiLookUp"
            }), Info_1.Info.IsInGamepad() ? this.Sq1?.Show() : this.Sq1?.Hide(), this.RefreshUiOffset(),
            this.SetQteActive(t), this.PlayQteStart())
    }
    OnTick(t) {
        this.Zgd ? this.t0d(t) : !this.IsQteStart || this.IsQteEnd || this.IsQtePause || (!this
            .CommonQteContext || this.CommonQteContext.IsInvalid() ? (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("CommonQte", 31, "Qte界面Context已无效, 强制关闭界面", ["State", this.CommonQteContext?.State]),
                this.HandleQteEnd()) : (this.CommonQteContext.UpdateTime(t), ModelManager_1.ModelManager
                .CommonQteModel?.IsRefreshMode && this.RefreshUiOffset()))
    }
    t0d(t) {
        this.FHc += t * this.Jgd, this.FHc = MathUtils_1.MathUtils.Clamp(this.FHc, 0, 1);
        t = this.NHc.GetVectorValue(this.FHc);
        this.OHc.SetUIRelativeLocation(t), 1 === this.FHc && (this.Zgd = !1, this.e0d) && this.e0d()
    }
    OnPlayQteStart() {
        this.iJs.SetUIActive(!0), this.SPe?.PlayLevelSequenceByName("Start01")
    }
    OnRemoveEventListener() {
        Info_1.Info.IsInGamepad() && this.$Hc()
    }
    HHc() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1
            .axisMappings.UiScroll1, this.WHc)
    }
    $Hc() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1
            .axisMappings.UiScroll1, this.WHc)
    }
    RefreshUiOffset() {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig, this.RootItem
            .SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign), this.RootItem.SetAnchorOffset(t.AnchorOffset))
    }
    IsUseBaseAction() {
        return !1
    }
}
exports.AnchorGameplayView = AnchorGameplayView;
//# sourceMappingURL=AnchorGameplayView.js.map
