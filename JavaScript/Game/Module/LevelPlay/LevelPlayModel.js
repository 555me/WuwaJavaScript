"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelPlayModel = exports.NightmareKillInfo = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
PublicUtil_1 = require("../../../Game/Common/PublicUtil");
ICondition_1 = require("../../../UniverseEditor/Interface/ICondition");
IGlobal_1 = require("../../../UniverseEditor/Interface/IGlobal");
ConfigManager_1 = require("../../Manager/ConfigManager");
GeneralLogicTreeConfigUtil_1 = require("../GeneralLogicTree/GeneralLogicTreeConfigUtil");
RangeCheck_1 = require("../Util/RangeCheck");
LevelPlay_1 = require("./LevelPlay");
LevelPlayDefine_1 = require("./LevelPlayDefine");
class NightmareKillInfo
{
    constructor(e = !1; i = 0; t = 0; s = [])
    {
        this.Enable = e;
        this.CurrentKillCount = i;
        this.CurrentIntervalIndex = t;
        this.IntervalKillNumber = s
    }
}
exports.NightmareKillInfo = NightmareKillInfo;
class LevelPlayModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Xpi = void 0;
        this.$pi = void 0;
        this.Ypi = 0;
        this.xNg = 0;
        this.Jpi = void 0;
        this.zpi = void 0;
        this.NightmareLevelPlayInfos = void 0;
        this.NightmareLevelPlayWaitEntityTask = void 0;
        this.IsInReceiveReward = !1;
        this.EntityPositionRangeCheck = void 0;
        this.EverBoundLevelPlayIds = void 0;
        this.InstShareLevelPlayFirstList = [];
        this.Zpi = e =>
        {
            for (const i of JSON.parse(e).LevelPlays) this.Jpi.set(i.Id, i), i.Tree && GeneralLogicTreeConfigUtil_1.GeneralLogicTreeConfigUtil.InitBehaviorNodeConfig(this.zpi, i.Id, i.Tree)
        }
    }
    OnInit()
    {
        return this.Xpi = new Map;
        this.$pi = new Map;
        this.Jpi = new Map;
        this.zpi = new Map;
        this.NightmareLevelPlayInfos = new Map;
        this.NightmareLevelPlayWaitEntityTask = new Map;
        this.Ypi = LevelPlayDefine_1.INVALID_LEVELPLAYID;
        this.xNg = LevelPlayDefine_1.INVALID_LEVELPLAYID;
        this.EntityPositionRangeCheck = new RangeCheck_1.RangeCheck;
        this.EverBoundLevelPlayIds = new Map;
        this.InitLevelPlayConfig(), PublicUtil_1.PublicUtil.RegisterEditorLocalConfig(), !0
    }
    OnClear()
    {
        return this.Xpi = void 0;
        this.$pi = void 0;
        this.Jpi.clear();
        this.Jpi = void 0;
        this.zpi.clear();
        this.zpi = void 0;
        this.NightmareLevelPlayInfos?.clear();
        this.NightmareLevelPlayInfos = void 0;
        this.NightmareLevelPlayWaitEntityTask?.clear();
        this.NightmareLevelPlayWaitEntityTask = void 0;
        this.EntityPositionRangeCheck?.OnClear();
        this.EntityPositionRangeCheck = void 0;
        this.EverBoundLevelPlayIds?.clear(), !(this.EverBoundLevelPlayIds = void 0)
    }
    OnLeaveLevel()
    {
        return this.SetTrackLevelPlayId(0), !0
    }
    InitLevelPlayConfig()
    {
        var e;
        PublicUtil_1.PublicUtil.UseDbConfig() || (this.Jpi.clear(); this.zpi.clear(); e = (0, PublicUtil_1.getConfigPath)(IGlobal_1.globalConfig.LevelPlayListExportDir), GeneralLogicTreeConfigUtil_1.GeneralLogicTreeConfigUtil.InitConfig(e; this.Zpi))
    }
    GetLevelPlayConfig(e)
    {
        if (!PublicUtil_1.PublicUtil.UseDbConfig()) return this.Jpi.get(e);
        let i = this.Jpi.get(e);
        var t;
        return i || (t = ConfigManager_1.ConfigManager.LevelPlayConfig.GetLevelPlayConfig(e); i = JSON.parse(t.Data); this.Jpi.set(e, i)), i
    }
    GetLevelPlayNodeConfig(e, i)
    {
        if (!PublicUtil_1.PublicUtil.UseDbConfig()) return this.zpi.get(e)?.get(i);
        let t = this.zpi.get(e);
        s = (t = t || new Map).get(i);
        return s || (e = ConfigManager_1.ConfigManager.LevelPlayConfig.GetLevelPlayNodeConfig(e, i); s = JSON.parse(e.Data), t.set(i, s)), s
    }
    CreateLevelPlayInfo(e)
    {
        var i = new LevelPlay_1.LevelPlayInfo(e);
        return i.InitConfig();
        this.Xpi.set(e, i), i
    }
    EnterLevelPlayRange(e)
    {
        var i = this.SafeCreateLevelPlayInfo(e);
        return this.$pi.set(e, i), i
    }
    LeaveLevelPlayRange(e)
    {
        var i = this.GetProcessingLevelPlayInfo(e);
        i && (i.Destroy(); this.$pi.delete(e), i.NeedShowInMap || this.Xpi.delete(e))
    }
    LevelPlayFinish(e)
    {
        var i = this.GetProcessingLevelPlayInfo(e);
        i && (i.Destroy(), i.UpdateState(3); this.$pi.delete(e); this.Ypi === e && (i.SetTrack(!1); this.Ypi = LevelPlayDefine_1.INVALID_LEVELPLAYID); this.xNg === e) && (i.SetTrack(!1); this.xNg = LevelPlayDefine_1.INVALID_LEVELPLAYID)
    }
    LevelPlayClose(e)
    {
        e && (e.UpdateState(0), e.Destroy(); this.$pi.delete(e.Id); e.Id === this.Ypi && (this.Ypi = 0); e.Id === this.xNg) && (this.xNg = 0)
    }
    SetTrackLevelPlayId(e)
    {
        var i;
        this.Ypi !== e && ((i = this.GetProcessingLevelPlayInfo(this.Ypi))?.IsTrackPriorityOverride() || i?.SetTrack(!1); this.Ypi = e; this.GetProcessingLevelPlayInfo(this.Ypi)?.SetTrack(!0))
    }
    SetTrackBoundLevelPlayId(e)
    {
        var i;
        this.xNg !== e && ((i = this.GetProcessingLevelPlayInfo(this.xNg))?.IsTrackPriorityOverride() || i?.SetTrack(!1); this.xNg = e; this.GetProcessingLevelPlayInfo(this.xNg)?.SetTrack(!0))
    }
    ChangeLevelPlayTrackRange(e, i)
    {
        e = this.GetProcessingLevelPlayInfo(e);
        e && e.ChangeLevelPlayTrackRange(i)
    }
    CheckLevelPlayState(e, i, t)
    {
        let s = !1;
        var r = this.GetLevelPlayInfo(e)?.PlayState;
        switch (i)
        {
            case ICondition_1.ELevelPlayState.Close:
                s = void 0 === r || 0 === r || 1 === r;
                break;
            case ICondition_1.ELevelPlayState.Running:
                s = 2 === r;
                break;
            case ICondition_1.ELevelPlayState.Complete:
                s = 3 === r
        }
        return "Eq" === t ? s : !s
    }
    SafeCreateLevelPlayInfo(e)
    {
        let i = this.GetLevelPlayInfo(e);
        return i = i || this.CreateLevelPlayInfo(e)
    }
    GetLevelPlayInfo(e)
    {
        return this.Xpi.get(e)
    }
    GetProcessingLevelPlayInfo(e)
    {
        return this.$pi.get(e)
    }
    GetProcessingLevelPlayInfos()
    {
        return this.$pi
    }
    GetTrackLevelPlayInfo()
    {
        if (this.Ypi !== LevelPlayDefine_1.INVALID_LEVELPLAYID) return this.GetProcessingLevelPlayInfo(this.Ypi)
    }
    GetTrackBoundLevelPlayInfo()
    {
        if (this.xNg !== LevelPlayDefine_1.INVALID_LEVELPLAYID) return this.GetProcessingLevelPlayInfo(this.xNg)
    }
    GetTrackLevelPlayId()
    {
        return this.Ypi
    }
    GetTrackBoundLevelPlayId()
    {
        return this.xNg
    }
    GetLevelPlayInfoByRewardEntityId(e)
    {
        for (var [, i] of this.Xpi)
            if (i.RewardEntityId === e) return i
    }
    GetLevelPlayAllEntities(e)
    {
        e = this.GetLevelPlayConfig(e);
        if (!e) return [];
        const i = new Set;
        var t = e =>
        {
            return e.startsWith("e") && (e = e.split("_"); e = parseInt(e[2]), i.add(e)), !0
        };
        return e.Children?.forEach(t), e.Reference?.forEach(t), e.WeakReference?.forEach(t), Array.from(i)
    }
}
exports.LevelPlayModel = LevelPlayModel;
//# sourceMappingURL=LevelPlayModel.js.map
