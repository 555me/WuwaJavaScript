"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoCameraView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
PhotographController_1 = require("../../Photograph/PhotographController");
DRAG_ROTATE_RATE = .1;
FOV_AXIS_VALUE = 1;
MOVE_AXIS_VALUE = 1;
class PhotoCameraView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.Xcy = 0;
        this.edy = 0;
        this.tdy = 0;
        this.bzt = !1;
        this.idy = 0;
        this.rdy = 0;
        this.Igt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, MOVE_AXIS_VALUE)
        };
        this.Sgt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, -MOVE_AXIS_VALUE)
        };
        this.ody = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, 0)
        };
        this.Rgt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, MOVE_AXIS_VALUE)
        };
        this.Lgt = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, -MOVE_AXIS_VALUE)
        };
        this.ndy = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, 0)
        };
        this.UBp = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, MOVE_AXIS_VALUE)
        };
        this.xBp = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, -MOVE_AXIS_VALUE)
        };
        this.sdy = () =>
        {
            InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, 0)
        };
        this.qQi = () =>
        {
            this.Xcy = FOV_AXIS_VALUE
        };
        this.kQi = () =>
        {
            this.Xcy = -FOV_AXIS_VALUE
        };
        this.ady = () =>
        {
            this.Xcy = 0, InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0)
        };
        this.hdy = t =>
        {
            var i = this.ldy();
            i && (i.VirtualCamera.Fov = t)
        };
        this.O8i = (t, i) =>
        {
            0 !== i && Info_1.Info.IsInGamepad() && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i)
        };
        this.k8i = (t, i) =>
        {
            0 !== i && Info_1.Info.IsInGamepad() && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, -i)
        };
        this.vWi = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, i)
        };
        this.MWi = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, i)
        };
        this.lYp = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, i)
        };
        this.q8i = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch, -i)
        };
        this.G8i = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw, i)
        };
        this.tIv = (t, i) =>
        {
            0 !== i && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoRoll, i)
        };
        this.Pgt = t =>
        {
            t && (this.bzt = !0; this.idy = t.pointerPosition.X; this.rdy = t.pointerPosition.Y)
        };
        this.bQi = t =>
        {
            t && this.bzt && (t = t.pointerPosition; this.edy += -(t.Y - this.rdy) * DRAG_ROTATE_RATE; this.tdy += -(this.idy - t.X) * DRAG_ROTATE_RATE; this.idy = t.X; this.rdy = t.Y)
        };
        this.xgt = () =>
        {
            this.bzt = !1
        };
        this._dy = () =>
        {
            this.udy();
            this.cdy(this.ldy()?.CurrentMode)
        };
        this.QQi = () =>
        {
            this.CloseMe()
        };
        this.ddy = t =>
        {
            1 !== t ? this.cdy(this.ldy()?.CurrentMode) : (this.cdy(0); this.ldy()?.SwitchMode(0))
        };
        this.mdy = t =>
        {
            1 !== t ? this.cdy(this.ldy()?.CurrentMode) : (this.cdy(1); this.ldy()?.SwitchMode(1))
        };
        this.gdy = t =>
        {
            1 !== t ? this.cdy(this.ldy()?.CurrentMode) : (this.cdy(2); this.ldy()?.SwitchMode(2))
        };
        this.fdy = t =>
        {
            t = 1 === t ? 3 : 0;
            this.cdy(t);
            this.ldy()?.SwitchMode(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UISprite], [7, UE.UIButtonComponent], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UISliderComponent], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIDraggableComponent], [14, UE.UIButtonComponent], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIButtonComponent], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIButtonComponent], [22, UE.UIButtonComponent], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UIDraggableComponent], [27, UE.UIExtendToggle], [28, UE.UIButtonComponent], [29, UE.UIExtendToggle], [30, UE.UIExtendToggle], [31, UE.UIExtendToggle]];
        this.BtnBindInfo = [[9;
this.QQi], [29;
this.ddy], [30;
this.mdy], [31;
this.gdy], [27;
this.fdy]]
    }
    OnStart()
    {
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.EnterPhotoCamera(0), PhotographController_1.PhotographController.CloseBlackScreen();
        this.ldy()?.SetModeChangedCallback(this._dy);
        this.cdy(0)
    }
    OnBeforeDestroy()
    {
        this.ldy()?.SetModeChangedCallback(void 0), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent.ExitPhotoCamera()
    }
    OnAddEventListener()
    {
        var t = this.GetButton(0);
        i = this.GetButton(1);
        s = this.GetButton(2);
        e = this.GetButton(3);
        n = this.GetButton(21);
        r = this.GetButton(22);
        p = this.GetButton(4);
        h = this.GetButton(5);
        o = this.GetSlider(10);
        u = this.GetDraggable(13);
        t.OnPointDownCallBack.Bind(this.Igt), t.OnPointUpCallBack.Bind(this.ody), t.OnPointCancelCallBack.Bind(this.ody), i.OnPointDownCallBack.Bind(this.Sgt), i.OnPointUpCallBack.Bind(this.ody), i.OnPointCancelCallBack.Bind(this.ody), s.OnPointDownCallBack.Bind(this.Lgt), s.OnPointUpCallBack.Bind(this.ndy), s.OnPointCancelCallBack.Bind(this.ndy), e.OnPointDownCallBack.Bind(this.Rgt), e.OnPointUpCallBack.Bind(this.ndy), e.OnPointCancelCallBack.Bind(this.ndy), n.OnPointDownCallBack.Bind(this.UBp), n.OnPointUpCallBack.Bind(this.sdy), n.OnPointCancelCallBack.Bind(this.sdy), r.OnPointDownCallBack.Bind(this.xBp), r.OnPointUpCallBack.Bind(this.sdy), r.OnPointCancelCallBack.Bind(this.sdy), p.OnPointDownCallBack.Bind(this.qQi), p.OnPointUpCallBack.Bind(this.ady), p.OnPointCancelCallBack.Bind(this.ady), h.OnPointDownCallBack.Bind(this.kQi), h.OnPointUpCallBack.Bind(this.ady), h.OnPointCancelCallBack.Bind(this.ady), o.OnValueChangeCb.Bind(this.hdy), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate; this.tIv), u.OnPointerBeginDragCallBack.Bind(this.Pgt), u.OnPointerDownCallBack.Bind(this.Pgt), u.OnPointerDragCallBack.Bind(this.bQi), u.OnPointerEndDragCallBack.Bind(this.xgt), u.OnPointerUpCallBack.Bind(this.xgt)
    }
    OnRemoveEventListener()
    {
        this.GetButton(0).OnPointDownCallBack.Unbind();
        this.GetButton(0).OnPointUpCallBack.Unbind();
        this.GetButton(1).OnPointDownCallBack.Unbind();
        this.GetButton(1).OnPointUpCallBack.Unbind();
        this.GetButton(2).OnPointDownCallBack.Unbind();
        this.GetButton(2).OnPointUpCallBack.Unbind();
        this.GetButton(3).OnPointDownCallBack.Unbind();
        this.GetButton(3).OnPointUpCallBack.Unbind();
        this.GetButton(21).OnPointDownCallBack.Unbind();
        this.GetButton(21).OnPointUpCallBack.Unbind();
        this.GetButton(22).OnPointDownCallBack.Unbind();
        this.GetButton(22).OnPointUpCallBack.Unbind();
        this.GetButton(4).OnPointDownCallBack.Unbind();
        this.GetButton(4).OnPointUpCallBack.Unbind();
        this.GetButton(5).OnPointDownCallBack.Unbind();
        this.GetButton(5).OnPointUpCallBack.Unbind();
        this.GetSlider(10).OnValueChangeCb.Unbind(), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiIncrease; this.O8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiReduce; this.k8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveForward; this.vWi), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiMoveRight; this.MWi), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookUp; this.q8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiTurn; this.G8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiLookInOut; this.lYp), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiCamRotate; this.tIv);
        var t = this.GetDraggable(13);
        t.OnPointerBeginDragCallBack.Unbind(), t.OnPointerDownCallBack.Unbind(), t.OnPointerDragCallBack.Unbind(), t.OnPointerEndDragCallBack.Unbind(), t.OnPointerUpCallBack.Unbind();
        this.Cdy()
    }
    OnTick(t)
    {
        0 !== this.Xcy && InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov; this.Xcy);
        0 === this.edy && 0 === this.tdy || (InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoPitch; this.edy), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoYaw; this.tdy); this.edy = 0; this.tdy = 0)
    }
    Cdy()
    {
        this.Xcy = 0;
        this.edy = 0;
        this.tdy = 0, InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveForward, 0), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveRight, 0), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoMoveUp, 0), InputDistributeController_1.InputDistributeController.InputAxis(InputMappingsDefine_1.axisMappings.PhotoFov, 0)
    }
    ldy()
    {
        return ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraSpecialGameplayController.GetCurrentGameplay()
    }
    udy()
    {
        var t;
        i = this.ldy();
        s = i?.CurrentConfig;
        s && ((t = this.GetSlider(10)).SetMinValue(s.CommonConfig.FovRange.X, !1, !1); t.SetMaxValue(s.CommonConfig.FovRange.Y, !1, !1); t.SetValue(i.VirtualCamera.Fov, !1))
    }
    cdy(t)
    {
        var i, s;
        void 0 !== t && (i = 0 === t || 3 === t; this.GetExtendToggle(29)?.SetToggleState(this.pdy(i), !1); this.GetExtendToggle(30)?.SetToggleState(this.pdy(1 === t), !1); this.GetExtendToggle(31)?.SetToggleState(this.pdy(2 === t), !1), (s = this.GetExtendToggle(27))?.SetToggleState(this.pdy(3 === t), !1), s?.RootUIComp.SetUIActive(i))
    }
    pdy(t)
    {
        return t ? 1 : 0
    }
}
exports.PhotoCameraView = PhotoCameraView;
//# sourceMappingURL=PhotoCameraView.js.map
