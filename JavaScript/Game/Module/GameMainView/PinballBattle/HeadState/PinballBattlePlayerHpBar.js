"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattlePlayerHpBar = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    PinballBattleHeadStateUiBase_1 = require("./PinballBattleHeadStateUiBase");
class PinballBattlePlayerHpBar extends PinballBattleHeadStateUiBase_1.PinballBattleHeadStateUiBase {
    constructor() {
        super(...arguments), this.dFe = void 0, this.bdC = void 0, this.wdC = void 0, this.irp = e => {
            this.dFe === e && this.Zrp?.AddRoleChargeMaxEffectBuff(e)
        }, this.rrp = e => {
            this.dFe === e && this.Zrp?.RemoveRoleChargeMaxEffectBuff(e)
        }
    }
    get Zrp() {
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
        super.OnStart(), this.bdC = this.GetSprite(4), this.wdC = this.GetSprite(3), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleChargeMax, this.irp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPinballRoleUseSkill, this.rrp)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleChargeMax, this.irp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPinballRoleUseSkill, this.rrp)
    }
    OnUpdateByHeadInfo(e) {
        var t;
        void 0 === this.dFe && (t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel, this.dFe = t.GetRoleIdByEntityId(e.EntityId)), this.UpdateHeadStateLocation(e.Location), this.bdC?.SetFillAmount(e.CurHp / e.MaxHp), this.wdC?.SetFillAmount(e.Shield / e.MaxHp)
    }
}
exports.PinballBattlePlayerHpBar = PinballBattlePlayerHpBar;
//# sourceMappingURL=PinballBattlePlayerHpBar.js.map