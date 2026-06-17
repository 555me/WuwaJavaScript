"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryQuestView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    QuestViewStep_1 = require("../../QuestNew/View/QuestViewStep"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../HonamiStoryUtil"),
    HonamiStoryQuestItem_1 = require("./Items/HonamiStoryQuestItem");
class HonamiStoryQuestView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.zc_ = void 0, this.H3e = void 0, this.SPe = void 0, this
            .p9t = void 0, this.jno = void 0, this.s1m = void 0, this.a1m = [], this.nu_ = t => {
                this.s1m !== t && (this.s1m?.OnDeselected(), this.s1m = t, this.s1m.OnSelected(), this.Wjt(),
                    "Switch" !== this.SPe?.GetCurrentSequence() ? this.SPe?.PlayLevelSequenceByName(
                        "Switch") : this.SPe?.ReplaySequenceByKey("Switch"))
            }, this.ou_ = () => {
                var t = new HonamiStoryQuestItem_1.HonamiStoryQuestItem;
                return t.BindOnClickTask(this.nu_), t
            }, this.jWt = () => {
                return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
            }, this.p5t = () => {
                var t = this.s1m?.Data;
                t && (ModelManager_1.ModelManager.HonamiStoryModel.SetSubQuestTrack(t), this.CloseMe())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.lqe.SetHelpBtnActive(!1), this.zc_ = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(1), this.ou_, this.GetItem(2)
                .GetOwner(), !0), this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this
                .jWt), this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(13)), this.p9t.SetFunction(this.p5t),
            this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), await this.h1m(), this
            .l1m()
    }
    OnBeforeShow() {
        this.GetItem(11)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.Wjt()
    }
    async h1m() {
        var t = [],
            i = (HonamiStoryUtil_1.HonamiStoryUtil.CheckInActivityQuest() && t.push(1), ModelManager_1
                .ModelManager.FunctionModel?.IsOpen(10113));
        i && 0 < ModelManager_1.ModelManager.HonamiStoryModel.GetQuestDataListByQuestType(2)
            .length && t.push(2), await this.zc_.RefreshByDataAsync(t)
    }
    l1m() {
        this.s1m && (this.s1m.OnDeselected(), this.s1m = void 0);
        for (const t of this.zc_.GetLayoutItemList())
            for (const i of t.GetTaskChildItemList()) this.a1m.push(i);
        0 === this.a1m.length ? Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryQuestView 没有任务子item") : (this.s1m || (this.s1m = this.a1m[0]), this.s1m
        .OnSelected())
    }
    Wjt() {
        var t, i, e, s;
        this.s1m ? (t = this.s1m.Data) ? (i = t.IsInDungeon, this.bif(t), this.GetText(8)
                .SetText(t.GetDesc()), 0 === (s = t.GetRewardId()) ? (this.H3e.SetActive(!1), this.GetText(14)
                    .SetUIActive(!1)) : (e = 0 < (s = this.I2e(s))
                    .length, this.H3e.RefreshByData(s), this.H3e.SetActive(e), this.GetText(14)
                    .SetUIActive(e)), this.p9t.SetActive(!1), i && 2 === t.TaskType && (s = t.IsFinished(), this
                    .GetItem(11)
                    .SetUIActive(s), s || (this.b8t(t), this.p9t.SetEnableClick(!0), this.p9t.SetActive(!0))),
                i || 1 !== t.TaskType || (this.p9t.SetLocalTextNew("HonamiStory_MainTask_Tracking"), this.p9t
                    .SetEnableClick(!1), this.p9t.SetActive(!0)), this.qfm(t)) : Log_1.Log.CheckError() && Log_1
            .Log.Error("HonamiStory", 78, "HonamiStoryQuestView 没有任务数据") : Log_1.Log.CheckError() && Log_1.Log
            .Error("HonamiStory", 78, "HonamiStoryQuestView 没有当前选中任务item")
    }
    bif(t) {
        var i = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.GetNameKey()),
            e = this.GetText(3);
        let s = "";
        1 === t.TaskType ? (s = StringUtils_1.StringUtils.Format(HonamiStoryDefine_1.RICHTXT_QUEST, i), e
                ?.SetRichText(!0)) : (t = t.Config, s = 1 !== t.TaskType ? (e?.SetRichText(!1), i) : (e
                ?.SetRichText(!0), StringUtils_1.StringUtils.Format(HonamiStoryDefine_1.RICHTXT_QUEST, i))), e
            ?.SetText(s)
    }
    b8t(t) {
        t.Id === ModelManager_1.ModelManager.HonamiStoryModel.CurTrackTaskData?.Id ? this.p9t.SetLocalTextNew(
            "HonamiStory_Cancel_Track") : this.p9t.SetLocalTextNew("HonamiStory_Track")
    }
    async qfm(t) {
        var i = this.GetItem(5),
            t = t.GetTreeShowData();
        t ? (i.SetUIActive(!0), this.jno || (this.jno = new QuestViewStep_1.QuestViewStep(0, -1), await this.jno
                .CreateThenShowByActorAsync(i.GetOwner())), await this.jno.Update(t), this.jno.SetActive(!
            0)) : i.SetUIActive(!1)
    }
    I2e(t) {
        var i, e, s, r = [],
            t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreview(t),
            o = this.s1m?.Data;
        for ([i, e] of t) 2 === o?.TaskType ? (s = e * ModelManager_1.ModelManager.HonamiStoryModel
            .GetSubTaskBonusDataList(), r.push([{
                ItemId: i,
                IncId: 0
            }, s])) : r.push([{
            ItemId: i,
            IncId: 0
        }, e]);
        return r
    }
}
exports.HonamiStoryQuestView = HonamiStoryQuestView;
//# sourceMappingURL=HonamiStoryQuestView.js.map
