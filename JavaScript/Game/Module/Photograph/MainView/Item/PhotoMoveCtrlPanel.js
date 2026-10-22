"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoMoveCtrlPanel = void 0;
const UE = require("ue");
PhotoCameraUtil_1 = require("../../../../Camera/FightCameraController/SpecialGameplay/PhotoCamera/PhotoCameraUtil");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
PhotoJoystickPanel_1 = require("./PhotoJoystickPanel");
MOVE_AXIS_VALUE = 1;
class PhotoMoveCtrlPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yil = void 0;
        this.cCM = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetItem(7).GetOwner();
        this.cCM = new PhotoJoystickPanel_1.PhotoJoystickPanel, await this.cCM.NewByRootActorAsync(t; this.RootItem);
        this.cCM.SetEnable(!0)
    }
    OnStart()
    {
        this.dCM(4, InputMappingsDefine_1.axisMappings.PhotoMoveForward, MOVE_AXIS_VALUE);
        this.dCM(5, InputMappingsDefine_1.axisMappings.PhotoMoveForward, -MOVE_AXIS_VALUE);
        this.dCM(2, InputMappingsDefine_1.axisMappings.PhotoMoveRight, -MOVE_AXIS_VALUE);
        this.dCM(3, InputMappingsDefine_1.axisMappings.PhotoMoveRight, MOVE_AXIS_VALUE);
        this.dCM(0, InputMappingsDefine_1.axisMappings.PhotoMoveUp, MOVE_AXIS_VALUE);
        this.dCM(1, InputMappingsDefine_1.axisMappings.PhotoMoveUp, -MOVE_AXIS_VALUE)
    }
    TickJoystick(t)
    {
        this.cCM?.Tick(t)
    }
    RefreshByMode(t)
    {
        t = PhotoCameraUtil_1.PhotoCameraUtil.IsModeAllowCharacterMove(t);
        t ? (this.GetItem(6)?.SetUIActive(!0); this.cCM?.ShowBattleVisibleChildView()) : (this.cCM?.HideBattleVisibleChildView(); this.GetItem(6)?.SetUIActive(!1));
        this.GetItem(8)?.SetUIActive(!t)
    }
    OnBeforeDestroy()
    {
        this.cCM?.Reset();
        this.cCM = void 0;
        this.mCM(4);
        this.mCM(5);
        this.mCM(2);
        this.mCM(3);
        this.mCM(0);
        this.mCM(1);
        this.yil.MoveForwardInputValue = 0;
        this.yil.MoveRightInputValue = 0;
        this.yil.MoveUpInputValue = 0
    }
    dCM(t, i, e)
    {
        t = this.GetButton(t);
        t && (t.OnPointDownCallBack.Bind(() =>
        {
            this.gCM(i, e)
        }), t.OnPointUpCallBack.Bind(() =>
        {
            this.fCM(i)
        }), t.OnPointCancelCallBack.Bind(() =>
        {
            this.fCM(i)
        }))
    }
    gCM(t, i)
    {
        t === InputMappingsDefine_1.axisMappings.PhotoMoveForward ? this.yil.MoveForwardInputValue = i : t === InputMappingsDefine_1.axisMappings.PhotoMoveRight ? this.yil.MoveRightInputValue = i : t === InputMappingsDefine_1.axisMappings.PhotoMoveUp && (this.yil.MoveUpInputValue = i)
    }
    fCM(t)
    {
        this.gCM(t, 0), InputDistributeController_1.InputDistributeController.InputAxis(t, 0)
    }
    mCM(t)
    {
        t = this.GetButton(t);
        t && (t.OnPointDownCallBack.Unbind(), t.OnPointUpCallBack.Unbind(), t.OnPointCancelCallBack.Unbind())
    }
    SetViewModel(t)
    {
        this.yil = t
    }
}
exports.PhotoMoveCtrlPanel = PhotoMoveCtrlPanel;
//# sourceMappingURL=PhotoMoveCtrlPanel.js.map
