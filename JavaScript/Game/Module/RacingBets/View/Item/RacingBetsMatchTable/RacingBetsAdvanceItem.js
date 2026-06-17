"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsAdvanceItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RacingBetsDefine_1 = require("../../../RacingBetsDefine"),
    RacingBetsMatchItemBase_1 = require("./RacingBetsMatchItemBase"),
    RacingBetsMatchTableDangoItem_1 = require("./RacingBetsMatchTableDangoItem");
class RacingBetsAdvanceItem extends RacingBetsMatchItemBase_1.RacingBetsMatchItemBase {
    constructor() {
        super(...arguments), this.MatchTableType = 1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIGridLayout],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = 1 === this.MatchTableType ? "RacingBets_Advance_Elimination" : "RacingBets_Advance_Final",
            a = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e), this.DangoLayout = new GenericLayout_1
                .GenericLayout(this.GetGridLayout(1), () => new RacingBetsMatchTableDangoItem_1
                    .RacingBetsMatchTableDangoItem), ModelManager_1.ModelManager.RacingBetsModel
                .GetAdvanceMatchDangoList(this.MatchTableType)),
            e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(this.MatchTableType),
            t = e.AdvancedDangoIdTargetGroupMatchList,
            i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(e.FarewellMatchId)
            .IsGroupMatchFinished(),
            n = [];
        for (let e = 0; e < RacingBetsDefine_1.RACING_BETS_SIX_DANGO * t.length; e++) {
            var s = a[e] ?? 0;
            n.push({
                DangoId: s,
                IsNeedCheer: !1,
                IsMatchFinished: !1,
                IsPromote: !1,
                IsNeedPlayLevelSequence: i,
                IsCurMatch: !1
            })
        }
        await this.DangoLayout.RefreshByDataAsync(n)
    }
}
exports.RacingBetsAdvanceItem = RacingBetsAdvanceItem;
//# sourceMappingURL=RacingBetsAdvanceItem.js.map
