"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LordGymModel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
LordGymEntranceById_1 = require("../../../Core/Define/ConfigQuery/LordGymEntranceById");
LordGymEntranceSetById_1 = require("../../../Core/Define/ConfigQuery/LordGymEntranceSetById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
EffectSystem_1 = require("../../Effect/EffectSystem");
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
        this.LastChallengeLordEntranceId = 0;
        this.CurrentChallengeLordGymId = 0;
        this.IsDeadInChallenge = !1;
        this.LastChallengeLordId = 0;
        this.SkipBossSelectInFlow = !1;
        this.LastChallengeEntryFromGuide = !1;
        this.IsCurrentChallengeFromGuide = !1;
        this.LordGymRecord = new Map;
        this.LordGymGroupPassDiff = new Map;
        this.LordGymEntranceInfo = [];
        this.LordGymEntrancesWithNewTag = [];
        this.NewLordGymEntranceIdRecord = void 0;
        this.CacheTransform = void 0;
        this.CacheLocation = void 0;
        this.CacheRotator = void 0;
        this.CacheScale = void 0;
        this.ftg = void 0;
        this.yFv = 0;
        this.SFv = new UE.TransformDouble(new UE.Rotator(0, 0, 0), new UE.VectorDouble(0, 0, 0), new UE.VectorDouble(1, 1, 1))
    }
    OnInit()
    {
        this.LordId2EntranceIdMap = new Map;
        for (const e of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceAllConfig())
            for (const t of e.LordGymList) this.LordId2EntranceIdMap.set(t, e.Id);
        return !0
    }
    GetLordGymIsUnLock(e)
    {
        return this.UnLockLordGym.includes(e)
    }
    IsLordGymUnlockedByGroup(e)
    {
        var t;
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(e);
        return !!e && void 0 !== (t = this.LordGymGroupPassDiff.get(e.FilterType)) && e.Difficulty <= t + 1
    }
    UpdateLordGymGroupInfos(e)
    {
        if (this.LordGymGroupPassDiff.clear(), e)
            for (const t of e) this.LordGymGroupPassDiff.set(t.S9n, t.x80)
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
        var t = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(e);
        if (t.Difficulty <= 1) return !0;
        if (this.IsLordGymUnlockedByGroup(e)) return !0;
        for (const r of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfigByDifficulty(t.Difficulty - 1))
            if (r.PlayId === t.PlayId) return this.LordGymRecord.has(r.Id);
        return !1
    }
    GetNextGymId(e)
    {
        const t = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(e);
        return ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfigByDifficulty(t.Difficulty + 1)?.find(e => e.PlayId === t.PlayId)?.Id
    }
    GetLordGymIsFinish(e)
    {
        if (e)
        {
            if (this.LordGymRecord.has(e)) return !0;
            var t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(e);
            if (t)
                for (const i of this.LordGymRecord.keys())
                {
                    var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                    if (r && (r.PlayId === t.PlayId && r.Difficulty >= t.Difficulty)) return !0
                }
        }
        return !1
    }
    GetMarkIdByLordGymId(e)
    {
        e = this.LordId2EntranceIdMap.get(e);
        return (ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e))?.MarkId
    }
    GetEntranceIdByLordId(e)
    {
        return this.LordId2EntranceIdMap?.get(e) ?? 0
    }
    GetLordGymEntranceFinish(e)
    {
        var t = this.GetGymCanFightMaxLevelWithoutLockCondition(e);
        return this.GetHasFinishLord(e) + "/" + t
    }
    GetHasFinishLord(e)
    {
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (!e) return 0;
        let t = 0;
        for (const r of e.LordGymList) this.GetLordGymIsFinish(r) && t++;
        return t
    }
    GetMaxDifficultyLordGymEntrance(t)
    {
        t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(t);
        if (t)
        {
            let e = 0;
            for (const i of t.LordGymList)
            {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                this.GetLordGymIsUnLock(i) && r.Difficulty > e && (e = r.Difficulty)
            }
            return e
        }
    }
    GetMaxDifficultyLordGymEntranceCanFight(t)
    {
        t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(t);
        if (t)
        {
            let e = 1;
            for (const i of t.LordGymList)
            {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < r.Difficulty && this.GetLordGymIsUnLock(i) && this.GetLordGymIsFinish(i - 1) && r.Difficulty > e && (e = r.Difficulty)
            }
            return e
        }
    }
    GetCanFightLordGym(e = 0)
    {
        for (const o of this.UnLockLordGym)
        {
            var t = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(o);
            r = this.GetLordGymIsUnLock(o);
            t = 1 === t.Difficulty || this.GetLordGymIsFinish(o - 1);
            i = this.GetLordGymIsFinish(o);
            if (r && t && !i) return o
        }
        return 0
    }
    GetGymEntranceAllFinish(e)
    {
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (!e) return !1;
        for (const t of e.LordGymList)
            if (!this.GetLordGymIsFinish(t)) return !1;
        return !0
    }
    GetGymCanFightMaxLevelWithoutLockCondition(t)
    {
        t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(t);
        if (t)
        {
            let e = 1;
            for (const i of t.LordGymList)
            {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < r.Difficulty && this.GetLordGymIsUnLock(i) && r.Difficulty > e && (e = r.Difficulty)
            }
            return e
        }
    }
    GetGymCanFightMaxLevel(t)
    {
        t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(t);
        if (t)
        {
            let e = 1;
            for (const i of t.LordGymList)
            {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < r.Difficulty && r.Difficulty > e && (e = r.Difficulty)
            }
            return e
        }
    }
    GetLordGymCurrencyRewardAndTotalCount(e)
    {
        e = LordGymEntranceSetById_1.configLordGymEntranceSetById.GetConfig(e).LordEntranceList;
        let t = 0;
        r = 0;
        var i = ConfigManager_1.ConfigManager.LordGymConfig;
        o = ConfigManager_1.ConfigManager.ExchangeRewardConfig;
        for (const s of e)
            for (const h of i.GetLordGymEntranceConfig(s).LordGymList)
            {
                var n = i.GetLordGymConfig(h).RewardId;
                n = o.GetExchangeRewardPreviewRewardList(n);
                a = this.GetLordGymIsFinish(h);
                for (const f of n) f[0].ItemId !== PayShopDefine_1.LORD_GYM_CURRENCY_ID && f[0].ItemId !== PayShopDefine_1.LORD_GYM_THIRD_CURRENCY_ID && f[0].ItemId !== PayShopDefine_1.LORD_GYM_FIRST_CURRENCY_ID && f[0].ItemId !== PayShopDefine_1.LORD_GYM_THIRD5_CURRENCY_ID || (a && (t += f[1]), r += f[1])
            }
        return [t, r]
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
            for (const r of e)
            {
                var t = new LordGymEntranceInfo;
                t.Phrase(r);
                this.LordGymEntranceInfo.push(t)
            }
        }
    }
    GetLordGymEntranceWithNewTag()
    {
        this.LordGymEntrancesWithNewTag.length = 0;
        for (const t of this.LordGymEntranceInfo)
        {
            var e = TimeUtil_1.TimeUtil.GetServerTime();
            e >= t.EffectBeginTime && e <= t.EffectEndTime && this.LordGymEntrancesWithNewTag.push(t.Id)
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
        var t, r;
        this.ftg?.IsValid() && (t = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroSceneInteractionActorSystem.StaticClass()), (r = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("MonsterCase"), 1))?.IsValid() && t.SetSequenceWithTargetLevelActor(this.ftg; this.ftg.GetSequence(), r), UE.KuroSequenceRuntimeFunctionLibrary.SetSequenceInUiScene(this.ftg.GetSequence(), !0); this.ftg.bOverrideInstanceData = !0; t = this.ftg.DefaultInstanceData; r = UE.KismetMathLibrary.Conv_TransformDoubleToTransform(ControllerHolder_1.ControllerHolder.RenderModuleController.GetKuroCurrentUiSceneTransform()); t.TransformOrigin = r; t = (e ? this.ftg?.SequencePlayer?.GetStartTime() : this.ftg?.SequencePlayer?.GetEndTime()).Time) && (r = new UE.MovieSceneSequencePlaybackParams(t, 0, "", 0, 0); this.ftg?.SequencePlayer?.SetPlaybackPosition(r))
    }
    async $wg(e)
    {
        this.DestroyLordGymThirdBossSequenceActor();
        var t;
        r = await new LoadAsyncPromise_1.LoadAsyncPromise(LordGymDefine_1.LORD_GYM_THIRD_SEQUENCE_PATH, UE.LevelSequence).Promise;
        r && !this.ftg?.IsValid() && (t = (0, puerts_1.$ref)(void 0), UE.LevelSequencePlayer.CreateLevelSequencePlayer(GlobalData_1.GlobalData.World, r, new UE.MovieSceneSequencePlaybackSettings, t); this.ftg = (0, puerts_1.$unref)(t), (t = new UE.MovieSceneSequencePlaybackSettings).bRestoreState = !1; t.bPauseAtEnd = !0; this.ftg.PlaybackSettings = t; this.ftg.SetTickableWhenPaused(!0); this.ftg.SetSequence(r); this.PlaybackPosition(e))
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
    PreloadThird5SceneEffect(e)
    {
        e = LordGymEntranceById_1.configLordGymEntranceById.GetConfig(e);
        e?.LordUISceneEffect && EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.SFv, e.LordUISceneEffect, "LordGymSceneEffect", void 0, 1, void 0, void 0, void 0, !0, !1)
    }
    PlayThird5SceneEffect(e)
    {
        EffectSystem_1.EffectSystem.IsValid(this.yFv) && (EffectSystem_1.EffectSystem.StopEffectById(this.yFv, "[LordGymModel.PlayThird5SceneEffect]", !0); this.yFv = 0);
        e = LordGymEntranceById_1.configLordGymEntranceById.GetConfig(e);
        e?.LordUISceneEffect && (this.yFv = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.SFv, e.LordUISceneEffect, "LordGymSceneEffect", void 0, 1), AudioSystem_1.AudioSystem.PostEvent(LordGymDefine_1.LORD_GYM_THIRD5_AUDIO_SCENE))
    }
    EnterLordGymThird5BossScene()
    {
        var e = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        e && ((e = e.GetKuroGlobalGIActor()).UINeedLerpData = !0, e.GlobalUiScenePostProcess && (e.GlobalUiScenePostProcess.bEnabled = !1), e.GlobalPostProcessVolume) && (e.GlobalPostProcessVolume.bIsUISceneRendering = !0)
    }
    ExitLordGymThird5BossScene()
    {
        var e = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        e && ((e = e.GetKuroGlobalGIActor()).UINeedLerpData = !1, e.GlobalUiScenePostProcess && (e.GlobalUiScenePostProcess.bEnabled = !0), e.GlobalPostProcessVolume && (e.GlobalPostProcessVolume.bIsUISceneRendering = !1), EffectSystem_1.EffectSystem.IsValid(this.yFv)) && (EffectSystem_1.EffectSystem.StopEffectById(this.yFv, "[LordGymModel.ExitLordGymThird5BossScene]", !0); this.yFv = 0)
    }
    EnterLordGymFirstBossScene()
    {
        var e = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        e && ((e = e.GetKuroGlobalGIActor()).UINeedLerpData = !0, e.GlobalUiScenePostProcess && (e.GlobalUiScenePostProcess.bEnabled = !1), e.GlobalPostProcessVolume) && (e.GlobalPostProcessVolume.bIsUISceneRendering = !0)
    }
    ExitLordGymFirstBossScene()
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
