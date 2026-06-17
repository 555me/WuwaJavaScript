"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballBattlePlayerHpBar = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
LguiFloatTween_1 = require("../../../Util/Lgui/LguiFloatTween");
PinballBattleHeadStateUiBase_1 = require("./PinballBattleHeadStateUiBase");
HP_BAR_DEFAULT_OFFSET_X = -2;
curShieldType = 4;
maxShieldType = 50;
class PinballBattlePlayerHpBar extends PinballBattleHeadStateUiBase_1.PinballBattleHeadStateUiBase
{

    constructor()
    {

        super(...arguments);
        this.dFe = void 0;
        this.zgC = void 0;
        this.ZgC = void 0;
        this.GTp = 0;
        this.dLp = void 0;
        this.rUp = void 0;
        this.oCC = void 0;
        this.oUp = void 0;
        this.nUp = (t, e) =>
        {

            this.sUp()
        };
        this.cqp = (t, e) =>
        {

            this.dFe === t && this.SetUiActive(e)
        };
        this.MCp = t =>
        {

            this.dFe === t && this.NTp?.AddRoleChargeMaxEffectBuff(t)
        };
        this.ECp = t =>
        {

            this.dFe === t && this.NTp?.RemoveRoleChargeMaxEffectBuff(t)
        }
    }
    get NTp()
    {

        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UISprite], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        await super.OnBeforeStartAsync()
    }
    OnStart()
    {

        this.zgC = this.GetSprite(4);
        this.ZgC = this.GetSprite(3);
        this.GTp = this.zgC?.Width ?? 0;
        var t = new UE.Rotator(180, 0, 0);
        this.RootItem?.SetUIRelativeRotation(t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleChargeMax; this.MCp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleUseSkill; this.ECp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleStateChange; this.cqp), super.OnStart()
    }
    OnBeforeDestroy()
    {

        super.OnBeforeDestroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleChargeMax; this.MCp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleUseSkill; this.ECp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleStateChange; this.cqp);
        this.dLp?.Destroy();
        this.rUp?.Destroy();
        this.UnBindShieldDelegate()
    }
    OnUpdateByHeadInfo(t)
    {

        void 0 === this.dFe && (e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel; this.dFe = e.GetRoleIdByEntityId(t.EntityId); e = e.KscEntities.get(t.EntityId)?.KscEntity?.SkillComp_?.AttrSet_; this.oCC = e) && this.BindShieldDelegate(e);
        this.UpdateHeadStateLocation(t.Location);
        var e = t.CurHp / t.MaxHp;
        t = this.mLp(e);
        this.gLp(t)
    }
    mLp(t)
    {

        return MathUtils_1.MathUtils.Lerp(-this.GTp, HP_BAR_DEFAULT_OFFSET_X, t)
    }
    gLp(t; e = .3)
    {

        var i;
        this.zgC && (this.dLp || (this.dLp = new LguiFloatTween_1.LguiFloatTween); i = this.zgC.GetAnchorOffsetX() ?? 0, Math.abs(i - t) < .01 || (this.dLp.BindUpdateTween(t =>
        {

            this.zgC?.SetAnchorOffsetX(t)
        }); this.dLp.PlayTween(i, t, e)))
    }
    BindShieldDelegate(t)
    {

        this.UnBindShieldDelegate();
        this.oUp = (0, puerts_1.toManualReleaseDelegate)(this.nUp), t.AssignAttrListen(curShieldType; this.oUp), t.AssignAttrListen(maxShieldType; this.oUp);
        this.sUp(!0)
    }
    UnBindShieldDelegate()
    {

        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(curShieldType; this.oUp); this.oCC.RemoveAttrListen(maxShieldType; this.oUp), (0, puerts_1.releaseManualReleaseDelegate)(this.nUp); this.oUp = void 0)
    }
    hUp(t; e = .3)
    {

        var i;
        this.ZgC && (this.rUp || (this.rUp = new LguiFloatTween_1.LguiFloatTween); i = this.ZgC.GetFillAmount() ?? 0, Math.abs(i - t) < .001 || (this.rUp.BindUpdateTween(t =>
        {

            this.ZgC?.SetFillAmount(t)
        }); this.rUp.PlayTween(i, t, e)))
    }
    sUp(t)
    {

        var e;
        this.oCC && this.ZgC && (e = (this.oCC.Attrs_.Get(curShieldType) ?? 0) / (this.oCC.Attrs_.Get(maxShieldType) ?? 1), t ? this.ZgC.SetFillAmount(e) : this.hUp(e))
    }
}
exports.PinballBattlePlayerHpBar = PinballBattlePlayerHpBar;
//# sourceMappingURL=PinballBattlePlayerHpBar.js.map
