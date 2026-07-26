"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwordControlFlightView = void 0;
const UE = require("ue");
InputController_1 = require("../../../../Input/InputController");
InputEnums_1 = require("../../../../Input/InputEnums");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
SwordControlFlightDirectionButton_1 = require("./SwordControlFlightDirectionButton");
SwordControlGroundAttackButton_1 = require("./SwordControlGroundAttackButton");
HIDE_BATTLE_UI_CHILDERN_LIST = [9, 10, 12];
class SwordControlFlightView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.GXv = void 0;
        this.qXv = void 0;
        this.OXv = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIButtonComponent]]
    }
    async OnBeforeStartAsync()
    {
        this.GXv = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this.GXv.CreateThenShowByActorAsync(this.GetButton(0).GetOwner());
        this.qXv = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this.qXv.CreateThenShowByActorAsync(this.GetButton(1).GetOwner());
        this.OXv = new SwordControlGroundAttackButton_1.SwordControlGroundAttackButton, await this.OXv.CreateThenShowByActorAsync(this.GetButton(2).GetOwner())
    }
    OnStart()
    {
        this.GXv.OnPressCallback = () => this.FXv();
        this.GXv.OnReleaseCallback = () => this.FXv();
        this.qXv.OnPressCallback = () => this.FXv();
        this.qXv.OnReleaseCallback = () => this.FXv();
        this.OXv?.SetInteractive(!0)
    }
    OnBeforeDestroy()
    {
        this.GXv?.Destroy();
        this.GXv = void 0;
        this.qXv?.Destroy();
        this.qXv = void 0;
        this.OXv?.Destroy();
        this.OXv = void 0
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, HIDE_BATTLE_UI_CHILDERN_LIST, !1)
    }
    OnAfterHide()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, HIDE_BATTLE_UI_CHILDERN_LIST, !0)
    }
    FXv()
    {
        var t = this.GXv?.IsPressed ?? !1;
        i = this.qXv?.IsPressed ?? !1;
        let o = 0;
        t && !i ? o = -1 : i && !t && (o = 1), InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, o, !1)
    }
}
exports.SwordControlFlightView = SwordControlFlightView;
//# sourceMappingURL=SwordControlFlightView.js.map
