"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OtherScenePlayerData = exports.WorldTeamRoleInfo = exports.WorldTeamPlayerFightInfo = exports.OnlineTeamData = exports.OnlineApplyData = exports.OnlineHallData = void 0;
const Info_1 = require("../../../Core/Common/Info");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../Common/TimeUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
PersonalDefine_1 = require("../Personal/Model/PersonalDefine");
class OnlineHallData
{

    constructor(t)
    {

        this.CardUnlockList = [];
        this.CurUsingCardId = 0;
        this.OGi = 0;
        for (const e of (this.kGi = t).SSs) this.CardUnlockList.push(new PersonalDefine_1.PersonalCardData(e, !0, !0));
        this.CurUsingCardId = t.ESs
    }
    SetApplyTime(t)
    {

        t <= 0 || (this.OGi = t)
    }
    get ApplyTimeLeftTime()
    {

        return this.OGi - TimeUtil_1.TimeUtil.GetServerTime()
    }
    get PlayerId()
    {

        return this.kGi.W5n
    }
    get HeadId()
    {

        return this.kGi.dSs
    }
    get Level()
    {

        return this.kGi.F6n
    }
    get PlayerCount()
    {

        return this.kGi.vSs
    }
    get WorldLevel()
    {

        return this.kGi.cSs
    }
    get Name()
    {

        return this.kGi.H8n
    }
    get PlayerName()
    {

        return this.kGi.H8n
    }
    get Signature()
    {

        return this.kGi.zVn
    }
    get PlayerCard()
    {

        return this.kGi.ESs
    }
    get PlayerTitleId()
    {

        return this.kGi.tnc
    }
    get PlayerTitleStarLevel()
    {

        return this.kGi.inc
    }
    get Sex()
    {

        return this.kGi.v7n
    }
    get PlayerDetails()
    {

        return this.kGi
    }
    get PlayerOriginWorldLevel()
    {

        return this.kGi.uSs
    }
    get Deactivation()
    {

        return this.kGi.cId
    }
    get PlayerLastOfflineTime()
    {

        return MathUtils_1.MathUtils.LongToNumber(this.kGi.fSs)
    }
    get ThirdPartyUserId()
    {

        return Info_1.Info.IsPs5Platform() ? this.kGi.ywa : this.kGi.XboxUserId
    }
    get ThirdAvoidId()
    {

        return Info_1.Info.IsPs5Platform() ? this.kGi.ywa : this.kGi.XboxAccountId
    }
    GetIfCanShowInHallList(t = void 0)
    {

        return !(ControllerHolder_1.ControllerHolder.KuroSdkController.PlayOnly() && "" === this.ThirdAvoidId || t && void 0 !== t.get(this.ThirdAvoidId))
    }
}
exports.OnlineHallData = OnlineHallData;
class OnlineApplyData
{

    constructor(t, e, r, i, s, h)
    {

        this.ThirdOnlineId = "";
        this.FGi = t;
        this.VGi = e;
        this.OGi = r;
        this.HGi = i;
        this.jGi = s;
        this.ThirdOnlineId = h
    }
    get ApplyTimeLeftTime()
    {

        return Number(MathUtils_1.MathUtils.LongToBigInt(this.OGi)) - TimeUtil_1.TimeUtil.GetServerTime()
    }
    get PlayerId()
    {

        return this.VGi
    }
    get RefuseTimestamp()
    {

        return this.OGi
    }
    get Level()
    {

        return this.jGi
    }
    get Name()
    {

        return this.FGi
    }
    get HeadId()
    {

        return this.HGi
    }
}
exports.OnlineApplyData = OnlineApplyData;
class OnlineTeamData
{

