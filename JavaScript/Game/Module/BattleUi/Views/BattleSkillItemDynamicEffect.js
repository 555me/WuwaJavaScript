"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillItemDynamicEffect = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager");
class BattleSkillItemDynamicEffect {
    constructor(t) {
        this.gWm = void 0, this.Ktt = 0, this.jtt = void 0, this.vit = 0, this.zQ_ = void 0, this.Wtt = void 0, this.trm = 1, this.CWm = void 0, this.gWm = t
    }
    CancelLoadDynamicEffectNiagara() {
        this.Ktt && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Ktt), this.Ktt = void 0, this.Wtt = void 0)
    }
    RefreshDynamicEffect(t) {
        let i = void 0;
        (this.CWm = t) && (i = this.GetDynamicEffectPath(t)), this.RefreshDynamicEffectScale(t), this.jtt === i ? this.Wtt || this.JQ_(t, !0) : (this.CancelLoadDynamicEffectNiagara(), this.jtt = i, this.jtt ? (this.Wtt = this.jtt, this.Ktt = ResourceSystem_1.ResourceSystem.LoadAsync(this.Wtt, UE.NiagaraSystem, t => {
            var i;
            this.Wtt = void 0, t?.IsValid() && (i = this.gWm) && (i.SetNiagaraSystem(t), this.JQ_(this.CWm), this.SetDynamicEffectVisible(!0))
        })) : this.SetDynamicEffectVisible(!1))
    }
    JQ_(i, s = !1) {
        if (i && (i.ElementId !== this.vit || i.Color !== this.zQ_)) {
            let t = void 0;
            this.zQ_ = i.Color, StringUtils_1.StringUtils.IsEmpty(this.zQ_) ? (this.vit = i.ElementId, 0 < this.vit && (i = ConfigManager_1.ConfigManager.ElementInfoConfig.GetElementInfo(this.vit), t = new UE.LinearColor(UE.Color.FromHex(i.SkillEffectColor)))) : (this.vit = 0, t = new UE.LinearColor(UE.Color.FromHex(this.zQ_)));
            i = this.gWm;
            t ? i.SetNiagaraVarLinearColor("Color", t) : (i.ResetOverrideParameters(), s && i.NiagaraComponent && i.NiagaraComponent.ResetOverrideParametersAndActivate())
        }
    }
    RefreshDynamicEffectScale(t) {
        t = t?.Scale ?? 1;
        this.trm !== t && (this.trm = t, this.gWm?.SetUIItemScale(1 === t ? Vector_1.Vector.OneVector : new UE.Vector(t, t, t)))
    }
    SetDynamicEffectVisible(t) {
        var i = this.gWm;
        i && (t ? (i.bIsUIActive || i.SetUIActive(!0), i.ActivateSystem(!0)) : i.bIsUIActive && i.SetUIActive(!1))
    }
    GetDynamicEffectPath(t) {
        t = t.NiagaraPath;
        if (!StringUtils_1.StringUtils.IsEmpty(t)) return t
    }
    Reset() {
        this.CancelLoadDynamicEffectNiagara(), 0 === this.vit && void 0 === this.zQ_ || (this.gWm?.ResetOverrideParameters(), this.vit = 0, this.zQ_ = void 0)
    }
}
exports.BattleSkillItemDynamicEffect = BattleSkillItemDynamicEffect;
//# sourceMappingURL=BattleSkillItemDynamicEffect.js.map