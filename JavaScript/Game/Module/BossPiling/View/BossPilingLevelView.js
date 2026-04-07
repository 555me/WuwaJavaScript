"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingLevelView = void 0;
const UE = require("ue"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    BossPilingBuffSimpleItem_1 = require("./Item/BossPilingBuffSimpleItem"),
    BossPilingLevelDescItem_1 = require("./Item/BossPilingLevelDescItem"),
    BossPilingScoreTabItem_1 = require("./Item/BossPilingScoreTabItem"),
    BossPilingTeamPanel_1 = require("./Item/BossPilingTeamPanel");
class BossPilingLevelView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CurLevel = 0, this.LevelDataList = [], this.CaptionItem = void 0, this.BuffLayout = void 0, this.ScoreLayout = void 0, this.LevelLayout = void 0, this.PanelTeam = void 0, this.gDo = () => {
            return new BossPilingBuffSimpleItem_1.BossPilingBuffSimpleItem
        }, this.uD_ = () => {
            return new BossPilingScoreTabItem_1.BossPilingScoreTabItem
        }, this.c71 = () => {
            var e = new BossPilingLevelDescItem_1.BossPilingLevelDescItem;
            return e.OnClickedCb = this.FqC, e
        }, this.J2i = () => {
            this.CloseMe()
        }, this.FqC = e => {
            e = {
                IsFirst: e,
                LevelList: this.GetLevelDataList()
            };
            UiManager_1.UiManager.OpenView("BossPilingLevelDescView", e)
        }, this.iGu = () => {
            const e = this.PanelTeam.GetTeamListResult();
            let i = 0;
            for (const s of e) 0 !== s && i++;
            var t;
            0 === i ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Text_NoRole_Text") : i < 3 ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(188)).FunctionMap.set(2, () => {
                ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.RequestChallenge(this.CurLevel, e)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.RequestChallenge(this.CurLevel, e)
        }, this.NqC = () => {
            var e = {
                LevelId: this.CurLevel,
                InGame: !1
            };
            UiManager_1.UiManager.OpenView("BossPilingBuffView", e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIVerticalLayout],
            [8, UE.UIItem],
            [9, UE.UIScrollViewWithScrollbarComponent],
            [10, UE.UIVerticalLayout],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [13, this.iGu],
            [14, this.NqC]
        ]
    }
    async OnBeforeStartAsync() {
        this.CurLevel = this.OpenParam, this.PanelTeam = new BossPilingTeamPanel_1.BossPilingTeamPanel(this.CurLevel), await this.PanelTeam.CreateThenShowByActorAsync(this.GetItem(12).GetOwner())
    }
    OnStart() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetCloseCallBack(this.J2i), this.CaptionItem.SetHelpBtnActive(!1), this.BuffLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.gDo), this.ScoreLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7), this.uD_), this.LevelLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(10), this.c71), this.RefreshPanel()
    }
    RefreshPanel() {
        var i = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.CurLevel),
            e = PublicUtil_1.PublicUtil.GetConfigTextByKey(i.LevelName),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "BossPilingActivity_DungeonDetail01", e), [...i.BuffShow]);
        this.BuffLayout.RefreshByData(e);
        var t = ModelManager_1.ModelManager.BossPilingModel.GetActivityData().GetLevelInfo(this.CurLevel),
            s = [];
        for (let e = 0; e < i.Achievement.length; e++) {
            var r = i.Achievement[e],
                r = {
                    BossHp: r,
                    Quality: e + 1,
                    IsAchieve: t.BossHp >= r
                };
            s.push(r)
        }
        this.ScoreLayout.RefreshByData(s);
        e = this.GetLevelDataList();
        this.LevelLayout.RefreshByData(e)
    }
    GetLevelDataList() {
        var e, i;
        return 0 < this.LevelDataList.length || (i = {
            IsFirstLevel: !0,
            LevelId: (e = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.CurLevel)).InstIds[0],
            LevelMechanism: e.LevelMechanism1,
            MonsterDesc: e.LevelMonsterDesc1,
            LevelDesc: e.LevelDesc1
        }, this.LevelDataList.push(i), i = {
            IsFirstLevel: !1,
            LevelId: e.InstIds[1],
            LevelMechanism: e.LevelMechanism2,
            MonsterDesc: e.LevelMonsterDesc2,
            LevelDesc: e.LevelDesc2
        }, this.LevelDataList.push(i)), this.LevelDataList
    }
}
exports.BossPilingLevelView = BossPilingLevelView;
//# sourceMappingURL=BossPilingLevelView.js.map