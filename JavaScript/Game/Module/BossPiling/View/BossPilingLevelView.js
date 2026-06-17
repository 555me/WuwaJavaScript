"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingLevelView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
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
        super(...arguments), this.CurLevel = 0, this.LevelDataList = [], this.CaptionItem = void 0, this
            .BuffLayout = void 0, this.ScoreLayout = void 0, this.LevelInfo1 = void 0, this.LevelInfo2 = void 0,
            this.PanelTeam = void 0, this.gDo = () => {
                return new BossPilingBuffSimpleItem_1.BossPilingBuffSimpleItem
            }, this.uD_ = () => {
                return new BossPilingScoreTabItem_1.BossPilingScoreTabItem
            }, this.J2i = () => {
                this.CloseMe()
            }, this.o4C = e => {
                e = {
                    IsFirst: e,
                    LevelList: this.GetLevelDataList()
                };
                UiManager_1.UiManager.OpenView("BossPilingLevelDescView", e)
            }, this.iGu = () => {
                const [e, i] = this.PanelTeam.GetTeamListResult();
                let t = 0;
                for (const r of e) 0 !== r && t++;
                var s;
                0 === t ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "Text_NoRole_Text") : t < 3 ? ((s = new ConfirmBoxDefine_1.ConfirmBoxDataNew(188))
                        .FunctionMap.set(2, () => {
                            ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController
                                .RequestChallenge(this.CurLevel, e, i)
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(s)) :
                    ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.RequestChallenge(
                        this.CurLevel, e, i)
            }, this.g3e = e => {
                ModelManager_1.ModelManager.BossPilingModel.CloseActivityView(e)
            }, this.n4C = () => {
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
            [14, UE.UIButtonComponent],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [13, this.iGu],
            [14, this.n4C]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    async OnBeforeStartAsync() {
        this.CurLevel = this.OpenParam, this.PanelTeam = new BossPilingTeamPanel_1.BossPilingTeamPanel(this
            .CurLevel);
        var e = [];
        e.push(this.PanelTeam.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner())), this.LevelInfo1 = new BossPilingLevelDescItem_1.BossPilingLevelDescItem, this
            .LevelInfo1.OnClickedCb = this.o4C, e.push(this.LevelInfo1.CreateThenShowByActorAsync(this.GetItem(
                    11)
                .GetOwner())), this.LevelInfo2 = new BossPilingLevelDescItem_1.BossPilingLevelDescItem, this
            .LevelInfo2.OnClickedCb = this.o4C, e.push(this.LevelInfo2.CreateThenShowByActorAsync(this.GetItem(
                    15)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.CaptionItem
            .SetCloseCallBack(this.J2i), this.CaptionItem.SetHelpBtnActive(!1);
        var e = ModelManager_1.ModelManager.BossPilingModel.CheckIsBossPiling();
        this.CaptionItem.SetHomeBtnShowState(!e), this.BuffLayout = new GenericLayout_1.GenericLayout(this
            .GetHorizontalLayout(4), this.gDo), this.ScoreLayout = new GenericLayout_1.GenericLayout(this
            .GetVerticalLayout(7), this.uD_), this.RefreshPanel()
    }
    RefreshPanel() {
        var i = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.CurLevel),
            e = PublicUtil_1.PublicUtil.GetConfigTextByKey(i.LevelName),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "BossPilingActivity_DungeonDetail01", e),
                [...i.BuffShow]);
        this.BuffLayout.RefreshByData(e);
        var t = ModelManager_1.ModelManager.BossPilingModel.GetActivityData()
            .GetLevelInfo(this.CurLevel),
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
        this.LevelInfo1.Refresh(e[0], !1, 0), this.LevelInfo2.Refresh(e[1], !1, 1)
    }
    GetLevelDataList() {
        var e, i;
        return 0 < this.LevelDataList.length || (i = {
            IsFirstLevel: !0,
            LevelId: (e = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(this.CurLevel))
                .InstIds[0],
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
