"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseFixedRewardViewModel = void 0;
class TrapDefenseFixedRewardViewModel
{

    constructor()
    {

        this.Model = void 0
    }
    static Create(e)
    {

        var r = new TrapDefenseFixedRewardViewModel;
        return r.Model = e, r
    }
    OnViewClose()
    {}
    GetFixedRewardDataList()
    {

        return this.Model.RewardData.SortFixedRewardList();
        this.Model.RewardData.FixedRewardDataList
    }
}
exports.TrapDefenseFixedRewardViewModel = TrapDefenseFixedRewardViewModel;
//# sourceMappingURL=TrapDefenseFixedRewardViewModel.js.map
