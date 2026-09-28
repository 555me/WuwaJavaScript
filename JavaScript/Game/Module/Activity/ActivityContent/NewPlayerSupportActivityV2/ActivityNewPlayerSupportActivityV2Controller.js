"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityNewPlayerSupportActivityV2Controller = void 0;
const CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
NewPlayerSupV2TrialByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/NewPlayerSupV2TrialByActivityId");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
LogReportController_1 = require("../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
PayShopDefine_1 = require("../../../PayShop/PayShopDefine");
RoleUtils_1 = require("../../../RoleUi/RoleUtils");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
NewPlayerSupportTrialRoleViewModel_1 = require("../NewPlayerSupport/View/NewPlayerSupportTrialRoleViewModel");
ActivityNewPlayerSupportActivityV2Data_1 = require("./ActivityNewPlayerSupportActivityV2Data");
ActivitySubViewNewPlayerSupportActivityV2_1 = require("./ActivitySubViewNewPlayerSupportActivityV2");
TRIAL_ROLE_HELP_ID = 465;
gachaPoolUpRoleCollectViewTypeList = [2, 9, 11, 13];
class ActivityNewPlayerSupportActivityV2Controller extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.X4c = void 0;
        this.sNf = e =>
        {
            var t = e;
            if (t.w6n === this.ActivityData?.Id)
            {
                for (const r of t._pf) t.l_g?.Q6n === r ? this.ActivityData?.UpdateActivatedTrialRole(r, t.l_g) : this.ActivityData?.UpdateActivatedTrialRole(r, void 0);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.ActivityData?.Id ?? 0)
            }
        };
        this.mU0 = e =>
        {
            e.w6n === this.ActivityData?.Id && this.ActivityData?.UpdateDeduplicateGachaRoleIds(e.oA0 ?? [])
        }
    }
    get ActivityData()
    {
        return this.X4c
    }
    static ReportEntranceClick(e)
    {
        var t = new LogReportDefine_1.NewPlayerSupportEntranceClickLogEvent;
        t.i_entrance_id = e, LogReportController_1.LogReportController.LogReport(t)
    }
    static ResolveWeekCardShopJumpParam()
    {
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(7);
        return 0 === e.length ?
        {
            PayShopId: 1,
            SwitchId: 0
        } :
        {
            PayShopId: 7,
            SwitchId: e[0] ?? PayShopDefine_1.NEW_PLAYER_SHOP_WEEK_CARD_TAB_ID
        }
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(24111; this.sNf), Net_1.Net.Register(25759; this.mU0)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(24111), Net_1.Net.UnRegister(25759)
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_NewcomerPrivilege"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivitySubViewNewPlayerSupportActivityV2_1.ActivitySubViewNewPlayerSupportActivityV2
    }
    OnCreateActivityData(e)
    {
        return this.X4c = new ActivityNewPlayerSupportActivityV2Data_1.ActivityNewPlayerSupportActivityV2Data;
        this.X4c
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return UiManager_1.UiManager.IsViewOpen("ActivityNewPlayerSupportTrialRoleView")
    }
    RequestTrialRoleLvUp(e)
    {
        e = {
            _pf: e
        };
        Net_1.Net.Call(24861, e; e =>
        {
            e && (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 18194) : this.ActivityData?.UpdateActivatedTrialRole(e.Q6n, e.l_g))
        })
    }
    RequestSetCurUseTrialRole(e, t)
    {
        e = {
            _pf: e
        };
        Net_1.Net.Call(25773, e; e =>
        {
            e && (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 28224) : (this.ActivityData?.UpdateCurUseTrialRole(e.Q6n, e.l_g), t(e.Q6n)))
        })
    }
    OpenAdventureV2View()
    {
        var e = {
            RoleIdList: this.CollectAdventureV2RoleIds()
        };
        UiManager_1.UiManager.OpenView("NewPlayerAdventureV2View", e)
    }
    GetGachaPoolUpRoleForPanel()
    {
        return this.r50()
    }
    OpenTrialRoleView(e)
    {
        var e = new NewPlayerSupportTrialRoleViewModel_1.NewPlayerSupportTrialRoleViewModel(4, CommonParamById_1.configCommonParamById.GetStringConfig("NewPlayerSupportTrialRoleIcon"), CommonParamById_1.configCommonParamById.GetStringConfig("NewPlayerSupportTrialRoleTitle"), TRIAL_ROLE_HELP_ID, e);
        t = (e.SetRequestTrialRoleLvUpFunc(e =>
        {
            this.RequestTrialRoleLvUp(e)
        }); e.SetRequestSetCurUseTrialRoleFunc((e, t) =>
        {
            this.RequestSetCurUseTrialRole(e, t)
        }); this.gU0());
        e.SetTrialRoleGroupUnlockDesc(t), UiManager_1.UiManager.OpenView("ActivityNewPlayerSupportTrialRoleView", e)
    }
    gU0()
    {
        var e = new Map;
        t = this.ActivityData?.Id ?? 0;
        if (0 < t)
            for (const o of NewPlayerSupV2TrialByActivityId_1.configNewPlayerSupV2TrialByActivityId.GetConfigList(t) ?? [])
            {
                var r = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionGroupConfig(o.ConditionGroup)?.HintText;
                r && e.set(o.TrialRoleGroupId, r)
            }
        return 0 < e.size ? e : ConfigManager_1.ConfigManager.ActivityNewPlayerSupportConfig?.GetTrialRoleUnlockDesc() ?? new Map
    }
    CollectAdventureV2RoleIds()
    {
        var e = new Set;
        t = [];
        r = ModelManager_1.ModelManager.FormationModel?.CurrentFormationData?.RoleIdList ?? [];
        r = (this.i50(r, t, e), []);
        o = (this.i50(this.r50(), r, e), []);
        for (const l of ModelManager_1.ModelManager.RoleModel?.GetRoleListWithoutMainRole() ?? [])
        {
            var i = l.GetRoleId();
            this.o50(i) || e.has(i) || (e.add(i), o.push(i))
        }
        o.sort((e, t) => this.n50(e, t));
        var a = [];
        for (const n of r) a.push(n);
        for (const p of t) a.push(p);
        for (const s of o) a.push(s);
        return a
    }
    i50(e, t, r)
    {
        for (const o of e) this.o50(o) || r.has(o) || (r.add(o), t.push(o))
    }
    o50(e)
    {
        return e <= 0 || !0 === ModelManager_1.ModelManager.RoleModel?.IsMainRole(e) || RoleUtils_1.RoleUtils.IsTrialRole(e)
    }
    n50(e, t)
    {
        var r = this.s50(e);
        o = this.s50(t);
        return r !== o ? o - r : (o = this.a50(e)) !== (r = this.a50(t)) ? r - o : e - t
    }
    s50(e)
    {
        e = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e);
        return void 0 === e ? 0 : e.GetLevelData().GetLevel()
    }
    a50(e)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(e);
        return void 0 === e ? 0 : e.QualityId
    }
    r50()
    {
        var e = this.h50();
        t = ModelManager_1.ModelManager.GachaModel.GachaInfoArray;
        if (!t || t.length <= 0) return [];
        for (const r of t)
            for (const o of r.GetValidPoolList() ?? []) this.l50(o.Id, e);
        t = this.ActivityData?.NewPlayerPoolFinalGachaRoleId ?? 0;
        return 0 < t && e.get(6)?.push(t);
        this._50(e)
    }
    h50()
    {
        var e = new Map;
        for (const t of gachaPoolUpRoleCollectViewTypeList) e.set(t, []);
        return e
    }
    l50(e, t)
    {
        var r = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewInfo(e)?.Type;
        t = void 0 === r ? void 0 : t.get(r);
        !t || !(r = ConfigManager_1.ConfigManager.GachaConfig.GetGachaPoolConfig(e)) || (e = ModelManager_1.ModelManager.ActivityRegressModel.GetValidGachaPool(r.GachaId)?.PreviewIdList[0] ?? 0) <= 0 || t.push(e)
    }
    _50(e)
    {
        var t = [];
        r = new Set;
        for (const i of gachaPoolUpRoleCollectViewTypeList)
        {
            var o = e.get(i);
            !o || o.length <= 0 || (o.sort((e, t) => this.n50(e, t)); this.i50(o, t, r))
        }
        return t
    }
}
exports.ActivityNewPlayerSupportActivityV2Controller = ActivityNewPlayerSupportActivityV2Controller;
//# sourceMappingURL=ActivityNewPlayerSupportActivityV2Controller.js.map
