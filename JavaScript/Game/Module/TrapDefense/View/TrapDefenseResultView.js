"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseResultView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ScreenShotManager_1 = require("../../ScreenShot/ScreenShotManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    TrapDefenseResultItem_1 = require("./Item/TrapDefenseResultItem"),
    TrapDefensePauseView_1 = require("./TrapDefensePauseView");
class TrapDefenseResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.BtnSkill = void 0, this.BtnOrgan = void 0, this.BtnGain = void 0, this
            .BtnContinue = void 0, this.BattleResultInfo = void 0, this.ShareItem = void 0, this.ExpLayout =
            void 0, this.UnlockLayout = void 0, this.PassTime = "", this.ResultData = void 0, this
            .NeedShowViewAnim = !1, this.CJu = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.OpenViewTalentTree()
            }, this.pJu = () => {
                ControllerHolder_1.ControllerHolder.TrapDefenseController.OpenOrganDevelop(!1, this)
            }, this.vJu = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.OpenViewBdSum()
            }, this.yJu = () => {
                AudioSystem_1.AudioSystem.ExecuteAction("play_2_6_tower_defence_music_ingame", 0);
                const e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData();
                var t;
                e && (t = ModelManager_1.ModelManager.TrapDefenseModel.GetNextLevelData(e), this.ResultData
                    .KRs && t && t.IsUnlock ? 1 === t.Config.ModeType ? ModelManager_1.ModelManager
                    .TrapDefenseModel.OpenViewMainLevelMode(t.Id, t.Config.Difficulty, !1) : ModelManager_1
                    .ModelManager.TrapDefenseModel.OpenViewRougeLevelMode(t.Id, !1) : ModelManager_1
                    .ModelManager.TrapDefenseModel.CheckNextLevelThreshold(e, () => {
                        ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestChallenge(e)
                    }, this) || ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestChallenge(
                        e))
            }, this.SJu = () => {
                AudioSystem_1.AudioSystem.ExecuteAction("play_2_6_tower_defence_music_ingame", 0),
                    ModelManager_1.ModelManager.TrapDefenseModel.NeedOpenMainView = !0, ControllerHolder_1
                    .ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
            }, this.MJu = () => {
                this.b_c()
            }, this.Bqe = () => {
                return new TrapDefensePauseView_1.TrapDefenseResultInfoItem
            }, this.EJu = () => new TrapDefenseResultItem_1.TrapDefenseResultResultItem, this.IJu = () =>
            new TrapDefenseResultItem_1.TrapDefenseResultUnlockTab, this.QCd = e => {
                if ("Start" === e) {
                    for (const t of this.ExpLayout.GetLayoutItemList()) t.PlayStarIn();
                    TimerSystem_1.TimerSystem.Delay(() => {
                        for (const e of this.UnlockLayout.GetLayoutItemList()) e.PlayUnlockAnim()
                    }, 500)
                }
            }, this.gdm = () => {
                this.nsd()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [11, UE.UIVerticalLayout],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIButtonComponent],
            [16, UE.UIButtonComponent],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UITexture],
            [20, UE.UITexture],
            [21, UE.UITexture],
            [22, UE.UIText]
        ], this.BtnBindInfo = [
            [15, this.SJu],
            [16, this.MJu]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.QCd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseOnSystemInfoNotify, this.gdm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseBdBuffAllUpdate, this.gdm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.QCd),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseOnSystemInfoNotify, this.gdm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseBdBuffAllUpdate, this.gdm)
    }
    async OnBeforeStartAsync() {
        var e = [],
            t = (this.PassTime = TimeUtil_1.TimeUtil.DateFormat2(new Date(TimeUtil_1.TimeUtil
                    .GetServerTimeStamp())), this.BtnSkill = new TrapDefenseResultItem_1
                .TrapDefenseResultButton, e.push(this.BtnSkill.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner())), this.BtnSkill.OnClickCb = this.CJu, this.BtnOrgan =
                new TrapDefenseResultItem_1.TrapDefenseResultButton, e.push(this.BtnOrgan
                    .CreateThenShowByActorAsync(this.GetItem(2)
                        .GetOwner())), this.BtnOrgan.OnClickCb = this.pJu, this.BtnGain =
                new TrapDefenseResultItem_1.TrapDefenseResultButton, e.push(this.BtnGain
                    .CreateThenShowByActorAsync(this.GetItem(3)
                        .GetOwner())), this.BtnGain.OnClickCb = this.vJu, this.BtnContinue =
                new TrapDefenseResultItem_1.TrapDefenseResultContinueButton, this.BtnContinue.OnClickCb = this
                .yJu, e.push(this.BtnContinue.CreateThenShowByActorAsync(this.GetItem(14)
                    .GetOwner())), this.ShareItem = new TrapDefenseResultItem_1.TrapDefenseShareTips, e.push(
                    this.ShareItem.CreateThenShowByActorAsync(this.GetItem(17)
                        .GetOwner())), ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData()),
            t = t.Config.ResultImage,
            t = (this.SetTextureByPath(t, this.GetTexture(21)), await Promise.all(e), this.BtnGain.SetUiActive(
                ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstIsRogue()), this.OpenParam),
            e = (this.ResultData = t.Notify.j7n, t.NeedShowViewAnim ? "ShowView" : "Start");
        this.NeedShowViewAnim = t.NeedShowViewAnim, this.UiViewSequence.StartSequenceName = e
    }
    OnStart() {
        this.BattleResultInfo = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.Bqe, this
            .GetItem(8)
            .GetOwner()), this.ExpLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), this
            .EJu), this.UnlockLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11), this
            .IJu)
    }
    OnBeforeShow() {
        this.BindRedDot();
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData();
        let t = "";
        t = 1 === e.Config.ModeType ? "TowerDefense_Ending_MainTypeTitle_Text" :
            "TowerDefense_Ending_RougeTypeTitle_Text";
        var i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e.Config.Name, e.Config.Name),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t, i), this.OnSuccessResult(this
                    .ResultData.KRs || 3 === e?.Config.ModeType), this.hzc(), this.nsd(), this.BtnContinue
                .SetUiActive(!0), ModelManager_1.ModelManager.TrapDefenseModel.GetNextLevelData(e)),
            e = (i && i.IsUnlock && this.ResultData.KRs ? this.BtnContinue.ShowText(
                "TrapDefense_Result_Continue") : this.BtnContinue.ShowText("TrapDefense_Result_Retry"), []);
        e.push({
            Type: 0,
            Value: this.ResultData.RLd
        }), e.push({
            Type: 2,
            Value: this.ResultData.bLd,
            MaxBatch: this.ResultData.nJc
        }), this.BattleResultInfo.RefreshByData(e, void 0, !0)
    }
    OnBeforeHide() {
        for (const e of this.ExpLayout.GetLayoutItemList()) e.EndStarAnim();
        this.UnbindRedDot()
    }
    OnBeforeDestroy() {
        this.BtnSkill = void 0, this.BtnOrgan = void 0, this.BtnGain = void 0, this.BattleResultInfo = void 0,
            this.ExpLayout = void 0, this.UnlockLayout = void 0, this.ShareItem = void 0, this.ResultData =
            void 0
    }
    BindRedDot() {
        this.BtnSkill.BindRedDot("TrapDefenseTalentTree")
    }
    UnbindRedDot() {
        this.BtnSkill.UnBindRedDot()
    }
    OnSuccessResult(e) {
        this.GetItem(4)
            ?.SetUIActive(e), e && (t = 3 === ModelManager_1.ModelManager.TrapDefenseModel
                .GetCurInstToLevelData()
                .Config.ModeType ? "TrapDefenseChallengeSuccess_Endless" : "TrapDefenseChallengeSuccess_Normal",
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(22), t)), this.GetItem(5)
            ?.SetUIActive(!e);
        var t = e ? "TrapDefenseResultSuccess1" : "TrapDefenseResultFail1",
            i = e ? "TrapDefenseResultSuccess2" : "TrapDefenseResultFail2",
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t),
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i),
            t = (this.SetTextureByPath(t, this.GetTexture(19)), this.SetTextureByPath(i, this.GetTexture(20)),
                ControllerHolder_1.ControllerHolder.ChannelController.CouldShare()),
            i = (this.GetButton(16)
                ?.RootUIComp.SetUIActive(e && t), ModelManager_1.ModelManager.ChannelModel.CouldGetShareReward(
                    8));
        this.GetItem(18)
            ?.SetUIActive(i && e)
    }
    async b_c() {
        this.TJu(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1);
        try {
            await this.c2a();
            var e = {
                ScreenShot: !1,
                IsHiddenBattleView: !1,
                HandBookPhotoData: void 0,
                BabelTowerSettlementViewData: void 0,
                PrepareFullScreenShot: !0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0,
                ExternalTexture: await ScreenShotManager_1.ScreenShotManager
                    .TakeFullScreenShotToTextureAsync(),
                DateText: this.PassTime,
                ShareId: 8,
                LogoConfigName: "TrapDefenseLogo",
                LogoLeft: !0
            };
            await UiManager_1.UiManager.OpenViewAsync("PhotoSaveView", e)
        } catch (e) {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 43, "打开分享界面异常", e,
                ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 43, "打开分享界面异常",
                ["error", e])
        } finally {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPreparePhotoScreenShot, !1), this.TJu(!0)
        }
    }
    async c2a() {
        return new Promise(e => {
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                e()
            })
        })
    }
    TJu(e) {
        this.GetItem(0)
            ?.SetUIActive(e), this.GetItem(13)
            ?.SetUIActive(e), this.GetVerticalLayout(9)
            ?.RootUIComp.SetUIActive(e), this.GetItem(18)
            ?.SetUIActive(!1), this.lzc(e)
    }
    hzc() {
        var e = [],
            t = {
                Type: 0,
                Value: ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData()
                    .Config.StarRatingConditions.length,
                History: (this.NeedShowViewAnim ? this.ResultData.Ygd : this.ResultData.Xgd)
                    .length,
                Total: this.ResultData.Ygd.length
            };
        e.push(t), 0 < this.ResultData.Odd && (t = {
            Type: 1,
            Value: this.ResultData.Odd
        }, e.push(t)), this.ExpLayout?.RefreshByData(e, void 0, !0)
    }
    nsd() {
        var e = this.ssd(),
            t = this.asd(),
            e = [...e, ...t];
        this.UnlockLayout?.RefreshByData(e, () => {
            this.lzc(!0)
        }, !0)
    }
    ssd() {
        var e = [],
            t = [],
            i = [],
            s = !this.NeedShowViewAnim || void 0;
        for (const o of this.ResultData.IHc) {
            var r = {
                    MachineType: 2,
                    DataType: o,
                    Level: 1,
                    Branch: 0
                },
                r = {
                    Type: 0,
                    Id: ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(r),
                    IsNewUnlock: s
                };
            t.push(r)
        }
        for (const h of this.ResultData.EHc) {
            var a = {
                    MachineType: 1,
                    DataType: h,
                    Level: 1,
                    Branch: 0
                },
                a = {
                    Type: 0,
                    Id: ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(a),
                    IsNewUnlock: s
                };
            t.push(a)
        }
        0 < t.length && e.push({
            Type: 0,
            DataList: t
        });
        for (const _ of this.ResultData.pHc) {
            var n = {
                Type: 1,
                Id: _,
                IsNewUnlock: s
            };
            i.push(n)
        }
        return 0 < i.length && e.push({
            Type: 1,
            DataList: i
        }), e
    }
    asd() {
        var e, t, i = [],
            s = [],
            r = [];
        for (const o of ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.GetSlotData()) {
            var a = o.GetSlotData();
            a && (a = {
                MachineType: a.IsBuilding ? 1 : 2,
                DataType: a.GetDataType(),
                Level: a.GetLevel(),
                Branch: a.GetBranch()
            }, a = {
                Type: 2,
                Id: ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(a)
            }, s.push(a))
        }
        0 < s.length && i.push({
            Type: 2,
            DataList: s
        });
        for ([e, t] of ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData.BdDataMap)
            if (0 !== t.GetCurrentActiveProgressNum() && !t.IsZeroBdType()) {
                var n = {
                    Type: 3,
                    Id: e,
                    NeedUnlockBar: !1,
                    ForShare: !0
                };
                if (r.push(n), 4 <= r.length) break
            } return 0 < r.length && i.push({
            Type: 3,
            DataList: r
        }), i
    }
    lzc(e) {
        for (const t of this.UnlockLayout.GetLayoutItemList()) t.SetUiActive(t.IsShared !== e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "HighestRecord" === e[0] && (e = this.ExpLayout?.GetItemByIndex(0)) ? [e, e] :
            void 0
    }
}
exports.TrapDefenseResultView = TrapDefenseResultView;
//# sourceMappingURL=TrapDefenseResultView.js.map
