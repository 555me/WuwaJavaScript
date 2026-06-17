"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorDecalLinkQuestViewModel = exports.MotorDecalLinkIpViewModel = exports.MotorDecalLinkMainViewModel = exports.MotorDecalLinkData = void 0;
const LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../ActivityCommonDefine");
ActivityData_1 = require("../../ActivityData");
MotorDecalLinkUtil_1 = require("./MotorDecalLinkUtil");
STORAGE_HAS_FIRST_READ_KEY = 1;
class MotorDecalLinkData extends ActivityData_1.ActivityBaseData
{

    constructor(t)
    {

        var i;
        super();
        this.eDm = new Map;
        this.MainViewModel = new MotorDecalLinkMainViewModel;
        this.mzC = !1;
        for (const e of ConfigManager_1.ConfigManager.MotorDecalLinkConfig.GetIpConfigListByActivityId(t))
            for (const s of ConfigManager_1.ConfigManager.MotorDecalLinkConfig.GetTaskConfigListByIpId(e.Id)) this.eDm.has(s.TaskId) || ((i = new ActivityCommonDefine_1.ActivityTaskData).Id = s.TaskId; this.eDm.set(s.TaskId, i))
    }
    PhraseEx(t)
    {

        this.MainViewModel.InitFromActivityDataIfNot(this);
        t = t?.S$C;
        if (t)
        {

            MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("活动协议推送活动信息", ["id";
this.Id]);
            this.mzC = 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, STORAGE_HAS_FIRST_READ_KEY, 0, 0);
            for (const e of t.nAu ?? [])
            {

                var i = this.eDm.get(e.s5n);
                i && (i.Refresh(e); i.Status = this.tDm(e.H6n))
            }
            this.MainViewModel.RefreshIpTaskStates(this.eDm);
            this.MainViewModel.HasFirstRead = this.mzC;
            this.MainViewModel.HasRewardCanReceive = this.HasAnyRewardCanReceive(), MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("活动已读状态", ["this.Id";
this.Id], ["this.HasFirstRead";
this.mzC]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
        else MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("活动协议未推送活动信息")
    }
    OnRewardReceiveByTaskIds(t)
    {

        MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("领奖成功", ["taskIds", t]);
        for (const e of t)
        {

            var i = this.eDm.get(e);
            i && (i.Status = 2)
        }
        this.MainViewModel.RefreshIpTaskStates(this.eDm);
        this.MainViewModel.HasRewardCanReceive = this.HasAnyRewardCanReceive()
    }
    ContainsTaskId(t)
    {

        return this.eDm.has(t)
    }
    OnTaskUpdateNotify(t)
    {

        var i, e;
        t = t.vlu;
        t && (i = t.s5n; e = this.eDm.get(i)) && (MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("OnTaskUpdateNotify", ["taskId", i], ["taskData", e]); e.Id = t.s5n; e.Current = t.lMs; e.Target = t.j6n; e.Status = this.tDm(t.H6n); this.MainViewModel.RefreshIpTaskStates(this.eDm); this.MainViewModel.HasRewardCanReceive = this.HasAnyRewardCanReceive())
    }
    tDm(t)
    {

        switch (t)
        {

            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning:
                return 1;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                return 0;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                return 2
        }
        return 1
    }
    HasAnyRewardCanReceive()
    {

        for (var [, t] of this.eDm)
            if (0 === t.Status) return !0;
        return !1
    }
    GetExDataRedPointShowState()
    {

        return !this.GetExDataFinishShowState() && (this.HasAnyRewardCanReceive() || !this.mzC)
    }
    GetExDataFinishShowState()
    {

        for (var [, t] of this.eDm)
            if (2 !== t.Status) return !1;
        return !0
    }
    SetHasFirstRead()
    {

        MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("设置活动已读", ["this.Id";
this.Id]), ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, STORAGE_HAS_FIRST_READ_KEY, 0, 0, 1);
        this.mzC = !0;
        this.MainViewModel.HasFirstRead = !0
    }
}
exports.MotorDecalLinkData = MotorDecalLinkData;
class MotorDecalLinkMainViewModel
{

    constructor()
    {

        this.gzC = 0;
        this.HelpId = 0;
        this.CaptionTitle = "";
        this.IpList = [];
        this.CurrentIpIndex = 0;
        this.ProgressText = "";
        this.ProgressCompletedCount = 0;
        this.ProgressTotalCount = 0;
        this.HasFirstRead = !1;
        this.HasRewardCanReceive = !1
    }
    get ActivityId()
    {

        return this.gzC
    }
    InitFromActivityDataIfNot(t)
    {

        var i = t?.Id;
        if (this.gzC !== i)
        {

            this.gzC = i;
            this.HelpId = t?.GetHelpId() ?? 0;
            this.CaptionTitle = t?.GetTitleTextId() ?? "";
            var e = ConfigManager_1.ConfigManager.MotorDecalLinkConfig.GetIpConfigListByActivityId(i);
            for (let t = 0; t < e.length; t++)
            {

                var s = e[t];
                o = new MotorDecalLinkIpViewModel;
                o.InitFromConfig(s, t);
                o.ActivityId = i;
                this.IpList.push(o)
            }
            MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("MainViewModel初始化", ["ipList", e.map(t => t.Id)]);
            this.SelectIpIndex(0)
        }
    }
    SelectIpIndex(t)
    {

        t < 0 || t >= this.IpList.length || (this.CurrentIpIndex = t)
    }
    MoveSelectIpIndex(t)
    {

        let i = this.CurrentIpIndex + t;
        (i %= this.IpList.length) < 0 && (i += this.IpList.length);
        this.SelectIpIndex(i)
    }
    RefreshIpTaskStates(t)
    {

        for (const i of this.IpList) i.RefreshTaskStates(t);
        this.Nqe(t)
    }
    Nqe(t)
    {

        this.ProgressTotalCount = t.size;
        this.ProgressCompletedCount = 0;
        for (var [, i] of t) 2 === i.Status && this.ProgressCompletedCount++;
        this.ProgressText = this.ProgressCompletedCount + "/" + this.ProgressTotalCount
    }
    GetCurrentIpViewModel()
    {

        return this.IpList[this.CurrentIpIndex]
    }
}
exports.MotorDecalLinkMainViewModel = MotorDecalLinkMainViewModel;
class MotorDecalLinkIpViewModel
{

