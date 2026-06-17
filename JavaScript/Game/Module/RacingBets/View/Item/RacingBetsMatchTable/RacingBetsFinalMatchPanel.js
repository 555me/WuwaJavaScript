"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsFinalMatchPanel = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../../Ui/Base/UiViewSequence"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RacingBetsController_1 = require("../../../RacingBetsController"),
    RacingBetsDefine_1 = require("../../../RacingBetsDefine"),
    RacingBetsMatchTableDangoItem_1 = require("./RacingBetsMatchTableDangoItem");
class RacingBetsFinalMatchPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OkC = void 0, this.iDc = void 0, this.UiLevelSequence = void 0, this.GkC =
        () => {
                var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData(),
                    i = this.OkC.GetLegMatchList()[0];
                RacingBetsController_1.RacingBetsController.RacingBetMatchActionRequest(e.Id, i.Id)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIHorizontalLayout],
            [9, UE.UIItem],
            [10, UE.UITexture],
            [11, UE.UISprite],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIText],
            [15, UE.UIText]
        ], this.BtnBindInfo = [
            [13, this.GkC]
        ]
    }
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiLevelSequence)
    }
    async OnBeforeStartAsync() {
        var e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(3)
            .GroupMatchList,
            i = (this.OkC = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(e[0]), this
                .iDc = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), () =>
                    new RacingBetsMatchTableDangoItem_1.RacingBetsMatchTableDangoItem), this.OkC
                .GetInGameDangoList()),
            t = this.OkC.GetPromoteDangoList(),
            a = this.OkC.IsGroupMatchFinished(),
            s = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            .GetCurLegMatchData()
            ?.ParentGroupMatchData === this.OkC,
            n = [];
        for (let e = 0; e < RacingBetsDefine_1.RACING_BETS_SIX_DANGO; e++) {
            var r = i[e] ?? 0,
                r = {
                    DangoId: r,
                    IsNeedCheer: !1,
                    IsMatchFinished: a,
                    IsPromote: t.includes(r),
                    IsNeedPlayLevelSequence: s && !a,
                    IsCurMatch: s
                };
            n.push(r)
        }
        if (await this.iDc.RefreshByDataAsync(n), this.GetItem(9)
            ?.SetUIActive(a), this.GetSprite(11)
            ?.SetUIActive(!a), this.GetItem(6)
            ?.SetUIActive(a), a) {
            const o = t[0];
            e = ConfigManager_1.ConfigManager.DangoConfig.GetDangoById(o), e = (this.SetTextureByPath(e
                .IconAttack, this.GetTexture(10)), 0 + i.findIndex(e => e === o));
            this.GetItem(e)
                ?.SetUIActive(!0)
        }
    }
    OnBeforeShow() {
        var e = this.OkC.GetLegMatchList()[0];
        this.GetButton(13)
            ?.RootUIComp.SetUIActive(e.IsLegMatchFinished()), this.GetText(14)
            ?.SetText(TimeUtil_1.TimeUtil.DateFormat6String(e.MatchStartTime)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(15), e.Name);
        var i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            .GetCurLegMatchData();
        i && this.GetItem(12)
            ?.SetUIActive(i.Id === e.Id)
    }
    PlayAnim() {
        this.UiLevelSequence?.PlaySequence("Start"), this.iDc?.PlayGridAnim()
    }
}
exports.RacingBetsFinalMatchPanel = RacingBetsFinalMatchPanel;
//# sourceMappingURL=RacingBetsFinalMatchPanel.js.map
