"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoCurrencyItem = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    CommonCurrencyItem_1 = require("../../../Common/CommonCurrencyItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class KurotatoCurrencyItem extends CommonCurrencyItem_1.CommonCurrencyItem {
    constructor() {
        super(...arguments), this.Kdp = void 0, this.Hea = void 0, this.OnSurvivorsCurrencyUpdate = (e, t) => {
            t = MathUtils_1.MathUtils.LongToNumber(t.oTs);
            this.SetCount(t), void 0 !== e && ((e = MathUtils_1.MathUtils.LongToNumber(e.oTs)) < t ? this
                .Hea.PlayOrReplaySequenceByName("Acquire") : t < e && this.Hea
                .PlayOrReplaySequenceByName("Lose"))
        }
    }
    async Init(e, t) {
        this.Kdp = t, await this.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem", e), this
            .SetButtonActive(!1), this.SetCount(ModelManager_1.ModelManager.KurotatoModel.BattleData
                .GetCurrencyCount())
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), super.OnStart()
    }
    AddEventListener() {
        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.AddTreeVarUpdateDelegate(this.Kdp,
            this.OnSurvivorsCurrencyUpdate)
    }
    RemoveEventListener() {
        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.RemoveTreeVarUpdateDelegate(this
            .Kdp, this.OnSurvivorsCurrencyUpdate)
    }
}
exports.KurotatoCurrencyItem = KurotatoCurrencyItem;
//# sourceMappingURL=KurotatoCurrencyItem.js.map
