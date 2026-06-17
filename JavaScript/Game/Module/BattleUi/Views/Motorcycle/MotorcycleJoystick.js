"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleJoystick = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    InputController_1 = require("../../../../Input/InputController"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer"),
    CHECK_IN_TOUCH_INTERVAL = 500,
    MASK_AREA_MAX_X = 400,
    MASK_AREA_MAX_Y = 400,
    YAW_MAX = 30;
class MotorcycleJoystick extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.Eah = new BattleUiTweenAnimPlayer_1
            .BattleUiTweenAnimPlayer, this.H_t = void 0, this.ITa = void 0, this.TTa = void 0, this.Q_t =
            Vector2D_1.Vector2D.Create(0, 0), this.X_t = 0, this.Y_t = Vector_1.Vector.Create(), this.J_t =
            Vector_1.Vector.Create(0, 0, 0), this.TargetVector = Vector_1.Vector.Create(0, 0, 0), this.Z_t =
            Rotator_1.Rotator.Create(), this.IsDynamicJoystick = !1, this.LTa = 0, this.Atf = .5, this.Dtf =
            200, this.JoystickTouchId = -1, this.eut = !1, this.R$e = void 0, this.tut = !1, this.aut = 0, this
            .DTa = !1, this.JoystickVisible = !1, this.gSg = 0, this.hut = t => {
                this.lut(t) && this.IsDynamicJoystick && this.tut && InputDistributeController_1
                    .InputDistributeController.IsAllowFightMoveInput() && (Log_1.Log.CheckInfo() && Log_1.Log
                        .Info("Battle", 17, "[摩托车]动态摇杆开始拖动立即响应输入", ["Position", this.Y_t]), this._ut(this.Y_t))
            }, this.uut = t => {
                this.lut(t)
            }, this.cut = t => {
                this.JoystickTouchId = t.pointerID;
                var t = t.GetLocalPointInPlane();
                this.Y_t.X = t.X, this.Y_t.Y = t.Y, this.tut = !0, this.Utf(), ModelManager_1.ModelManager
                    .BattleUiModel.MotorcycleData.IsPressJoyStick = !0, this.eut = !0, this.DTa && (this.RTa(),
                        this.TTa?.SetUIActive(!0)), this.IsDynamicJoystick && (this.J_t.X = this.Y_t.X, this.J_t
                        .Y = this.Y_t.Y, this.Q_t.Set(this.J_t.X, this.J_t.Y), t = this.Q_t.ToUeVector2D(), this
                        .ITa.SetAnchorOffset(t)), this.Eah.PlayTweenAnim(9), ModelManager_1.ModelManager
                    .BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17,
                        "JoystickPress", ["", this.JoystickTouchId], ["", this.Y_t]), this.Y_t.IsZero() || this
                    ._ut(this.Y_t)
            }, this.mut = () => {
                this.dut(), this.Eah.PlayTweenAnim(10)
            }, this.OnDynamicChanged = t => {
                this.IsDynamicJoystick = t, this.IsDynamicJoystick || (this.J_t.Set(0, 0, 0), this.Q_t.Set(this
                    .J_t.X, this.J_t.Y)), this.Utf()
            }, this.UTa = () => {
                this.UpdateJoystickVisible()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart(), this.ParentUiItem = this.OpenParam, this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.Eah.InitTweenAnim(5, this.GetItem(5)), this.Eah
            .InitTweenAnim(7, this.GetItem(7)), this.Eah.InitTweenAnim(6, this.GetItem(6)), this.Eah
            .InitTweenAnim(8, this.GetItem(8)), this.Eah.InitTweenAnim(9, this.GetItem(9)), this.Eah
            .InitTweenAnim(10, this.GetItem(10)), this.H_t = this.GetRootActor()
            .GetComponentByClass(UE.UIDraggableComponent.StaticClass()), this.Ore(), this.ITa = this.GetItem(2),
            this.TTa = this.GetItem(4), this.R$e = Global_1.Global.CharacterController, this.IsDynamicJoystick =
            ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.GetIsDynamicJoystick(), this.LTa =
            CommonParamById_1.configCommonParamById.GetFloatConfig("MaskAreaEnableRootX"), this.Atf =
            CommonParamById_1.configCommonParamById.GetFloatConfig("MotorcycleJoystickMidRate"), this.Dtf =
            CommonParamById_1.configCommonParamById.GetFloatConfig("MotorcycleJoystickRadius"), this
            .UpdateJoystickVisible(), this.Utf()
    }
    OnAfterShow() {
        var t, i;
        this.SPe?.PlayLevelSequenceByName("Start"), this.RootItem && this.ParentUiItem && 0 < this.LTa ? (t =
            this.ParentUiItem.GetWidth(), i = this.RootItem.GetAnchorOffsetX(), this.DTa = 0 < t && i / t <
            this.LTa) : this.DTa = !1, this.DTa || this.TTa?.SetUIActive(!1)
    }
    OnBeforeHide() {
        this.SPe?.PlayLevelSequenceByName("Close")
    }
    OnBeforeDestroy() {
        this.R$e = void 0, this.tut = !1, ModelManager_1.ModelManager.BattleUiModel.MotorcycleData
            .IsPressJoyStick = !1, this.kre()
    }
    Ore() {
        var t = this.H_t;
        t.OnPointerDownCallBack.Bind(t => {
            this.cut(t)
        }), t.OnPointerBeginDragCallBack.Bind(t => {
            this.hut(t)
        }), t.OnPointerDragCallBack.Bind(t => {
            this.uut(t)
        }), t.OnPointerEndDragCallBack.Bind(t => {
            this.mut()
        }), t.OnPointerUpCallBack.Bind(t => {
            this.mut()
        }), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetMotorcycleJoystickMode, this
            .OnDynamicChanged), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddCallback(40, this
            .UTa)
    }
    kre() {
        var t = this.H_t;
        t.OnPointerDownCallBack.Unbind(), t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDragCallBack
            .Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind(), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnSetMotorcycleJoystickMode, this.OnDynamicChanged),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveCallback(40, this.UTa)
    }
    Tick(t) {
        this.JoystickTouchId < 0 || (this.gut(), this.eut ? (ModelManager_1.ModelManager.BattleUiModel
            .MotorcycleData.IsDriving || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                "[摩托车]不在驾驶中，停止摇杆"), this.dut()), this.tut && (InputDistributeController_1
                .InputDistributeController.IsAllowFightMoveInput() ? (Log_1.Log.CheckDebug() && Log_1
                    .Log.Debug("Battle", 17, "[摩托车]手指滑动摇杆", ["Position", this.Y_t]), this._ut(this.Y_t)
                    ) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                    "[摩托车]手指滑动摇杆时不允许战斗输入,摇杆置回原点"), this._ut(this.J_t)))) : this.dut())
    }
    gut() {
        Time_1.Time.Now < this.aut || (this.aut = Time_1.Time.Now + CHECK_IN_TOUCH_INTERVAL, this.eut = this.R$e
            .IsInTouch(this.JoystickTouchId))
    }
    lut(t) {
        return !!this.eut && (t.pointerID !== this.JoystickTouchId ? (ModelManager_1.ModelManager.BattleUiModel
            .IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17,
                "JoystickDrag No CurTouchId", ["", this.JoystickTouchId]), !1) : (t = t
            .GetLocalPointInPlane(), this.Y_t.X = t.X, this.Y_t.Y = t.Y, this.RTa(), ModelManager_1
            .ModelManager.BattleUiModel.IsOpenJoystickLog && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Battle", 17, "JoystickDrag", ["", this.JoystickTouchId], ["", this.Y_t]), !0))
    }
    _ut(t, i = !0) {
        t.Subtraction(this.J_t, this.TargetVector), this.TargetVector.IsNearlyZero(.001) && this.TargetVector
            .Reset(), this.SetInputAxis(this.TargetVector, i)
    }
    RTa() {
        var t;
        this.DTa && (this.Q_t.Set(Math.min(this.Y_t.X, MASK_AREA_MAX_X), Math.min(this.Y_t.Y, MASK_AREA_MAX_Y)),
            t = this.Q_t.ToUeVector2D(), this.TTa.SetAnchorOffset(t))
    }
    dut() {
        this._ut(this.J_t, !1), this.JoystickTouchId = -1, this.eut = !1, this.tut = !1, this.Utf(),
            ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsPressJoyStick = !1, this.TTa
            ?.SetUIActive(!1)
    }
    SetInputAxis(i, t) {
        if (this.JoystickVisible && t && !i.Equality(Vector_1.Vector.ZeroVectorProxy)) {
            let t = i.X / this.Dtf;
            1 < t ? t = 1 : t < -1 && (t = -1), t >= this.Atf ? (this.xtf(2), this.Z_t.Yaw = (t - this.Atf) * -
                    YAW_MAX) : t <= -this.Atf ? (this.xtf(1), this.Z_t.Yaw = (-this.Atf - t) * YAW_MAX) : (this
                    .xtf(0), this.Z_t.Yaw = 0), this.GetItem(0)
                .SetUIRelativeRotation(this.Z_t.ToUeRotator()), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Battle", 17, "[摩托车]开始进行调用InputController输入逻辑", ["resultX", t]), InputController_1
                .InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, t)
        } else this.xtf(0), this.Z_t.Yaw = 0, this.GetItem(0)
            .SetUIRelativeRotation(this.Z_t.ToUeRotator()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle",
                17, "[摩托车]摇杆移回原位，开始进行调用InputController输入逻辑"), InputController_1.InputController.InputAxis(
                InputEnums_1.EInputAxis.MoveRight, 0)
    }
    xtf(t) {
        var i;
        this.X_t !== t && (i = this.X_t, this.X_t = t, 1 === this.X_t ? this.CSg(7) : 2 === this.X_t ? this.CSg(
            5) : 1 === i ? this.CSg(8) : 2 === i && this.CSg(6))
    }
    CSg(t) {
        0 < this.gSg && this.Eah.StopTweenAnim(this.gSg), this.gSg = t, this.Eah.PlayTweenAnim(t), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Battle", 17, "[摩托车]摇杆播放Tween动画", ["", t])
    }
    Utf() {
        this.tut ? this.RootItem.SetAlpha(1) : this.IsDynamicJoystick ? this.RootItem.SetAlpha(0) : this
            .RootItem.SetAlpha(.5)
    }
    UpdateJoystickVisible() {
        this.JoystickVisible = ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.GetChildVisible(40) ??
            !1, this.ITa?.SetUIActive(this.JoystickVisible)
    }
    SetEnable(t) {
        this.SetActive(t)
    }
}
exports.MotorcycleJoystick = MotorcycleJoystick;
//# sourceMappingURL=MotorcycleJoystick.js.map
