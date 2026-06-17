"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DamageModifier = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    FormationDataController_1 = require("../../../../../../Module/Abilities/FormationDataController"),
    ExtraEffectSnapModifier_1 = require("./ExtraEffectSnapModifier");
class DamageModifier extends ExtraEffectSnapModifier_1.ModifierCalculator {
        constructor() {
            super(...arguments), this.Value = 0, this.ModifyTough = !1, this.UpperBound = !1, this.Thf = 0, this
                .bhf = 0
        }
        CheckAuthority() {
            return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
        }
        InitParameters(t) {
            var e, t = t.ExtraEffectParameters;
            this.ModifyTough = !!t[3], this.ModifyTough && (this.CalculationPolicy = Number(t[3]), this
                .StackParam = [0], this.RefParam1 = Number(t[4] ?? 0), t[5] && (e = t[5].split("#")
                    .map(t => Number(t)), this.RefAttrId = e[0], this.RefTargetType = e[1], this.RefValueType =
                    e[2], this.RefParam2 = e[3], this.bhf = e[4] ?? 0, this.Thf = 0), t[6]) && (e = t[6].split(
                    "#")
                .map(t => Number(t)), this.UpperBound = 1 === (e[2] ?? 0))
        }
        OnExecute(t, e) {
            return !this.ModifyTough || this.Thf >= this.bhf && 0 < this.bhf ? -1 : (t = this.CalculateValue(t), !
                this.UpperBound || t < e ? (this.Thf++, t) : e)
        }
        static Rhf(e, i, r) {
            if (e) {
                let t = void 0;
                for (const s of e.BuffEffectManager.FilterById(12)) s.Check(r, i) && (t = s);
                return t
            }
        }
        static whf(t, e) {
            return t && t.Buff && (!e || !e.Buff || t.Buff.CreateTimestamp > e.Buff.CreateTimestamp) ? t : e
        }
        static ApplyEffects(t, e, i) {
            var r = e.Attacker.OwnerBuffComponent,
                s = e.Target.OwnerBuffComponent,
                s = this.Rhf(s, r, t),
                a = FormationDataController_1.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager
                    .CreatureModel.GetPlayerId())
                ?.GetComponent(215),
                a = this.Rhf(a, r, t),
                r = this.whf(s, a);
            return r && 0 <= (t = r.Execute(e, i)) ? t : i
        }
    }(exports.DamageModifier = DamageModifier)
    .TempModifiedResult = 0;
//# sourceMappingURL=ExtraEffectDamageModifier.js.map
