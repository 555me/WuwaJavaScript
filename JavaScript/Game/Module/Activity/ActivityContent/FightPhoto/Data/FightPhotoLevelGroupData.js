"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoLevelGroupData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class FightPhotoLevelGroupData
{
    constructor(t)
    {
        this.Lo = void 0;
        this.yPd = [];
        this.NAu = 0;
        this.TD0 = [];
        this.Lo = t
    }
    PushFightPhotoLevel(t)
    {
        this.yPd.push(t);
        for (const e of t.TargetRoles) this.TD0.includes(e) || this.TD0.push(e)
    }
    get LevelIdList()
    {
        return this.Lo.Difficulty
    }
    get LevelDataList()
    {
        return this.yPd
    }
    set UnlockTime(t)
    {
        this.NAu = t / TimeUtil_1.TimeUtil.InverseMillisecond
    }
    get UnlockTime()
    {
        return this.NAu
    }
    IsReachUnlockTime()
    {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return 0 === this.NAu || this.UnlockTime < t
    }
    get IsUnLock()
    {
        return this.IsReachUnlockTime()
    }
    get IsFinished()
    {
        for (const t of this.yPd)
            if (!t.IsFinished) return !1;
        return !0
    }
    get FirstUnFinishedLevelData()
    {
        return this.yPd.find(t => t.IsUnLock && !t.IsFinished) ?? this.yPd.find(t => !t.IsUnLock) ?? this.yPd[this.yPd.length - 1]
    }
    get HasRedDot()
    {
        for (const t of this.yPd)
            if (t.HasRedDot) return !0;
        return !1
    }
    get Id()
    {
        return this.Lo.Id
    }
    get SortId()
    {
        return this.Lo.SortId
    }
    get ThemeName()
    {
        return this.Lo.ThemeName
    }
    get RoleTextureLight()
    {
        return this.Lo.RoleTextureLight
    }
    get RoleTextureDark()
    {
        return this.Lo.RoleTextureDark
    }
    get NumTexture()
    {
        return this.Lo.NumSprite
    }
    get NumTexture2()
    {
        return this.Lo.NumTextureAdd
    }
    get TargetRoleName()
    {
        var t, e;
        return 1 < this.TD0.length ? this.Lo.TargetRoleListName : void 0 === (t = this.TD0[0]) ? "" : (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t)) ? e.Name : (Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71, "关卡组拍照目标不存在", ["levelGroupId";
this.Lo.Id], ["roleId", t]), "")
    }
    get TargetRoleIds()
    {
        return this.TD0
    }
}
exports.FightPhotoLevelGroupData = FightPhotoLevelGroupData;
//# sourceMappingURL=FightPhotoLevelGroupData.js.map
