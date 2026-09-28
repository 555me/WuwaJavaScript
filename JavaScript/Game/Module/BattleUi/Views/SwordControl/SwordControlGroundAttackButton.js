"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwordControlGroundAttackButton = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
InputEnums_1 = require("../../../../Input/InputEnums");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
BattleUiNiagaraItem_1 = require("../BattleUiNiagaraItem");
LguiUtil_1 = require("../../../Util/LguiUtil");
ATTACK_ACTION = InputEnums_1.EInputAction.攻击;
ATTACK_ACTION_NAME = InputEnums_1.EInputAction[ATTACK_ACTION];
class SwordControlGroundAttackButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super();
        this.ait = void 0;
        this.vrt = void 0;
        this.Nit = void 0;
        this.Ean = !1;
        this.f6v = !1;
        this.C6v = !1;
        this.bMe = (t, i) =>
        {
            this.C6v || t !== ATTACK_ACTION_NAME || 0 !== i || this.p6v() && this.vrt?.Play()
        };
        this.v6v = () =>
        {
            !this.p6v() || this.C6v || (this.vrt?.Play(); this.C6v = !0, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(ATTACK_ACTION_NAME, !0)) || 1 === Info_1.Info.OperationType || ControllerHolder_1.ControllerHolder.InputController.InputAction(ATTACK_ACTION, 1)
        };
        this.y6v = () =>
        {
            this.S6v()
        };
        this.SkipDestroyActor = !0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UISprite], [2, UE.UIText], [3, UE.UISprite], [4, UE.UITexture], [5, UE.UIButtonComponent], [6, UE.UINiagara], [7, UE.UINiagara], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UINiagara], [11, UE.UIText], [12, UE.UINiagara]]
    }
    OnStart()
    {
        this.ait = this.GetButton(5);
        this.vrt = new BattleUiNiagaraItem_1.BattleUiNiagaraItem(this.GetUiNiagara(10));
        this.Nit = this.GetText(11);
        this.Nit?.SetUIActive(!1);
        this.GetUiNiagara(6)?.SetNiagaraUIActive(!1, !1);
        this.GetUiNiagara(7)?.SetNiagaraUIActive(!1, !0);
        this.GetUiNiagara(12)?.SetNiagaraUIActive(!1, !0);
        this.Z2f();
        this.M6v();
        this.SetInteractive(this.Ean, !0)
    }
    OnBeforeDestroy()
    {
        this.S6v();
        this.E6v();
        this.I6v();
        this.vrt?.Stop();
        this.vrt = void 0;
        this.ait = void 0;
        this.Nit = void 0
    }
    SetInteractive(t; i = !1)
    {
        this.Ean === t && !i || (this.Ean = t; this.ait?.SetSelfInteractive(t), t) || this.S6v()
    }
    Z2f()
    {
        this.ait?.OnPointDownCallBack.Bind(this.v6v);
        this.ait?.OnPointUpCallBack.Bind(this.y6v);
        this.ait?.OnPointCancelCallBack.Bind(this.y6v)
    }
    I6v()
    {
        this.ait?.OnPointDownCallBack.Unbind();
        this.ait?.OnPointUpCallBack.Unbind();
        this.ait?.OnPointCancelCallBack.Unbind()
    }
    M6v()
    {
        this.f6v || 1 === Info_1.Info.OperationType || (ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(ATTACK_ACTION_NAME; this.bMe); this.f6v = !0)
    }
    E6v()
    {
        this.f6v && (ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(ATTACK_ACTION_NAME; this.bMe); this.f6v = !1)
    }
    p6v()
    {
        return this.Ean && this.IsUiActiveInHierarchy() && (ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(ATTACK_ACTION) ?? !0)
    }
    S6v()
    {
        this.C6v && (this.C6v = !1, ControllerHolder_1.ControllerHolder.InputDistributeController.InputAction(ATTACK_ACTION_NAME, !1) || 1 === Info_1.Info.OperationType || ControllerHolder_1.ControllerHolder.InputController.InputAction(ATTACK_ACTION, 2))
    }
    SetSkillNameText(t)
    {
        t ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.Nit, t); this.Nit?.SetUIActive(!0)) : this.Nit?.SetUIActive(!1)
    }
}
exports.SwordControlGroundAttackButton = SwordControlGroundAttackButton;
//# sourceMappingURL=SwordControlGroundAttackButton.js.map
