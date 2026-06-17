"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymModel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    LordGymEntranceSetById_1 = require("../../../Core/Define/ConfigQuery/LordGymEntranceSetById"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    PayShopDefine_1 = require("../PayShop/PayShopDefine"),
    LoadAsyncPromise_1 = require("../UiComponent/LoadAsyncPromise"),
    LordGymDefine_1 = require("./LordGymDefine");
class LordGymModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.LordId2EntranceIdMap = void 0, this.UnLockLordGym = [], this
            .ReadLoadGymIds = [], this.FirstUnLockLordGym = [], this.EntranceEntityId = 0, this.EntranceSetId =
            0, this.EntryChallengeId = 0, this.LastChallengeLordEntranceId = 0, this.CurrentChallengeLordGymId =
            0, this.IsDeadInChallenge = !1, this.LastChallengeLordId = 0, this.SkipBossSelectInFlow = !1, this
            .LastChallengeEntryFromGuide = !1, this.IsCurrentChallengeFromGuide = !1, this.LordGymRecord =
            new Map, this.LordGymGroupPassDiff = new Map, this.LordGymEntranceInfo = [], this
            .LordGymEntrancesWithNewTag = [], this.NewLordGymEntranceIdRecord = void 0, this.CacheTransform =
            void 0, this.CacheLocation = void 0, this.CacheRotator = void 0, this.CacheScale = void 0, this
            .ftg = void 0, this.YR0 = void 0
    }
    OnInit() {
        this.LordId2EntranceIdMap = new Map;
        for (const t of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceAllConfig())
            for (const e of t.LordGymList) this.LordId2EntranceIdMap.set(e, t.Id);
        return !0
    }
    GetLordGymIsUnLock(t) {
        return this.UnLockLordGym.includes(t) || this.IsLordGymUnlockedByGroup(t)
    }
    IsLordGymUnlockedByGroup(t) {
        var e, t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(t);
        return !!t && void 0 !== (e = this.LordGymGroupPassDiff.get(t.FilterType)) && t.Difficulty <= e + 1
    }
    UpdateLordGymGroupInfos(t) {
        if (this.LordGymGroupPassDiff.clear(), t)
            for (const e of t) this.LordGymGroupPassDiff.set(e.S9n, e.x60)
    }
    GetLordGymHasRead(t) {
        return this.ReadLoadGymIds.includes(t)
    }
    ReadLordGym(t) {
        this.ReadLoadGymIds.push(t)
    }
    GetLordGymEntranceList(t) {
        return ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymEntranceLordList(t)
    }
    GetLastGymFinish(t) {
        var e = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(t);
        if (e.Difficulty <= 1) return !0;
        if (this.IsLordGymUnlockedByGroup(t)) return !0;
        for (const r of ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfigByDifficulty(e
                .Difficulty - 1))
            if (r.PlayId === e.PlayId) return this.LordGymRecord.has(r.Id);
        return !1
    }
    GetNextGymId(t) {
        const e = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(t);
        return ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymAllConfigByDifficulty(e.Difficulty + 1)
            ?.find(t => t.PlayId === e.PlayId)
            ?.Id
    }
    GetLordGymIsFinish(t) {
        if (this.LordGymRecord.has(t)) return !0;
        var e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(t);
        if (e)
            for (const i of this.LordGymRecord.keys()) {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                if (r && (r.PlayId === e.PlayId && r.Difficulty >= e.Difficulty)) return !0
            }
        return !1
    }
    GetMarkIdByLordGymId(t) {
        t = this.LordId2EntranceIdMap.get(t);
        return (ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(t))
            ?.MarkId
    }
    GetLordGymEntranceFinish(t) {
        var e = this.GetGymCanFightMaxLevelWithoutLockCondition(t);
        return this.GetHasFinishLord(t) + "/" + e
    }
    GetHasFinishLord(t) {
        t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(t);
        if (!t) return 0;
        let e = 0;
        for (const r of t.LordGymList) this.GetLordGymIsFinish(r) && e++;
        return e
    }
    GetMaxDifficultyLordGymEntrance(e) {
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (e) {
            let t = 0;
            for (const i of e.LordGymList) {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                this.GetLordGymIsUnLock(i) && r.Difficulty > t && (t = r.Difficulty)
            }
            return t
        }
    }
    GetMaxDifficultyLordGymEntranceCanFight(e) {
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (e) {
            let t = 1;
            for (const i of e.LordGymList) {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < r.Difficulty && this.GetLordGymIsUnLock(i) && this.GetLordGymIsFinish(i - 1) && r
                    .Difficulty > t && (t = r.Difficulty)
            }
            return t
        }
    }
    GetCanFightLordGym(t = 0) {
        for (const o of this.UnLockLordGym) {
            var e = ConfigManager_1.ConfigManager.LordGymConfig.GetLordGymConfig(o),
                r = this.GetLordGymIsUnLock(o),
                e = 1 === e.Difficulty || this.GetLordGymIsFinish(o - 1),
                i = this.GetLordGymIsFinish(o);
            if (r && e && !i) return o
        }
        return 0
    }
    GetGymEntranceAllFinish(t) {
        t = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(t);
        if (!t) return !1;
        for (const e of t.LordGymList)
            if (!this.GetLordGymIsFinish(e)) return !1;
        return !0
    }
    GetGymCanFightMaxLevelWithoutLockCondition(e) {
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (e) {
            let t = 1;
            for (const i of e.LordGymList) {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < r.Difficulty && this.GetLordGymIsUnLock(i) && r.Difficulty > t && (t = r.Difficulty)
            }
            return t
        }
    }
    GetGymCanFightMaxLevel(e) {
        e = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymEntranceConfig(e);
        if (e) {
            let t = 1;
            for (const i of e.LordGymList) {
                var r = ConfigManager_1.ConfigManager.LordGymConfig?.GetLordGymConfig(i);
                1 < r.Difficulty && r.Difficulty > t && (t = r.Difficulty)
            }
            return t
        }
    }
    GetLordGymCurrencyRewardAndTotalCount(t) {
        t = LordGymEntranceSetById_1.configLordGymEntranceSetById.GetConfig(t)
            .LordEntranceList;
        let e = 0,
            r = 0;
        var i = ConfigManager_1.ConfigManager.LordGymConfig,
            o = ConfigManager_1.ConfigManager.ExchangeRewardConfig;
        for (const a of t)
            for (const h of i.GetLordGymEntranceConfig(a)
                    .LordGymList) {
                var n = i.GetLordGymConfig(h)
                    .RewardId,
                    n = o.GetExchangeRewardPreviewRewardList(n),
                    s = this.GetLordGymIsFinish(h);
                for (const f of n) f[0].ItemId !== PayShopDefine_1.LORD_GYM_CURRENCY_ID && f[0].ItemId !==
                    PayShopDefine_1.LORD_GYM_THIRD_CURRENCY_ID && f[0].ItemId !== PayShopDefine_1
                    .LORD_GYM_FIRST_CURRENCY_ID && f[0].ItemId !== PayShopDefine_1
                    .LORD_GYM_THIRD5_CURRENCY_ID || (s && (e += f[1]), r += f[1])
            }
        return [e, r]
    }
    IsChallenging() {
        return 0 < this.CurrentChallengeLordGymId
    }
    InitNewLordGymEntranceIdRecord() {
        this.NewLordGymEntranceIdRecord = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.NewLordGymEntranceIdRecord) ?? new Array
    }
    RecordNewLordGymEntrance(t) {
        this.NewLordGymEntranceIdRecord && !this.IsNewLordGymEntranceRecord(t) && (this
            .NewLordGymEntranceIdRecord.push(t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.NewLordGymEntranceIdRecord, this.NewLordGymEntranceIdRecord))
    }
    IsNewLordGymEntranceRecord(t) {
        return this.NewLordGymEntranceIdRecord?.includes(t) ?? !1
    }
    PhraseEntranceInfo(t) {
        if (t) {
            this.LordGymEntranceInfo.length = 0;
            for (const r of t) {
                var e = new LordGymEntranceInfo;
                e.Phrase(r), this.LordGymEntranceInfo.push(e)
            }
        }
    }
    GetLordGymEntranceWithNewTag() {
        this.LordGymEntrancesWithNewTag.length = 0;
        for (const e of this.LordGymEntranceInfo) {
            var t = TimeUtil_1.TimeUtil.GetServerTime();
            t >= e.EffectBeginTime && t <= e.EffectEndTime && this.LordGymEntrancesWithNewTag.push(e.Id)
        }
        return this.LordGymEntrancesWithNewTag
    }
    GetLordGymThirdBossSequenceActor() {
        return this.ftg
    }
    DestroyLordGymThirdBossSequenceActor() {
        this.ftg?.IsValid() && (this.ftg.SequencePlayer?.Stop(), this.ftg.K2_DestroyActor(), this.ftg = void 0)
    }
    PlaybackPosition(t) {
        var e, r;
        this.ftg?.IsValid() && (e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1
                .GlobalData.World, UE.KuroSceneInteractionActorSystem.StaticClass()), (r = UE
                .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(
                    "MonsterCase"), 1))
            ?.IsValid() && e.SetSequenceWithTargetLevelActor(this.ftg, this.ftg.GetSequence(), r), UE
            .KuroSequenceRuntimeFunctionLibrary.SetSequenceInUiScene(this.ftg.GetSequence(), !0), this.ftg
            .bOverrideInstanceData = !0, e = this.ftg.DefaultInstanceData, r = UE.KismetMathLibrary
            .Conv_TransformDoubleToTransform(ControllerHolder_1.ControllerHolder.RenderModuleController
                .GetKuroCurrentUiSceneTransform()), e.TransformOrigin = r, e = (t ? this.ftg?.SequencePlayer
                ?.GetStartTime() : this.ftg?.SequencePlayer?.GetEndTime())
            .Time) && (r = new UE.MovieSceneSequencePlaybackParams(e, 0, "", 0, 0), this.ftg?.SequencePlayer
            ?.SetPlaybackPosition(r))
    }
    async $wg(t) {
        this.DestroyLordGymThirdBossSequenceActor();
        var e, r = await new LoadAsyncPromise_1.LoadAsyncPromise(LordGymDefine_1.LORD_GYM_THIRD_SEQUENCE_PATH,
                UE.LevelSequence)
            .Promise;
        r && !this.ftg?.IsValid() && (e = (0, puerts_1.$ref)(void 0), UE.LevelSequencePlayer
            .CreateLevelSequencePlayer(GlobalData_1.GlobalData.World, r, new UE
                .MovieSceneSequencePlaybackSettings, e), this.ftg = (0, puerts_1.$unref)(e), (e = new UE
                .MovieSceneSequencePlaybackSettings)
            .bRestoreState = !1, e.bPauseAtEnd = !0, this.ftg.PlaybackSettings = e, this.ftg
            .SetTickableWhenPaused(!0), this.ftg.SetSequence(r), this.PlaybackPosition(t))
    }
    async EnterLordGymThirdBossScene(t) {
        await this.$wg(t);
        var t = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        t && ((t = t.GetKuroGlobalGIActor())
            .UINeedLerpData = !0, t.GlobalUiScenePostProcess && (t.GlobalUiScenePostProcess.bEnabled = !1),
            t.GlobalPostProcessVolume) && (t.GlobalPostProcessVolume.bIsUISceneRendering = !0)
    }
    ExitLordGymThirdBossScene() {
        var t = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        t && ((t = t.GetKuroGlobalGIActor())
            .UINeedLerpData = !1, t.GlobalUiScenePostProcess && (t.GlobalUiScenePostProcess.bEnabled = !0),
            t.GlobalPostProcessVolume) && (t.GlobalPostProcessVolume.bIsUISceneRendering = !1)
    }
    GetLordGymThird5BossSequenceActor() {
        return this.YR0
    }
    DestroyLordGymThird5BossSequenceActor() {
        this.YR0?.IsValid() && (this.YR0.SequencePlayer?.Stop(), this.YR0.K2_DestroyActor(), this.YR0 = void 0)
    }
    PlaybackPositionThird5(t) {
        var e, r;
        this.YR0?.IsValid() && (e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1
                .GlobalData.World, UE.KuroSceneInteractionActorSystem.StaticClass()), (r = UE
                .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(
                    "MonsterCase"), 1))
            ?.IsValid() && e.SetSequenceWithTargetLevelActor(this.YR0, this.YR0.GetSequence(), r), UE
            .KuroSequenceRuntimeFunctionLibrary.SetSequenceInUiScene(this.YR0.GetSequence(), !0), this.YR0
            .bOverrideInstanceData = !0, e = this.YR0.DefaultInstanceData, r = UE.KismetMathLibrary
            .Conv_TransformDoubleToTransform(ControllerHolder_1.ControllerHolder.RenderModuleController
                .GetKuroCurrentUiSceneTransform()), e.TransformOrigin = r, e = (t ? this.YR0?.SequencePlayer
                ?.GetStartTime() : this.YR0?.SequencePlayer?.GetEndTime())
            .Time) && (r = new UE.MovieSceneSequencePlaybackParams(e, 0, "", 0, 0), this.YR0?.SequencePlayer
            ?.SetPlaybackPosition(r))
    }
    async zR0(t) {
        this.DestroyLordGymThird5BossSequenceActor();
        var e, r = await new LoadAsyncPromise_1.LoadAsyncPromise(LordGymDefine_1.LORD_GYM_THIRD5_SEQUENCE_PATH,
                UE.LevelSequence)
            .Promise;
        r && !this.YR0?.IsValid() && (e = (0, puerts_1.$ref)(void 0), UE.LevelSequencePlayer
            .CreateLevelSequencePlayer(GlobalData_1.GlobalData.World, r, new UE
                .MovieSceneSequencePlaybackSettings, e), this.YR0 = (0, puerts_1.$unref)(e), (e = new UE
                .MovieSceneSequencePlaybackSettings)
            .bRestoreState = !1, e.bPauseAtEnd = !0, this.YR0.PlaybackSettings = e, this.YR0
            .SetTickableWhenPaused(!0), this.YR0.SetSequence(r), this.PlaybackPositionThird5(t))
    }
    async EnterLordGymThird5BossScene(t) {
        await this.zR0(t);
        var t = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        t && ((t = t.GetKuroGlobalGIActor())
            .UINeedLerpData = !0, t.GlobalUiScenePostProcess && (t.GlobalUiScenePostProcess.bEnabled = !1),
            t.GlobalPostProcessVolume) && (t.GlobalPostProcessVolume.bIsUISceneRendering = !0)
    }
    ExitLordGymThird5BossScene() {
        var t = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        t && ((t = t.GetKuroGlobalGIActor())
            .UINeedLerpData = !1, t.GlobalUiScenePostProcess && (t.GlobalUiScenePostProcess.bEnabled = !0),
            t.GlobalPostProcessVolume) && (t.GlobalPostProcessVolume.bIsUISceneRendering = !1)
    }
}
exports.LordGymModel = LordGymModel;
class LordGymEntranceInfo {
    constructor() {
        this.Id = 0, this.EffectBeginTime = 0, this.EffectEndTime = 0
    }
    Phrase(t) {
        this.Id = t.s5n, this.EffectBeginTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.xE_)) / 1e3, this
            .EffectEndTime = Number(MathUtils_1.MathUtils.LongToBigInt(t.UE_)) / 1e3
    }
}
//# sourceMappingURL=LordGymModel.js.map
