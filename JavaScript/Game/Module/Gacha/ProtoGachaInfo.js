"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProtoGachaInfo = exports.ProtoGachaPoolInfo = void 0;
const Log_1 = require("../../../Core/Common/Log");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
class ProtoGachaPoolInfo
{
    constructor(t)
    {
        this.Id = 0;
        this.BeginTime = 0;
        this.EndTime = 0;
        this.Sort = 0;
        this.Title = "";
        this.Description = "";
        this.UiType = 0;
        this.ThemeColor = "";
        this.ShowIdList = [];
        this.UpList = [];
        this.PreviewIdList = [];
        this.ComplianceDetail = "";
        this.Id = t.s5n;
        this.BeginTime = MathUtils_1.MathUtils.LongToNumber(t.cps);
        this.EndTime = MathUtils_1.MathUtils.LongToNumber(t.dps);
        this.Title = t.tbs;
        this.Description = t.fb_;
        this.UiType = t.Cb_;
        this.ThemeColor = t.gb_;
        this.ShowIdList = t.pb_;
        this.UpList = t.vb_;
        this.PreviewIdList = t.yb_;
        this.ComplianceDetail = t.Wzd;
        t = ConfigManager_1.ConfigManager.GachaConfig.GetGachaPoolConfig(this.Id);
        t && (this.Sort = t.Sort)
    }
}
exports.ProtoGachaPoolInfo = ProtoGachaPoolInfo;
class ProtoGachaInfo
{
    constructor(t)
    {
        this.Id = 0;
        this.TodayTimes = 0;
        this.TotalTimes = 0;
        this.ItemId = 0;
        this.GachaConsumes = void 0;
        this.UsePoolId = 0;
        this.bKt = [];
        this.BeginTime = 0;
        this.EndTime = 0;
        this.DailyLimitTimes = 0;
        this.TotalLimitTimes = 0;
        this.ResourcesId = "";
        this.GroupId = 0;
        this.Sort = 0;
        this.GachaAccumulateId = 0;
        this.GachaDiscountInfos = [];
        this.OnlyViewDiscount = !1;
        this.IsShowProgress = !1;
        this.DiscountTagDetails = new Map;
        this.Id = t.s5n;
        this.TodayTimes = t._9n;
        this.TotalTimes = t.u9n;
        this.ItemId = t.L8n;
        this.GachaConsumes = t.WUs;
        this.UsePoolId = t.KUs;
        this.GachaAccumulateId = t.iIp;
        this.GachaDiscountInfos = t.C30 ?? [];
        this.OnlyViewDiscount = !!t.p30;
        this.IsShowProgress = !!t.TX0;
        var i = t.RX0 ??
        {};
        for (const o of Object.keys(i)) this.DiscountTagDetails.set(Number(o), i[o]);
        var s = t.QUs;
        if (s)
            for (const h of s) this.bKt.push(new ProtoGachaPoolInfo(h));
        this.BeginTime = MathUtils_1.MathUtils.LongToNumber(t.cps);
        this.EndTime = MathUtils_1.MathUtils.LongToNumber(t.dps);
        this.DailyLimitTimes = t.XUs;
        this.TotalLimitTimes = t.YUs;
        this.ResourcesId = t.JUs;
        s = ConfigManager_1.ConfigManager.GachaConfig.GetGachaConfig(this.Id);
        s && (this.Sort = s.Sort; this.GroupId = s.RuleGroupId)
    }
    GetFirstValidPool()
    {
        var t = this.GetValidPoolList();
        if (t && 0 < t.length) return t[0]
    }
    GetPoolInfo(t)
    {
        let i = void 0;
        for (const s of this.bKt) s.Id === t && (i = s);
        return i
    }
    GetCurrentPoolInfo()
    {
        if (0 !== this.UsePoolId) return this.GetPoolInfo(this.UsePoolId);
        Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 35, "ProtoGachaInfo.GetCurrentPoolInfo UsePoolId is 0!")
    }
    GetPoolEndTimeByPoolId(t)
    {
        t = this.GetPoolInfo(t);
        return this.GetPoolEndTimeByPoolInfo(t)
    }
    GetPoolEndTimeByPoolInfo(t)
    {
        var i = this.EndTime;
        return !t || 0 === (t = t.EndTime) || 0 !== i && i < t ? i : t
    }
    GetValidPoolList()
    {
        var t = this.bKt;
        if (t)
        {
            var i = [];
            for (const s of t) this.IsPoolValid(s) && i.push(s);
            return i.sort((t, i) => t.Sort - i.Sort), i
        }
    }
    IsPoolValid(t)
    {
        t = this.GetPoolEndTimeByPoolInfo(t);
        return 0 === t || t >= TimeUtil_1.TimeUtil.GetServerTime()
    }
}
exports.ProtoGachaInfo = ProtoGachaInfo;
//# sourceMappingURL=ProtoGachaInfo.js.map
