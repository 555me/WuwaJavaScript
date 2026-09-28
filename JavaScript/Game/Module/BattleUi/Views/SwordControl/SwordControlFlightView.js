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
        this.lfy = void 0;
        this._fy = void 0;
        this.ufy = void 0;
        this.Wst = void 0;
        this.YoS = void 0;
        this.lgu = () =>
        {
            this.Hwc()
        };
        this.zoS = (t, i) =>
        {
            this.JoS(!i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.lfy = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this.lfy.CreateThenShowByActorAsync(this.GetButton(0).GetOwner());
        this._fy = new SwordControlFlightDirectionButton_1.SwordControlFlightDirectionButton, await this._fy.CreateThenShowByActorAsync(this.GetButton(1).GetOwner());
        this.ufy = new SwordControlGroundAttackButton_1.SwordControlGroundAttackButton, await this.ufy.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnStart()
    {
        this.lfy.OnPressCallback = () => this.cfy();
        this.lfy.OnReleaseCallback = () => this.cfy();
        this._fy.OnPressCallback = () => this.cfy();
        this._fy.OnReleaseCallback = () => this.cfy();
        this.ufy?.SetInteractive(!0);
        this.Hwc(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu)
    }
    OnBeforeDestroy()
    {
        this.lfy?.Destroy();
        this.lfy = void 0;
        this._fy?.Destroy();
        this._fy = void 0;
        this.ufy?.Destroy();
        this.ufy = void 0;
        this.ZoS(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged; this.lgu);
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
        this.Wst !== t && (this.ZoS(); this.Wst = t; this.enS());
        this.tnS()
    }
    enS()
    {
        var t = this.Wst?.GameplayTagComponent;
        t && (this.YoS = t.ListenForTagAddOrRemove(HIDE_ATTACK_BTN_TAG_ID; this.zoS))
    }
    ZoS()
    {
        this.YoS?.EndTask();
        this.YoS = void 0
    }
    tnS()
    {
        var t = this.Wst?.GameplayTagComponent?.HasTag(HIDE_ATTACK_BTN_TAG_ID) ?? !1;
        this.JoS(!t)
    }
    JoS(t)
    {
        this.GetItem(2)?.SetUIActive(t)
    }
    cfy()
    {
        var t = this.lfy?.IsPressed ?? !1;
        i = this._fy?.IsPressed ?? !1;
        let e = 0;
        t && !i ? e = -1 : i && !t && (e = 1), InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, e, !1)
    }
}
exports.SwordControlFlightView = SwordControlFlightView;
//# sourceMappingURL=SwordControlFlightView.js.map
