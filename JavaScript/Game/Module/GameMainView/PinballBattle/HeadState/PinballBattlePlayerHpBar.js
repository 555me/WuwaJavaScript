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
        super(...arguments), this.dFe = void 0, this.zgC = void 0, this.ZgC = void 0, this.QLp = 0, this.EAp =
            void 0, this.dkp = void 0, this.oCC = void 0, this.mkp = void 0, this.gkp = (t, e) => {
                this.fkp()
            }, this.i4p = (t, e) => {
                this.dFe === t && this.SetUiActive(e)
            }, this.t0p = t => {
                this.dFe === t && this.zLp?.AddRoleChargeMaxEffectBuff(t)
            }, this.i0p = t => {
                this.dFe === t && this.zLp?.RemoveRoleChargeMaxEffectBuff(t)
            }
    }
    get zLp() {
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
        this.zgC = this.GetSprite(4), this.ZgC = this.GetSprite(3), this.QLp = this.zgC?.Width ?? 0;
        var t = new UE.Rotator(180, 0, 0);
        this.RootItem?.SetUIRelativeRotation(t), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnPinballRoleChargeMax, this.t0p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnPinballRoleUseSkill, this.i0p), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnPinballRoleStateChange, this.i4p), super.OnStart()
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnPinballRoleChargeMax, this.t0p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnPinballRoleUseSkill, this.i0p), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnPinballRoleStateChange, this.i4p), this.EAp?.Destroy(), this.dkp?.Destroy(), this
            .UnBindShieldDelegate()
    }
    OnUpdateByHeadInfo(t) {
        void 0 === this.dFe && (e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel,
                this.dFe = e.GetRoleIdByEntityId(t.EntityId), e = e.KscEntities.get(t.EntityId)
                ?.KscEntity?.SkillComp_?.AttrSet_, this.oCC = e) && this.BindShieldDelegate(e), this
            .UpdateHeadStateLocation(t.Location);
        var e = t.CurHp / t.MaxHp,
            t = this.IAp(e);
        this.TAp(t)
    }
    IAp(t) {
        return MathUtils_1.MathUtils.Lerp(-this.QLp, HP_BAR_DEFAULT_OFFSET_X, t)
    }
    TAp(t, e = .3) {
        var i;
        this.zgC && (this.EAp || (this.EAp = new LguiFloatTween_1.LguiFloatTween), i = this.zgC
            .GetAnchorOffsetX() ?? 0, Math.abs(i - t) < .01 || (this.EAp.BindUpdateTween(t => {
                this.zgC?.SetAnchorOffsetX(t)
            }), this.EAp.PlayTween(i, t, e)))
    }
    BindShieldDelegate(t) {
        this.UnBindShieldDelegate(), this.mkp = (0, puerts_1.toManualReleaseDelegate)(this.gkp), t
            .AssignAttrListen(curShieldType, this.mkp), t.AssignAttrListen(maxShieldType, this.mkp), this.fkp(!
                0)
    }
    UnBindShieldDelegate() {
        void 0 !== this.oCC && (this.oCC.RemoveAttrListen(curShieldType, this.mkp), this.oCC.RemoveAttrListen(
                maxShieldType, this.mkp), (0, puerts_1.releaseManualReleaseDelegate)(this.gkp), this.mkp =
            void 0)
    }
    pkp(t, e = .3) {
        var i;
        this.ZgC && (this.dkp || (this.dkp = new LguiFloatTween_1.LguiFloatTween), i = this.ZgC
        .GetFillAmount() ?? 0, Math.abs(i - t) < .001 || (this.dkp.BindUpdateTween(t => {
                this.ZgC?.SetFillAmount(t)
            }), this.dkp.PlayTween(i, t, e)))
    }
    fkp(t) {
        var e;
        this.oCC && this.ZgC && (e = (this.oCC.Attrs_.Get(curShieldType) ?? 0) / (this.oCC.Attrs_.Get(
            maxShieldType) ?? 1), t ? this.ZgC.SetFillAmount(e) : this.pkp(e))
    }
}
exports.PinballBattlePlayerHpBar = PinballBattlePlayerHpBar;
//# sourceMappingURL=PinballBattlePlayerHpBar.js.map
