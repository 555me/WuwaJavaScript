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
        this.fU0 = void 0;
        this.Cwm = void 0;
        this.CU0 = new Map
    }
    get CurUseTrialRoleData()
    {
        return ModelManager_1.ModelManager.TrialRoleModel.GetCurUseTrialRole(4)
    }
    get NbWeekCardEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.fU0?.nA0 ?? 0)
    }
    get NbGiftPackEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.fU0?.sA0 ?? 0)
    }
    get NbGachaEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.fU0?.aA0 ?? 0)
    }
    get NbLivenessEndShowTime()
    {
        return MathUtils_1.MathUtils.LongToNumber(this.fU0?.P40 ?? 0)
    }
    get NewPlayerPoolFinalGachaRoleId()
    {
        return this.fU0?.G8g ?? 0
    }
    PhraseEx(e)
    {
        this.Cwm = NewPlayerSupportActivityV2ById_1.configNewPlayerSupportActivityV2ById.GetConfig(this.Id) ?? NewPlayerSupportActivityV2All_1.configNewPlayerSupportActivityV2All.GetConfigList()?.[0];
        this.pU0();
        this.fU0 = e.rA0;
        this.fU0 && (this.jqf(this.fU0.zLf ?? []); this.Wqf(this.fU0.sRf; this.fU0.l_g))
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
        this.fU0 && (this.fU0.oA0 = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    MarkWeekCardEntranceClicked()
    {
        this.vU0(CACHE_KEY_WEEK_CARD_CLICKED)
    }
    MarkGiftPackEntranceClicked()
    {
        this.vU0(CACHE_KEY_GIFT_PACK_CLICKED)
    }
    MarkGachaEntranceClicked()
    {
        this.vU0(CACHE_KEY_GACHA_CLICKED)
    }
    MarkLivenessEntranceClicked()
    {
        this.vU0(CACHE_KEY_LIVENESS_CLICKED)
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
            e = this.CU0.get(t);
            if (e) return {
                RolePathResourceId: String(e.RolePathMale ?? ""),
                BgPathResourceId: String(e.RoleBgPathMale ?? "")
            }
        }
    }
    GetTrialRoleEntranceRedDotState()
    {
        return this.SU0()
    }
    GetWeekCardEntranceRedDotState()
    {
        return this.MU0()
    }
    GetGiftPackEntranceRedDotState()
    {
        return this.EU0()
    }
    GetGachaEntranceRedDotState()
    {
        return this.IU0()
    }
    GetLivenessEntranceRedDotState()
    {
        return this.esv()
    }
    GetExDataRedPointShowState()
    {
        return this.SU0()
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
    SU0()
    {
        return ModelManager_1.ModelManager.TrialRoleModel.GetDataListByType(4).some(e => ModelManager_1.ModelManager.TrialRoleModel.GetTrialRoleUnlockRedDotById(e.TrialRoleGroupId))
    }
    esv()
    {
        return this.tsv() && !this.TU0(CACHE_KEY_LIVENESS_CLICKED)
    }
    tsv()
    {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10023005)
    }
    MU0()
    {
        return this.isv(this.Cwm?.WeekCardContinueDays; this.Cwm?.WeekCardIds, 0 < this.NbWeekCardEndShowTime) && !this.TU0(CACHE_KEY_WEEK_CARD_CLICKED)
    }
    EU0()
    {
        return this.isv(this.Cwm?.PayGiftsContinueDays; this.Cwm?.PayGifts, 0 < this.NbGiftPackEndShowTime) && !this.TU0(CACHE_KEY_GIFT_PACK_CLICKED)
    }
    IU0()
    {
        return this.isv(this.Cwm?.GachaContinueDays; this.Cwm?.GachaIds, 0 < this.NbGachaEndShowTime) && !this.TU0(CACHE_KEY_GACHA_CLICKED)
    }
    vU0(e)
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, e, 0, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    TU0(e)
    {
        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, e, 0, 0)
    }
    isv(e, t, i)
    {
        return !!this.CheckIfInShowTime() && (!!i || !(void 0 === e || void 0 === t || t.length <= 0) && this.RU0() >= Math.max(e, 1))
    }
    RU0()
    {
        var e;
        return this.BeginShowTime <= 0 ? 0 : (e = Math.max(TimeUtil_1.TimeUtil.GetServerTime() - this.BeginShowTime, 0), Math.floor(e / TimeUtil_1.TimeUtil.OneDaySeconds) + 1)
    }
    pU0()
    {
        this.CU0.clear();
        for (const e of NewPlayerSupV2TrialByActivityId_1.configNewPlayerSupV2TrialByActivityId.GetConfigList(this.Id) ?? []) this.CU0.set(e.TrialRoleGroupId, e)
    }
}
exports.ActivityNewPlayerSupportActivityV2Data = ActivityNewPlayerSupportActivityV2Data;
//# sourceMappingURL=ActivityNewPlayerSupportActivityV2Data.js.map
