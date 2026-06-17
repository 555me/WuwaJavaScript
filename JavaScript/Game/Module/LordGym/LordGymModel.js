"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LordGymModel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
LordGymEntranceSetById_1 = require("../../../Core/Define/ConfigQuery/LordGymEntranceSetById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
PayShopDefine_1 = require("../PayShop/PayShopDefine");
LoadAsyncPromise_1 = require("../UiComponent/LoadAsyncPromise");
LordGymDefine_1 = require("./LordGymDefine");
class LordGymModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.LordId2EntranceIdMap = void 0;
        this.UnLockLordGym = [];
        this.ReadLoadGymIds = [];
        this.FirstUnLockLordGym = [];
        this.EntranceEntityId = 0;
        this.EntranceSetId = 0;
        this.EntryChallengeId = 0;
        this.SkipBossSelectInFlow = !1;
        this.LastChallengeLordEntranceId = 0;
        this.CurrentChallengeLordGymId = 0;
        this.IsDeadInChallenge = !1;
        this.LastChallengeLordId = 0;
        this.LordGymRecord = new Map;
        this.LordGymEntranceInfo = [];
        this.LordGymEntrancesWithNewTag = [];
        this.NewLordGymEntranceIdRecord = void 0;
        this.CacheTransform = void 0;
        this.CacheLocation = void 0;
        this.CacheRotator = void 0;
        this.CacheScale = void 0;
        this.ftg = void 0
    }
    OnInit()
    {

        this.LordId2EntranceIdMap = new Map;
        for (const e of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceAllConfig())
            for (const r of e.LordGymList) this.LordId2EntranceIdMap.set(r, e.Id);
        return !0
    }
    GetLordGymIsUnLock(e)
    {

        return this.UnLockLordGym.includes(e)
    }
    GetLordGymHasRead(e)
    {

        return this.ReadLoadGymIds.includes(e)
    }
    ReadLordGym(e)
    {

        this.ReadLoadGymIds.push(e)
    }
    GetLordGymEntranceList(e)
    {

        return ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceLordList(e)
    }
    GetLastGymFinish(e)
    {

        var r = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(e);
        if (r.Difficulty <= 1) return !0;
        for (const t of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfigByDifficulty(r.Difficulty - 1))
            if (t.PlayId === r.PlayId) return this.LordGymRecord.has(t.Id);
        return !1
    }
    GetNextGymId(e)
    {

        const r = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(e);
        return ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfigByDifficulty(r.Difficulty + 1)?.find(e => e.PlayId === r.PlayId)?.Id
    }
    GetLordGymIsFinish(e)
    {

        return this.LordGymRecord.has(e)
    }
    GetMarkIdByLordGymId(e)
    {

        e = this.LordId2EntranceIdMap.get(e);
        return (ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e))?.MarkId
    }
    GetLordGymEntranceFinish(e)
    {

        var r = this.GetGymCanFightMaxLevelWithoutLockCondition(e);
        return this.GetHasFinishLord(e) + "/" + r
    }
    GetHasFinishLord(e)
    {

        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (!e) return 0;
        let r = 0;
        for (const t of e.LordGymList) this.GetLordGymIsFinish(t) && r++;
        return r
    }
    GetMaxDifficultyLordGymEntrance(r)
    {

        r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(r);
        if (r)
        {

            let e = 0;
            for (const i of r.LordGymList)
            {

                var t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                this.GetLordGymIsUnLock(i) && t.Difficulty > e && (e = t.Difficulty)
            }
            return e
        }
    }
    GetMaxDifficultyLordGymEntranceCanFight(r)
    {

        r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(r);
        if (r)
        {

            let e = 1;
            for (const i of r.LordGymList)
            {

                var t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < t.Difficulty && this.GetLordGymIsUnLock(i) && this.GetLordGymIsFinish(i - 1) && t.Difficulty > e && (e = t.Difficulty)
            }
            return e
        }
    }
    GetCanFightLordGym(e = 0)
    {

        for (const o of this.UnLockLordGym)
        {

            var r = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(o);
            t = this.GetLordGymIsUnLock(o);
            r = 1 === r.Difficulty || this.GetLordGymIsFinish(o - 1);
            i = this.GetLordGymIsFinish(o);
            if (t && r && !i) return o
        }
        return 0
    }
    GetGymEntranceAllFinish(e)
    {

        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (!e) return !1;
        for (const r of e.LordGymList)
            if (!this.GetLordGymIsFinish(r)) return !1;
        return !0
    }
    GetGymCanFightMaxLevelWithoutLockCondition(r)
    {

        r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(r);
        if (r)
        {

            let e = 1;
            for (const i of r.LordGymList)
            {

                var t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < t.Difficulty && this.GetLordGymIsUnLock(i) && t.Difficulty > e && (e = t.Difficulty)
            }
            return e
        }
    }
    GetGymCanFightMaxLevel(r)
    {

        r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(r);
        if (r)
        {

            let e = 1;
            for (const i of r.LordGymList)
            {

                var t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < t.Difficulty && t.Difficulty > e && (e = t.Difficulty)
            }
            return e
        }
    }
    GetLordGymCurrencyRewardAndTotalCount(e)
    {

        e = LordGymEntranceSetById_1.configLordGymEntranceSetById.GetConfig(e).LordEntranceList;
        let r = 0;
        t = 0;
        var i = ConfigManager_1.ConfigManager.LordGymConfig;
        o = ConfigManager_1.ConfigManager.ExchangeRewardConfig;
        for (const s of e)
            for (const h of i.GetLordGymEntranceConfig(s).LordGymList)
            {

                var n = i.GetLordGymConfig(h).RewardId;
                n = o.GetExchangeRewardPreviewRewardList(n);
                a = this.GetLordGymIsFinish(h);
                for (const f of n) f[0].ItemId !== PayShopDefine_1.LORD_GYM_CURRENCY_ID && f[0].ItemId !== PayShopDefine_1.LORD_GYM_THIRD_CURRENCY_ID || (a && (r += f[1]), t += f[1])
            }
        return [r, t]
    }
    IsChallenging()
    {

        return 0 < this.CurrentChallengeLordGymId
    }
    InitNewLordGymEntranceIdRecord()
    {

        this.NewLordGymEntranceIdRecord = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.NewLordGymEntranceIdRecord) ?? new Array
    }
    RecordNewLordGymEntrance(e)
    {

        this.NewLordGymEntranceIdRecord && !this.IsNewLordGymEntranceRecord(e) && (this.NewLordGymEntranceIdRecord.push(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.NewLordGymEntranceIdRecord; this.NewLordGymEntranceIdRecord))
    }
    IsNewLordGymEntranceRecord(e)
    {

        return this.NewLordGymEntranceIdRecord?.includes(e) ?? !1
    }
    PhraseEntranceInfo(e)
    {

        if (e)
        {

            this.LordGymEntranceInfo.length = 0;
            for (const t of e)
            {

                var r = new LordGymEntranceInfo;
                r.Phrase(t);
                this.LordGymEntranceInfo.push(r)
            }
        }
    }
    GetLordGymEntranceWithNewTag()
    {

        this.LordGymEntrancesWithNewTag.length = 0;
        for (const r of this.LordGymEntranceInfo)
        {

            var e = TimeUtil_1.TimeUtil.GetServerTime();
            e >= r.EffectBeginTime && e <= r.EffectEndTime && this.LordGymEntrancesWithNewTag.push(r.Id)
        }
        return this.LordGymEntrancesWithNewTag
    }
    GetLordGymThirdBossSequenceActor()
    {

        return this.ftg
    }
    DestroyLordGymThirdBossSequenceActor()
    {

        this.ftg?.IsValid() && (this.ftg.SequencePlayer?.Stop(); this.ftg.K2_DestroyActor(); this.ftg = void 0)
    }
    PlaybackPosition(e)
    {

        var r, t;
        this.ftg?.IsValid() && (r = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroSceneInteractionActorSystem.StaticClass()), (t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("MonsterCase"), 1))?.IsValid() && r.SetSequenceWithTargetLevelActor(this.ftg; this.ftg.GetSequence(), t), UE.KuroSequenceRuntimeFunctionLibrary.SetSequenceInUiScene(this.ftg.GetSequence(), !0); this.ftg.bOverrideInstanceData = !0; r = this.ftg.DefaultInstanceData; t = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(ControllerHolder_1.ControllerHolder.RenderModuleController.GetKuroCurrentUiSceneTransform()); r.TransformOrigin = t; r = (e ? this.ftg?.SequencePlayer?.GetStartTime() : this.ftg?.SequencePlayer?.GetEndTime()).Time) && (t = new UE.MovieSceneSequencePlaybackParams(r, 0, "", 0, 0); this.ftg?.SequencePlayer?.SetPlaybackPosition(t))
    }
    async $wg(e)
    {

        this.DestroyLordGymThirdBossSequenceActor();
        var r;
        t = await new LoadAsyncPromise_1.LoadAsyncPromise(LordGymDefine_1.LORD_GYM_THIRD_SEQUENCE_PATH, UE.LevelSequence).Promise;
        t && !this.ftg?.IsValid() && (r = (0, puerts_1.$ref)(void 0), UE.LevelSequencePlayer.CreateLevelSequencePlayer(GlobalData_1.GlobalData.World, t, new UE.MovieSceneSequencePlaybackSettings, r); this.ftg = (0, puerts_1.$unref)(r), (r = new UE.MovieSceneSequencePlaybackSettings).bRestoreState = !1; r.bPauseAtEnd = !0; this.ftg.PlaybackSettings = r; this.ftg.SetTickableWhenPaused(!0); this.ftg.SetSequence(t); this.PlaybackPosition(e))
    }
    async EnterLordGymThirdBossScene(e)
    {

        await this.$wg(e);
        var e = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        e && ((e = e.GetKuroGlobalGIActor()).UINeedLerpData = !0, e.GlobalUiScenePostProcess && (e.GlobalUiScenePostProcess.bEnabled = !1), e.GlobalPostProcessVolume) && (e.GlobalPostProcessVolume.bIsUISceneRendering = !0)
    }
    ExitLordGymThirdBossScene()
    {

        var e = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        e && ((e = e.GetKuroGlobalGIActor()).UINeedLerpData = !1, e.GlobalUiScenePostProcess && (e.GlobalUiScenePostProcess.bEnabled = !0), e.GlobalPostProcessVolume) && (e.GlobalPostProcessVolume.bIsUISceneRendering = !1)
    }
}
exports.LordGymModel = LordGymModel;
class LordGymEntranceInfo
{

    constructor()
    {

        this.Id = 0;
        this.EffectBeginTime = 0;
        this.EffectEndTime = 0
    }
    Phrase(e)
    {

        this.Id = e.s5n;
        this.EffectBeginTime = Number(MathUtils_1.MathUtils.LongToBigInt(e.xE_)) / 1e3;
        this.EffectEndTime = Number(MathUtils_1.MathUtils.LongToBigInt(e.UE_)) / 1e3
    }
}
//# sourceMappingURL=LordGymModel.js.map
