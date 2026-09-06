"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlLevelData = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
class DangoBrawlLevelData
{
    constructor(t)
    {
        this.Mne = 0;
        this.Cbo = DangoBrawlDefine_1.EDangoBrawlLevelState.Locked;
        this.g3v = 0;
        this.IsNew = !1;
        this.IsLast = !1;
        this.Mne = t
    }
    UpdateData(t)
    {
        switch (t.Y4n)
        {
            case Protocol_1.Aki.Protocol.kuv.pBs:
                this.Cbo = DangoBrawlDefine_1.EDangoBrawlLevelState.Locked;
                break;
            case Protocol_1.Aki.Protocol.kuv.Cmv:
                this.Cbo = DangoBrawlDefine_1.EDangoBrawlLevelState.Unlocked;
                break;
            case Protocol_1.Aki.Protocol.kuv.Ezs:
                this.Cbo = DangoBrawlDefine_1.EDangoBrawlLevelState.Passed;
                break;
            default:
                this.Cbo = DangoBrawlDefine_1.EDangoBrawlLevelState.Locked
        }
        this.g3v = t.Duv
    }
    rTo()
    {
        return ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(this.Mne)
    }
    get IsPassed()
    {
        return this.Cbo === DangoBrawlDefine_1.EDangoBrawlLevelState.Passed
    }
    get IsLocked()
    {
        return this.Cbo === DangoBrawlDefine_1.EDangoBrawlLevelState.Locked
    }
    get IsNormalMode()
    {
        return this.Mode === DangoBrawlDefine_1.EDangoBrawlLevelMode.Normal
    }
    get RetryCount()
    {
        return this.g3v
    }
    get MaxRetryCount()
    {
        return this.rTo().HpCount
    }
    get WinCount()
    {
        return this.rTo().WinCount
    }
    get AdditionRound()
    {
        return this.rTo().AdditionRound
    }
    get Id()
    {
        return this.Mne
    }
    get Name()
    {
        return this.rTo().Name
    }
    get SimpleName()
    {
        return this.rTo().SimpleName
    }
    get Icon()
    {
        return this.rTo().Icon
    }
    get SelIcon()
    {
        return this.rTo().SelIcon
    }
    get Desc()
    {
        return this.rTo().Desc
    }
    get BgStyle()
    {
        return this.rTo().BgStyle
    }
    get BgNumIcon()
    {
        return this.rTo().BgNumIcon
    }
    get Mode()
    {
        return this.rTo().Mode
    }
    get EnvironmentDesc()
    {
        return this.rTo().EnvirDesc
    }
    get PassConditionDesc()
    {
        return this.rTo().PassCondDesc
    }
    get UnlockConditionDesc()
    {
        return this.rTo().UnlockCondDesc
    }
    get FirstClearDropId()
    {
        return this.rTo().FirstClearDropId
    }
    get UnlockRoleId()
    {
        return this.rTo().UnlockRoleId[0] ?? 0
    }
    get FirstUnlockRoleId()
    {
        return this.UnlockRoleId
    }
    get UnlockRoleIdList()
    {
        return [...this.rTo().UnlockRoleId]
    }
    get DefaultRoleId()
    {
        return this.rTo().DefaultRoleId
    }
    get AdventureLeftIcon()
    {
        return this.rTo().AdventureRoleIcon1
    }
    get AdventureRightIcon()
    {
        return this.rTo().AdventureRoleIcon2
    }
    get FirstSpineAtlasPath()
    {
        return this.rTo().SpineAtlasPaths[0] ?? ""
    }
    get FirstSpineSkeletonDataPath()
    {
        return this.rTo().SpineSkeletonDataPaths[0] ?? ""
    }
    get SecondSpineAtlasPath()
    {
        return this.rTo().SpineAtlasPaths[1] ?? ""
    }
    get SecondSpineSkeletonDataPath()
    {
        return this.rTo().SpineSkeletonDataPaths[1] ?? ""
    }
    get FirstSpineAnim()
    {
        return this.rTo().SpineNormalAnims[0] ?? ""
    }
    get FirstSpineLoopAnim()
    {
        return this.rTo().SpineLoopAnims[0] ?? ""
    }
    get SecondSpineAnim()
    {
        return this.rTo().SpineNormalAnims[1] ?? ""
    }
    get SecondSpineLoopAnim()
    {
        return this.rTo().SpineLoopAnims[1] ?? ""
    }
    get FirstEnemyRoleId()
    {
        return 0
    }
}
exports.DangoBrawlLevelData = DangoBrawlLevelData;
//# sourceMappingURL=DangoBrawlLevelData.js.map
