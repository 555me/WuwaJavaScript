"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaModel = exports.EffectiveGachaButtonInfo = exports.GachaTagInfo = exports.GachaContentInfo = exports.GachaResult = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiModelResourcesManager_1 = require("../UiComponent/UiModelResourcesManager");
GachaController_1 = require("./GachaController");
GachaDefine_1 = require("./GachaDefine");
ProtoGachaInfo_1 = require("./ProtoGachaInfo");
WEAPON_DEFAULT_SEQID = 3;
class GachaResult
{
    constructor()
    {
        this.e9n = void 0;
        this.a9n = [];
        this.IsNew = !0;
        this.h9n = [];
        this.l9n = void 0
    }
}
exports.GachaResult = GachaResult;
class GachaContentInfo
{
    constructor()
    {
        this.title = "";
        this.explain = "";
        this.detail = ""
    }
}
exports.GachaContentInfo = GachaContentInfo;
class GachaTagInfo
{
    constructor(e, t, o)
    {
        this.Kind = e;
        this.Text = t;
        this.DiscountPct = o
    }
}
exports.GachaTagInfo = GachaTagInfo;
class EffectiveGachaButtonInfo
{
    constructor()
    {
        this.Times = 0;
        this.Consume = 0;
        this.IsDiscount = !1;
        this.OriginConsume = void 0;
        this.TagCustomText = void 0
    }
    GetCustomTag()
    {
        if (this.TagCustomText) return new GachaTagInfo(0; this.TagCustomText)
    }
    GetDiscountTag()
    {
        var e;
        return 0 === this.Consume ? new GachaTagInfo(1) : this.IsDiscount && void 0 !== this.OriginConsume && 0 < this.OriginConsume ? (e = Math.floor(100 * (this.OriginConsume - this.Consume) / this.OriginConsume), new GachaTagInfo(2, void 0, e)) : void 0
    }
    static MakeDiscount(e, t, o, a)
    {
        var r = new EffectiveGachaButtonInfo;
        return r.Times = e;
        r.Consume = t;
        r.IsDiscount = !0;
        r.OriginConsume = o;
        r.TagCustomText = a, r
    }
    static MakePlain(e, t, o)
    {
        var a = new EffectiveGachaButtonInfo;
        return a.Times = e;
        a.Consume = t;
        a.TagCustomText = o, a
    }
}
exports.EffectiveGachaButtonInfo = EffectiveGachaButtonInfo;
class GachaModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.IsCacheShowNewNotify = !1;
        this.MWt = void 0;
        this.EWt = 0;
        this.SWt = void 0;
        this.yWt = void 0;
        this.IWt = void 0;
        this.TWt = !0;
        this.LWt = "";
        this.DWt = void 0;
        this.RWt = [];
        this.UWt = new Map;
        this.AWt = [];
        this.dup = 0
    }
    static IsLimit(e)
    {
        return 0 !== e.BeginTime || 0 !== e.EndTime
    }
    static IsValid(e)
    {
        var t;
        return !GachaModel.IsLimit(e) || (t = TimeUtil_1.TimeUtil.GetServerTime()) >= e.BeginTime && (t < e.EndTime || 0 === e.EndTime)
    }
    GetCachedGachaInfo()
    {
        return this.DWt.shift()
    }
    CacheGachaInfo(e)
    {
        this.DWt.push(e)
    }
    set RecordId(e)
    {
        this.LWt = e
    }
    get RecordId()
    {
        return this.LWt
    }
    get CanCloseView()
    {
        return this.TWt
    }
    set CanCloseView(e)
    {
        this.TWt = e
    }
    get TodayResultCount()
    {
        return this.EWt
    }
    set TodayResultCount(e)
    {
        this.EWt = e
    }
    get GachaInfoArray()
    {
        return this.MWt
    }
    get CurGachaResult()
    {
        return this.SWt
    }
    set CurGachaResult(e)
    {
        this.SWt = e;
        var t = new Map;
        for (const n of this.SWt)
        {
            var o = n?.e9n?.L8n;
            a = n?.e9n?.n9n;
            t.set(o, (t.get(o) ?? 0) + a)
        }
        for (const s of this.SWt)
        {
            var r = s?.e9n?.L8n;
            i = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(r);
            i ? s.IsNew = GachaController_1.GachaController.IsNewRole(i.Id) : (i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GachaWeaponRecord) ?? []).includes(r) ? s.IsNew = !1 : (s.IsNew = !0, i.push(r), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GachaWeaponRecord, i))
        }
    }
    GetGachaInfoByResourceId(e)
    {
        for (const t of this.MWt)
            if (t.ResourcesId === e) return t
    }
    IsAllDiscountUsedUp(e)
    {
        if (0 !== e.GachaDiscountInfos.length)
            for (const t of e.GachaDiscountInfos)
                if (t.p30 < t.f30) return !1;
        return !0
    }
    GetEffectiveGachaButtons(e)
    {
        var t = [];
        o = this.IsAllDiscountUsedUp(e);
        if (e.GachaConsumes)
        {
            for (const h of e.GachaConsumes)
            {
                const c = h.$Us;
                var a = h.HUs;
                r = e.GachaDiscountInfos.find(e => e.$Us === c);
                i = void 0 !== r && r.p30 < r.f30;
                n = e.DiscountTagDetails.get(c);
                i ? t.push(EffectiveGachaButtonInfo.MakeDiscount(c, r.C30, a, n)) : e.OnlyViewDiscount && !o || t.push(EffectiveGachaButtonInfo.MakePlain(c, a, void 0))
            }
            var s = t.some(e => e.IsDiscount);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[卡池折扣] 计算抽卡按钮", ["卡池Id", e.Id], ["按钮数", t.length], ["存在折扣", s])
        }
        return t
    }
    GetSelectPoolButtonTag(e)
    {
        var e = this.GetEffectiveGachaButtons(e);
        t = e.find(e => e.Times === GachaDefine_1.GACHA_TEN);
        e = e.find(e => e.Times === GachaDefine_1.GACHA_ONE);
        return t?.GetCustomTag() ?? e?.GetCustomTag() ?? t?.GetDiscountTag() ?? e?.GetDiscountTag()
    }
    OnInit()
    {
        return this.DWt = [], !0
    }
    OnClear()
    {
        return this.CanCloseView = !0;
        this.MWt = void 0;
        this.SWt = void 0;
        this.yWt = void 0;
        this.IWt = void 0;
        this.DWt.length = 0, !(this.DWt = void 0)
    }
    InitGachaInfoMap(e)
    {
        this.MWt = [];
        for (const t of e) this.MWt.push(new ProtoGachaInfo_1.ProtoGachaInfo(t));
        this.MWt.sort((e, t) => e.Sort - t.Sort)
    }
    CheckGachaValid(e)
    {
        return GachaModel.IsValid(e)
    }
    CheckGachaValidByGachaId(e)
    {
        e = this.GetGachaInfo(e);
        return !!e && this.CheckGachaValid(e)
    }
    GetValidGachaList()
    {
        var e;
        t = [];
        for (const o of ModelManager_1.ModelManager.GachaModel.GachaInfoArray) ModelManager_1.ModelManager.GachaModel.CheckGachaValid(o) && (e = 0 < (e = o.UsePoolId) ? o.GetPoolInfo(e) : o.GetFirstValidPool()) && t.push(new GachaDefine_1.GachaPoolData(o, e));
        return t
    }
    CheckCountIsEnough(e, t)
    {
        return 0 < e.DailyLimitTimes && e.TodayTimes + t > e.DailyLimitTimes ? [!1, 69] : 0 < e.TotalLimitTimes && e.TotalTimes + t > e.TotalLimitTimes ? [!1, 129] : 0 <= this.EWt && t > this.EWt ? [!1, 130] : [!0, void 0]
    }
    IsTotalTimesZero(e)
    {
        return 0 < e.TotalLimitTimes && e.TotalTimes >= e.TotalLimitTimes
    }
    GetGachaInfo(e)
    {
        for (const t of this.GachaInfoArray)
            if (t.Id === e) return t
    }
    RecordGachaInfo(e)
    {
        return !this.IWt.has(e.Id) && (this.IWt.add(e.Id); this.yWt.push(e.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GachaPoolOpenRecord; this.yWt), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnOpenGachaChanged), !0)
    }
    InitGachaPoolOpenRecord()
    {
        this.yWt = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GachaPoolOpenRecord) ?? [];
        this.IWt = new Set;
        for (const e of this.yWt) this.IWt.add(e)
    }
    UpdateCount(e, t, o)
    {
        this.dup = o;
        this.EWt -= t;
        for (const a of this.GachaInfoArray)
            if (a.Id === e)
            {
                a.TodayTimes += t, a.TotalTimes += t;
                break
            }
    }
    CheckNewGachaPool()
    {
        if (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Gacha", 8, "当前打开过的卡池", ["GachaPoolOpenRecord";
this.yWt]); this.GachaInfoArray)
            for (const e of this.GachaInfoArray)
                if (!this.IWt.has(e.Id)) return !0;
        return !1
    }
    CheckNewGachaPoolById(e)
    {
        return !this.IWt.has(e)
    }
    async PreloadGachaSequence(e)
    {
        var t = [];
        for (const o of e) t.push(this.PreloadGachaSequenceOne(o));
        await Promise.all(t)
    }
    GetLoadedSequence(e)
    {
        return this.UWt.get(e)
    }
    async PreloadGachaSequenceOne(e)
    {
        const t = new CustomPromise_1.CustomPromise;
        o = this.GetGachaSequencePath(e);
        var a = ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.LevelSequence; e =>
        {
            this.UWt.set(o, e), UE.KuroSequenceRuntimeFunctionLibrary.HandleSeqTexStreaming(e, !0, !0);
            t.SetResult(!0)
        }, 100, "Ui.GachaUi");
        a = (this.RWt.push(a), await t.Promise, ConfigManager_1.ConfigManager.GachaConfig.GetItemIdType(e));
        const r = new CustomPromise_1.CustomPromise;
        2 === a && (a = UiModelResourcesManager_1.UiModelResourcesManager.GetWeaponResourcesPath(e); e = UiModelResourcesManager_1.UiModelResourcesManager.LoadUiModelResources(a, () =>
        {
            r.SetResult(!0)
        }); this.AWt.push(e), await r.Promise)
    }
    GetGachaSequencePath(e)
    {
        var t = ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(e);
        if (2 === ConfigManager_1.ConfigManager.GachaConfig.GetItemIdType(e))
        {
            e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewType(this.dup);
            e = e ? ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewTypeConfig(e) : void 0;
            e = void 0 === e || e.WeaponUseGachaAnim ? t.ShowSequence : WEAPON_DEFAULT_SEQID;
            e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaWeaponSeqConfigById(e);
            if (e) return e.SequencePath
        }
        return ConfigManager_1.ConfigManager.GachaConfig.GetGachaSequenceConfigById(t.ShowSequence).SequencePath
    }
    GetGachaSequenceEndFrame(e)
    {
        var t;
        return 2 !== ConfigManager_1.ConfigManager.GachaConfig.GetItemIdType(e) ? 190 : (e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaTextureInfo(e); t = void 0 === (t = (t = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewType(this.dup)) ? ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewTypeConfig(t) : void 0) || t.WeaponUseGachaAnim ? e.ShowSequence : WEAPON_DEFAULT_SEQID, ConfigManager_1.ConfigManager.GachaConfig.GetGachaWeaponSeqConfigById(t).BeforeEndFrame)
    }
    ReleaseLoadGachaSequence()
    {
        for (const e of this.RWt) ResourceSystem_1.ResourceSystem.CancelAsyncLoad(e);
        for (const t of this.AWt) UiModelResourcesManager_1.UiModelResourcesManager.CancelUiModelResourceLoad(t);
        this.UWt.forEach(e =>
        {
            UE.KuroSequenceRuntimeFunctionLibrary.HandleSeqTexStreaming(e, !1, !0)
        });
        this.UWt.clear()
    }
    IsRolePool(e)
    {
        return 1 === e || 4 === e || 2 === e || 7 === e || 6 === e || 9 === e || 11 === e || 13 === e
    }
    GetGachaQuality(e)
    {
        let t = 0;
        switch (ConfigManager_1.ConfigManager.GachaConfig.GetItemIdType(e))
        {
            case 1:
                t = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(e).QualityId;
                break;
            case 2:
                t = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(e).QualityId;
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 44, "抽卡获得物品的类型错误，必须是角色或武器", ["itemId", e])
        }
        return t
    }
    GetGachaRecordUrlPrefix()
    {
        return BaseConfigController_1.BaseConfigController.GetGachaUrl().GachaRecord
    }
    GetServerArea()
    {
        return ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() ? "global" : "cn"
    }
}
exports.GachaModel = GachaModel;
//# sourceMappingURL=GachaModel.js.map
