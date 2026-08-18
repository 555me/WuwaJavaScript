"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwordControlFlightView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
InputController_1 = require("../../../../Input/InputController");
InputEnums_1 = require("../../../../Input/InputEnums");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
SwordControlFlightDirectionButton_1 = require("./SwordControlFlightDirectionButton");
SwordControlGroundAttackButton_1 = require("./SwordControlGroundAttackButton");
HIDE_BATTLE_UI_CHILDERN_LIST = [9, 10, 12];
HIDE_ATTACK_BTN_TAG_ID = -1823030825;
class SwordControlFlightView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.GXv = void 0;
        this.qXv = void 0;
        this.OXv = void 0;
        this.Wst = void 0;
        this.U0y = void 0;
        this.lgu = () =>
        {
            this.Hwc()
        };
        this.x0y = (t, i) =>
        {
            this.B0y(!i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.GXv = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this.GXv.CreateThenShowByActorAsync(this.GetButton(0).GetOwner());
        this.qXv = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this.qXv.CreateThenShowByActorAsync(this.GetButton(1).GetOwner());
        this.OXv = new SwordControlGroundAttackButton_1.SwordControlGroundAttackButton, await this.OXv.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnStart()
    {
        this.GXv.OnPressCallback = () => this.FXv();
        this.GXv.OnReleaseCallback = () => this.FXv();
        this.qXv.OnPressCallback = () => this.FXv();
        this.qXv.OnReleaseCallback = () => this.FXv();
        this.OXv?.SetInteractive(!0);
        this.Hwc(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu)
    }
    OnBeforeDestroy()
    {
        this.GXv?.Destroy();
        this.GXv = void 0;
        this.qXv?.Destroy();
        this.qXv = void 0;
        this.OXv?.Destroy();
        this.OXv = void 0;
        this.k0y(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu);
        this.Wst = void 0
    }
    OnBeforeShow()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, HIDE_BATTLE_UI_CHILDERN_LIST, !1)
    }
    OnAfterHide()
    {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(8, HIDE_BATTLE_UI_CHILDERN_LIST, !0)
    }
    Hwc()
    {
        var t = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        this.Wst !== t && (this.k0y(); this.Wst = t; this.G0y());
        this.q0y()
    }
    G0y()
    {
        var t = this.Wst?.GameplayTagComponent;
        t && (this.U0y = t.ListenForTagAddOrRemove(HIDE_ATTACK_BTN_TAG_ID; this.x0y))
    }
    k0y()
    {
        this.U0y?.EndTask();
        this.U0y = void 0
    }
    q0y()
    {
        var t = this.Wst?.GameplayTagComponent?.HasTag(HIDE_ATTACK_BTN_TAG_ID) ?? !1;
        this.B0y(!t)
    }
    B0y(t)
    {
        this.GetItem(2)?.SetUIActive(t)
    }
    FXv()
    {
        var t = this.GXv?.IsPressed ?? !1;
        i = this.qXv?.IsPressed ?? !1;
        let e = 0;
        t && !i ? e = -1 : i && !t && (e = 1), InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, e, !1)
    }
}
exports.SwordControlFlightView = SwordControlFlightView;
//# sourceMappingURL=SwordControlFlightView.js.map
