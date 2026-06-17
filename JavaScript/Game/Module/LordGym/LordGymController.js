"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LordGymController = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ErrorCodeController_1 = require("../ErrorCode/ErrorCodeController");
ItemRewardController_1 = require("../ItemReward/ItemRewardController");
ItemRewardDefine_1 = require("../ItemReward/ItemRewardDefine");
RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData");
UiSceneManager_1 = require("../UiComponent/UiSceneManager");
UiModelUtil_1 = require("../UiModel/UiModelUtil");
LordGymDefine_1 = require("./LordGymDefine");
TIME_TO_REVIVE = 3e3;
class LordGymController extends ControllerBase_1.ControllerBase
{

    static OnInit()
    {

        return this.OnRegisterNetEvent();
        this.OnAddEvents(), !0
    }
    static OnClear()
    {

        return this.OnUnRegisterNetEvent();
        this.OnRemoveEvents(), !0
    }
    static OnRegisterNetEvent()
    {

        Net_1.Net.Register(25080; this.PSi), Net_1.Net.Register(16399; this.xSi)
    }
    static OnUnRegisterNetEvent()
    {

        Net_1.Net.UnRegister(25080), Net_1.Net.UnRegister(16399)
    }
    static OnAddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.$5e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.FWe)
    }
    static OnRemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.$5e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading; this.FWe)
    }
    static async LordGymInfoRequest(e = 0)
    {

        var r = Protocol_1.Aki.Protocol.Ass.create(
        {});
        r = await Net_1.Net.CallAsync(22969, r, e);
        if (!r) return !1;
        if (0 < r.jxs?.length && (ModelManager_1.ModelManager.LordGymModel.UnLockLordGym = r.jxs, ModelManager_1.ModelManager.LordGymModel.UnLockLordGym.sort((e, r) => e - r)), r.Wxs?.length && (ModelManager_1.ModelManager.LordGymModel.ReadLoadGymIds = r.Wxs), 0 < r.Kxs?.length)
            for (const o of r.Kxs) ModelManager_1.ModelManager.LordGymModel.LordGymRecord.set(o.y7n, o);
        return ModelManager_1.ModelManager.LordGymModel.PhraseEntranceInfo(r.rsd), !0
    }
    static async LordGymBeginRequest(e)
    {

        var r = Protocol_1.Aki.Protocol.wss.create();
        r = (r.y7n = e, await Net_1.Net.CallAsync(20019, r));
        return !!r && (r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(r.Q4n, 20019), !1) : (ModelManager_1.ModelManager.LordGymModel.CurrentChallengeLordGymId = e, ModelManager_1.ModelManager.LordGymModel.GetLordGymHasRead(e) || LordGymController.ReadLordGym(e), !0))
    }
    static async OpenLordGymEntrance(e; r = 0)
    {

        return await this.LordGymInfoRequest();
        ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = r, void 0 !== await UiManager_1.UiManager.OpenViewAsync("LordGymEntranceView", e)
    }
    static async OpenLordGymLordEntranceSelectView(e; r = 0; o = !1)
    {

        ModelManager_1.ModelManager.LordGymModel.EntranceEntityId = r;
        r = {

            EntranceSetId: ModelManager_1.ModelManager.LordGymModel.EntranceSetId = e,
            IsPlaySpecialSequence: o
        };
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("LordGymLordEntranceSelectView", r)
    }
    static OpenGymUnlockTipView(e)
    {

        UiManager_1.UiManager.OpenView("LordGymUnlockTipView", e);
        ModelManager_1.ModelManager.LordGymModel.FirstUnLockLordGym = []
    }
    static async ReadLordGym(e)
    {

        ModelManager_1.ModelManager.LordGymModel.ReadLordGym(e);
        var r = Protocol_1.Aki.Protocol.bss.create();
        r.y7n = e, await Net_1.Net.CallAsync(18645, r)
    }
    static async EnterLordGymDungeon()
    {

        var e;
        r = ModelManager_1.ModelManager.LordGymModel.EntryChallengeId;
        return !!r && ((e = await LordGymController.LordGymBeginRequest(r)) && (ModelManager_1.ModelManager.LordGymModel.LastChallengeLordEntranceId = r), e)
    }
    static IsInEntranceEntity()
    {

        var e = ModelManager_1.ModelManager.LordGymModel.EntranceEntityId;
        return !e || !(e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e))?.IsInit || (e.Entity?.GetComponent(132)?.IsInInteractRange ?? !1)
    }
    static CreateLordModelByEntranceId()
    {

        var e = UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle();
        UiModelUtil_1.UiModelUtil.SetTransformByTag(e.Model, "MonsterCase")
    }
    static async LoadLordModelByEntranceId(i; l = !0; d = !1)
    {

        if (UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle())
        {

            const s = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceConfig(i);
            var e = s.MeshId;
            const _ = UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle().Model;
            var r = _.CheckGetComponent(0).ModelConfigId;
            if (r !== e)
            {

                const c = _.CheckGetComponent(10);
                m = _.CheckGetComponent(2);
                C = _.CheckGetComponent(1);
                M = s.StandAnim;
                var r = s.LordChangeMaterialController;
                o = s.LordIdleMaterialController;
                t = s.LordStartMaterialController;
                n = [M];
                StringUtils_1.StringUtils.IsBlank(r) || n.push(r), StringUtils_1.StringUtils.IsBlank(o) || n.push(o), StringUtils_1.StringUtils.IsBlank(t) || n.push(t);
                const g = new CustomPromise_1.CustomPromise;
                m?.LoadModelByModelId(e, !0, () =>
                {

                    g.SetResult();
                    var e = ModelManager_1.ModelManager.LordGymModel;
                    let r = e.CacheLocation;
                    o = e.CacheRotator;
                    t = e.CacheScale;
                    n = e.CacheTransform;
                    var a = s.Location;
                    a = (r ? r.Set(a[0], a[1], a[2]) : (r = new UE.Vector(a[0], a[1], a[2]); e.CacheLocation = r), s.Rotator);
                    a = (o ? (o.Pitch = a[0]; o.Yaw = a[1]; o.Roll = a[2]) : (o = new UE.Rotator(a[0], a[1], a[2]); e.CacheRotator = o), s.Zoom);
                    a = (t ? t.Set(a[0], a[1], a[2]) : (t = new UE.Vector(a[0], a[1], a[2]); e.CacheScale = t), n ? (n.SetLocation(r); n.SetRotation(o.Quaternion()); n.SetScale3D(t)) : (n = new UE.Transform(o, r, t); e.CacheTransform = n); C.SetAllMeshComponentRelativeTransform(n, !1, void 0, !1), m?.GetLoadedResource(M));
                    a || Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 43, "[LordGym] 道馆界面待机动画预加载失败"), c.PlayAnimation(a, !0), l && this.PlayLordModelMaterialAnimationByEntranceId(i, _, m, d)
                }, n), await g.Promise
            }
        }
    }
    static PlayLordModelMaterialAnimationByEntranceId(e, r, o; t = !0; n = !1)
    {

        var a, i;
        UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle() && (t && AudioSystem_1.AudioSystem.PostEvent(LordGymDefine_1.LORD_GYM_THIRD_AUDIO_BOSS); e = (t = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceConfig(e)).LordStartMaterialController; i = t.LordChangeMaterialController; a = t.LordIdleMaterialController; n = n && !StringUtils_1.StringUtils.IsBlank(e) ? e : i; e = UiSceneManager_1.UiSceneManager.GetLordSkeletalHandle(); i = r ?? e.Model; r = o ?? i.CheckGetComponent(2); e = i.CheckGetComponent(5), StringUtils_1.StringUtils.IsBlank(n) || (o = r.GetLoadedResource(n)) && (t.IsGroup ? e?.AddRenderingMaterialGroup(o) : e?.AddRenderingMaterialByData(o)), StringUtils_1.StringUtils.IsBlank(a) || (i = r.GetLoadedResource(a)) && (t.IsGroup ? e?.AddRenderingMaterialGroup(i) : e?.AddRenderingMaterialByData(i)))
    }
    static IsInLordGymDungeon()
    {

        var e = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon;
        return !!e && 48 === e.InstSubType
    }
    static ClearChallengeFailViewDelay()
    {

        void 0 !== this.VDg && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.VDg); this.VDg = void 0)
    }
}
exports.LordGymController = LordGymController, (_a = LordGymController).VDg = void 0, LordGymController.$5e = () =>
{

    ModelManager_1.ModelManager.LordGymModel?.InitNewLordGymEntranceIdRecord(), _a.LordGymInfoRequest()
};
LordGymController.FWe = () =>
{

    _a.IsInLordGymDungeon() && _a.EnterLordGymDungeon()
};
LordGymController.PSi = e =>
{

    ModelManager_1.ModelManager.LordGymModel.FirstUnLockLordGym = e.jxs
};
LordGymController.xSi = r =>
{

    var o = ModelManager_1.ModelManager.LordGymModel;
    e = o.IsDeadInChallenge;
    t = (o.IsDeadInChallenge = !1, r.Jxs.y7n);
    if (o.LordGymRecord.set(t, r.Jxs), r.Mws)
    {

        var n = [];
        for (const d of r.zxs)
        {

            var a = new RewardItemData_1.RewardItemData(d.L8n, d.m9n, 0 !== d.Xxs ? d.Xxs : void 0);
            n.push(a)
        }
        let e = void 0;
        o = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(t);
        const i = ModelManager_1.ModelManager.LordGymModel.GetNextGymId(t);
        e = 2 === o.Version ? (t = {

            ButtonTextId: "Text_GymReturnToWorld_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0
        }, i && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(i) ? [t,
        {

            ButtonTextId: "Text_GymContinueChallenge_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () =>
            {

                LordGymController.LordGymBeginRequest(i)
            }
}] : [t,
        {

            ButtonTextId: "Text_GymReturnToLordGym_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () =>
            {

                var e = ModelManager_1.ModelManager.LordGymModel.EntranceSetId;
                0 < e && (e = {

                    EntranceSetId: e,
                    IsPlaySpecialSequence: !1
                }, UiManager_1.UiManager.OpenView("LordGymLordEntranceSelectView", e))
            }
}]) : 3 === o.Version ? (t = {

            ButtonTextId: "ChanllengeBackToCockpit",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () =>
            {

                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(LordGymDefine_1.THRID_ENTRANCE_ID)
            }
        }, i && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(i) ? [t,
        {

            ButtonTextId: "Text_GymContinueChallenge_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () =>
            {

                ModelManager_1.ModelManager.LordGymModel.EntryChallengeId = i, ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
            }
}] : [t,
        {

            ButtonTextId: "Text_GymReturnToWorld_Text",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0,
            OnClickedCallback: () =>
            {

                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
            }
}]) : [
        {

            ButtonTextId: "ConfirmBox_45_ButtonText_1",
            DescriptionTextId: void 0,
            IsTimeDownCloseView: !1,
            IsClickedCloseView: !0
}];
        o = {

            TitleTextId: "LordGym_TimeTitle",
            Record: TimeUtil_1.TimeUtil.GetTimeString(r.Qxs),
            IsNewRecord: r.Yxs
        };
        const l = i && !ModelManager_1.ModelManager.LordGymModel.GetLordGymHasRead(i) && ModelManager_1.ModelManager.LordGymModel.GetLordGymIsUnLock(i);
        t = {

            ConfigId: ItemRewardDefine_1.LORD_GYM_RESULT,
            IsSuccess: !0,
            RewardItemDataList: n,
            ExploreRecordInfo: o,
            ButtonInfoList: e,
            OnCloseCallback: () =>
            {

                l && UiManager_1.UiManager.OpenView("LordGymUnlockTipView", i)
            },
            IsBagFull: r.vlc
        };
        ItemRewardController_1.ItemRewardController.OpenExploreRewardViewNew(t)
    }
    else
    {

        o = r.E7_;
        t = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(o);
        if (2 !== t.Version || e)
        {

            if (3 === t.Version)
            {

                const s = {

                    LordId: o,
                    Version: t.Version
                };
                r = () =>
                {

                    _a.VDg = void 0, UiManager_1.UiManager.OpenView("LordGymChallengeFailView", s)
                };
                e ? _a.VDg = TimerSystem_1.FlowTimeTimerSystem.Delay(r, TIME_TO_REVIVE) : r()
            }
        }
        else
        {

            e = {

                LordId: o,
                Version: t.Version
            };
            UiManager_1.UiManager.OpenView("LordGymChallengeFailView", e)
        }
    }
};
//# sourceMappingURL=LordGymController.js.map