    constructor(t, e, r, i, s, h, n, o, l, a, u, g)
    {

        this.Jmc = 0;
        this.Zmc = 0;
        this.Ru1 = 0;
        this.CardUnlockList = [];
        this.WGi = 0;
        this.CTd = 1;
        this.CurUsingCardId = 0;
        this.FGi = t;
        this.VGi = e;
        this.jGi = r;
        this.HGi = i;
        this.KGi = s;
        this.PlayerNumber = h;
        this.kGi = n;
        this.QGi = Protocol_1.Aki.Protocol.r7s.Proto_GREAT;
        this.Jmc = l;
        this.Zmc = a;
        this.Ru1 = u;
        this.CTd = g;
        for (const d of n.SSs) this.CardUnlockList.push(new PersonalDefine_1.PersonalCardData(d, !0, !0));
        this.CurUsingCardId = n.ESs
    }
    get PlayerId()
    {

        return this.VGi
    }
    get HeadId()
    {

        return this.HGi
    }
    set HeadId(t)
    {

        this.HGi = t
    }
    get Level()
    {

        return this.jGi
    }
    set Level(t)
    {

        this.jGi = t
    }
    get Name()
    {

        return this.GetFormationName()
    }
    set Name(t)
    {

        this.FGi = t
    }
    get PlayerTitleId()
    {

        return this.Jmc
    }
    get PlayerTitleStarLevel()
    {

        return this.Zmc
    }
    get Sex()
    {

        return this.Ru1
    }
    set Sex(t)
    {

        this.Ru1 = t
    }
    get WorldLevel()
    {

        return this.CTd
    }
    SetPlayerTitleInfo(t)
    {

        0 !== t.length && (t = t.split("_"); this.Jmc = parseInt(t[0]); t = 2 === t.length ? parseInt(t[1]) : 0; this.Zmc = t)
    }
    get PlayerName()
    {

        return this.GetFormationName()
    }
    GetRawName()
    {

        return this.FGi
    }
    GetOnlineName()
    {

        return Info_1.Info.IsPs5Platform() ? this.PlayerDetails.Qxa : this.PlayerDetails.XboxOnlineId
    }
    GetFormationName()
    {

        if (ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId())
        {

            var t = Info_1.Info.IsPs5Platform() ? this.PlayerDetails.Qxa : this.PlayerDetails.XboxOnlineId;
            if (void 0 !== t && "" !== t) return t
        }
        return this.FGi
    }
    get Signature()
    {

        return this.KGi
    }
    set Signature(t)
    {

        this.KGi = t
    }
    get PlayerNumber()
    {

        return this.WGi
    }
    set PlayerNumber(t)
    {

        this.WGi = t
    }
    get IsSelf()
    {

        return this.PlayerId === ModelManager_1.ModelManager.PlayerInfoModel.GetId()
    }
    get PingState()
    {

        return this.QGi
    }
    set PingState(t)
    {

        this.QGi = t
    }
    get PlayerDetails()
    {

        return this.kGi
    }
    set PlayerDetails(t)
    {

        this.kGi = t
    }
    get ThirdPartyUserId()
    {

        return Info_1.Info.IsPs5Platform() ? this.kGi.ywa : this.kGi.XboxUserId
    }
    get ThirdPartyOnlineId()
    {

        return Info_1.Info.IsPs5Platform() ? this.kGi.Qxa : this.kGi.XboxOnlineId
    }
    get ThirdAvoidId()
    {

        return Info_1.Info.IsPs5Platform() ? this.kGi.ywa : this.kGi.XboxAccountId
    }
    GetIfCanShowInHallList(t = void 0)
    {

        return !t || void 0 === t.get(this.ThirdAvoidId)
    }
}
exports.OnlineTeamData = OnlineTeamData;
class WorldTeamPlayerFightInfo
{

    constructor(t, e, r, i, s, h, n, o)
    {

        this.FGi = t;
        this.VGi = e;
        this.XGi = o;
        this.$Gi = r, Info_1.Info.IsPs5Platform() ? (this.$r0 = s; this.bSl = i) : (this.$r0 = h; this.bSl = n)
    }
    get PlayerId()
    {

        return this.VGi
    }
    get CurRoleId()
    {

        return this.$Gi
    }
    set CurRoleId(t)
    {

        this.$Gi = t
    }
    get RoleInfos()
    {

        return this.XGi
    }
    set RoleInfos(t)
    {

        this.XGi = t
    }
    GetRoleInfoByConfigId(t)
    {

        for (const e of this.XGi)
            if (e.RoleId === t) return e
    }
    get Name()
    {

        return this.FGi
    }
    set Name(t)
    {

        this.FGi = t
    }
    get ThirdPartyOnlineName()
    {

        return this.bSl
    }
    get ThirdPartyId()
    {

        return this.$r0
    }
}
exports.WorldTeamPlayerFightInfo = WorldTeamPlayerFightInfo;
class WorldTeamRoleInfo
{

    constructor(t, e, r)
    {

        this.JGi = 0;
        this.aTl = 0;
        this.zGi = 0;
        this.JGi = t;
        this.aTl = e;
        this.zGi = r
    }
    get RoleId()
    {

        return this.JGi
    }
    get RoleSkinId()
    {

        return this.aTl
    }
    get RoleLevel()
    {

        return this.zGi
    }
}
exports.WorldTeamRoleInfo = WorldTeamRoleInfo;
class OtherScenePlayerData
{

    constructor(t, e, r, i)
    {

        this.PlayerId = 0;
        this.MapId = 0;
        this.Area = 0;
        this.Location = void 0;
        this.PlayerId = t;
        this.MapId = e;
        this.Location = Vector_1.Vector.Create(r);
        this.Area = i
    }
    SetLocation(t)
    {

        this.Location?.Set(t?.X ?? 0, t?.Y ?? 0, t?.Z ?? 0)
    }
}
exports.OtherScenePlayerData = OtherScenePlayerData;
//# sourceMappingURL=OnlineHallData.js.map
