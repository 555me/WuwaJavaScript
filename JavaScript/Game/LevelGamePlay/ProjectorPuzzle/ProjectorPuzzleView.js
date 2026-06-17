"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProjectorPuzzleView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    ProjectorPuzzleController_1 = require("./ProjectorPuzzleController");
class ProjectorPuzzleView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.YCo = void 0, this.Ugo = void 0, this.aot = !1, this.y0C = !1, this.iQc = !1,
            this.H_i = 0, this.rQc = 0, this.SMC = 0, this.MMC = 0, this.lWC = !1, this._WC = !1, this.zj1 =
            Vector2D_1.Vector2D.Create(), this.lqe = void 0, this.cdd = t => {
                t && this.aot && this.M0C(this.zj1) && (this.y0C = !0, t = t.GetLocalPointInPlane(),
                    ProjectorPuzzleController_1.ProjectorPuzzleController.BeginInput(t.X, t.Y, this.zj1.X,
                        this.zj1.Y))
            }, this.vKe = t => {
                t && this.aot && this.M0C(this.zj1) && (t = t.GetLocalPointInPlane(),
                    ProjectorPuzzleController_1.ProjectorPuzzleController.UpdateInput(t.X, t.Y, this.zj1.X,
                        this.zj1.Y))
            }, this.mdd = t => {
                this.aot && (this.y0C = !1, ProjectorPuzzleController_1.ProjectorPuzzleController.EndInput())
            }, this.Ndf = () => {
                this.aot && (this.E0C(), ProjectorPuzzleController_1.ProjectorPuzzleController.ResetGameplay())
            }, this.lqt = () => {
                this.E0C(), this.sQc(Info_1.Info.IsInGamepad())
            }, this.dV1 = () => {
                this.CloseMe()
            }, this.q8i = (t, i) => {
                Info_1.Info.IsInGamepad() && i !== this.H_i && (this.H_i = i)
            }, this.G8i = (t, i) => {
                Info_1.Info.IsInGamepad() && i !== this.rQc && (this.rQc = i)
            }, this.MWi = (t, i) => {
                Info_1.Info.IsInGamepad() && i !== this.MMC && (this.MMC = i)
            }, this.uWC = () => {
                !this.aot || Info_1.Info.IsInGamepad() || this.lWC || (this.lWC = !0, this.RMC())
            }, this.cWC = () => {
                this.lWC && (this.lWC = !1, this.RMC())
            }, this.dWC = () => {
                !this.aot || Info_1.Info.IsInGamepad() || this._WC || (this._WC = !0, this.RMC())
            }, this.mWC = () => {
                this._WC && (this._WC = !1, this.RMC())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIDraggableComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.Ndf]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.dV1)
    }
    OnStart() {
        this.YCo = this.GetDraggable(1), this.Ugo = this.YCo?.GetOwner()
            ?.GetComponentByClass(UE.UIItem.StaticClass()), this.aot = !0, this.kzu()
    }
    OnBeforeDestroy() {
        this.I0C(), ProjectorPuzzleController_1.ProjectorPuzzleController.CloseGameplay(!0, !1, !1)
    }
    OnTick(t) {
        var i = this.aot ? Info_1.Info.IsInGamepad() ? this.MMC : this.SMC : 0;
        ProjectorPuzzleController_1.ProjectorPuzzleController.Update(t, i), this.T0C(t)
    }
    kzu() {
        var t = this.YCo,
            t = (t?.IsValid() && (t.OnPointerBeginDragCallBack.Bind(this.cdd), t.OnPointerDragCallBack.Bind(this
                        .vKe), t.OnPointerEndDragCallBack.Bind(this.mdd), t.OnPointerDownCallBack.Bind(this
                    .cdd), t.OnPointerCancelCallBack.Bind(this.mdd), t.OnPointerUpCallBack.Bind(this.mdd)), this
                .GetButton(4)),
            t = (t?.IsValid() && (t.OnPointDownCallBack.Bind(this.uWC), t.OnPointCancelCallBack.Bind(this.cWC),
                t.OnPointUpCallBack.Bind(this.cWC)), this.GetButton(5));
        t?.IsValid() && (t.OnPointDownCallBack.Bind(this.dWC), t.OnPointCancelCallBack.Bind(this.mWC), t
                .OnPointUpCallBack.Bind(this.mWC)), this.sQc(Info_1.Info.IsInGamepad()), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt)
    }
    Ozu() {
        var t = this.YCo,
            t = (t?.IsValid() && (t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t
                .OnPointerEndDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t
                .OnPointerCancelCallBack.Unbind(), t.OnPointerUpCallBack.Unbind()), this.GetButton(4)),
            t = (t?.IsValid() && (t.OnPointDownCallBack.Unbind(), t.OnPointCancelCallBack.Unbind(), t
                .OnPointUpCallBack.Unbind()), this.GetButton(5));
        t?.IsValid() && (t.OnPointDownCallBack.Unbind(), t.OnPointCancelCallBack.Unbind(), t.OnPointUpCallBack
            .Unbind()), this.sQc(!1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .InputControllerChange, this.lqt)
    }
    I0C() {
        this.Ozu(), this.aot = !1, this.E0C()
    }
    E0C() {
        this.y0C = !1, this.H_i = 0, this.rQc = 0, this.SMC = 0, this.MMC = 0, this.lWC = !1, this._WC = !1,
            ProjectorPuzzleController_1.ProjectorPuzzleController.EndInput()
    }
    M0C(t) {
        var i, s = this.Ugo;
        return !s?.IsValid() || (i = s.GetWidth(), s = s.GetHeight(), i <= 0) || s <= 0 ? (t.Reset(), !1) : (t
            .X = i, t.Y = s, !0)
    }
    sQc(t) {
        t ? this.iQc || (InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1
                .axisMappings.UiMoveForward, this.q8i), InputDistributeController_1
            .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight, this.G8i),
            InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1
                .axisMappings.UiTurn, this.MWi), this.iQc = !0) : this.iQc && (InputDistributeController_1
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward, this
                .q8i), InputDistributeController_1.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.UiMoveRight, this.G8i), InputDistributeController_1
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn, this.MWi), this
            .iQc = !1)
    }
    RMC() {
        this.SMC = (this.lWC ? -1 : 0) + (this._WC ? 1 : 0)
    }
    T0C(t) {
        var i, s;
        this.aot && !this.y0C && Info_1.Info.IsInGamepad() && (i = this.rQc, s = this.H_i, Math.abs(i) <=
            MathUtils_1.MathUtils.SmallNumber && Math.abs(s) <= MathUtils_1.MathUtils.SmallNumber ||
            ProjectorPuzzleController_1.ProjectorPuzzleController.UpdateStickRotation(i, s, t))
    }
}
exports.ProjectorPuzzleView = ProjectorPuzzleView;
//# sourceMappingURL=ProjectorPuzzleView.js.map
