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
        this.Npy = void 0;
        this.Vpy = void 0;
        this.Hpy = void 0;
        this.Wst = void 0;
        this.RpS = void 0;
        this.lgu = () =>
        {
            this.Hwc()
        };
        this.LpS = (t, i) =>
        {
            this.wpS(!i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.Npy = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this.Npy.CreateThenShowByActorAsync(this.GetButton(0).GetOwner());
        this.Vpy = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this.Vpy.CreateThenShowByActorAsync(this.GetButton(1).GetOwner());
        this.Hpy = new SwordControlGroundAttackButton_1.SwordControlGroundAttackButton, await this.Hpy.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnStart()
    {
        this.Npy.OnPressCallback = () => this.jpy();
        this.Npy.OnReleaseCallback = () => this.jpy();
        this.Vpy.OnPressCallback = () => this.jpy();
        this.Vpy.OnReleaseCallback = () => this.jpy();
        this.Hpy?.SetInteractive(!0);
        this.Hwc(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu)
    }
    OnBeforeDestroy()
    {
        this.Npy?.Destroy();
        this.Npy = void 0;
        this.Vpy?.Destroy();
        this.Vpy = void 0;
        this.Hpy?.Destroy();
        this.Hpy = void 0;
        this.bpS(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu);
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
        this.Wst !== t && (this.bpS(); this.Wst = t; this.PpS());
        this.DpS()
    }
    PpS()
    {
        var t = this.Wst?.GameplayTagComponent;
        t && (this.RpS = t.ListenForTagAddOrRemove(HIDE_ATTACK_BTN_TAG_ID; this.LpS))
    }
    bpS()
    {
        this.RpS?.EndTask();
        this.RpS = void 0
    }
    DpS()
    {
        var t = this.Wst?.GameplayTagComponent?.HasTag(HIDE_ATTACK_BTN_TAG_ID) ?? !1;
        this.wpS(!t)
    }
    wpS(t)
    {
        this.GetItem(2)?.SetUIActive(t)
    }
    jpy()
    {
        var t = this.Npy?.IsPressed ?? !1;
        i = this.Vpy?.IsPressed ?? !1;
        let e = 0;
        t && !i ? e = -1 : i && !t && (e = 1), InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, e, !1)
    }
}
exports.SwordControlFlightView = SwordControlFlightView;
//# sourceMappingURL=SwordControlFlightView.js.map
