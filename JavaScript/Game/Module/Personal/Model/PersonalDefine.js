"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.playerTitleQualityToColor = exports.PersonalInfoData = exports.RoleShowEntry = exports.PersonalPlayerTitleData = exports.PersonalCardData = exports.STOP_AUDIO_EVENT_NAME = exports.MAX_NAME_LENGTH = exports.MAX_SIGN_LENGTH = void 0;
const BackgroundCardById_1 = require("../../../../Core/Define/ConfigQuery/BackgroundCardById");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../Common/TimeUtil");
ModelManager_1 = require("../../../Manager/ModelManager");
exports.MAX_SIGN_LENGTH = 40;
exports.MAX_NAME_LENGTH = 12;
exports.STOP_AUDIO_EVENT_NAME = "stop_gacha_role_audio";
class PersonalCardData
{

    constructor(t, i, e)
    {

        this.CardId = 0;
        this.IsRead = !1;
        this.IsUnLock = !1;
        this.CardId = t;
        this.IsRead = i;
        this.IsUnLock = e
    }
    RefreshData(t, i)
    {

        this.IsRead = t;
        this.IsUnLock = i
    }
}
exports.PersonalCardData = PersonalCardData;
class PersonalPlayerTitleData
{

    constructor(t, i)
    {

        this.PlayerTitleId = 0;
        this.StarLevel = void 0;
        this.IsUnLock = !1;
        this.UnlockTime = void 0;
        this.CurProgress = void 0;
        this.TargetProgress = void 0;
        this.StartTime = void 0;
        this.EndTime = void 0;
        this.PlayerTitleId = t;
        this.IsUnLock = i;
        i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PlayerTitleRecord) ?? new Map;
        this.IsUnLock ? void 0 === i.get(t) && (i.set(t, !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PlayerTitleRecord, i)) : void 0 !== i.get(t) && (i.delete(t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PlayerTitleRecord, i))
    }
    SetUnLockProgress(t, i)
    {

        this.CurProgress = t;
        this.TargetProgress = i
    }
    UnLock(t)
    {

        this.IsUnLock = !0;
        this.UnlockTime = t
    }
    SetStarLevel(t)
    {

        this.StarLevel = t
    }
    SetUnlockTime(t)
    {

        this.UnlockTime = t
    }
    GetIsShowRedDot()
    {

        return !!this.IsUnLock && ((LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.PlayerTitleRecord) ?? new Map).get(this.PlayerTitleId) ?? !1)
    }
    IsTimeLimitTitle()
    {

        return void 0 !== this.StartTime && void 0 !== this.EndTime
    }
    IsExpired()
    {

        return !!this.IsTimeLimitTitle() && TimeUtil_1.TimeUtil.GetServerTime() > this.EndTime
    }
    IsEffective()
    {

        return this.IsUnLock && !this.IsExpired()
    }
    GetRemainingDays()
    {

        var t;
        return !this.IsTimeLimitTitle() || (t = TimeUtil_1.TimeUtil.GetServerTime(), (t = this.EndTime - t) <= 0) ? 0 : Math.ceil(t / TimeUtil_1.TimeUtil.OneDaySeconds)
    }
    SetTimeLimit(t, i)
    {

        this.StartTime = t;
        this.EndTime = i
    }
}
exports.PersonalPlayerTitleData = PersonalPlayerTitleData;
class RoleShowEntry
{

    constructor(t, i)
    {

        this.Q6n = t;
        this.F6n = i
    }
}
exports.RoleShowEntry = RoleShowEntry;
class PersonalInfoData
{

    constructor()
    {

        this.RoleShowList = [];
        this.CardShowList = [];
        this.CurCardId = void 0;
        this.zk1 = 0;
        this.IsBirthdayDisplay = !1;
        this.CardDataList = [];
        this.Signature = "";
        this.HeadPhotoId = void 0;
        this.IsOtherData = !1;
        this.Level = 0;
        this.WorldLevel = 0;
        this.Name = "";
        this.PlayerTitleDataList = [];
        this.CurPlayerTitleId = void 0;
        this.CurPlayerTitleLevel = void 0;
        this.Sex = 0;
        this.PlayerId = 0;
        this.LastModifyNameTime = 0;
        this.ModifyName = StringUtils_1.EMPTY_STRING;
        this.ThirdUserId = void 0;
        this.ThirdOnlineId = void 0
    }
    GetUnlockCardDataCount()
    {

        let i = 0;
        return this.CardDataList.forEach(t =>
        {

            t.IsUnLock && i++
        }), i
    }
    GetCardList(i)
    {

        let t = this.CardDataList;
        return (t = t.filter(t => !!i || t.IsUnLock)).sort((t, i) =>
        {

            var e, s;
            return t.IsUnLock !== i.IsUnLock ? Number(i.IsUnLock) - Number(t.IsUnLock) : (e = BackgroundCardById_1.configBackgroundCardById.GetConfig(t.CardId); s = BackgroundCardById_1.configBackgroundCardById.GetConfig(i.CardId), e.SortIndex !== s.SortIndex ? s.SortIndex - e.SortIndex : i.CardId - t.CardId)
        }), t
    }
    get Birthday()
    {

        return this.zk1
    }
    set Birthday(t)
    {

        ModelManager_1.ModelManager.BirthdayModel.ResetYear = Math.floor(t / 1e4);
        this.zk1 = t % 1e4, t < 1e4 && (this.zk1 = 0)
    }
}
exports.PersonalInfoData = PersonalInfoData;
exports.playerTitleQualityToColor = {

[0]: "FFF7A0FF",
    1: "D3DEFFFF",
    2: "B19370FF"
};
//# sourceMappingURL=PersonalDefine.js.map
