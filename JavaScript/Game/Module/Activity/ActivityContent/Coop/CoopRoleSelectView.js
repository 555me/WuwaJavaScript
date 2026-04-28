"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopRoleSelectView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ConditionById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionById"),
    ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    PhoneMsgController_1 = require("../../../PhoneMessage/PhoneMsgController"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivityFunctionalTypeA_1 = require("../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    CoopDefines_1 = require("./CoopDefines"),
    CoopLevelToggleItem_1 = require("./CoopRoleSelectViewItem/CoopLevelToggleItem"),
    CoopRoleItem_1 = require("./CoopRoleSelectViewItem/CoopRoleItem"),
    CoopSubConditionItem_1 = require("./CoopRoleSelectViewItem/CoopSubConditionItem");
class CoopRoleSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this._0C = void 0, this.u0C = void 0, this.CNe = void 0, this.c0C = void 0, this.hVi = void 0, this.d0C = void 0, this.m0C = void 0, this.g0C = void 0, this.f0C = void 0, this.C0C = void 0, this.p0C = void 0, this.v0C = [], this.NGt = void 0, this.yvC = void 0, this.nVi = void 0, this.T2m = void 0, this.w2m = void 0, this.Hea = void 0, this.UBC = !1, this.uyi = () => {
            var i = new CoopRoleItem_1.CoopRoleItem(this.CNe);
            return i.OnTogClickCallBack = this.y0C, i.CanExecuteChangeFunc = this.S0C, i
        }, this.y0C = (i, t) => {
            this.hVi.SelectGridProxy(i), this.yvC = i, this.nVi = t.RoleId, t.IsUnLock ? this.JDC() : this.E0C(), this.w2m = void 0, this.T2m = void 0, this.v0C.forEach(i => {
                i.UnSelected()
            })
        }, this.S0C = i => this.hVi.GetSelectedGridIndex() !== i, this.I0C = () => {
            return new CoopSubConditionItem_1.CoopSubConditionItem
        }, this.rOe = () => {
            var i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return i.ShowReceivedCallBack = this.L0u, i
        }, this.L0u = () => {
            var i = this.CNe.GetRoleData(this.nVi);
            return !!i && i.CurRewardLevel >= this.T2m
        }, this.T0C = i => {
            this.w2m = void 0, this.T2m = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCoopLevelToggleClick, i.LevelId), this.w2m = i.LevelId, this.T2m = i.Level, this.R0C()
        }, this.L0C = i => this.T2m !== i, this.A2m = () => {
            this.b0C(), this.B0C();
            var i = this.CNe.CoopRoleDataList?.[this.yvC];
            let t = void 0;
            0 !== this.w2m && (t = this.CNe.GetCoopLevelData(this.w2m)), i && this.y0C(this.yvC, i), t && this.T0C(t)
        }, this.k2m = () => {
            UiManager_1.UiManager.OpenView("CoopPhotoPreviewView", {
                ActivityData: this.CNe,
                RoleId: this.nVi
            });
            var i = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_CoopRolePhotoRedDot);
            i.Has(this.nVi) || (i.Add(this.nVi), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.CNe.Id)), this.b0C(), this.x0C()
        }, this.Awe = () => {
            this.w2m = void 0, this.T2m = void 0, this.v0C.forEach(i => {
                i.UnSelected()
            }), this.M0C()
        }, this.O2m = () => {
            var i = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigById(this.w2m);
            if (i)
                if (i.JumpId?.length) {
                    for (const t of i.JumpId)
                        if (3 !== ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t)) return void UiManager_1.UiManager.OpenView("QuestView", t)
                } else i.JumpMessageId && PhoneMsgController_1.PhoneMsgController.QuickOpenPhoneMsgPanelViewBig(i.JumpMessageId, 3)
        }, this.YDo = () => {
            this.w2m && ActivityControllerHolder_1.ActivityControllerHolder.CoopActivityController?.RequestCoopRoleReward(this.CNe, this.w2m)
        }, this.w0C = () => {
            var i;
            !this.T2m || this.T2m >= this.v0C.length || (i = this.CNe.GetCoopLevelDataListByRoleId(this.nVi)?.[this.T2m]) && this.T0C(i)
        }, this.XOe = () => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(CoopDefines_1.COOP_HELP_ID)
        }, this.lPe = () => {
            this.UBC && UiManager_1.UiManager.OpenView("CoopEntranceView", this.CNe), this.CloseMe()
        }, this.P0C = () => {}, this.wNe = i => {
            i === this.CNe.Id && this.b0C()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIArtText],
            [20, UE.UIText],
            [21, UE.UIButtonComponent],
            [22, UE.UIText],
            [23, UE.UIItem],
            [24, UE.UIText],
            [25, UE.UIHorizontalLayout],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIButtonComponent],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIVerticalLayout],
            [32, UE.UIItem],
            [33, UE.UIItem],
            [34, UE.UIItem],
            [35, UE.UIItem],
            [36, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.k2m],
            [21, this.Awe],
            [28, this.w0C]
        ]
    }
    OnBeforeCreate() {
        this.CNe = this.OpenParam.ActivityData, this.yvC = this.OpenParam.Index, this.T2m = this.OpenParam.Level, this.w2m = this.OpenParam.LevelId, this.UBC = this.OpenParam.IsOpenByUpGradeView
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCoopLevelUpdate, this.A2m), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCoopLevelUpdate, this.A2m), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.wNe)
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this._0C = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.u0C = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.d0C = new ButtonItem_1.ButtonItem, this.m0C = new CoopLevelToggleItem_1.CoopLevelToggleItem, this.g0C = new CoopLevelToggleItem_1.CoopLevelToggleItem, this.f0C = new CoopLevelToggleItem_1.CoopLevelToggleItem, this.C0C = new CoopLevelToggleItem_1.CoopLevelToggleItem, this.p0C = new CoopLevelToggleItem_1.CoopLevelToggleItem, i.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), i.push(this._0C.CreateThenShowByActorAsync(this.GetItem(35).GetOwner())), i.push(this.u0C.CreateThenShowByActorAsync(this.GetItem(33).GetOwner())), i.push(this.d0C.CreateThenShowByActorAsync(this.GetItem(27).GetOwner())), i.push(this.m0C.CreateThenShowByActorAsync(this.GetItem(12).GetOwner())), i.push(this.g0C.CreateThenShowByActorAsync(this.GetItem(13).GetOwner())), i.push(this.f0C.CreateThenShowByActorAsync(this.GetItem(14).GetOwner())), i.push(this.C0C.CreateThenShowByActorAsync(this.GetItem(15).GetOwner())), i.push(this.p0C.CreateThenShowByActorAsync(this.GetItem(16).GetOwner())), await Promise.all(i), this.lqe.SetHelpCallBack(this.XOe), this.lqe.SetCloseCallBack(this.lPe), this._0C.ButtonCallBack = this.P0C, this.u0C.SetButtonVisible(!1), this.v0C = [this.m0C, this.g0C, this.f0C, this.C0C, this.p0C], this.hVi = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.uyi), this.c0C = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(31), this.I0C), this.NGt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(25), this.rOe);
        for (const t of this.v0C) t.SetClickCallBack(this.T0C), t.SetCanExecuteChangeFunc(this.L0C)
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
    async OnBeforeShowAsyncImplementImplement() {
        this.hVi && this.CNe.CoopRoleDataList && await this.hVi.RefreshByDataAsync(this.CNe.CoopRoleDataList);
        var i = this.CNe.CoopRoleDataList?.[this.yvC];
        let t = void 0;
        this.w2m && (t = this.CNe.GetCoopLevelData(this.w2m)), i && this.y0C(this.yvC, i), t && this.T0C(t)
    }
    b0C() {
        this.hVi && this.CNe.CoopRoleDataList && this.hVi.RefreshByData(this.CNe.CoopRoleDataList, () => {
            this.hVi.SelectGridProxy(this.yvC)
        })
    }
    E0C() {
        this.A0C(!1), this.Hea?.StopSequenceByKey("Switch"), this.Hea?.PlayLevelSequenceByName("Switch"), this.D0C()
    }
    JDC() {
        this.A0C(!0), this.U0C(!0), this.Hea?.StopSequenceByKey("Switch"), this.Hea?.PlayLevelSequenceByName("Switch"), this.x0C(), this.B0C()
    }
    M0C() {
        this.A0C(!0), this.U0C(!0), this.Hea?.StopSequenceByKey("SwitchA"), this.Hea?.PlayLevelSequenceByName("SwitchA"), this.x0C(), this.B0C()
    }
    R0C() {
        this.A0C(!0), this.U0C(!1), this.Hea?.StopSequenceByKey("SwitchC"), this.Hea?.PlayLevelSequenceByName("SwitchC"), this.k0C()
    }
    A0C(i) {
        this.GetItem(3).SetUIActive(i), this.GetItem(11).SetUIActive(i), this.GetItem(6).SetUIActive(!i), this.GetItem(34).SetUIActive(!i), this.GetText(8).SetUIActive(i), i ? (i = void 0 !== (i = this.CNe.GetRoleData(this.nVi)) && i.IsMaxLevel, this.GetButton(7).RootUIComp.SetUIActive(i), i = this.CNe.GetRoleCurCoopLevelIdFinalZero(this.nVi), this.GetText(9).SetUIActive(0 < i)) : (this.GetButton(7).RootUIComp.SetUIActive(!1), this.GetText(9).SetUIActive(!1))
    }
    U0C(t) {
        this.v0C.forEach(i => {
            i.SetRightPanelShow(t)
        }), this.GetItem(17).SetUIActive(!t)
    }
    D0C() {
        var i = this.CNe.GetRoleCurCoopLevelId(this.nVi),
            i = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigById(i);
        if (i && 0 !== i.PreUnLockCondition) {
            const t = ConditionGroupById_1.configConditionGroupById.GetConfig(i.PreUnLockCondition);
            t && t.HintText ? (this._0C.SetTextByTextId(t.HintText), this._0C.ButtonCallBack = () => {
                var i = ConditionById_1.configConditionById.GetConfig(t.GroupId[0]);
                i && i.AccessId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(i.AccessId)
            }) : Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "[Coop] 获取Coop角色未解锁数据失败，条件表查询出错: " + i.PreUnLockCondition)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "[Coop] 获取Coop角色未解锁数据失败，当前选中角色错误 this.CurSelectRoleId: " + this.nVi)
    }
    x0C() {
        var i, t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopRoleConfigByRoleId(this.nVi),
            e = this.CNe.GetRoleData(this.nVi);
        t && e && (this.SetTextureByPath(t.RolePortrait, this.GetTexture(5)), this.SetTextureByPath(t.RoleBG, this.GetTexture(4)), e.IsMaxLevel ? (this.GetTexture(10).SetUIActive(!0), this.GetButton(7).RootUIComp.SetUIActive(!0), i = this.CNe.IsRoleHasPhotoRedDot(this.nVi), this.GetItem(36).SetUIActive(i), (i = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.SmallPhotoPathF : t.SmallPhotoPathM) && this.SetTextureByPath(i, this.GetTexture(10))) : (this.GetTexture(10).SetUIActive(!1), this.GetButton(7).RootUIComp.SetUIActive(!1)), t.RoleName && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t.RoleName), i = this.CNe.GetRoleCurCoopLevelIdFinalZero(e.RoleId), this.GetText(9)?.SetUIActive(0 < i), 0 < i) && (t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigById(i))?.LevelUpText && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.LevelUpText)
    }
    B0C() {
        var i = this.CNe.GetRoleData(this.nVi);
        const e = this.CNe.GetCoopLevelDataListByRoleId(this.nVi);
        switch (i?.LevelUpViewShowType) {
            case 1:
                this.GetItem(12).SetUIActive(!0), this.GetItem(13).SetUIActive(!1), this.GetItem(14).SetUIActive(!1), this.GetItem(15).SetUIActive(!1), this.GetItem(16).SetUIActive(!1), this.v0C && e && this.v0C[0].Refresh(e[0]);
                break;
            case 5:
                this.GetItem(12).SetUIActive(!0), this.GetItem(13).SetUIActive(!0), this.GetItem(14).SetUIActive(!0), this.GetItem(15).SetUIActive(!0), this.GetItem(16).SetUIActive(!0), this.v0C && e && this.v0C.forEach((i, t) => {
                    i.Refresh(e[t])
                })
        }
    }
    k0C() {
        var i, t = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigById(this.w2m);
        t && (this.GetArtText(19).SetText(this.T2m.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(20), t.EventTitle), t = this.CNe.GetCoopLevelData(this.w2m)) && (i = t.IsAllSubConditionDone(), this.GetItem(18).SetUIActive(i), this.GetItem(30).SetUIActive(!i), i && this.q0C(t), i || this.O0C(t))
    }
    q0C(t) {
        var e = ConfigManager_1.ConfigManager.CoopConfig?.GetCoopConfigById(this.w2m);
        if (e) {
            let i = e.GuideText1;
            if (2 !== t.State && 3 !== t.State || (i = this.MHg(e)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(22), i), e.InterRewardText ? (this.GetItem(23).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(24), e.InterRewardText)) : this.GetItem(23).SetUIActive(!1), this.G0C(e), this.GetItem(27).SetUIActive(!1), this.GetButton(28).RootUIComp.SetUIActive(!1), this.GetItem(29).SetUIActive(!1), this.GetItem(33).SetUIActive(!1), this.CNe.GetRoleData(this.nVi)?.IsAllCoopLevelFinish()) this.GetItem(29).SetUIActive(!0);
            else switch (t.State) {
                case 0:
                    this.GetItem(33).SetUIActive(!0);
                    var s = ConditionGroupById_1.configConditionGroupById.GetConfig(e.PreUnLockCondition);
                    return s && s.HintText ? void this.u0C?.SetTextByTextId(s.HintText) : void(Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 43, "[Coop] 获取Coop角色未解锁数据失败，条件表查询出错: " + e.PreUnLockCondition));
                case 1:
                    return this.GetItem(27).SetUIActive(!0), this.d0C.SetRedDotVisible(!1), this.d0C.SetFunction(this.O2m), void this.d0C.SetLocalTextNew(CoopDefines_1.COOP_ROLE_TRACKING_TASK);
                case 2:
                    return this.GetItem(27).SetUIActive(!0), this.d0C.SetRedDotVisible(!0), this.d0C.SetFunction(this.YDo), void this.d0C.SetLocalTextNew(CoopDefines_1.COOP_ROLE_TRACKING_REWARD);
                case 3:
                    this.GetButton(28).RootUIComp.SetUIActive(!0)
            }
        }
    }
    G0C(i) {
        i?.Reward && (i = ConfigManager_1.ConfigManager.RewardConfig?.GetDropPackagePreviewItemList(i?.Reward)) && 0 < i.length && this.NGt?.RefreshByData(i)
    }
    O0C(i) {
        i = i.GetSubConditionList();
        this.c0C?.RefreshByData(i), this.GetItem(33).SetUIActive(!0), this.u0C?.SetTextByTextId(CoopDefines_1.COOP_UNFINISH_TIPS)
    }
    MHg(i) {
        if (i.FinishGuideTextCondition1 && i.FinishGuideText1 && ModelManager_1.ModelManager.WorldModel?.GetWorldState(i.FinishGuideTextCondition1) === i.FinishGuideTextConditionValue1) return i.FinishGuideText1;
        if (i.FinishGuideTextCondition2 && i.FinishGuideText2 && ModelManager_1.ModelManager.WorldModel?.GetWorldState(i.FinishGuideTextCondition2) === i.FinishGuideTextConditionValue2) return i.FinishGuideText2;
        if (i.FinishGuideTextCondition3 && i.FinishGuideText3 && ModelManager_1.ModelManager.WorldModel?.GetWorldState(i.FinishGuideTextCondition3) === i.FinishGuideTextConditionValue3) return i.FinishGuideText3;
        return i.FinishGuideText1
    }
}
exports.CoopRoleSelectView = CoopRoleSelectView;
//# sourceMappingURL=CoopRoleSelectView.js.map