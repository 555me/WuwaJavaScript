"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillExtraEffectRhythmItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    BattleSkillExtraEffectItem_1 = require("./BattleSkillExtraEffectItem"),
    BattleUiNiagaraItem_1 = require("./BattleUiNiagaraItem");
class BattleSkillExtraEffectRhythmItem extends BattleSkillExtraEffectItem_1.BattleSkillExtraEffectItem {
    constructor() {
        super(...arguments), this.Gca = void 0
    }
    Init(t) {
        this.CreateByResourceIdAsync("UiItem_FightBtnRhythm", t)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UINiagara]
        ]
    }
    OnStart() {
        this.Gca = new BattleUiNiagaraItem_1.BattleUiNiagaraItem(this.GetUiNiagara(0)), 0 < this
            .ExtraEffectDuration && (this.Gca.Duration = this.ExtraEffectDuration * TimeUtil_1.TimeUtil
                .InverseMillisecond), super.OnStart()
    }
    OnRefresh() {
        this.Gca?.Play()
    }
    Stop() {
        this.Gca?.Stop()
    }
}
exports.BattleSkillExtraEffectRhythmItem = BattleSkillExtraEffectRhythmItem;
//# sourceMappingURL=BattleSkillExtraEffectRhythmItem.js.map
