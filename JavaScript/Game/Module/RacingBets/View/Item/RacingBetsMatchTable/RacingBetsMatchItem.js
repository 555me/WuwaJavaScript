"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsMatchItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RacingBetsController_1 = require("../../../RacingBetsController"),
    RacingBetsDefine_1 = require("../../../RacingBetsDefine"),
    RacingBetsMatchItemBase_1 = require("./RacingBetsMatchItemBase"),
    RacingBetsMatchTableDangoItem_1 = require("./RacingBetsMatchTableDangoItem"),
    typeToBgPath = {
        [0]: "/Game/Aki/UI/UIResources/UiActivity/Image/ActivityRacehorse/T_MatchTableBgA.T_MatchTableBgA",
        1: "/Game/Aki/UI/UIResources/UiActivity/Image/ActivityRacehorse/T_MatchTableBgD.T_MatchTableBgD",
        2: "/Game/Aki/UI/UIResources/UiActivity/Image/ActivityRacehorse/T_MatchTableBgC.T_MatchTableBgC"
    },
    typeToEmojiPath = {
        [0]: "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityRacehorse/SP_StateIconA.SP_StateIconA",
        1: "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityRacehorse/SP_StateIconD.SP_StateIconD",
        2: "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityRacehorse/SP_StateIconC.SP_StateIconC"
    };
class RacingBetsMatchItem extends RacingBetsMatchItemBase_1.RacingBetsMatchItemBase {
    constructor() {
        super(...arguments), this.GroupMatchId = 0, this.MatchType = 0, this.OkC = void 0, this.FkC = () => {
            var t = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData(),
                e = this.OkC.GetLegMatchList()[0];
            RacingBetsController_1.RacingBetsController.RacingBetMatchActionRequest(t.Id, e.Id)
        }, this.NkC = () => {
            var t = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData(),
                e = this.OkC.GetLegMatchList()[1];
            e && RacingBetsController_1.RacingBetsController.RacingBetMatchActionRequest(t.Id, e.Id)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIText],
            [15, UE.UIText],
            [16, UE.UIButtonComponent],
            [17, UE.UIText],
            [18, UE.UIText]
        ], this.BtnBindInfo = [
            [13, this.FkC],
            [16, this.NkC],
            [7, this.FkC]
        ]
    }
    async OnBeforeStartAsync() {
        this.DangoLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), () =>
            new RacingBetsMatchTableDangoItem_1.RacingBetsMatchTableDangoItem);
        var e = this.OkC.GetInGameDangoList(),
            i = this.OkC.GetPromoteDangoList(),
            s = this.OkC.IsGroupMatchFinished(),
            a = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            .GetCurLegMatchData()
            ?.ParentGroupMatchData === this.OkC,
            h = 2 === this.MatchType,
            c = h && this.OkC.IsGroupMatchFinished(),
            r = [];
        for (let t = 0; t < RacingBetsDefine_1.RACING_BETS_SIX_DANGO; t++) {
            var o = e[t] ?? 0,
                o = {
                    DangoId: o,
                    IsNeedCheer: s && h,
                    IsMatchFinished: s && !h,
                    IsPromote: i.includes(o),
                    IsNeedPlayLevelSequence: a && !s || c,
                    IsCurMatch: a
                };
            r.push(o)
        }
        await this.DangoLayout.RefreshByDataAsync(r)
    }
    OnBeforeShow() {
        super.OnBeforeShow();
        var t = typeToBgPath[this.MatchType],
            t = (this.SetTextureByPath(t, this.GetTexture(0)), typeToEmojiPath[this.MatchType]),
            t = (this.SetSpriteByPath(t, this.GetSprite(1), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(2), this.OkC.Name), this.OkC.GetLegMatchList()),
            e = t[0],
            t = t[1];
        this.GetItem(5)
            ?.SetUIActive(void 0 === t), this.GetItem(10)
            ?.SetUIActive(void 0 !== t), this.GetText(9)
            ?.SetText(TimeUtil_1.TimeUtil.DateFormat6String(e.MatchStartTime)), this.GetText(15)
            ?.SetText(TimeUtil_1.TimeUtil.DateFormat6String(e.MatchStartTime)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(8), e.SimpleName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                14), e.SimpleName), t && (this.GetText(18)
                ?.SetText(TimeUtil_1.TimeUtil.DateFormat6String(t.MatchStartTime)), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(17), t.SimpleName)), this.RefreshStatus()
    }
    RefreshStatus() {
        var t = this.OkC.GetLegMatchList(),
            e = t[0],
            t = t[1],
            i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            .GetCurLegMatchData();
        i && (this.GetItem(6)
                ?.SetUIActive(i.Id === e.Id), this.GetItem(11)
                ?.SetUIActive(i.Id === e.Id), this.GetItem(12)
                ?.SetUIActive(t && i.Id === t.Id)), this.GetButton(7)
            ?.RootUIComp.SetUIActive(e.IsLegMatchFinished()), this.GetButton(13)
            ?.RootUIComp.SetUIActive(e.IsLegMatchFinished()), this.GetButton(16)
            ?.RootUIComp.SetUIActive(t && t.IsLegMatchFinished())
    }
    SetMatchId(t) {
        this.GroupMatchId = t, this.OkC = ModelManager_1.ModelManager.RacingBetsModel
            .GetRacingBetsGroupMatchData(this.GroupMatchId)
    }
}
exports.RacingBetsMatchItem = RacingBetsMatchItem;
//# sourceMappingURL=RacingBetsMatchItem.js.map
