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
        this.NZS = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetItem(7).GetOwner();
        this.NZS = new PhotoJoystickPanel_1.PhotoJoystickPanel, await this.NZS.NewByRootActorAsync(t; this.RootItem);
        this.NZS.SetEnable(!0)
    }
    OnStart()
    {
        this.VZS(4, InputMappingsDefine_1.axisMappings.PhotoMoveForward, MOVE_AXIS_VALUE);
        this.VZS(5, InputMappingsDefine_1.axisMappings.PhotoMoveForward, -MOVE_AXIS_VALUE);
        this.VZS(2, InputMappingsDefine_1.axisMappings.PhotoMoveRight, -MOVE_AXIS_VALUE);
        this.VZS(3, InputMappingsDefine_1.axisMappings.PhotoMoveRight, MOVE_AXIS_VALUE);
        this.VZS(0, InputMappingsDefine_1.axisMappings.PhotoMoveUp, MOVE_AXIS_VALUE);
        this.VZS(1, InputMappingsDefine_1.axisMappings.PhotoMoveUp, -MOVE_AXIS_VALUE)
    }
    TickJoystick(t)
    {
        this.NZS?.Tick(t)
    }
    RefreshByMode(t)
    {
        t = PhotoCameraUtil_1.PhotoCameraUtil.IsModeAllowCharacterMove(t);
        t ? (this.GetItem(6)?.SetUIActive(!0); this.NZS?.ShowBattleVisibleChildView()) : (this.NZS?.HideBattleVisibleChildView(); this.GetItem(6)?.SetUIActive(!1));
        this.GetItem(8)?.SetUIActive(!t)
    }
    OnBeforeDestroy()
    {
        this.NZS?.Reset();
        this.NZS = void 0;
        this.HZS(4);
        this.HZS(5);
        this.HZS(2);
        this.HZS(3);
        this.HZS(0);
        this.HZS(1);
        this.yil.MoveForwardInputValue = 0;
        this.yil.MoveRightInputValue = 0;
        this.yil.MoveUpInputValue = 0
    }
    VZS(t, i, e)
    {
        t = this.GetButton(t);
        t && (t.OnPointDownCallBack.Bind(() =>
        {
            this.jZS(i, e)
        }), t.OnPointUpCallBack.Bind(() =>
        {
            this.$ZS(i)
        }), t.OnPointCancelCallBack.Bind(() =>
        {
            this.$ZS(i)
        }))
    }
    jZS(t, i)
    {
        t === InputMappingsDefine_1.axisMappings.PhotoMoveForward ? this.yil.MoveForwardInputValue = i : t === InputMappingsDefine_1.axisMappings.PhotoMoveRight ? this.yil.MoveRightInputValue = i : t === InputMappingsDefine_1.axisMappings.PhotoMoveUp && (this.yil.MoveUpInputValue = i)
    }
    $ZS(t)
    {
        this.jZS(t, 0), InputDistributeController_1.InputDistributeController.InputAxis(t, 0)
    }
    HZS(t)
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
