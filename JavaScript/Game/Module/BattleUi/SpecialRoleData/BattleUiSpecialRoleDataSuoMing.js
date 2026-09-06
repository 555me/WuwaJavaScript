"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiSpecialRoleDataSuoMing = void 0;
const CharacterAttributeTypes_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
energyUnlockTagId = 661204353;
class BattleUiSpecialRoleDataSuoMing extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase
{
    constructor()
    {
        super(...arguments);
        this.Dgd = (t, e) =>
        {
            this.zsS()
        };
        this.Trc = (t, e, i) =>
        {
            this.zsS()
        }
    }
    OnInit()
    {
        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(energyUnlockTagId; this.Dgd); this.RoleData.AttributeComponent?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_Energy; this.Trc); this.RoleData.AttributeComponent?.AddListener(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax; this.Trc); this.zsS())
    }
    OnClear()
    {
        this.RoleData?.AttributeComponent?.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_Energy; this.Trc);
        this.RoleData?.AttributeComponent?.RemoveListener(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax; this.Trc)
    }
    zsS()
    {
        var t;
        e = this.RoleData?.AttributeComponent;
        i = this.RoleData?.GameplayTagComponent;
        e && i ? (t = e.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_Energy); e = e.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_EnergyMax); i = i.HasTag(energyUnlockTagId); this.RoleData?.SetHasEnergyTag(i && e <= t)) : this.RoleData?.SetHasEnergyTag(!1)
    }
}
exports.BattleUiSpecialRoleDataSuoMing = BattleUiSpecialRoleDataSuoMing;
//# sourceMappingURL=BattleUiSpecialRoleDataSuoMing.js.map
