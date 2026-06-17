"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    LordGymEntranceSetAll_1 = require("../../../Core/Define/ConfigQuery/LordGymEntranceSetAll"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ErrorCodeController_1 = require("../ErrorCode/ErrorCodeController"),
    ItemRewardController_1 = require("../ItemReward/ItemRewardController"),
    ItemRewardDefine_1 = require("../ItemReward/ItemRewardDefine"),
    RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../UiModel/UiModelUtil"),
    LordGymDefine_1 = require("./LordGymDefine"),
    TIME_TO_REVIVE = 3e3;
class LordGymController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.OnRegisterNetEvent(), this.OnAddEvents(), !0
    }
    static OnClear() {
        return this.OnUnRegisterNetEvent(), this.OnRemoveEvents(), !0
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(25080, this.PSi), Net_1.Net.Register(16399, this.xSi), Net_1.Net.Register(28320, this
            .EK0)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25080), Net_1.Net.UnRegister(16399), Net_1.Net.UnRegister(28320)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.$5e), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.$5e), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    static async LordGymInfoRequest(e = 0) {
        var r = Protocol_1.Aki.Protocol.Ass.create({}),
            r = await Net_1.Net.CallAsync(22969, r, e);
        if (!r) return !1;
        if (0 < r.jxs?.length && (ModelManager_1.ModelManager.LordGymModel.UnLockLordGym = r.jxs, ModelManager_1
                .ModelManager.LordGymModel.UnLockLordGym.sort((e, r) => e - r)), r.Wxs?.length && (
                ModelManager_1.ModelManager.LordGymModel.ReadLoadGymIds = r.Wxs), 0 < r.Kxs?.length)
            for (const t of r.Kxs) ModelManager_1.ModelManager.LordGymModel.LordGymRecord.set(t.y7n, t);
        return ModelManager_1.ModelManager.LordGymModel.UpdateLordGymGroupInfos(r.D60), ModelManager_1
            .ModelManager.LordGymModel.PhraseEntranceInfo(r.rsd), !0
    }
    static async LordGymBeginRequest(e) {
        var r = Protocol_1.Aki.Protocol.wss.create(),
            r = (r.y7n = e, await Net_1.Net.CallAsync(20019, r));
        return !!r && (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ErrorCodeController_1.ErrorCodeController
            .OpenErrorCodeTipView(r.Q4n, 20019), !1) : ((r = ModelManager_1.ModelManager.LordGymModel)
            .CurrentChallengeLordGymId = e, r.IsCurrentChallengeFromGuide = r
            .LastChallengeEntryFromGuide, ModelManager_1.ModelManager.LordGymModel.GetLordGymHasRead(
            e) || LordGymController.ReadLordGym(e), !0))
    }
    static async OpenLordGymEntrance(e, r = 0) {
        return await this.LordGymInfoRequest(), ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = r,
            ModelManager_1.ModelManager.LordGymModel.LastChallengeEntryFromGuide = !1, void 0 !==
            await UiManager_1.UiManager.OpenViewAsync("LordGymEntranceView", e)
    }
    static async OpenLordGymLordEntranceSelectView(e, r = 0, t = !1) {
        ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = r, ModelManager_1.ModelManager.LordGymModel
            .EntranceSetId = e, ModelManager_1.ModelManager.LordGymModel.LastChallengeEntryFromGuide = !1;
        r = {
            EntranceSetId: e,
            IsPlaySpecialSequence: t
        };
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("LordGymLordEntranceSelectView", r)
    }
    static OpenGymUnlockTipView(e) {
        UiManager_1.UiManager.OpenView("LordGymUnlockTipView", e), ModelManager_1.ModelManager.LordGymModel
            .FirstUnLockLordGym = []
    }
    static async ReadLordGym(e) {
        ModelManager_1.ModelManager.LordGymModel.ReadLordGym(e);
        var r = Protocol_1.Aki.Protocol.bss.create();
        r.y7n = e, await Net_1.Net.CallAsync(18645, r)
    }
    static GetLordGymGuideEntranceId(e) {
        switch (e) {
            case 1:
                return LordGymDefine_1.FIRST_ENTRANCE_ID;
            case 2:
                return LordGymDefine_1.SECOND_ENTRANCE_ID;
            case 3:
                return LordGymDefine_1.THIRD_ENTRANCE_ID;
            case 4:
                return LordGymDefine_1.THIRD5_ENTRANCE_ID;
            default:
                return 0
        }
    }
    static async OpenLordGymViaGuide(e, r) {
        var t, e = LordGymController.GetLordGymGuideEntranceId(e);
        return !!e && ((t = ModelManager_1.ModelManager.LordGymModel)
            .EntranceEntityId = r, t.EntryChallengeId = 0, t.LastChallengeEntryFromGuide = !0,
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(e))
    }
    static async EnterLordGymDungeon() {
        var e, r = ModelManager_1.ModelManager.LordGymModel.EntryChallengeId;
        return !!r && ((e = await LordGymController.LordGymBeginRequest(r)) && (ModelManager_1.ModelManager
            .LordGymModel.LastChallengeLordEntranceId = r), e)
    }
    static IK0(e, r) {
        var t = {
            ButtonTextId: "Text_GymReturnToLordGym1.0_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(r)
            }
        };
        return e && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(e) ? [t, {
            ButtonTextId: "Text_GymContinueChallenge_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () => {
                ModelManager_1.ModelManager.LordGymModel.EntryChallengeId = e, ControllerHolder_1
                    .ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
            }
        }] : [t]
    }
    static TK0(e, r, t) {
        var e = e.E7_,
            i = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(e),
            o = {
                LordId: e,
                Version: i.Version,
                IsFromGuide: r
            };
        switch (i.Version) {
            case 1:
                return void(r ? this.RK0(o, t) : this.LK0());
            case 2:
                return void(r ? this.wK0(o, t) : this.bK0(o, t));
            case 3:
                return void this.PK0(o, t);
            case 4:
                this.AK0(o, t)
        }
    }
    static RK0(e, r) {
        r || UiManager_1.UiManager.OpenView("LordGymChallengeFailView", e)
    }
    static LK0() {}
    static wK0(e, r) {
        r || UiManager_1.UiManager.OpenView("LordGymChallengeFailView", e)
    }
    static bK0(e, r) {
        r || UiManager_1.UiManager.OpenView("LordGymChallengeFailView", e)
    }
    static PK0(e, r) {
        this.UK0(e, r)
    }
    static AK0(e, r) {
        this.UK0(e, r)
    }
    static UK0(e, r) {
        var t = () => {
            this.VDg = void 0, UiManager_1.UiManager.OpenView("LordGymChallengeFailView", e)
        };
        r ? this.VDg = TimerSystem_1.FlowTimeTimerSystem.Delay(t, TIME_TO_REVIVE) : t()
    }
    static DK0(e, r, t) {
        var i = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(r);
        const o = ModelManager_1.ModelManager.LordGymModel.GetNextGymId(r);
        var r = this.xK0(i.Version, t, o),
            n = [];
        for (const d of e.zxs) {
            var a = new RewardItemData_1.RewardItemData(d.L8n, d.m9n, 0 !== d.Xxs ? d.Xxs : void 0);
            n.push(a)
        }
        i = {
            TitleTextId: "LordGym_TimeTitle",
            Record: TimeUtil_1.TimeUtil.GetTimeString(e.Qxs),
            IsNewRecord: e.Yxs
        };
        const l = o && !ModelManager_1.ModelManager.LordGymModel.GetLordGymHasRead(o) && ModelManager_1
            .ModelManager.LordGymModel.GetLordGymIsUnLock(o);
        ItemRewardController_1.ItemRewardController.OpenExploreRewardViewNew({
            ConfigId: ItemRewardDefine_1.LORD_GYM_RESULT,
            IsSuccess: !0,
            RewardItemDataList: n,
            ExploreRecordInfo: i,
            ButtonInfoList: r,
            OnCloseCallback: () => {
                l && UiManager_1.UiManager.OpenView("LordGymUnlockTipView", o)
            },
            IsBagFull: e.vlc
        })
    }
    static xK0(e, r, t) {
        switch (e) {
            case 1:
                return r ? this.BK0(t) : this.kK0();
            case 2:
                return r ? this.GK0(t) : this.qK0(t);
            case 3:
                return this.OK0(t);
            case 4:
                return this.FK0(t);
            default:
                return this.kK0()
        }
    }
    static BK0(e) {
        return LordGymController.IK0(e, LordGymDefine_1.FIRST_ENTRANCE_ID)
    }
    static kK0() {
        return [{
            ButtonTextId: "ConfirmBox_45_ButtonText_1",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0
        }]
    }
    static GK0(e) {
        return LordGymController.IK0(e, LordGymDefine_1.SECOND_ENTRANCE_ID)
    }
    static qK0(e) {
        var r = {
            ButtonTextId: "Text_GymReturnToWorld_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0
        };
        return e && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(e) ? [r, {
            ButtonTextId: "Text_GymContinueChallenge_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () => {
                LordGymController.LordGymBeginRequest(e)
            }
        }] : [r, {
            ButtonTextId: "Text_GymReturnToLordGym_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () => {
                var e = ModelManager_1.ModelManager.LordGymModel.EntranceSetId;
                0 < e && (e = {
                    EntranceSetId: e,
                    IsPlaySpecialSequence: !1
                }, UiManager_1.UiManager.OpenView("LordGymLordEntranceSelectView", e))
            }
        }]
    }
    static OK0(e) {
        return LordGymController.NK0(e, LordGymDefine_1.THIRD_ENTRANCE_ID)
    }
    static FK0(e) {
        return LordGymController.NK0(e, LordGymDefine_1.THIRD5_ENTRANCE_ID)
    }
    static NK0(e, r) {
        var t = {
            ButtonTextId: "ChanllengeBackToCockpit",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(r)
            }
        };
        return e && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(e) ? [t, {
            ButtonTextId: "Text_GymContinueChallenge_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () => {
                ModelManager_1.ModelManager.LordGymModel.EntryChallengeId = e, ControllerHolder_1
                    .ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
            }
        }] : [t, {
            ButtonTextId: "Text_GymReturnToWorld_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                    .LeaveInstanceDungeon()
            }
        }]
    }
    static IsInEntranceEntity() {
        var e = ModelManager_1.ModelManager.LordGymModel.EntranceEntityId;
        return !e || !(e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e))
            ?.IsInit || (e.Entity?.GetComponent(133)
                ?.IsInInteractRange ?? !1)
    }
    static CreateLordModelByEntranceId() {
        var e = UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle();
        UiModelUtil_1.UiModelUtil.SetTransformByTag(e.Model, "MonsterCase")
    }
    static async LoadLordModelByEntranceId(a, l = !0, d = !1) {
        if (UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle()) {
            const s = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceConfig(a);
            var e = s.MeshId;
            const _ = UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle()
                .Model;
            var r = _.CheckGetComponent(0)
                .ModelConfigId;
            if (r !== e) {
                const c = _.CheckGetComponent(10),
                    u = _.CheckGetComponent(2),
                    m = _.CheckGetComponent(1),
                    C = s.StandAnim;
                var r = s.LordChangeMaterialController,
                    t = s.LordIdleMaterialController,
                    i = s.LordStartMaterialController,
                    o = [C];
                StringUtils_1.StringUtils.IsBlank(r) || o.push(r), StringUtils_1.StringUtils.IsBlank(t) || o
                    .push(t), StringUtils_1.StringUtils.IsBlank(i) || o.push(i);
                const M = new CustomPromise_1.CustomPromise;
                u?.LoadModelByModelId(e, !0, () => {
                    M.SetResult();
                    var e = ModelManager_1.ModelManager.LordGymModel;
                    let r = e.CacheLocation,
                        t = e.CacheRotator,
                        i = e.CacheScale,
                        o = e.CacheTransform;
                    var n = s.Location,
                        n = (r ? r.Set(n[0], n[1], n[2]) : (r = new UE.Vector(n[0], n[1], n[2]), e
                            .CacheLocation = r), s.Rotator),
                        n = (t ? (t.Pitch = n[0], t.Yaw = n[1], t.Roll = n[2]) : (t = new UE.Rotator(n[
                            0], n[1], n[2]), e.CacheRotator = t), s.Zoom),
                        n = (i ? i.Set(n[0], n[1], n[2]) : (i = new UE.Vector(n[0], n[1], n[2]), e
                                .CacheScale = i), o ? (o.SetLocation(r), o.SetRotation(t.Quaternion()),
                                o.SetScale3D(i)) : (o = new UE.Transform(t, r, i), e.CacheTransform =
                            o), m.SetAllMeshComponentRelativeTransform(o, !1, void 0, !1), u
                            ?.GetLoadedResource(C));
                    n || Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 43,
                            "[LordGym] 道馆界面待机动画预加载失败"), c.PlayAnimation(n, !0), l && this
                        .PlayLordModelMaterialAnimationByEntranceId(a, _, u, d)
                }, o), await M.Promise
            }
        }
    }
    static PlayLordModelMaterialAnimationByEntranceId(e, r, t, i = !0, o = !1) {
        var n, a;
        UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle() && (i && AudioSystem_1.AudioSystem.PostEvent(
                LordGymDefine_1.LORD_GYM_THIRD_AUDIO_BOSS), e = (i = ConfigManager_1.ConfigManager
                .LordGymConfig.GetLordGymEntranceConfig(e))
            .LordStartMaterialController, a = i.LordChangeMaterialController, n = i
            .LordIdleMaterialController, o = o && !StringUtils_1.StringUtils.IsBlank(e) ? e : a, e =
            UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle(), a = r ?? e.Model, r = t ?? a
            .CheckGetComponent(2), e = a.CheckGetComponent(5), StringUtils_1.StringUtils.IsBlank(o) || (t =
                r.GetLoadedResource(o)) && (i.IsGroup ? e?.AddRenderingMaterialGroup(t) : e
                ?.AddRenderingMaterialByData(t)), StringUtils_1.StringUtils.IsBlank(n) || (a = r
                .GetLoadedResource(n)) && (i.IsGroup ? e?.AddRenderingMaterialGroup(a) : e
                ?.AddRenderingMaterialByData(a)))
    }
    static IsInLordGymDungeon() {
        var e = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon;
        return !!e && 48 === e.InstSubType
    }
    static IsInLordGymThird5Dungeon() {
        const r = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon;
        return 48 === r?.InstSubType && (LordGymEntranceSetAll_1.configLordGymEntranceSetAll.GetConfigList()
                ?.find(e => e.DungeonId === r.Id))
            ?.Id === LordGymDefine_1.THIRD5_VIES_PARAM
    }
    static ClearChallengeFailViewDelay() {
        void 0 !== this.VDg && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.VDg), this.VDg = void 0)
    }
}
exports.LordGymController = LordGymController, (_a = LordGymController)
    .VDg = void 0, LordGymController.$5e = () => {
        ModelManager_1.ModelManager.LordGymModel?.InitNewLordGymEntranceIdRecord(), _a.LordGymInfoRequest()
    }, LordGymController.FWe = () => {
        _a.IsInLordGymDungeon() && _a.EnterLordGymDungeon()
    }, LordGymController.PSi = e => {
        ModelManager_1.ModelManager.LordGymModel.FirstUnLockLordGym = e.jxs
    }, LordGymController.EK0 = e => {
        ModelManager_1.ModelManager.LordGymModel.UpdateLordGymGroupInfos(e.D60)
    }, LordGymController.xSi = e => {
        var r = ModelManager_1.ModelManager.LordGymModel,
            t = r.IsDeadInChallenge,
            i = (r.IsDeadInChallenge = !1, e.Jxs.y7n),
            o = (r.LordGymRecord.set(i, e.Jxs), r.IsCurrentChallengeFromGuide);
        r.IsCurrentChallengeFromGuide = !1, e.Mws ? _a.DK0(e, i, o) : _a.TK0(e, o, t)
    };
//# sourceMappingURL=LordGymController.js.map
