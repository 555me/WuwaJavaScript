"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressAdventureView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    AdventureDefine_1 = require("../../../../AdventureGuide/AdventureDefine"),
    NewSoundDetectRewardItem_1 = require("../../../../AdventureGuide/Views/NewSoundDetectRewardItem"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityRegressMainSubViewBase_1 = require("../Base/ActivityRegressMainSubViewBase");
class ActivityRegressAdventureView extends ActivityRegressMainSubViewBase_1.ActivityRegressMainSubViewBase {
    constructor() {
        super(...arguments), this.zo_ = 0, this.ebl = void 0, this.tFe = void 0, this.R3f = void 0, this.L3f = void 0, this.nFe = () => {
            var e = new ActivityRegressAdventureRoleItem;
            return e.OnClickToggleCallBack = this.w3f, e
        }, this.P3f = () => {
            return new ActivityRegressAdventureAdventureItem
        }, this.w3f = (e, t) => {
            if (this.zo_ !== e) {
                this.zo_ = e, this.ebl?.SetToggleState(0), this.ebl = t;
                var i = [],
                    r = [];
                for (const n of ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopInsByRoleId(e) ?? []) 1 === n.Type && i.push(n.Id), 2 === n.Type && r.push(n.Id);
                this.R3f?.RefreshByData(i, void 0, !0), this.L3f?.RefreshByData(r, void 0, !0)
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t, i = [],
            [, r] = ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(63);
        r.push(...ModelManager_1.ModelManager.AdventureGuideModel.GetCanShowDungeonRecordsByType(64)[1]);
        for (const n of r) n.SilentAreaDetectionRecord && (e = n.SilentAreaDetectionRecord.Conf.MapId, t = n.SilentAreaDetectionRecord.Conf.LevelPlayList[0], ModelManager_1.ModelManager.AdventureGuideModel.IsNightMareHaveConfig(e, t)) && i.push(ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestLevelPlayVarAsync(e, t));
        i.push(ActivityControllerHolder_1.ActivityControllerHolder.ActivityRegressController.NewTrialRoleGetNightmarePhantomInstInfoRequest()), await Promise.all(i)
    }
    OnStart() {
        super.OnStart(), this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.nFe), this.R3f = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.P3f, this.GetItem(3).GetOwner()), this.L3f = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this.P3f, this.GetItem(3).GetOwner());
        var e = ModelManager_1.ModelManager.ActivityRegressModel.GetGachaPoolUpRole();
        this.tFe.RefreshByData(e, () => {
            this.tFe?.GetLayoutItemByIndex(0)?.SelectToggle()
        })
    }
}
exports.ActivityRegressAdventureView = ActivityRegressAdventureView;
class ActivityRegressAdventureRoleItem extends GridProxyAbstract_1.GridProxyAbstract {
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
        this.GetExtendToggle(0).SetToggleState(1, !0)
    }
}
class ActivityRegressAdventureAdventureItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.A3f = 0, this.H3e = void 0, this.D3f = void 0, this.jWt = () => {
            return new NewSoundDetectRewardItem_1.NewSoundDetectRewardItem
        }, this.Ykt = () => {
            var e, t;
            ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection") : (e = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe), t = ModelManager_1.ModelManager.GameModeModel.IsMulti, 22 === this.Pe.Conf.Secondary && e && t ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_2000015_Text") : this.Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? this.iql() : this.rql())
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
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.Ykt]
        ]
    }
    async OnBeforeStartAsync() {
        this.D3f = new AdventureTag, await this.D3f.CreateByActorAsync(this.GetItem(6).GetOwner())
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.jWt)
    }
    Refresh(e, t, i) {
        var r, n, o, s = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(e);
        s && (this.A3f = e, e = ModelManager_1.ModelManager.AdventureGuideModel.GetRecordById(s.AdventureGuide), this.Pe = e, 22 === this.Pe.Conf.Secondary ? (r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(s.DungeonDetection)?.MapName ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Conf.Name), r = this.GetTexture(0), o = this.GetText(2), n = ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe), e instanceof AdventureDefine_1.SilentAreaDetectionRecord && (63 === e.Conf.Secondary || 64 === e.Conf.Secondary) ? (s = n ? ModelManager_1.ModelManager.AdventureGuideModel.GetNightMarePreOpenTarget(s.DungeonDetection) : ModelManager_1.ModelManager.AdventureGuideModel.GetNightMareTarget(e.Conf?.MapId, e.Conf?.LevelPlayList?.[0]))[1] < 0 ? o?.SetUIActive(!1) : (o?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(o, "NightMareLeftTimes", s[0], s[1])) : (s = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e.Conf.InstanceSubTypeDescription) ?? "", StringUtils_1.StringUtils.IsEmpty(s) ? o?.SetUIActive(!1) : (o?.SetUIActive(!0), o?.SetText(s))), this.SetTextureShowUntilLoaded(e.Conf.BigIcon, r), 22 === this.Pe.Conf.Secondary ? (o = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id), s = ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(o.Conf.MarkId), this.GetItem(6).SetUIActive(!s), this.D3f?.RefreshItem(!0)) : (this.GetItem(6).SetUIActive(n), this.D3f?.RefreshItem(!1)), this.Z3e(e))
    }
    Z3e(e) {
        var t = ModelManager_1.ModelManager.WorldLevelModel.CurWorldLevel,
            i = ModelManager_1.ModelManager.AdventureGuideModel.IsDetectionFinished(e);
        let r = void 0;
        if (22 === e.Conf.Secondary) {
            var n = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetGachaRoleDevelopIns(this.A3f),
                n = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceRewardId(n.DungeonDetection),
                n = ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetExchangeRewardPreviewRewardList(n);
            const a = new Array;
            for (const l of n) {
                var o = {
                    ItemData: l,
                    HaveFinish: i
                };
                a.push(o)
            }
            void this.H3e.RefreshByData(a)
        } else if (r = 63 === e.Conf.Secondary || 64 === e.Conf.Secondary ? ConfigManager_1.ConfigManager.AdventureModuleConfig.GetNightMareShowReward(e.Conf.ShowRewardMapCalabash) : ConfigManager_1.ConfigManager.AdventureModuleConfig.GetShowReward(e.Conf.ShowRewardMap, t)) {
            const a = new Array;
            for (const h of r.keys()) {
                var s = [{
                    IncId: 0,
                    ItemId: h
                }, r.get(h)];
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
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe) ? this.oql() : (e = ModelManager_1.ModelManager.AdventureGuideModel.GetSoundAreaDetectData(this.Pe.Conf.Id), t = ConfigManager_1.ConfigManager.InstanceDungeonEntranceConfig.GetConfig(e.Conf.DungeonId), i = ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(t.MarkId), ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(t.MarkId) && i ? (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(2 !== e.Conf.Secondary ? Protocol_1.Aki.Protocol.r8n.sxu : Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, [e.Conf.DungeonId], this.Pe.Conf.Id)) : ControllerHolder_1.ControllerHolder.AdventureGuideController.HandleRegressDetection(this.A3f))
    }
    rql() {
        var e;
        ModelManager_1.ModelManager.AdventureGuideModel.GetIsDetectionPreOpenByRecord(this.Pe) ? this.oql() : (e = ModelManager_1.ModelManager.AdventureGuideModel.GetSilentAreaDetectData(this.Pe.Conf.Id), ModelManager_1.ModelManager.MapModel.MapMarkIsCanTeleport(e.Conf.MarkId) || 22 !== this.Pe.Conf.Secondary ? ControllerHolder_1.ControllerHolder.AdventureGuideController.IsMarkUnlock(e.Conf.MarkId) && (ModelManager_1.ModelManager.AdventureGuideModel.SetFromManualDetect(!0), ControllerHolder_1.ControllerHolder.AdventureGuideController.RequestForDetection(Protocol_1.Aki.Protocol.r8n.Proto_SilentArea, e.Conf.LevelPlayList, this.Pe.Conf.Id)) : ControllerHolder_1.ControllerHolder.AdventureGuideController.HandleRegressDetection(this.A3f))
    }
    oql() {
        if (ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel()) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("CantUseInMultiplayerMode");
        else {
            let e = !1;
            var t = ModelManager_1.ModelManager.AdventureGuideModel.GetPreOpenDetectionConf(this.Pe.Conf.Id, this.Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? 0 : 1, this.Pe.Conf.PreOpenId);
            (e = t ? t.Spoiler : e) ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(238)).FunctionMap.set(2, () => {
                this.nql()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : this.nql()
        }
    }
    nql() {
        ControllerHolder_1.ControllerHolder.AdventureGuideController.HandlePreOpenDetection(this.Pe.Conf.Id, this.Pe instanceof AdventureDefine_1.DungeonDetectionRecord ? 0 : 1, this.Pe.Conf.PreOpenId)
    }
}
class AdventureTag extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText]
        ]
    }
    RefreshItem(e) {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e ? "SP_TagFrameBgOrange" : "SP_TagFrameBgYellow");
        this.SetSpriteByPath(t, this.GetSprite(0), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e ? "Regress_Adventure_Tag_Activity" : "Regress_Adventure_Tag_PreOpen")
    }
}
//# sourceMappingURL=ActivityRegressAdventureView.js.map