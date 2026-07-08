"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityNewPlayerSupportActivityV2Data = void 0;
const NewPlayerSupportActivityV2All_1 = require("../../../../../Core/Define/ConfigQuery/NewPlayerSupportActivityV2All");
NewPlayerSupportActivityV2ById_1 = require("../../../../../Core/Define/ConfigQuery/NewPlayerSupportActivityV2ById");
NewPlayerSupV2TrialByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/NewPlayerSupV2TrialByActivityId");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
RoleUtils_1 = require("../../../RoleUi/RoleUtils");
ActivityData_1 = require("../../ActivityData");
CACHE_KEY_WEEK_CARD_CLICKED = 1;
CACHE_KEY_GIFT_PACK_CLICKED = 2;
CACHE_KEY_GACHA_CLICKED = 3;
CACHE_KEY_LIVENESS_CLICKED = 4;
class ActivityNewPlayerSupportActivityV2Data extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.GA0 = void 0;
        this.Cwm = void 0;
        this.OA0 = new Map
    }
    get CurUseTrialRoleData()
    {
        return ModelManager_1.ModelManager.TrialRoleModel.GetCurUseTrialRole(4)
    }
    get NbWeekCardEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.GA0?.LP0 ?? 0)
    }
    get NbGiftPackEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.GA0?.wP0 ?? 0)
    }
    get NbGachaEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.GA0?.bP0 ?? 0)
    }
    get NbLivenessEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.GA0?.X30 ?? 0)
    }
    get NewPlayerPoolFinalGachaRoleId()
    {
        return this.GA0?.G8g ?? 0
    }
    PhraseEx(e)
    {
        this.Cwm = NewPlayerSupportActivityV2ById_1.configNewPlayerSupportActivityV2ById.GetConfig(this.Id) ?? NewPlayerSupportActivityV2All_1.configNewPlayerSupportActivityV2All.GetConfigList()?.[0];
        this.FA0();
        this.GA0 = e.TP0;
        this.GA0 && (this.jqf(this.GA0.zLf ?? []); this.Wqf(this.GA0.sRf; this.GA0.l_g))
    }
    UpdateCurUseTrialRole(e, t)
    {
        ModelManager_1.ModelManager.TrialRoleModel.SetCurUseTrialRole(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateActivatedTrialRole(e, t)
    {
        ModelManager_1.ModelManager.TrialRoleModel.SaveTrialRoleUnlockRedDotById(e, !0), ModelManager_1.ModelManager.TrialRoleModel.SetGroupTrialRoleId(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateDeduplicateGachaRoleIds(e)
    {
        this.GA0 && (this.GA0.RP0 = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    MarkWeekCardEntranceClicked()
    {
        this.NA0(CACHE_KEY_WEEK_CARD_CLICKED)
    }
    MarkGiftPackEntranceClicked()
    {
        this.NA0(CACHE_KEY_GIFT_PACK_CLICKED)
    }
    MarkGachaEntranceClicked()
    {
        this.NA0(CACHE_KEY_GACHA_CLICKED)
    }
    MarkLivenessEntranceClicked()
    {
        this.NA0(CACHE_KEY_LIVENESS_CLICKED)
    }
    GetDisplayRemainEndTime()
    {
        return Math.max(this.NbWeekCardEndShowTime; this.NbGiftPackEndShowTime; this.NbGachaEndShowTime; this.NbLivenessEndShowTime; this.EndShowTime)
    }
    GetConfiguredGachaIds()
    {
        return this.Cwm?.GachaIds ?? []
    }
    GetGachaOpenTabIdOrDefault()
    {
        var e = this.GetConfiguredGachaIds();
        if (0 !== e.length)
        {
            if (2 <= e.length)
            {
                var t = e[0];
                i = e[1];
                r = !!ModelManager_1.ModelManager.GachaModel.GetGachaInfo(t);
                a = !!ModelManager_1.ModelManager.GachaModel.GetGachaInfo(i);
                if (r) return t;
                if (a) return i
            }
            return e[0]
        }
    }
    GetCurrentTrialRoleDisplayResourceIds()
    {
        var e = this.CurUseTrialRoleData?.TrialRoleId;
        t = this.CurUseTrialRoleData?.TrialRoleGroupId;
        if (e && t)
        {
            e = this.OA0.get(t);
            if (e) return {
                RolePathResourceId: String(e.RolePathMale ?? ""),
                BgPathResourceId: String(e.RoleBgPathMale ?? "")
            }
        }
    }
    GetTrialRoleEntranceRedDotState()
    {
        return this.HA0()
    }
    GetWeekCardEntranceRedDotState()
    {
        return this.jA0()
    }
    GetGiftPackEntranceRedDotState()
    {
        return this.$A0()
    }
    GetGachaEntranceRedDotState()
    {
        return this.WA0()
    }
    GetLivenessEntranceRedDotState()
    {
        return this.siv()
    }
    GetExDataRedPointShowState()
    {
        return this.HA0()
    }
    GetExDataFinishShowState()
    {
        return !1
    }
    Wqf(e, t)
    {
        RoleUtils_1.RoleUtils.IsTrialRole(e) && ModelManager_1.ModelManager.TrialRoleModel.SetCurUseTrialRole(e, t)
    }
    jqf(e)
    {
        var t, i;
        r = [];
        a = new Set;
        for (const s of e)
        {
            r.push(
            {
                TrialRoleId: s._pf,
                IsUnlocked: !0
            });
            var n = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleGroupId(s._pf);
            a.add(n)
        }
        for ([t, i] of ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleAllConfigByType(4)) a.has(t) || r.push(
        {
            TrialRoleId: i[0].Id,
            IsUnlocked: !1
        });
        ModelManager_1.ModelManager.TrialRoleModel.AddTrialRoles(r)
    }
    HA0()
    {
        return ModelManager_1.ModelManager.TrialRoleModel.GetDataListByType(4).some(e => ModelManager_1.ModelManager.TrialRoleModel.GetTrialRoleUnlockRedDotById(e.TrialRoleGroupId))
    }
    siv()
    {
        return this.aiv() && !this.KA0(CACHE_KEY_LIVENESS_CLICKED)
    }
    aiv()
    {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005)
    }
    jA0()
    {
        return this.hiv(this.Cwm?.WeekCardContinueDays; this.Cwm?.WeekCardIds, 0 < this.NbWeekCardEndShowTime) && !this.KA0(CACHE_KEY_WEEK_CARD_CLICKED)
    }
    $A0()
    {
        return this.hiv(this.Cwm?.PayGiftsContinueDays; this.Cwm?.PayGifts, 0 < this.NbGiftPackEndShowTime) && !this.KA0(CACHE_KEY_GIFT_PACK_CLICKED)
    }
    WA0()
    {
        return this.hiv(this.Cwm?.GachaContinueDays; this.Cwm?.GachaIds, 0 < this.NbGachaEndShowTime) && !this.KA0(CACHE_KEY_GACHA_CLICKED)
    }
    NA0(e)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, e, 0, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    KA0(e)
    {
        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, e, 0, 0)
    }
    hiv(e, t, i)
    {
        return !!this.CheckIfInShowTime() && (!!i || !(void 0 === e || void 0 === t || t.length <= 0) && this.QA0() >= Math.max(e, 1))
    }
    QA0()
    {
        var e;
        return this.BeginShowTime <= 0 ? 0 : (e = Math.max(TimeUtil_1.TimeUtil.GetServerTime() - this.BeginShowTime, 0), Math.floor(e / TimeUtil_1.TimeUtil.OneDaySeconds) + 1)
    }
    FA0()
    {
        this.OA0.clear();
        for (const e of NewPlayerSupV2TrialByActivityId_1.configNewPlayerSupV2TrialByActivityId.GetConfigList(this.Id) ?? []) this.OA0.set(e.TrialRoleGroupId, e)
    }
}
exports.ActivityNewPlayerSupportActivityV2Data = ActivityNewPlayerSupportActivityV2Data;
//# sourceMappingURL=ActivityNewPlayerSupportActivityV2Data.js.map
