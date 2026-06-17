"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengePauseView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FlagChallengePauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Layout = void 0, this.WsC = void 0, this.KsC = void 0, this.QsC = void 0, this
            .I5t = () => {
                this.CloseMe()
            }, this.Jj1 = () => {
                var e = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
                    t = ModelManager_1.ModelManager.FlagChallengeBattleModel.LevelId,
                    i = ModelManager_1.ModelManager.FlagChallengeBattleModel.AreaId,
                    s = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(e),
                    i = ModelManager_1.ModelManager.FlagChallengeModel.GetLevelRecommendStrongholdId(e, t, [i]),
                    s = s.GetStrongholdData(i);
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeAreaDetailView(e,
                    t, s.StrongholdConfig.AreaId, i)
            }, this.Os_ = () => {
                ControllerHolder_1.ControllerHolder.FlagChallengeController.OpenFlagChallengeBuffView(
                    ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId)
            }, this.AXu = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(468);
                e.FunctionMap.set(2, () => {
                    ControllerHolder_1.ControllerHolder.FlagChallengeBattleController
                        .LeaveFlagChallengeInstance()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.Bqe = () => new FlagChallengePauseInfoItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.I5t]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.WsC = new FlagChallengePauseButton, this.WsC.ClickCb = this.Jj1, e.push(this.WsC
            .CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())), this.KsC = new FlagChallengePauseButton, this.KsC.ClickCb = this.Os_, e.push(
            this.KsC.CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner())), this.QsC = new FlagChallengePauseButton, this.QsC.ClickCb = this.AXu, e.push(
            this.QsC.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.GetButton(1)
            .RootUIComp.SetUIActive(!1), this.Layout = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(2), this.Bqe, this.GetItem(3)
                .GetOwner());
        var e = ModelManager_1.ModelManager.FlagChallengeBattleModel,
            t = [],
            i = e.LevelId,
            s = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(i),
            s = (t.push({
                IconPath: "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity26/TowerDefense/FightResult/SP_ResultDataIcon1.SP_ResultDataIcon1",
                TitleKey: "Morale_32_Pause_CurrentLevel",
                Content: MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s.Name),
                ShowLine: !0
            }), e.ActivityId),
            e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(s),
            s = e.GetLevelData(i);
        let r = 0,
            a = 0;
        for (const n of e.GetLevelStrongholdDataList(s.Id)) 2 === n.GetType() && (r++, n.IsPass) && a++;
        i = a + "/" + r;
        t.push({
            IconPath: "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity26/TowerDefense/FightResult/SP_ResultDataIcon2.SP_ResultDataIcon2",
            TitleKey: "Morale_32_Pause_CurrenBossProgress",
            Content: i,
            ShowLine: !1
        }), this.Layout.RefreshByData(t)
    }
}
exports.FlagChallengePauseView = FlagChallengePauseView;
class FlagChallengePauseButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ClickCb = void 0, this.jYe = () => {
            this.ClickCb && this.ClickCb()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.jYe]
        ]
    }
}
class FlagChallengePauseInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite]
        ]
    }
    Refresh(e, t, i) {
        this.SetSpriteByPath(e.IconPath, this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(1), e.TitleKey), this.GetText(2)
            .SetText(e.Content), this.GetSprite(3)
            .SetUIActive(e.ShowLine)
    }
}
//# sourceMappingURL=FlagChallengePauseView.js.map
