"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuestUpdateTipsShowData = exports.LackResourceQuestViewShowData = exports.FishingEntrustViewShowData = exports.BehaviorTreeViewShowData = exports.LackResourceQuestTextInfo = exports.FishingEntrustStepTextInfo = exports.BehaviorTreeStepTextInfo = void 0;
class MissionViewStepTextInfoBase
{

    constructor(t, s, e)
    {

        this.InnerTidTitle = t;
        this.ShowConditions = s;
        this.ConditionText = e;
        this.CurConditionTextIndex = void 0
    }
}
class BehaviorTreeStepTextInfo extends MissionViewStepTextInfoBase
{

    constructor(t, s, e, i, h, r, o)
    {

        super(t, e, i);
        this.ShowSource = 0;
        this.Wfc = void 0;
        this.ProgressBar = void 0;
        this.BlankTitleStillShow = void 0;
        this.UsePreStateText = !1;
        this.CustomPlaceholderBindingProgressList = void 0;
        this.Wfc = s;
        this.ProgressBar = h;
        this.BlankTitleStillShow = r;
        this.CustomPlaceholderBindingProgressList = o
    }
    get TidTitle()
    {

        return void 0 === this.CurConditionTextIndex ? this.InnerTidTitle : this.ConditionText[this.CurConditionTextIndex].TidTitle
    }
    get QuestScheduleType()
    {

        return void 0 !== this.CurConditionTextIndex && this.ConditionText ? this.ConditionText[this.CurConditionTextIndex].QuestScheduleType : this.Wfc
    }
}
exports.BehaviorTreeStepTextInfo = BehaviorTreeStepTextInfo;
class FishingEntrustStepTextInfo extends MissionViewStepTextInfoBase
{

    constructor(t, s)
    {

        super(t, void 0, void 0);
        this.ProgressTargetId = s;
        this.ShowSource = 1
    }
    get TidTitle()
    {

        return this.InnerTidTitle
    }
    get QuestScheduleType()
    {

        return "FishingEntrust"
    }
}
exports.FishingEntrustStepTextInfo = FishingEntrustStepTextInfo;
class LackResourceQuestTextInfo extends MissionViewStepTextInfoBase
{

    constructor(t)
    {

        super(t, void 0, void 0);
        this.ShowSource = 2
    }
    get TidTitle()
    {

        return this.InnerTidTitle
    }
    get QuestScheduleType()
    {

        return "FishingEntrust"
    }
}
exports.LackResourceQuestTextInfo = LackResourceQuestTextInfo;
class BehaviorTreeViewShowData
{

    constructor(t, s, e, i, h, r, o, a, n, u)
    {

        this.BtType = t;
        this.Id = s;
        this.TreeConfigId = e;
        this.IsInChallenge = i;
        this.TrackIconConfigId = h;
        this.ShowPriority = r;
        this.TitleTextKey = o;
        this.MainStepInfo = a;
        this.SubStepInfos = n;
        this.ParentId = u;
        this.DataSource = 0
    }
    static Create(t, s, e, i, h, r, o, a, n, u)
    {

        return new BehaviorTreeViewShowData(t, s, e, i, h, r, o, a, n, u)
    }
}
exports.BehaviorTreeViewShowData = BehaviorTreeViewShowData;
class FishingEntrustViewShowData
{

    constructor(t, s, e, i, h)
    {

        this.Id = t;
        this.TrackIconConfigId = s;
        this.TitleTextKey = e;
        this.MainStepInfo = i;
        this.SubStepInfos = h;
        this.DataSource = 1;
        this.ShowPriority = 0;
        this.ParentId = 0;
        this.ShowPriority = t
    }
    static Create(t, s, e, i, h)
    {

        return new FishingEntrustViewShowData(t, s, e, i, h)
    }
}
exports.FishingEntrustViewShowData = FishingEntrustViewShowData;
class LackResourceQuestViewShowData
{

    constructor(t, s, e, i, h)
    {

        this.Id = t;
        this.TrackIconConfigId = s;
        this.TitleTextKey = e;
        this.MainStepInfo = i;
        this.SubStepInfos = h;
        this.DataSource = 2;
        this.ShowPriority = 0;
        this.ParentId = 0;
        this.ShowPriority = t
    }
    static Create(t, s, e, i, h)
    {

        return new LackResourceQuestViewShowData(t, s, e, i, h)
    }
}
exports.LackResourceQuestViewShowData = LackResourceQuestViewShowData;
class QuestUpdateTipsShowData
{

    constructor(t, s, e, i)
    {

        this.MissionViewShowData = t;
        this.IsSkipAnim = s;
        this.IsNewQuest = e;
        this.NodeId = i
    }
    get QuestId()
    {

        let t = 0;
        switch (this.MissionViewShowData.DataSource)
        {

            case 0:
                t = this.MissionViewShowData.TreeConfigId;
                break;
            case 2:
                t = this.MissionViewShowData.Id
        }
        return t
    }
}
exports.QuestUpdateTipsShowData = QuestUpdateTipsShowData;
//# sourceMappingURL=MissionViewDefine.js.map
