"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoCurrencyItem = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
CommonCurrencyItem_1 = require("../../../Common/CommonCurrencyItem");
class KurotatoCurrencyItem extends CommonCurrencyItem_1.CommonCurrencyItem
{

    constructor()
    {

        super(...arguments);
        this.Vcp = void 0;
        this.OnSurvivorsCurrencyUpdate = (e, t) =>
        {

            t = MathUtils_1.MathUtils.LongToNumber(t.oTs);
            this.SetCount(t)
        }
    }
    async Init(e, t)
    {

        this.Vcp = t, await this.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem", e);
        this.SetButtonActive(!1);
        this.SetCount(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetCurrencyCount())
    }
    AddEventListener()
    {

        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.AddTreeVarUpdateDelegate(this.Vcp; this.OnSurvivorsCurrencyUpdate)
    }
    RemoveEventListener()
    {

        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.RemoveTreeVarUpdateDelegate(this.Vcp; this.OnSurvivorsCurrencyUpdate)
    }
}
exports.KurotatoCurrencyItem = KurotatoCurrencyItem;
//# sourceMappingURL=KurotatoCurrencyItem.js.map
