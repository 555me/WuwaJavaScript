"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityRegressAdventureView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../../Ui/UiManager");
AdventureDefine_1 = require("../../../../AdventureGuide/AdventureDefine");
NewSoundDetectRewardItem_1 = require("../../../../AdventureGuide/Views/NewSoundDetectRewardItem");
ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine");
GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ConditionGroupData_1 = require("../../../ConditionGroupData");
ActivityRegressMainSubViewBase_1 = require("../Base/ActivityRegressMainSubViewBase");
ActivityRegressHelper_1 = require("../Misc/ActivityRegressHelper");
class ActivityRegressAdventureView extends ActivityRegressMainSubViewBase_1.ActivityRegressMainSubViewBase
{
    constructor()
    {
        super(...arguments);
        this.zo_ = 0;
        this.ebl = void 0;
        this.tFe = void 0;
        this.Fjf = void 0;
        this.Njf = void 0;
        this.SNg = () =>
        {
            const i = ModelManager_1.ModelManager.ActivityRegressModel.GetGachaPoolUpRole();
            var e = 0 < i.length;
            this.GetItem(5).SetUIActive(e);
            this.GetItem(6).SetUIActive(!e), e ? this.tFe?.RefreshByData(i, () =>
            {
                var e = this.zo_ ? i.indexOf(this.zo_) : 0;
                this.tFe?.GetLayoutItemByIndex(0 <= e ? e : 0)?.SelectToggle()
            }) : (this.zo_ = 0; this.ebl = void 0; this.Fjf?.RefreshByData([], void 0, !0); this.Njf?.RefreshByData([], void 0, !0))
        };
        this.nFe = () =>
        {
            var e = new ActivityRegressAdventureRoleItem;
            return e.OnClickToggleCallBack = this.Vjf, e
        };
        this.Hjf = () =>
        {
            var e = new ActivityRegressAdventureAdventureItem;
            return e.OnClickJumpToCallBack = this.SNg, e
        };
        this.Vjf = (e, i) =>
        {
            if (this.SNg(); this.zo_ !== e)
            {
                this.zo_ = e;
                this.ebl?.SetToggleState(0);
                this.ebl = i;
                var t = [];
                r = [];
                for (const s of ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopInsByRoleId(e) ?? []) 1 === s.Type && t.push(s.Id);
                2 === s.Type && r.push(s.Id);
                this.Fjf?.RefreshByData(t, void 0, !0);
                this.Njf?.RefreshByData(r, void 0, !0)
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem], [2, UE.UIVerticalLayout], [3, UE.UIItem], [4, UE.UIVerticalLayout], [5, UE.UIItem], [6, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e, i;
        t = [], [, r] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(63);
        r.push(...ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(64)[1]);
        for (const s of r) s.SilentAreaDetectionRecord && (e = s.SilentAreaDetectionRecord.Conf.MapId; i = s.SilentAreaDetectionRecord.Conf.LevelPlayList[0], ModelManager_1.ModelManager.AdventureGuideModel.IsNightMareHaveConfig(e, i)) && t.push(ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestLevelPlayVarAsync(e, i));
        t.push(ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController.NewTrialRoleGetNightmarePhantomInstInfoRequest()), await Promise.all(t)
    }
    OnStart()
    {
        super.OnStart();
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.nFe);
        this.Fjf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2); this.Hjf; this.GetItem(3).GetOwner());
        this.Njf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4); this.Hjf; this.GetItem(3).GetOwner());
        this.SNg()
    }
}
exports.ActivityRegressAdventureView = ActivityRegressAdventureView;
class ActivityRegressAdventureRoleItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.dFe = 0;
        this.OnClickToggleCallBack = void 0;
        this.kqe = () =>
        {
            this.OnClickToggleCallBack?.(this.dFe; this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    Refresh(e, i, t)
    {
        var r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        r && (this.dFe = e; this.SetTextureShowUntilLoaded(r.RoleHeadIcon; this.GetTexture(1)))
    }
    SelectToggle()
    {
        this.GetExtendToggle(0).SetToggleState(1, !0)
    }
}
class ActivityRegressAdventureAdventureItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.jjf = 0;
        this.H3e = void 0;
        this.$jf = void 0;
        this.OnClickJumpToCallBack = void 0;
        this.jWt = () =>
        {
            return new NewSoundDetectRewardItem_1.NewSoundDetectRewardItem
        };
        this.ru_ = () =>
        {
            var e = this.Pe?.Conf?.Secondary;
            e = void 0 !== e ? ConfigManager_1.ConfigManager.AdventureModuleConfig?.GetSecondaryGuideDataConf(e)?.ConditionGroupId ?? 0 : 0;
            if (this.Pe && !(e <= 0))
            {
                var i = [];
                for (const s of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(e))
                {
                    var t = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(s);
                    let e = -1;
                    t?.AccessId && (r = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(t.AccessId); e = r.SkipName);
                    var r = {
                        ConditionId: s,
                        ConditionTextId: t.Description,
                        IsFinished: !1,
                        AccessId: t.AccessId ?? 0,
                        AccessType: e
                    };
                    i.push(r)
                }
                e = new ConditionGroupData_1.ConditionGroupData(e, i);
                UiManager_1.UiManager.OpenView("CommonConditionView", e)
            }
        };
        this.Ykt = () =>
        {
            var e, i;
            this.OnClickJumpToCallBack?.(), ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection") : (e = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe); i = ModelManager_1.ModelManager.GameModeModel.IsMulti; 22 === this.Pe.Conf.Secondary && e && i ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_2000015_Text") : (ActivityRegressHelper_1.ActivityRegressHelper.ReportRecallLog1024New(1; this.Pe.Conf.Id), e ? this.oql() : ModelManager_1.ModelManager.AdventureGuideModel.HandleGachaRoleDevelopEntranceJump(this.jjf)))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[5;
this.Ykt], [8;
this.ru_]]
    }
    async OnBeforeStartAsync()
    {
        this.$jf = new AdventureTag, await this.$jf.CreateByActorAsync(this.GetItem(6).GetOwner())
    }
    OnStart()
    {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.jWt)
    }
    Refresh(e, i, t)
    {
        var r, s, n, o;
        a = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(e);
        a && (this.jjf = e; e = ModelManager_1.ModelManager.AdventureGuideModel.GetRecordById(a.AdventureGuide); this.Pe = e; 22 === this.Pe.Conf.Secondary ? (r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(a.DungeonDetection)?.MapName ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Conf.Name); r = this.GetTexture(0); o = this.GetText(2); s = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe); n = void 0 !== (n = this.Pe?.Conf?.Secondary) && (ModelManager_1.ModelManager.AdventureGuideModel.CheckTargetDungeonTypeCanShow(n) ?? !1); this.SetButtonUiActive(5, n); this.GetItem(7).SetUIActive(!n), e instanceof AdventureDefine_1.SilentAreaDetectionRecord && (63 === e.Conf.Secondary || 64 === e.Conf.Secondary) ? (n = s ? ModelManager_1.ModelManager.AdventureGuideModel.GetNightMarePreOpenTarget(a.DungeonDetection) : ModelManager_1.ModelManager.AdventureGuideModel.GetNightMareTarget(e.Conf?.MapId, e.Conf?.LevelPlayList?.[0]))[1] < 0 ? o?.SetUIActive(!1) : (o?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(o, "NightMareLeftTimes", n[0], n[1])) : (a = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Conf.InstanceSubTypeDescription) ?? "", StringUtils_1.StringUtils.IsEmpty(a) ? o?.SetUIActive(!1) : (o?.SetUIActive(!0), o?.SetText(a))); this.SetTextureShowUntilLoaded(e.Conf.BigIcon, r); 22 === this.Pe.Conf.Secondary ? (n = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id); o = ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(n.Conf.MarkId); this.GetItem(6).SetUIActive(!o); this.$jf?.RefreshItem(!0)) : (this.GetItem(6).SetUIActive(s); this.$jf?.RefreshItem(!1)); this.Z3e(e))
    }
    Z3e(e)
    {
        var i = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel;
        t = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(e);
        let r = void 0;
        if (22 === e.Conf.Secondary)
        {
            var s = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(this.jjf);
            s = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceRewardId(s.DungeonDetection);
            s = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardPreviewRewardList(s);
            const a = new Array;
            for (const h of s)
            {
                var n = {
                    ItemData: h,
                    HaveFinish: t
                };
                a.push(n)
            }
            void this.H3e.RefreshByData(a)
        }
        else if (r = 63 === e.Conf.Secondary || 64 === e.Conf.Secondary ? ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(e.Conf.ShowRewardMapCalabash) : ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(e.Conf.ShowRewardMap, i))
        {
            const a = new Array;
            for (const d of r.keys())
            {
                var o = [
                {
                    IncId: 0,
                    ItemId: d
                }, r.get(d)];
                a.push(
                {
                    ItemData: o,
                    HaveFinish: t
                })
            }
            this.H3e.RefreshByData(a)
        }
    }
    oql()
    {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("CantUseInMultiplayerMode");
        else
        {
            let e = !1;
            var i = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(this.Pe.Conf.Id; this.Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? 0 : 1; this.Pe.Conf.PreOpenId);
            (e = i ? i.Spoiler : e) ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(238)).FunctionMap.set(2, () =>
            {
                this.nql()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : this.nql()
        }
    }
    nql()
    {
        ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(this.Pe.Conf.Id; this.Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? 0 : 1; this.Pe.Conf.PreOpenId)
    }
}
class AdventureTag extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    RefreshItem(e)
    {
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e ? "SP_TagFrameBgOrange" : "SP_TagFrameBgYellow");
        this.SetSpriteByPath(i; this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e ? "Regress_Adventure_Tag_Activity" : "Regress_Adventure_Tag_PreOpen")
    }
}
//# sourceMappingURL=ActivityRegressAdventureView.js.map
