"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, n = arguments.length,
        r = n < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (r = (n < 3 ? h(r) : 3 < n ? h(i, e, r) : h(i, e)) ||
            r);
    return 3 < n && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FreeCameraInputComponent = void 0;
const Time_1 = require("../../Core/Common/Time"),
    EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    CurveUtils_1 = require("../../Core/Utils/Curve/CurveUtils"),
    Vector2D_1 = require("../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    InputSettings_1 = require("../InputSettings/InputSettings"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    InputMappingsDefine_1 = require("../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerDefine_1 = require("../Ui/TouchFinger/TouchFingerDefine"),
    TouchFingerManager_1 = require("../Ui/TouchFinger/TouchFingerManager"),
    UiLayer_1 = require("../Ui/UiLayer"),
    MOVE_STEP = 10,
    ROTATE_STEP = 3,
    FOV_STEP = 1,
    TWEEN_TIME = 2,
    DRAG_TWEEN_TIME = .8;
let FreeCameraInputComponent = class FreeCameraInputComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.SB1 = void 0, this.MB1 = !1, this.LO1 = {
                Distance: 0,
                IsMoveBySelf: !0
            }, this.wO1 = {
                Distance: 0,
                IsMoveBySelf: !0
            }, this.Bbi = {
                Distance: 0,
                IsMoveBySelf: !0
            }, this.TB1 = 0, this.bB1 = 0, this.RB1 = 0, this.YCo = void 0, this.x8i = void 0, this.P4C =
            Vector2D_1.Vector2D.Create(), this.CanCameraInput = !1, this.xFo = 0, this.PYe = Vector2D_1.Vector2D
            .Create(), this.InputCameraFov = (t, i) => {
                this.InputCameraFieldFov(i * FOV_STEP)
            }, this.InputCameraForward = (t, i) => {
                this.InputCameraMoveForward(i * MOVE_STEP)
            }, this.InputCameraRight = (t, i) => {
                this.InputCameraMoveRight(i * MOVE_STEP)
            }, this.InputCameraUp = (t, i) => {
                this.InputCameraMoveUp(i * MOVE_STEP)
            }, this.InputCameraLookUp = (t, i) => {
                this.InputCameraRotateLookUp(-i * ROTATE_STEP)
            }, this.InputCameraTurn = (t, i) => {
                this.InputCameraRotateTurn(i * ROTATE_STEP)
            }, this.w8i = t => {
                this.CanCameraInput && (this.xFo = Time_1.Time.NowSeconds, this.x8i = t.GetLocalPointInPlane())
            }, this.B8i = t => {
                var i;
                !this.CanCameraInput || 1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() ||
                    InputSettings_1.InputSettings.IsInputKeyDown("RightMouseButton") ? (this.x8i = void 0, this
                        .P4C.Reset()) : (i = this.x8i, this.x8i = t.GetLocalPointInPlane(), i && (t = this.x8i
                        .X - i.X, i = this.x8i.Y - i.Y, this.P4C = Vector2D_1.Vector2D.Create(t, i), 0 !=
                        t && this.InputCameraMoveRight(-t), 0 != i) && this.InputCameraMoveForward(-i))
            }, this.b8i = t => {
                var i, e;
                this.CanCameraInput && (this.P4C.Normalize(0) ? (e = Time_1.Time.NowSeconds - this.xFo, i =
                    MathUtils_1.MathUtils.Clamp(this.P4C.X / e, -this.PYe.X, this.PYe.X), e =
                    MathUtils_1.MathUtils.Clamp(this.P4C.Y / e, -this.PYe.Y, this.PYe.Y), this.wO1
                    .Distance = TWEEN_TIME * i, this.LO1.Distance = TWEEN_TIME * e, this.SB1
                    ?.ReceiveCameraInput(this.LO1, this.wO1, this.Bbi, this.TB1, this.bB1, this.RB1,
                        DRAG_TWEEN_TIME, CurveUtils_1.CurveUtils.CreateCurve(3, .5), !0), this.LWs(),
                    this.x8i = void 0) : this.P4C.Reset())
            }, this.N8i = t => {
                this.CanCameraInput && 0 !== t.scrollAxisValue && this.InputCameraFieldFov(t.scrollAxisValue)
            }, this.Eqt = (t, i) => {
                this.CanCameraInput && 2 === i.TouchType && this.Egt()
            }
    }
    static get Dependencies() {
        return [326]
    }
    OnStart() {
        return this.SB1 = this.Entity.GetComponent(326), this.oRn(), void 0 !== this.SB1
    }
    gk1() {
        0 === this.LO1.Distance && 0 === this.wO1.Distance && 0 === this.Bbi.Distance && 0 === this.TB1 && 0 ===
            this.bB1 && 0 === this.RB1 && (this.MB1 = !1)
    }
    SetIsMoveBySelf(t) {
        this.LO1.IsMoveBySelf = t, this.wO1.IsMoveBySelf = t, this.Bbi.IsMoveBySelf = t
    }
    LWs() {
        this.LO1.Distance = 0, this.wO1.Distance = 0, this.Bbi.Distance = 0, this.TB1 = 0, this.bB1 = 0, this
            .RB1 = 0, this.MB1 = !1
    }
    OnTick(t) {
        this.MB1 && (this.gk1(), this.SB1?.ReceiveCameraInput(this.LO1, this.wO1, this.Bbi, this.TB1, this.bB1,
            this.RB1), this.LWs())
    }
    BindAxes(t) {
        ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxes([InputMappingsDefine_1
                .axisMappings.Zoom, InputMappingsDefine_1.axisMappings.UiIncrease, InputMappingsDefine_1
                .axisMappings.UiReduce
            ], this.InputCameraFov), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.MoveForward, this.InputCameraForward), ControllerHolder_1
            .ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.MoveRight,
                this.InputCameraRight), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.UiMoveForward, this.InputCameraForward), ControllerHolder_1
            .ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight,
                this.InputCameraRight), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(
                InputMappingsDefine_1.axisMappings.LookUp, this.InputCameraLookUp), ControllerHolder_1
            .ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.Turn, this
                .InputCameraTurn), this.YCo = t, this.YCo && (this.YCo.OnPointerBeginDragCallBack.Bind(this
                .w8i), this.YCo.OnPointerDragCallBack.Bind(this.B8i), this.YCo.OnPointerEndDragCallBack.Bind(
                    this.b8i), this.YCo.OnPointerScrollCallBack.Bind(this.N8i)), ControllerHolder_1
            .ControllerHolder.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings
                .Touch1, InputMappingsDefine_1.touchIdMappings.Touch2
            ], this.Eqt)
    }
    UnBindAxes() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxes([InputMappingsDefine_1
                .axisMappings.Zoom, InputMappingsDefine_1.axisMappings.UiIncrease, InputMappingsDefine_1
                .axisMappings.UiReduce
            ], this.InputCameraFov), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.MoveForward, this.InputCameraForward), ControllerHolder_1
            .ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.MoveRight,
                this.InputCameraRight), ControllerHolder_1.ControllerHolder.InputDistributeController
            .UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward, this.InputCameraForward),
            ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1
                .axisMappings.UiMoveRight, this.InputCameraRight), ControllerHolder_1.ControllerHolder
            .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.LookUp, this
                .InputCameraLookUp), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(
                InputMappingsDefine_1.axisMappings.Turn, this.InputCameraTurn), this.YCo && (this.YCo
                .OnPointerBeginDragCallBack.Unbind(), this.YCo.OnPointerDragCallBack.Unbind(), this.YCo
                .OnPointerEndDragCallBack.Unbind(), this.YCo.OnPointerScrollCallBack.Unbind(), this.YCo = void 0
                ), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouches([
                InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2
            ], this.Eqt)
    }
    oRn() {
        this.PYe.X = UiLayer_1.UiLayer.UiRootItem.GetWidth(), this.PYe.Y = UiLayer_1.UiLayer.UiRootItem
            .GetHeight()
    }
    InputCameraMoveForward(t) {
        0 !== t && (this.LO1.Distance = t, this.MB1 = !0)
    }
    InputCameraMoveRight(t) {
        0 !== t && (this.wO1.Distance = t, this.MB1 = !0)
    }
    InputCameraMoveUp(t) {
        0 !== t && (this.Bbi.Distance = t, this.MB1 = !0)
    }
    InputCameraRotateLookUp(t) {
        0 === t && 0 === this.TB1 || (this.TB1 = t, this.MB1 = !0)
    }
    InputCameraRotateTurn(t) {
        0 === t && 0 === this.bB1 || (this.bB1 = t, this.MB1 = !0)
    }
    InputCameraFieldFov(t) {
        0 !== t && (this.RB1 = t, this.MB1 = !0)
    }
    SetUpMoveByWorld() {
        this.Bbi.IsMoveBySelf = !1
    }
    SetForwardMoveByWorld() {
        this.LO1.IsMoveBySelf = !1
    }
    SetRightMoveByWorld() {
        this.wO1.IsMoveBySelf = !1
    }
    Egt() {
        var t;
        this.CanCameraInput && 1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount() && (t =
            TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1
                .EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two), this.InputCameraFieldFov(t))
    }
    ResetInputData() {
        this.LO1.Distance = 0, this.wO1.Distance = 0, this.Bbi.Distance = 0, this.TB1 = 0, this.bB1 = 0, this
            .RB1 = 0, this.MB1 = !1, this.SB1?.ResetToInit()
    }
};
FreeCameraInputComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(327)], FreeCameraInputComponent),
    exports.FreeCameraInputComponent = FreeCameraInputComponent;
//# sourceMappingURL=FreeCameraInputComponent.js.map