    constructor()
    {

        this.IpId = 0;
        this.ActivityId = 0;
        this.IpIndex = 0;
        this.StickerList = [];
        this.TaskIdList = [];
        this.xBp = "";
        this.BBp = "";
        this.MainPicturePath = "";
        this.QuestViewModelList = [];
        this.DecalTexturePaths = [];
        this.DecalPreviewPaths = [];
        this.fzC = new Map
    }
    GetNameLogoPath()
    {

        var t = LanguageSystem_1.LanguageSystem.PackageLanguage === CommonDefine_1.CHS;
        i = 0 < this.BBp.length;
        return t && i ? this.BBp : this.xBp
    }
    InitFromConfig(t, i)
    {

        this.IpId = t.Id;
        this.IpIndex = i;
        this.StickerList = t.IpStickerList;
        this.xBp = t.IpNamePath ?? "";
        this.BBp = t.IpNamePathCN ?? "";
        this.MainPicturePath = t.BackgroundPath;
        this.TaskIdList = ConfigManager_1.ConfigManager.MotorDecalLinkConfig.GetTaskConfigListByIpId(t.Id).map(t => t.TaskId);
        this.CzC(), MotorDecalLinkUtil_1.MotorDecalLinkUtil.Debug("MotorDecalLinkIpViewModel初始化", ["ipId";
this.IpId], ["defaultNameLogoPath";
this.xBp], ["nameLogoPathCn";
this.BBp], ["resolvedNameLogoPath";
this.GetNameLogoPath()])
    }
    CzC()
    {

        this.DecalTexturePaths.length = 0;
        this.DecalPreviewPaths.length = 0;
        const i = ConfigManager_1.ConfigManager.MotorDiyConfig;
        var t = ConfigManager_1.ConfigManager.MotorDecalLinkConfig;
        if (i && 0 !== this.StickerList.length)
            for (const s of this.StickerList)
            {

                this.DecalTexturePaths.push((t =>
                {

                    t = i.GetMotorStickerConfig(t);
                    return t ? t.StickerIconPath ?? t.Icon ?? "" : ""
                })(s));
                var e = t?.GetStickerPreviewConfig(s)?.PreviewPath ?? "";
                this.DecalPreviewPaths.push(e)
            }
    }
    RefreshTaskStates(t)
    {

        this.fzC.clear();
        for (const e of this.TaskIdList)
        {

            var i = t.get(e);
            i && this.fzC.set(e, i)
        }
        this.RefreshQuestViewModelList()
    }
    RefreshQuestViewModelList()
    {

        var t = [[], [], []];
        for (const o of ConfigManager_1.ConfigManager.MotorDecalLinkConfig.GetTaskConfigListByIpId(this.IpId))
        {

            var i = this.fzC.get(o.TaskId)?.Status ?? 1;
            (0 === i ? t[0] : 2 === i ? t[2] : t[1]).push(o)
        }
        var e = [];
        for (const r of t)
        {

            r.sort((t, i) => t.Sort - i.Sort);
            for (const a of r) e.push(a.TaskId)
        }
        this.QuestViewModelList.length = 0;
        for (const h of e)
        {

            var s = this.fzC.get(h);
            const n = new MotorDecalLinkQuestViewModel;
            n.TaskId = h;
            n.IpId = this.IpId;
            n.ActivityId = this.ActivityId;
            n.Current = s?.Current ?? 0;
            n.Target = s?.Target ?? 1;
            n.Status = s?.Status ?? 1;
            s = ConfigManager_1.ConfigManager.MotorDecalLinkConfig.GetTaskConfig(h);
            s && (n.TaskName = s.TaskName; n.AccessId = s.AccessId, s.RewardInfo.forEach((t, i) => n.RewardInfo.set(i, t)));
            this.QuestViewModelList.push(n)
        }
    }
}
exports.MotorDecalLinkIpViewModel = MotorDecalLinkIpViewModel;
class MotorDecalLinkQuestViewModel
{

    constructor()
    {

        this.TaskId = 0;
        this.IpId = 0;
        this.ActivityId = 0;
        this.Current = 0;
        this.Target = 1;
        this.Status = 1;
        this.TaskName = "";
        this.RewardInfo = new Map;
        this.AccessId = 0
    }
}
exports.MotorDecalLinkQuestViewModel = MotorDecalLinkQuestViewModel;
//# sourceMappingURL=MotorDecalLinkData.js.map
