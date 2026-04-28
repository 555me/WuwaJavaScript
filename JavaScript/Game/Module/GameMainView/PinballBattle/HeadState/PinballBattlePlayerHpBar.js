"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattlePlayerHpBar = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    LguiFloatTween_1 = require("../../../Util/Lgui/LguiFloatTween"),
    PinballBattleHeadStateUiBase_1 = require("./PinballBattleHeadStateUiBase"),
    HP_BAR_DEFAULT_OFFSET_X = -2,
    curShieldType = 4,
    maxShieldType = 50;
class PinballBattlePlayerHpBar extends PinballBattleHeadStateUiBase_1.PinballBattleHeadStateUiBase {
    constructor() {
        super(...arguments), this.dFe = void 0, this.bdC = void 0, this.wdC = void 0, this.Iup = 0, this.ocp = void 0, this.qdp = void 0, this.xdC = void 0, this.Gdp = void 0, this.Odp = (t, e) => {
            this.Fdp()
        }, this.afp = (t, e) => {
            this.dFe === t && this.SetUiActive(e)
        }, this.Eap = t => {
            this.dFe === t && this.Lup?.AddRoleChargeMaxEffectBuff(t)
        }, this.Iap = t => {
            this.dFe === t && this.Lup?.RemoveRoleChargeMaxEffectBuff(t)
        }
    }
    get Lup() {
        return ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync()
    }
    OnStart() {
        this.bdC = this.GetSprite(4), this.wdC = this.GetSprite(3), this.Iup = this.bdC?.Width ?? 0;
        var t = new UE.Rotator(180, 0, 0);
        this.RootItem?.SetUIRelativeRotation(t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleChargeMax, this.Eap), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleUseSkill, this.Iap), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleStateChange, this.afp), super.OnStart()
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleChargeMax, this.Eap), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleUseSkill, this.Iap), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleStateChange, this.afp), this.ocp?.Destroy(), this.qdp?.Destroy(), this.UnBindShieldDelegate()
    }
    OnUpdateByHeadInfo(t) {
        void 0 === this.dFe && (e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel, this.dFe = e.GetRoleIdByEntityId(t.EntityId), e = e.KscEntities.get(t.EntityId)?.KscEntity?.SkillComp_?.AttrSet_, this.xdC = e) && this.BindShieldDelegate(e), this.UpdateHeadStateLocation(t.Location);
        var e = t.CurHp / t.MaxHp,
            t = this.ncp(e);
        this.scp(t)
    }
    ncp(t) {
        return MathUtils_1.MathUtils.Lerp(-this.Iup, HP_BAR_DEFAULT_OFFSET_X, t)
    }
    scp(t, e = .3) {
        var i;
        this.bdC && (this.ocp || (this.ocp = new LguiFloatTween_1.LguiFloatTween), i = this.bdC.GetAnchorOffsetX() ?? 0, Math.abs(i - t) < .01 || (this.ocp.BindUpdateTween(t => {
            this.bdC?.SetAnchorOffsetX(t)
        }), this.ocp.PlayTween(i, t, e)))
    }
    BindShieldDelegate(t) {
        this.UnBindShieldDelegate(), this.Gdp = (0, puerts_1.toManualReleaseDelegate)(this.Odp), t.AssignAttrListen(curShieldType, this.Gdp), t.AssignAttrListen(maxShieldType, this.Gdp), this.Fdp(!0)
    }
    UnBindShieldDelegate() {
        void 0 !== this.xdC && (this.xdC.RemoveAttrListen(curShieldType, this.Gdp), this.xdC.RemoveAttrListen(maxShieldType, this.Gdp), (0, puerts_1.releaseManualReleaseDelegate)(this.Odp), this.Gdp = void 0)
    }
    Vdp(t, e = .3) {
        var i;
        this.wdC && (this.qdp || (this.qdp = new LguiFloatTween_1.LguiFloatTween), i = this.wdC.GetFillAmount() ?? 0, Math.abs(i - t) < .001 || (this.qdp.BindUpdateTween(t => {
            this.wdC?.SetFillAmount(t)
        }), this.qdp.PlayTween(i, t, e)))
    }
    Fdp(t) {
        var e;
        this.xdC && this.wdC && (e = (this.xdC.Attrs_.Get(curShieldType) ?? 0) / (this.xdC.Attrs_.Get(maxShieldType) ?? 1), t ? this.wdC.SetFillAmount(e) : this.Vdp(e))
    }
}
exports.PinballBattlePlayerHpBar = PinballBattlePlayerHpBar;
//# sourceMappingURL=PinballBattlePlayerHpBar.js.map