"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewPlayerAdventureV2View = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    AdventureDefine_1 = require("../../../../AdventureGuide/AdventureDefine"),
    NewSoundDetectRewardItem_1 = require("../../../../AdventureGuide/Views/NewSoundDetectRewardItem"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityManager_1 = require("../../../ActivityManager"),
    ConditionGroupData_1 = require("../../../ConditionGroupData"),
    TIMER_INTERVAL_MS = 1e3;
class NewPlayerAdventureV2View extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.zo_ = 0, this.ebl = void 0, this.tFe = void 0, this.Fjf = void 0, this.Njf =
            void 0, this.lqe = void 0, this.GOe = void 0, this.Lov = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew("ActivityRemainingTime") ?? "", this.u3e = () => {
                this.GetText(8)
                    .SetText(this.x3e())
            }, this.Jvt = () => {
                this.CloseMe()
            }, this.SNg = () => {
                const t = this.EV0();
                var e = 0 < t.length;
                this.GetItem(5)
                    .SetUIActive(e), this.GetItem(6)
                    .SetUIActive(!e), e ? this.tFe?.RefreshByData(t, () => {
                        var e = this.zo_ ? t.indexOf(this.zo_) : 0;
                        this.tFe?.GetLayoutItemByIndex(0 <= e ? e : 0)
                            ?.SelectToggle()
                    }) : (this.zo_ = 0, this.ebl = void 0, this.Fjf?.RefreshByData([], void 0, !0), this.Njf
                        ?.RefreshByData([], void 0, !0))
            }, this.nFe = () => {
                var e = new NewPlayerAdventureV2RoleItem;
                return e.OnClickToggleCallBack = this.Vjf, e
            }, this.Hjf = () => {
                var e = new NewPlayerAdventureV2AdventureItem;
                return e.OnClickJumpToCallBack = this.SNg, e
            }, this.Vjf = (e, t) => {
                if (this.SNg(), this.zo_ !== e) {
                    this.zo_ = e, this.ebl?.SetToggleState(0), this.ebl = t, Log_1.Log.CheckDebug() && Log_1.Log
                        .Debug("Activity", 95, "[角色助力] 切换角色，查询 GachaRoleDevelopIns", ["roleId", e]);
                    var i = [],
                        r = [];
                    for (const o of ConfigManager_1.ConfigManager.ActivityRegressConfig
                            .GetGachaRoleDevelopInsByRoleId(e) ?? []) 1 === o.Type && i.push(o.Id), 2 === o
                        .Type && r.push(o.Id);
                    this.Fjf?.RefreshByData(i, void 0, !0), this.Njf?.RefreshByData(r, void 0, !0)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t, i = [],
            [, r] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(63);
        r.push(...ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(64)[1]);
        for (const o of r) o.SilentAreaDetectionRecord && (e = o.SilentAreaDetectionRecord.Conf.MapId, t = o
            .SilentAreaDetectionRecord.Conf.LevelPlayList[0], ModelManager_1.ModelManager
            .AdventureGuideModel.IsNightMareHaveConfig(e, t)) && i.push(ControllerHolder_1.ControllerHolder
            .AdventureGuideController.RequestLevelPlayVarAsync(e, t));
        i.push(ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController
            .NewTrialRoleGetNightmarePhantomInstInfoRequest()), await Promise.all(i), await Promise
        .resolve()
    }
    OnStart() {
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.nFe), this.Fjf =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.Hjf, this.GetItem(3)
                .GetOwner()), this.Njf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this.Hjf,
                this.GetItem(3)
                .GetOwner()), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(7)), this.lqe
            .SetCloseCallBack(this.Jvt), this.u3e(), this.GOe = TimerSystem_1.GameplayTimerSystem.Forever(this
                .u3e, TIMER_INTERVAL_MS), this.SNg()
    }
    OnBeforeDestroy() {
        void 0 !== this.GOe && (TimerSystem_1.GameplayTimerSystem.Remove(this.GOe), this.GOe = void 0)
    }
    x3e() {
        var e, t = this.pOf()
            ?.ActivityData;
        return !t || (e = t.GetDisplayRemainEndTime()) <= 0 || !t.CheckIfInShowTime() ? "" : ModelManager_1
            .ModelManager.ActivityModel.GetRemainTimeText(e, this.Lov) ?? ""
    }
    pOf() {
        return ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks
            .Proto_NewPlayerSupportActivityV2)
    }
    EV0() {
        return this.OpenParam?.RoleIdList ?? []
    }
}
exports.NewPlayerAdventureV2View = NewPlayerAdventureV2View;
class NewPlayerAdventureV2RoleItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.dFe = 0, this.OnClickToggleCallBack = void 0, this.kqe = () => {
            this.OnClickToggleCallBack?.(this.dFe, this.GetExtendToggle(0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        var r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        r && (this.dFe = e, this.SetTextureShowUntilLoaded(r.RoleHeadIcon, this.GetTexture(1)))
    }
    SelectToggle() {
        this.GetExtendToggle(0)
            .SetToggleState(1, !0)
    }
}
class NewPlayerAdventureV2AdventureItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.jjf = 0, this.H3e = void 0, this.$jf = void 0, this
            .OnClickJumpToCallBack = void 0, this.jWt = () => {
                return new NewSoundDetectRewardItem_1.NewSoundDetectRewardItem
            }, this.Ykt = () => {
                var e, t;
                this.OnClickJumpToCallBack?.(), ControllerHolder_1.ControllerHolder.GameModeController
                    .IsInInstance() ? ControllerHolder_1.ControllerHolder.GenericPromptController
                    .ShowPromptByCode("DungeonDetection") : (e = ModelManager_1.ModelManager.AdventureGuideModel
                        .GetIsDetectionPreOpenByRecord(this.Pe), t = ModelManager_1.ModelManager.GameModeModel
                        .IsMulti, 22 === this.Pe.Conf.Secondary && e && t ? ControllerHolder_1.ControllerHolder
                        .ScrollingTipsController.ShowTipsByTextId("ErrorCode_2000015_Text") : this
                        .Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? this.iql() : this.rql())
            }, this.ru_ = () => {
                var e = this.Pe?.Conf?.Secondary,
                    e = void 0 !== e ? ConfigManager_1.ConfigManager.AdventureModuleConfig
                    ?.GetSecondaryGuideDataConf(e)
                    ?.ConditionGroupId ?? 0 : 0;
                if (this.Pe && !(e <= 0)) {
                    var t = [];
                    for (const o of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(e)) {
                        var i = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(o);
                        let e = -1;
                        i?.AccessId && (r = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(i
                            .AccessId), e = r.SkipName);
                        var r = {
                            ConditionId: o,
                            ConditionTextId: i.Description,
                            IsFinished: !1,
                            AccessId: i.AccessId ?? 0,
                            AccessType: e
                        };
                        t.push(r)
                    }
                    e = new ConditionGroupData_1.ConditionGroupData(e, t);
                    UiManager_1.UiManager.OpenView("CommonConditionView", e)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.Ykt],
            [8, this.ru_]
        ]
    }
    async OnBeforeStartAsync() {
        this.$jf = new NewPlayerAdventureV2Tag, await this.$jf.CreateByActorAsync(this.GetItem(6)
            .GetOwner())
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.jWt)
    }
    Refresh(e, t, i) {
        var r, o, n, s, a = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(e);
        a && (this.jjf = e, e = ModelManager_1.ModelManager.AdventureGuideModel.GetRecordById(a.AdventureGuide),
            this.Pe = e, 22 === this.Pe.Conf.Secondary ? (r = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(a.DungeonDetection)
                ?.MapName ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r)) : LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(1), e.Conf.Name), r = this.GetTexture(0), s = this
            .GetText(2), o = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(
                this.Pe), n = void 0 !== (n = this.Pe?.Conf?.Secondary) && (ModelManager_1.ModelManager
                .AdventureGuideModel.CheckTargetDungeonTypeCanShow(n) ?? !1), this.SetButtonUiActive(5, n),
            this.GetItem(7)
            .SetUIActive(!n), e instanceof AdventureDefine_1.SilentAreaDetectionRecord && (63 === e.Conf
                .Secondary || 64 === e.Conf.Secondary) ? (n = o ? ModelManager_1.ModelManager
                .AdventureGuideModel.GetNightMarePreOpenTarget(a.DungeonDetection) : ModelManager_1
                .ModelManager.AdventureGuideModel.GetNightMareTarget(e.Conf?.MapId, e.Conf?.LevelPlayList?.[
                    0
                ]))[1] < 0 ? s?.SetUIActive(!1) : (s?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(
                s, "NightMareLeftTimes", n[0], n[1])) : (a = MultiTextLang_1.configMultiTextLang
                .GetLocalTextNew(e.Conf.InstanceSubTypeDescription) ?? "", StringUtils_1.StringUtils
                .IsEmpty(a) ? s?.SetUIActive(!1) : (s?.SetUIActive(!0), s?.SetText(a))), this
            .SetTextureShowUntilLoaded(e.Conf.BigIcon, r), 22 === this.Pe.Conf.Secondary ? (n =
                ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id),
                s = ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(n.Conf.MarkId), this.GetItem(
                    6)
                .SetUIActive(!s), this.$jf?.RefreshItem(!0)) : (this.GetItem(6)
                .SetUIActive(o), this.$jf?.RefreshItem(!1)), this.Z3e(e))
    }
    Z3e(e) {
        var t = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel,
            i = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(e);
        let r = void 0;
        if (22 === e.Conf.Secondary) {
            var o = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(this.jjf),
                o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceRewardId(o.DungeonDetection),
                o = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardPreviewRewardList(o);
            const a = new Array;
            for (const h of o) {
                var n = {
                    ItemData: h,
                    HaveFinish: i
                };
                a.push(n)
            }
            void this.H3e.RefreshByData(a)
        } else if (r = 63 === e.Conf.Secondary || 64 === e.Conf.Secondary ? ConfigManager_1.ConfigManager
            .AdventureModuleConfig.GetNightMareShowReward(e.Conf.ShowRewardMapCalabash) : ConfigManager_1
            .ConfigManager.AdventureModuleConfig.GetShowReward(e.Conf.ShowRewardMap, t)) {
            const a = new Array;
            for (const l of r.keys()) {
                var s = [{
                    IncId: 0,
                    ItemId: l
                }, r.get(l)];
                a.push({
                    ItemData: s,
                    HaveFinish: i
                })
            }
            this.H3e.RefreshByData(a)
        }
    }
    iql() {
        var e, t, i;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe) ? this.oql() : (
            e = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(this.Pe.Conf.Id), t =
            ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e.Conf.DungeonId), i =
            ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(t.MarkId), ControllerHolder_1
            .ControllerHolder.AdventureGuideController.IsMarkUnlock(t.MarkId) && i ? (ModelManager_1
                .ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1
                .ControllerHolder.AdventureGuideController.RequestForDetection(2 !== e.Conf.Secondary ?
                    Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, [e.Conf
                        .DungeonId
                    ], this.Pe.Conf.Id)) : ControllerHolder_1.ControllerHolder.AdventureGuideController
            .HandleRegressDetection(this.jjf))
    }
    rql() {
        var e;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe) ? this.oql() : (
            e = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id),
            ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(e.Conf.MarkId) || 22 !== this.Pe.Conf
            .Secondary ? ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(e.Conf
                .MarkId) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0),
                ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1
                    .Aki.Protocol.r8n.Proto_SilentArea, e.Conf.LevelPlayList, this.Pe.Conf.Id)) :
            ControllerHolder_1.ControllerHolder.AdventureGuideController.HandleRegressDetection(this.jjf))
    }
    oql() {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("CantUseInMultiplayerMode");
        else {
            let e = !1;
            var t = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(this.Pe.Conf.Id,
                this.Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? 0 : 1, this.Pe.Conf.PreOpenId);
            (e = t ? t.Spoiler : e) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(238))
                .FunctionMap.set(2, () => {
                    this.nql()
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.nql()
        }
    }
    nql() {
        ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(this.Pe.Conf.Id,
            this.Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? 0 : 1, this.Pe.Conf.PreOpenId)
    }
}
class NewPlayerAdventureV2Tag extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    RefreshItem(e) {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e ? "SP_TagFrameBgOrange" :
            "SP_TagFrameBgYellow");
        this.SetSpriteByPath(t, this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e ?
            "Regress_Adventure_Tag_Activity" : "Regress_Adventure_Tag_PreOpen")
    }
}
//# sourceMappingURL=NewPlayerAdventureV2View.js.map
